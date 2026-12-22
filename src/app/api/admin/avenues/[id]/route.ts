// src/app/api/admin/avenues/[id]/route.ts
import { NextResponse } from 'next/server';
import { requireFullAdminSession } from '@/lib/adminGuard';
import { deleteAvenueAdmin, updateAvenueAdmin } from '@/lib/cmsStore';
import { sanitizeText } from '@/lib/formSecurity';

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireFullAdminSession();
  if (!auth.ok) return auth.response;

  try {
    const { id } = await params;
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ status: 'error', error: 'Invalid payload.' }, { status: 400 });
    }

    const patch: {
      name?: string;
      description?: string | null;
      displayOrder?: number;
      isActive?: boolean;
    } = {};

    if (body.name !== undefined) {
      const name = sanitizeText(body.name, 100);
      if (name.length < 2) {
        return NextResponse.json(
          { status: 'error', error: 'Avenue name must be at least 2 characters.' },
          { status: 400 }
        );
      }
      patch.name = name;
    }

    if (body.description !== undefined) {
      patch.description = sanitizeText(body.description, 400) || null;
    }

    if (body.displayOrder !== undefined) {
      const rawOrder = Number(body.displayOrder);
      patch.displayOrder = Number.isFinite(rawOrder)
        ? Math.max(0, Math.min(9999, Math.trunc(rawOrder)))
        : 0;
    }

    if (body.isActive !== undefined) {
      patch.isActive = Boolean(body.isActive);
    }

    const updated = await updateAvenueAdmin(id, patch);
    if (!updated) {
      return NextResponse.json({ status: 'error', error: 'Avenue not found.' }, { status: 404 });
    }

    return NextResponse.json({ status: 'ok', avenue: updated });
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Failed to update avenue.';
    const status = msg.toLowerCase().includes('already exists') ? 409 : 500;
    return NextResponse.json({ status: 'error', error: msg }, { status });
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireFullAdminSession();
  if (!auth.ok) return auth.response;

  try {
    const { id } = await params;
    const result = await deleteAvenueAdmin(id);
    if (!result.ok) {
      if (result.reason === 'in_use') {
        return NextResponse.json(
          {
            status: 'error',
            error: `Cannot delete this avenue because ${result.projectCount} project(s) are assigned to it. Reassign those projects first.`,
          },
          { status: 409 }
        );
      }
      return NextResponse.json({ status: 'error', error: 'Avenue not found.' }, { status: 404 });
    }

    return NextResponse.json({ status: 'ok' });
  } catch (err) {
    console.error('[API /admin/avenues/[id] DELETE] Error:', err);
    return NextResponse.json(
      { status: 'error', error: 'Failed to delete avenue.' },
      { status: 500 }
    );
  }
}
