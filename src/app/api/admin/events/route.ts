// src/app/api/admin/events/route.ts
import { NextResponse } from 'next/server';
import { requireFullAdminSession } from '@/lib/adminGuard';
import { createEventAdmin, listAllEventsAdmin } from '@/lib/cmsStore';
import { sanitizeText } from '@/lib/formSecurity';
import type { CmsEventStatus, ProjectStatus } from '@/lib/cmsTypes';

const ALLOWED_EVENT_STATUS = new Set<CmsEventStatus>(['Upcoming', 'Completed', 'Cancelled']);
const ALLOWED_PUBLISH = new Set<ProjectStatus>(['draft', 'published']);

export async function GET() {
  const auth = await requireFullAdminSession();
  if (!auth.ok) return auth.response;

  try {
    const events = await listAllEventsAdmin();
    return NextResponse.json({ status: 'ok', events });
  } catch (err) {
    console.error('[API /admin/events GET] Error:', err);
    return NextResponse.json({ status: 'error', error: 'Failed to load events.' }, { status: 500 });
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

    const title = sanitizeText(body.title, 160);
    const shortDescription = sanitizeText(body.shortDescription, 400);
    const fullDescription = sanitizeText(body.fullDescription, 3000) || shortDescription;
    const eventDate = sanitizeText(body.eventDate, 30);
    const displayDate = sanitizeText(body.displayDate, 60) || undefined;
    const startTime = sanitizeText(body.startTime, 30) || undefined;
    const endTime = sanitizeText(body.endTime, 30) || undefined;
    const venue = sanitizeText(body.venue, 200) || undefined;
    const category = sanitizeText(body.category, 60) || 'Fellowship';
    const posterImage = sanitizeText(body.posterImage, 1000) || undefined;
    const registrationLink = sanitizeText(body.registrationLink, 500) || undefined;
    const contactPerson = sanitizeText(body.contactPerson, 120) || undefined;
    const contactDetails = sanitizeText(body.contactDetails, 200) || undefined;
    const eventStatus: CmsEventStatus = ALLOWED_EVENT_STATUS.has(body.eventStatus)
      ? body.eventStatus
      : 'Upcoming';
    const publishStatus: ProjectStatus = ALLOWED_PUBLISH.has(body.publishStatus)
      ? body.publishStatus
      : 'draft';

    if (title.length < 2 || shortDescription.length < 4 || !eventDate) {
      return NextResponse.json(
        { status: 'error', error: 'Title, short description, and event date are required.' },
        { status: 400 }
      );
    }

    const event = await createEventAdmin({
      title,
      posterImage,
      shortDescription,
      fullDescription,
      eventDate,
      displayDate,
      startTime,
      endTime,
      venue,
      category,
      registrationLink,
      contactPerson,
      contactDetails,
      eventStatus,
      publishStatus,
    });

    return NextResponse.json({ status: 'ok', event }, { status: 201 });
  } catch (err) {
    console.error('[API /admin/events POST] Error:', err);
    return NextResponse.json(
      { status: 'error', error: err instanceof Error ? err.message : 'Failed to create event.' },
      { status: 500 }
    );
  }
}
