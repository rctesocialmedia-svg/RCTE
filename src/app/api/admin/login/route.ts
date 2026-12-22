// src/app/api/admin/login/route.ts
import { NextResponse } from 'next/server';
import {
  getAdminCookieOptions,
  getAdminSessionFromCookies,
  signAdminSession,
} from '@/lib/adminAuth';
import { authenticateAdmin, getAdminByIdSafe } from '@/lib/cmsStore';
import { checkRateLimit, getClientIp, isValidEmail, sanitizeText } from '@/lib/formSecurity';

export async function GET() {
  const session = await getAdminSessionFromCookies();
  if (!session) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
  const dbAdmin = await getAdminByIdSafe(session.adminId).catch(() => null);
  if (!dbAdmin || !dbAdmin.isActive || dbAdmin.tokenVersion !== session.tokenVersion) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
  return NextResponse.json({
    authenticated: true,
    admin: {
      id: dbAdmin.id,
      email: dbAdmin.email,
      name: dbAdmin.name,
      role: dbAdmin.role,
      assignedAvenueIds: dbAdmin.assignedAvenueIds,
    },
  });
}

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rate = checkRateLimit(`admin-login:${ip}`, 10, 10 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          status: 'error',
          error: `Too many login attempts. Please wait ${rate.retryAfterSec} seconds.`,
        },
        { status: 429 }
      );
    }

    const body = await request.json().catch(() => null);
    const email = sanitizeText(body?.email, 254).toLowerCase();
    const password = typeof body?.password === 'string' ? body.password : '';

    if (!isValidEmail(email) || password.length < 6) {
      return NextResponse.json(
        { status: 'error', error: 'Please enter a valid email and password.' },
        { status: 400 }
      );
    }

    const admin = await authenticateAdmin(email, password);
    if (!admin) {
      return NextResponse.json(
        { status: 'error', error: 'Invalid email or password.' },
        { status: 401 }
      );
    }

    const token = signAdminSession({
      adminId: admin.id,
      email: admin.email,
      name: admin.name,
      role: admin.role,
      assignedAvenueIds: admin.assignedAvenueIds,
      tokenVersion: admin.tokenVersion,
    });

    const isHttps =
      request.headers.get('x-forwarded-proto') === 'https' ||
      request.url.startsWith('https://');
    const response = NextResponse.json({
      status: 'ok',
      admin: {
        id: admin.id,
        email: admin.email,
        name: admin.name,
        role: admin.role,
        assignedAvenueIds: admin.assignedAvenueIds,
      },
    });
    const cookieOpts = getAdminCookieOptions(isHttps);
    response.cookies.set(cookieOpts.name, token, cookieOpts);
    return response;
  } catch (err) {
    console.error('[API /admin/login] Error:', err instanceof Error ? err.message : 'unknown');
    return NextResponse.json(
      { status: 'error', error: 'Authentication failed.' },
      { status: 500 }
    );
  }
}
