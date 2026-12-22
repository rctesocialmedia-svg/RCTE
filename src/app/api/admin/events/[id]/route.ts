// src/app/api/admin/events/[id]/route.ts
import { NextResponse } from 'next/server';
import { requireFullAdminSession } from '@/lib/adminGuard';
import {
  convertEventToProjectAdmin,
  deleteEventAdmin,
  updateEventAdmin,
} from '@/lib/cmsStore';
import { sanitizeText } from '@/lib/formSecurity';
import type { CmsEventStatus, ProjectStatus } from '@/lib/cmsTypes';

const ALLOWED_EVENT_STATUS = new Set<CmsEventStatus>(['Upcoming', 'Completed', 'Cancelled']);
const ALLOWED_PUBLISH = new Set<ProjectStatus>(['draft', 'published']);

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

    const patch: Record<string, unknown> = {};
    if (body.title !== undefined) patch.title = sanitizeText(body.title, 160);
    if (body.posterImage !== undefined) {
      patch.posterImage = sanitizeText(body.posterImage, 1000) || undefined;
    }
    if (body.shortDescription !== undefined) {
      patch.shortDescription = sanitizeText(body.shortDescription, 400);
    }
    if (body.fullDescription !== undefined) {
      patch.fullDescription = sanitizeText(body.fullDescription, 3000);
    }
    if (body.eventDate !== undefined) patch.eventDate = sanitizeText(body.eventDate, 30);
    if (body.displayDate !== undefined) {
      patch.displayDate = sanitizeText(body.displayDate, 60) || undefined;
    }
    if (body.startTime !== undefined) {
      patch.startTime = sanitizeText(body.startTime, 30) || undefined;
    }
    if (body.endTime !== undefined) patch.endTime = sanitizeText(body.endTime, 30) || undefined;
    if (body.venue !== undefined) patch.venue = sanitizeText(body.venue, 200) || undefined;
    if (body.category !== undefined) patch.category = sanitizeText(body.category, 60);
    if (body.registrationLink !== undefined) {
      patch.registrationLink = sanitizeText(body.registrationLink, 500) || undefined;
    }
    if (body.contactPerson !== undefined) {
      patch.contactPerson = sanitizeText(body.contactPerson, 120) || undefined;
    }
    if (body.contactDetails !== undefined) {
      patch.contactDetails = sanitizeText(body.contactDetails, 200) || undefined;
    }
    if (body.eventStatus !== undefined && ALLOWED_EVENT_STATUS.has(body.eventStatus)) {
      patch.eventStatus = body.eventStatus;
    }
    if (body.publishStatus !== undefined && ALLOWED_PUBLISH.has(body.publishStatus)) {
      patch.publishStatus = body.publishStatus;
    }

    const updated = await updateEventAdmin(id, patch);
    if (!updated) {
      return NextResponse.json({ status: 'error', error: 'Event not found.' }, { status: 404 });
    }
    return NextResponse.json({ status: 'ok', event: updated });
  } catch (err) {
    console.error('[API /admin/events/[id] PATCH] Error:', err);
    return NextResponse.json(
      { status: 'error', error: err instanceof Error ? err.message : 'Failed to update event.' },
      { status: 500 }
    );
  }
}

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireFullAdminSession();
  if (!auth.ok) return auth.response;

  try {
    const { id } = await params;
    const project = await convertEventToProjectAdmin(id);
    if (!project) {
      return NextResponse.json({ status: 'error', error: 'Event not found.' }, { status: 404 });
    }
    return NextResponse.json({ status: 'ok', project }, { status: 201 });
  } catch (err) {
    console.error('[API /admin/events/[id] POST convert] Error:', err);
    return NextResponse.json(
      { status: 'error', error: 'Failed to convert event to project draft.' },
      { status: 500 }
    );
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
    const deleted = await deleteEventAdmin(id);
    if (!deleted) {
      return NextResponse.json({ status: 'error', error: 'Event not found.' }, { status: 404 });
    }
    return NextResponse.json({ status: 'ok' });
  } catch (err) {
    console.error('[API /admin/events/[id] DELETE] Error:', err);
    return NextResponse.json(
      { status: 'error', error: 'Failed to delete event.' },
      { status: 500 }
    );
  }
}
