// src/app/api/admin/projects/[id]/route.ts
import { NextResponse } from 'next/server';
import { randomUUID } from 'crypto';
import { requireAdminSession } from '@/lib/adminGuard';
import { isFullAdminRole } from '@/lib/adminAuth';
import {
  deleteProjectAdmin,
  getProjectByIdAdmin,
  updateProjectAdmin,
} from '@/lib/cmsStore';
import { sanitizeText } from '@/lib/formSecurity';
import type { CmsGalleryPhoto, ProjectMode, ProjectStatus } from '@/lib/cmsTypes';

const ALLOWED_MODES = new Set<ProjectMode>(['On Ground', 'Online', 'Hybrid']);
const ALLOWED_STATUS = new Set<ProjectStatus>(['draft', 'pending_approval', 'published', 'rejected']);

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminSession();
  if (!auth.ok) return auth.response;

  const { id } = await params;
  const project = await getProjectByIdAdmin(id);
  if (!project) {
    return NextResponse.json({ status: 'error', error: 'Project not found.' }, { status: 404 });
  }

  if (!isFullAdminRole(auth.session.role)) {
    const allowedAvenues = new Set(auth.session.assignedAvenueIds);
    const canView =
      project.createdByAdminId === auth.session.adminId ||
      (project.avenueId && allowedAvenues.has(project.avenueId));
    if (!canView) {
      return NextResponse.json(
        { status: 'error', error: 'Forbidden. Outside your assigned avenues.' },
        { status: 403 }
      );
    }
  }

  return NextResponse.json({ status: 'ok', project });
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminSession();
  if (!auth.ok) return auth.response;

  try {
    const { id } = await params;
    const existing = await getProjectByIdAdmin(id);
    if (!existing) {
      return NextResponse.json({ status: 'error', error: 'Project not found.' }, { status: 404 });
    }

    const isFull = isFullAdminRole(auth.session.role);
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ status: 'error', error: 'Invalid payload.' }, { status: 400 });
    }

    if (!isFull) {
      if (existing.createdByAdminId !== auth.session.adminId) {
        return NextResponse.json(
          { status: 'error', error: 'Forbidden. BOD Members can only edit their own projects.' },
          { status: 403 }
        );
      }
      if (body.avenueId !== undefined && !auth.session.assignedAvenueIds.includes(String(body.avenueId))) {
        return NextResponse.json(
          { status: 'error', error: 'Forbidden. You can only assign your own avenues.' },
          { status: 403 }
        );
      }
      if (body.status === 'published' || body.status === 'rejected') {
        return NextResponse.json(
          {
            status: 'error',
            error: 'Forbidden. Only President or Secretary can publish, approve, or reject projects.',
          },
          { status: 403 }
        );
      }
    }

    const patch: Record<string, unknown> = {};
    if (body.title !== undefined) patch.title = sanitizeText(body.title, 160);
    if (body.avenueId !== undefined) patch.avenueId = sanitizeText(body.avenueId, 80) || undefined;
    if (body.category !== undefined) patch.category = sanitizeText(body.category, 80);
    if (body.shortDescription !== undefined) {
      patch.shortDescription = sanitizeText(body.shortDescription, 400);
    }
    if (body.fullDescription !== undefined) {
      patch.fullDescription = sanitizeText(body.fullDescription, 5000);
    }
    if (body.date !== undefined) patch.date = sanitizeText(body.date, 60);
    if (body.year !== undefined) patch.year = sanitizeText(body.year, 40);
    if (body.location !== undefined) patch.location = sanitizeText(body.location, 160) || undefined;
    if (body.mode !== undefined && ALLOWED_MODES.has(body.mode)) patch.mode = body.mode;
    if (body.organisingTeam !== undefined) {
      patch.organisingTeam = sanitizeText(body.organisingTeam, 300) || undefined;
    }
    if (body.objective !== undefined) {
      patch.objective = sanitizeText(body.objective, 1500) || undefined;
    }
    if (body.outcomes !== undefined) {
      patch.outcomes = sanitizeText(body.outcomes, 1500) || undefined;
    }
    if (isFull && body.featured !== undefined) patch.featured = Boolean(body.featured);
    if (isFull && body.showOnHomepage !== undefined) {
      patch.showOnHomepage = Boolean(body.showOnHomepage);
    }
    if (body.status !== undefined && ALLOWED_STATUS.has(body.status)) {
      patch.status = body.status;
      if (isFull && (body.status === 'published' || body.status === 'rejected')) {
        patch.reviewedByAdminId = auth.session.adminId;
        patch.reviewedAt = new Date().toISOString();
      }
      if (!isFull && body.status === 'pending_approval') {
        patch.approvalNote = undefined;
      }
    }
    if (isFull && body.approvalNote !== undefined) {
      patch.approvalNote = sanitizeText(body.approvalNote, 500) || undefined;
    }
    if (body.coverImage !== undefined) patch.coverImage = sanitizeText(body.coverImage, 1000);

    if (Array.isArray(body.galleryImages)) {
      patch.galleryImages = body.galleryImages
        .map((item: unknown) => {
          if (!item || typeof item !== 'object') return null;
          const rec = item as Record<string, unknown>;
          const url = sanitizeText(rec.url, 1000);
          if (!url) return null;
          return {
            id: sanitizeText(rec.id, 60) || `photo-${randomUUID().slice(0, 6)}`,
            url,
            caption: sanitizeText(rec.caption, 200) || undefined,
            mediaId: sanitizeText(rec.mediaId, 60) || undefined,
          } as CmsGalleryPhoto;
        })
        .filter(Boolean);
    }

    const updated = await updateProjectAdmin(id, patch);
    if (!updated) {
      return NextResponse.json({ status: 'error', error: 'Project not found.' }, { status: 404 });
    }
    return NextResponse.json({ status: 'ok', project: updated });
  } catch (err) {
    console.error('[API /admin/projects/[id] PATCH] Error:', err);
    return NextResponse.json(
      { status: 'error', error: err instanceof Error ? err.message : 'Failed to update project.' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminSession();
  if (!auth.ok) return auth.response;

  try {
    const { id } = await params;
    const existing = await getProjectByIdAdmin(id);
    if (!existing) {
      return NextResponse.json({ status: 'error', error: 'Project not found.' }, { status: 404 });
    }

    if (!isFullAdminRole(auth.session.role)) {
      if (existing.createdByAdminId !== auth.session.adminId || existing.status === 'published') {
        return NextResponse.json(
          { status: 'error', error: 'Forbidden. You can only delete your own unpublished drafts.' },
          { status: 403 }
        );
      }
    }

    await deleteProjectAdmin(id);
    return NextResponse.json({ status: 'ok' });
  } catch (err) {
    console.error('[API /admin/projects/[id] DELETE] Error:', err);
    return NextResponse.json(
      { status: 'error', error: 'Failed to delete project.' },
      { status: 500 }
    );
  }
}
