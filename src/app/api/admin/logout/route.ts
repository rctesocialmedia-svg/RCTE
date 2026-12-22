// src/app/api/admin/logout/route.ts
import { NextResponse } from 'next/server';
import { ADMIN_SESSION_COOKIE, getAdminSessionFromCookies } from '@/lib/adminAuth';
import { revokeAdminSessions } from '@/lib/cmsStore';

export async function POST() {
  const session = await getAdminSessionFromCookies();
  if (session?.adminId) {
    await revokeAdminSessions(session.adminId).catch(() => undefined);
  }

  const response = NextResponse.json({ status: 'ok' });
  response.cookies.set(ADMIN_SESSION_COOKIE, '', {
    httpOnly: true,
    secure: process.env.VERCEL === '1',
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  });
  return response;
}
