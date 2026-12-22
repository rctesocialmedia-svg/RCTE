// src/lib/adminAuth.ts
import { createHmac, randomBytes, scryptSync, timingSafeEqual } from 'crypto';
import { cookies } from 'next/headers';
import type { AdminRole } from './cmsTypes';

export const ADMIN_SESSION_COOKIE = 'rcte_admin_session';
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

export type AdminSessionPayload = {
  adminId: string;
  email: string;
  name: string;
  role: AdminRole;
  assignedAvenueIds: string[];
  tokenVersion: number;
  exp: number;
};

export function isFullAdminRole(role?: AdminRole | string): boolean {
  return role === 'PRESIDENT' || role === 'SECRETARY';
}

function getSessionSecret(): string {
  const secret = process.env.ADMIN_SESSION_SECRET || process.env.RESEND_API_KEY;
  if (secret && secret.length >= 16) return secret;
  if (process.env.NODE_ENV === 'production') {
    throw new Error('ADMIN_SESSION_SECRET must be configured in production.');
  }
  return 'rcte-local-dev-session-secret-change-me';
}

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString('hex');
  const derived = scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const [salt, keyHex] = storedHash.split(':');
  if (!salt || !keyHex) return false;
  const derived = scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(keyHex, 'hex');
  if (derived.length !== keyBuf.length) return false;
  return timingSafeEqual(derived, keyBuf);
}

export function signAdminSession(payload: Omit<AdminSessionPayload, 'exp'>): string {
  const fullPayload: AdminSessionPayload = {
    ...payload,
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  };
  const encoded = Buffer.from(JSON.stringify(fullPayload)).toString('base64url');
  const sig = createHmac('sha256', getSessionSecret()).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifyAdminSessionToken(token: string | undefined): AdminSessionPayload | null {
  if (!token) return null;
  const [encoded, sig] = token.split('.');
  if (!encoded || !sig) return null;

  try {
    const expectedSig = createHmac('sha256', getSessionSecret())
      .update(encoded)
      .digest('base64url');
    const a = Buffer.from(sig);
    const b = Buffer.from(expectedSig);
    if (a.length !== b.length || !timingSafeEqual(a, b)) return null;

    const parsed = JSON.parse(
      Buffer.from(encoded, 'base64url').toString('utf8')
    ) as AdminSessionPayload;

    if (!parsed?.adminId || !parsed?.email || !parsed?.exp) return null;
    if (parsed.exp < Math.floor(Date.now() / 1000)) return null;
    const role: AdminRole =
      parsed.role === 'PRESIDENT' || parsed.role === 'SECRETARY' || parsed.role === 'BOD_MEMBER'
        ? parsed.role
        : 'PRESIDENT';
    return {
      ...parsed,
      role,
      assignedAvenueIds: Array.isArray(parsed.assignedAvenueIds) ? parsed.assignedAvenueIds : [],
      tokenVersion: typeof parsed.tokenVersion === 'number' ? parsed.tokenVersion : 1,
    };
  } catch {
    return null;
  }
}

export async function getAdminSessionFromCookies(): Promise<AdminSessionPayload | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
    return verifyAdminSessionToken(token);
  } catch {
    return null;
  }
}

export function getAdminCookieOptions(isHttps?: boolean) {
  return {
    name: ADMIN_SESSION_COOKIE,
    httpOnly: true,
    secure: isHttps ?? process.env.VERCEL === '1',
    sameSite: 'lax' as const,
    path: '/',
    maxAge: SESSION_TTL_SECONDS,
  };
}
