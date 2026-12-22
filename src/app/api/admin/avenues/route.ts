// src/app/api/admin/avenues/route.ts
import { NextResponse } from 'next/server';
import { requireAdminSession, requireFullAdminSession } from '@/lib/adminGuard';
import { createAvenueAdmin, listAllAvenuesAdmin } from '@/lib/cmsStore';
import { sanitizeText } from '@/lib/formSecurity';

export async function GET() {
  const auth = await requireAdminSession();
  if (!auth.ok) return auth.response;

  try {
    const avenues = await listAllAvenuesAdmin();
    return NextResponse.json({ status: 'ok', avenues });
  } catch (err) {
    console.error('[API /admin/avenues GET] Error:', err);
    return NextResponse.json(
      { status: 'error', error: 'Failed to load avenues.' },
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

    const name = sanitizeText(body.name, 100);
    const description = sanitizeText(body.description, 400) || undefined;
    const rawOrder = Number(body.displayOrder);
    const displayOrder = Number.isFinite(rawOrder) ? Math.max(0, Math.min(9999, Math.trunc(rawOrder))) : 0;
    const isActive = body.isActive !== undefined ? Boolean(body.isActive) : true;

    if (name.length < 2) {
      return NextResponse.json(
        { status: 'error', error: 'Avenue name must be at least 2 characters.' },
        { status: 400 }
      );
    }

    const avenue = await createAvenueAdmin({
      name,
      description,
      displayOrder,
      isActive,
    });

    return NextResponse.json({ status: 'ok', avenue }, { status: 201 });
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Failed to create avenue.';
    const status = msg.toLowerCase().includes('already exists') ? 409 : 500;
    return NextResponse.json({ status: 'error', error: msg }, { status });
  }
}
