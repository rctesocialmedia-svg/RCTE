// src/app/api/admin/projects/route.ts
import { NextResponse } from 'next/server';
import { randomUUID } from 'crypto';
import { requireAdminSession } from '@/lib/adminGuard';
import { isFullAdminRole } from '@/lib/adminAuth';
import { createProjectAdmin, listAllProjectsAdmin } from '@/lib/cmsStore';
import { sanitizeText } from '@/lib/formSecurity';
import type { CmsGalleryPhoto, ProjectMode, ProjectStatus } from '@/lib/cmsTypes';

const ALLOWED_MODES = new Set<ProjectMode>(['On Ground', 'Online', 'Hybrid']);
const ALLOWED_STATUS = new Set<ProjectStatus>(['draft', 'pending_approval', 'published', 'rejected']);

export async function GET() {
  const auth = await requireAdminSession();
  if (!auth.ok) return auth.response;

  try {
    const all = await listAllProjectsAdmin();
    if (isFullAdminRole(auth.session.role)) {
      return NextResponse.json({ status: 'ok', projects: all });
    }

    const allowedAvenues = new Set(auth.session.assignedAvenueIds);
    const scoped = all.filter(
      (p) =>
        p.createdByAdminId === auth.session.adminId ||
        (p.avenueId && allowedAvenues.has(p.avenueId))
    );
    return NextResponse.json({ status: 'ok', projects: scoped });
  } catch (err) {
    console.error('[API /admin/projects GET] Error:', err);
    return NextResponse.json(
      { status: 'error', error: 'Failed to load projects.' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const auth = await requireAdminSession();
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ status: 'error', error: 'Invalid payload.' }, { status: 400 });
    }

    const isFull = isFullAdminRole(auth.session.role);
    const title = sanitizeText(body.title, 160);
    const avenueId = sanitizeText(body.avenueId, 80) || undefined;
    const category = sanitizeText(body.category, 80);
    const shortDescription = sanitizeText(body.shortDescription, 400);
    const fullDescription = sanitizeText(body.fullDescription, 5000);
    const date = sanitizeText(body.date, 60) || 'RY 2026–27';
    const year = sanitizeText(body.year, 40) || 'RY 2026–27';
    const location = sanitizeText(body.location, 160) || undefined;
    const mode: ProjectMode = ALLOWED_MODES.has(body.mode) ? body.mode : 'On Ground';
    const organisingTeam = sanitizeText(body.organisingTeam, 300) || undefined;
    const objective = sanitizeText(body.objective, 1500) || undefined;
    const outcomes = sanitizeText(body.outcomes, 1500) || undefined;
    const requestedStatus: ProjectStatus = ALLOWED_STATUS.has(body.status) ? body.status : 'draft';

    if (!isFull) {
      if (!avenueId || !auth.session.assignedAvenueIds.includes(avenueId)) {
        return NextResponse.json(
          { status: 'error', error: 'You can only create projects under your assigned avenues.' },
          { status: 403 }
        );
      }
      if (requestedStatus === 'published' || requestedStatus === 'rejected') {
        return NextResponse.json(
          {
            status: 'error',
            error: 'BOD Members cannot publish directly. Save as draft or submit for approval.',
          },
          { status: 403 }
        );
      }
    }

    const featured = isFull ? Boolean(body.featured) : false;
    const showOnHomepage = isFull ? Boolean(body.showOnHomepage) : false;

    const rawGallery: unknown[] = Array.isArray(body.galleryImages) ? body.galleryImages : [];
    const galleryImages: CmsGalleryPhoto[] = rawGallery
      .map((item) => {
        if (!item || typeof item !== 'object') return null;
        const rec = item as Record<string, unknown>;
        const url = sanitizeText(rec.url, 1000);
        if (!url) return null;
        return {
          id: sanitizeText(rec.id, 60) || `photo-${randomUUID().slice(0, 6)}`,
          url,
          caption: sanitizeText(rec.caption, 200) || undefined,
          mediaId: sanitizeText(rec.mediaId, 60) || undefined,
        };
      })
      .filter(Boolean) as CmsGalleryPhoto[];

    const coverImage =
      sanitizeText(body.coverImage, 1000) || galleryImages[0]?.url || '';

    if (title.length < 2 || (!category && !avenueId) || shortDescription.length < 5 || !coverImage) {
      return NextResponse.json(
        {
          status: 'error',
          error: 'Title, avenue/category, short description, and a cover image are required.',
        },
        { status: 400 }
      );
    }

    const project = await createProjectAdmin({
      title,
      category: category || 'Community Service',
      avenueId,
      shortDescription,
      fullDescription: fullDescription || shortDescription,
      date,
      year,
      location,
      mode,
      organisingTeam,
      objective,
      outcomes,
      coverImage,
      galleryImages:
        galleryImages.length > 0
          ? galleryImages
          : [{ id: `photo-${randomUUID().slice(0, 6)}`, url: coverImage }],
      featured,
      showOnHomepage,
      status: requestedStatus,
      createdByAdminId: auth.session.adminId,
      createdByName: auth.session.name,
      reviewedByAdminId:
        isFull && requestedStatus === 'published' ? auth.session.adminId : undefined,
      reviewedAt:
        isFull && requestedStatus === 'published' ? new Date().toISOString() : undefined,
    });

    return NextResponse.json({ status: 'ok', project }, { status: 201 });
  } catch (err) {
    console.error('[API /admin/projects POST] Error:', err);
    return NextResponse.json(
      { status: 'error', error: err instanceof Error ? err.message : 'Failed to create project.' },
      { status: 500 }
    );
  }
}
