// src/app/api/admin/overview/route.ts
import { NextResponse } from 'next/server';
import { requireAdminSession } from '@/lib/adminGuard';
import { getAdminDashboardOverview } from '@/lib/cmsStore';

export async function GET() {
  const auth = await requireAdminSession();
  if (!auth.ok) return auth.response;

  try {
    const overview = await getAdminDashboardOverview({
      role: auth.session.role,
      adminId: auth.session.adminId,
      assignedAvenueIds: auth.session.assignedAvenueIds,
    });
    return NextResponse.json({ status: 'ok', ...overview });
  } catch (err) {
    console.error('[API /admin/overview] Error:', err);
    return NextResponse.json(
      { status: 'error', error: 'Failed to load dashboard overview.' },
      { status: 500 }
    );
  }
}
