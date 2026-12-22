// src/lib/mediaStorage.ts
import { promises as fs } from 'fs';
import path from 'path';
import { randomUUID } from 'crypto';
import sharp from 'sharp';
import { del, put } from '@vercel/blob';

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/avif',
]);

export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB

export type StoredImageResult = {
  url: string;
  filename: string;
  mimeType: string;
  sizeBytes: number;
  width?: number;
  height?: number;
};

function sanitizeFilename(original: string): string {
  const base = path.basename(original, path.extname(original));
  const safe = base
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return `${safe || 'image'}-${randomUUID().slice(0, 8)}.webp`;
}

function getPublicBlobToken(): string | undefined {
  const token = process.env.BLOB_PUBLIC_READ_WRITE_TOKEN?.trim();
  return token || undefined;
}

export async function optimizeAndStoreImage(file: File): Promise<StoredImageResult> {
  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    throw new Error('Unsupported file type. Please upload JPG, PNG, WebP, or AVIF images.');
  }
  if (file.size <= 0 || file.size > MAX_UPLOAD_BYTES) {
    throw new Error('Image size must be between 1 byte and 10 MB.');
  }

  const inputBuffer = Buffer.from(await file.arrayBuffer());
  const optimized = sharp(inputBuffer)
    .rotate()
    .resize(1800, 1800, { fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 84 });

  const { data: outBuffer, info } = await optimized.toBuffer({ resolveWithObject: true });
  const filename = sanitizeFilename(file.name || 'upload.webp');

  const publicBlobToken = getPublicBlobToken();
  if (publicBlobToken) {
    const blob = await put(`rcte-media/${filename}`, outBuffer, {
      access: 'public',
      contentType: 'image/webp',
      addRandomSuffix: false,
      token: publicBlobToken,
    });

    return {
      url: blob.url,
      filename,
      mimeType: 'image/webp',
      sizeBytes: outBuffer.length,
      width: info.width,
      height: info.height,
    };
  }

  if (process.env.VERCEL === '1') {
    throw new Error(
      'BLOB_PUBLIC_READ_WRITE_TOKEN is not configured in Vercel Environment Variables.'
    );
  }

  // Local development storage fallback
  const uploadDir = path.join(process.cwd(), 'public', 'uploads');
  await fs.mkdir(uploadDir, { recursive: true });
  await fs.writeFile(path.join(uploadDir, filename), outBuffer);

  return {
    url: `/uploads/${filename}`,
    filename,
    mimeType: 'image/webp',
    sizeBytes: outBuffer.length,
    width: info.width,
    height: info.height,
  };
}

export async function deleteStoredImage(url: string): Promise<void> {
  if (!url) return;

  const publicBlobToken = getPublicBlobToken();
  if (url.includes('blob.vercel-storage.com') && publicBlobToken) {
    await del(url, { token: publicBlobToken });
    return;
  }

  if (url.startsWith('/uploads/') && process.env.VERCEL !== '1') {
    const filePath = path.join(process.cwd(), 'public', url.replace(/^\//, ''));
    await fs.unlink(filePath).catch(() => undefined);
  }
}
