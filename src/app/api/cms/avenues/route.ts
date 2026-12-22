// src/app/api/cms/avenues/route.ts
import { NextResponse } from 'next/server';
import { getPublicAvenues } from '@/lib/cmsStore';

export const dynamic = 'force-dynamic';

export async function GET() {
  const avenues = await getPublicAvenues();
  return NextResponse.json({ status: 'ok', avenues });
}
