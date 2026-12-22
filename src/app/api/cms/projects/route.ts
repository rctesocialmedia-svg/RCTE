// src/app/api/cms/projects/route.ts
import { NextResponse } from 'next/server';
import { getPublishedProjects } from '@/lib/cmsStore';

export const dynamic = 'force-dynamic';

export async function GET() {
  const projects = await getPublishedProjects();
  return NextResponse.json({ status: 'ok', projects });
}
