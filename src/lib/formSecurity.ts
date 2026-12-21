// src/lib/formSecurity.ts
import { createHash } from 'crypto';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const CONTROL_CHARS_REGEX = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

type RateEntry = {
  timestamps: number[];
};

const rateStore = new Map<string, RateEntry>();
const duplicateStore = new Map<string, number>();

export function sanitizeText(value: unknown, maxLength = 500): string {
  if (typeof value !== 'string') return '';
  return value.replace(CONTROL_CHARS_REGEX, '').trim().slice(0, maxLength);
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function isValidEmail(email: string): boolean {
  return email.length <= 254 && EMAIL_REGEX.test(email);
}

export function isValidPhone(phone: string): boolean {
  if (!/^[+\d\s().-]{7,20}$/.test(phone)) return false;
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return request.headers.get('x-real-ip')?.trim() || 'unknown';
}

export function checkRateLimit(
  key: string,
  maxRequests = 5,
  windowMs = 10 * 60 * 1000
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const entry = rateStore.get(key) ?? { timestamps: [] };
  entry.timestamps = entry.timestamps.filter((ts) => now - ts < windowMs);

  if (entry.timestamps.length >= maxRequests) {
    const oldest = entry.timestamps[0];
    const retryAfterSec = Math.max(1, Math.ceil((windowMs - (now - oldest)) / 1000));
    rateStore.set(key, entry);
    return { allowed: false, retryAfterSec };
  }

  entry.timestamps.push(now);
  rateStore.set(key, entry);
  return { allowed: true, retryAfterSec: 0 };
}

export function isDuplicateSubmission(
  route: string,
  parts: string[],
  windowMs = 60 * 1000
): boolean {
  const now = Date.now();
  // Prune expired fingerprints
  duplicateStore.forEach((ts, k) => {
    if (now - ts >= windowMs) {
      duplicateStore.delete(k);
    }
  });

  const digest = createHash('sha256')
    .update(`${route}:${parts.map((p) => p.toLowerCase().trim()).join('|')}`)
    .digest('hex');

  const previous = duplicateStore.get(digest);
  if (previous && now - previous < windowMs) {
    return true;
  }

  duplicateStore.set(digest, now);
  return false;
}

export function formatIstTimestamp(date = new Date()): string {
  return (
    new Intl.DateTimeFormat('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: 'Asia/Kolkata',
    }).format(date) + ' IST'
  );
}
