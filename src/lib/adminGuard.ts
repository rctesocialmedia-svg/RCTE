// src/lib/adminGuard.ts
import { NextResponse } from 'next/server';
import {
  getAdminSessionFromCookies,
  isFullAdminRole,
  type AdminSessionPayload,
} from './adminAuth';
import { getAdminByIdSafe } from './cmsStore';

export async function requireAdminSession(): Promise<
  | { ok: true; session: AdminSessionPayload }
  | { ok: false; response: NextResponse }
> {
  const session = await getAdminSessionFromCookies();
  if (!session) {
    return {
      ok: false,
      response: NextResponse.json(
        { status: 'error', error: 'Unauthorized. Please sign in.' },
        { status: 401 }
      ),
    };
  }

  const dbAdmin = await getAdminByIdSafe(session.adminId);
  if (!dbAdmin) {
    return {
      ok: false,
      response: NextResponse.json(
        { status: 'error', error: 'Session invalid. Please sign in again.' },
        { status: 401 }
      ),
    };
  }

  if (!dbAdmin.isActive) {
    return {
      ok: false,
      response: NextResponse.json(
        { status: 'error', error: 'Account suspended. Contact President or Secretary.' },
        { status: 403 }
      ),
    };
  }

  if (dbAdmin.tokenVersion !== session.tokenVersion) {
    return {
      ok: false,
      response: NextResponse.json(
        { status: 'error', error: 'Session revoked or expired. Please sign in again.' },
        { status: 401 }
      ),
    };
  }

  return {
    ok: true,
    session: {
      ...session,
      name: dbAdmin.name,
      role: dbAdmin.role,
      assignedAvenueIds: dbAdmin.assignedAvenueIds,
      tokenVersion: dbAdmin.tokenVersion,
    },
  };
}

export async function requireFullAdminSession(): Promise<
  | { ok: true; session: AdminSessionPayload }
  | { ok: false; response: NextResponse }
> {
  const auth = await requireAdminSession();
  if (!auth.ok) return auth;
  if (!isFullAdminRole(auth.session.role)) {
    return {
      ok: false,
      response: NextResponse.json(
        { status: 'error', error: 'Forbidden. Only President or Secretary can perform this action.' },
        { status: 403 }
      ),
    };
  }
  return auth;
}
