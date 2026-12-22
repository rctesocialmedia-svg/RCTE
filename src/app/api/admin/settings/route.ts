// src/app/api/admin/settings/route.ts
import { NextResponse } from 'next/server';
import { requireFullAdminSession } from '@/lib/adminGuard';
import {
  createAdminAccount,
  isPostgresConfigured,
  listAdminsSafe,
  updateAdminAccount,
  updateAdminPassword,
} from '@/lib/cmsStore';
import { isValidEmail, sanitizeText } from '@/lib/formSecurity';
import type { AdminRole } from '@/lib/cmsTypes';

const ALLOWED_ROLES = new Set<AdminRole>(['PRESIDENT', 'SECRETARY', 'BOD_MEMBER']);

export async function GET() {
  const auth = await requireFullAdminSession();
  if (!auth.ok) return auth.response;

  try {
    const admins = await listAdminsSafe();
    return NextResponse.json({
      status: 'ok',
      currentAdmin: auth.session,
      admins,
      environment: {
        postgresConfigured: isPostgresConfigured(),
        blobConfigured: Boolean(process.env.BLOB_PUBLIC_READ_WRITE_TOKEN),
        sessionSecretConfigured: Boolean(process.env.ADMIN_SESSION_SECRET),
        resendConfigured: Boolean(process.env.RESEND_API_KEY),
      },
    });
  } catch (err) {
    console.error('[API /admin/settings GET] Error:', err);
    return NextResponse.json(
      { status: 'error', error: 'Failed to load admin settings.' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const auth = await requireFullAdminSession();
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ status: 'error', error: 'Invalid payload.' }, { status: 400 });
    }

    if (body.action === 'change_password') {
      const newPassword = typeof body.newPassword === 'string' ? body.newPassword : '';
      if (newPassword.length < 8) {
        return NextResponse.json(
          { status: 'error', error: 'New password must be at least 8 characters.' },
          { status: 400 }
        );
      }
      await updateAdminPassword(auth.session.email, newPassword);
      return NextResponse.json({ status: 'ok', message: 'Password updated successfully.' });
    }

    if (body.action === 'create_admin') {
      const email = sanitizeText(body.email, 254).toLowerCase();
      const name = sanitizeText(body.name, 120);
      const password = typeof body.password === 'string' ? body.password : '';
      const role = body.role as AdminRole;
      const assignedAvenueIds = Array.isArray(body.assignedAvenueIds)
        ? body.assignedAvenueIds.map((x: unknown) => sanitizeText(x, 80)).filter(Boolean)
        : [];

      if (!ALLOWED_ROLES.has(role)) {
        return NextResponse.json(
          { status: 'error', error: 'Role must be PRESIDENT, SECRETARY, or BOD_MEMBER.' },
          { status: 400 }
        );
      }
      if (!isValidEmail(email) || name.length < 2 || password.length < 8) {
        return NextResponse.json(
          { status: 'error', error: 'Valid email, name, and 8+ character password are required.' },
          { status: 400 }
        );
      }
      if (role === 'BOD_MEMBER' && assignedAvenueIds.length === 0) {
        return NextResponse.json(
          { status: 'error', error: 'Please assign at least one avenue to a BOD Member.' },
          { status: 400 }
        );
      }

      const created = await createAdminAccount({
        email,
        name,
        password,
        role,
        assignedAvenueIds,
      });
      return NextResponse.json({ status: 'ok', admin: created }, { status: 201 });
    }

    if (body.action === 'update_admin') {
      const adminId = sanitizeText(body.adminId, 80);
      const role = body.role !== undefined ? (body.role as AdminRole) : undefined;
      const isActive = body.isActive !== undefined ? Boolean(body.isActive) : undefined;
      const assignedAvenueIds = Array.isArray(body.assignedAvenueIds)
        ? body.assignedAvenueIds.map((x: unknown) => sanitizeText(x, 80)).filter(Boolean)
        : undefined;

      if (!adminId) {
        return NextResponse.json({ status: 'error', error: 'Admin ID is required.' }, { status: 400 });
      }
      if (role !== undefined && !ALLOWED_ROLES.has(role)) {
        return NextResponse.json(
          { status: 'error', error: 'Role must be PRESIDENT, SECRETARY, or BOD_MEMBER.' },
          { status: 400 }
        );
      }
      if (role === 'BOD_MEMBER' && (!assignedAvenueIds || assignedAvenueIds.length === 0)) {
        return NextResponse.json(
          { status: 'error', error: 'A BOD Member must have at least one assigned avenue.' },
          { status: 400 }
        );
      }

      const updated = await updateAdminAccount(adminId, { role, assignedAvenueIds, isActive });
      if (!updated) {
        return NextResponse.json({ status: 'error', error: 'Admin not found.' }, { status: 404 });
      }
      return NextResponse.json({ status: 'ok', admin: updated });
    }

    return NextResponse.json({ status: 'error', error: 'Unknown action.' }, { status: 400 });
  } catch (err) {
    console.error('[API /admin/settings POST] Error:', err);
    return NextResponse.json(
      { status: 'error', error: err instanceof Error ? err.message : 'Settings update failed.' },
      { status: 400 }
    );
  }
}
