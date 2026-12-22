// src/app/api/cms/events/route.ts
import { NextResponse } from 'next/server';
import { getPublishedEvents } from '@/lib/cmsStore';

export const dynamic = 'force-dynamic';

export async function GET() {
  const events = await getPublishedEvents();
  return NextResponse.json({ status: 'ok', events });
}
