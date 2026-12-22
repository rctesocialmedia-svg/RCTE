// src/app/api/admin/media/route.ts
import { NextResponse } from 'next/server';
import { requireAdminSession } from '@/lib/adminGuard';
import { isFullAdminRole } from '@/lib/adminAuth';
import { listAllProjectsAdmin, listMediaWithUsageAdmin, registerMediaAdmin } from '@/lib/cmsStore';
import { optimizeAndStoreImage } from '@/lib/mediaStorage';
import { sanitizeText } from '@/lib/formSecurity';

export async function GET() {
  const auth = await requireAdminSession();
  if (!auth.ok) return auth.response;

  try {
    const media = await listMediaWithUsageAdmin();
    if (isFullAdminRole(auth.session.role)) {
      return NextResponse.json({ status: 'ok', media });
    }

    const allProjects = await listAllProjectsAdmin();
    const allowedAvenues = new Set(auth.session.assignedAvenueIds);
    const ownUrls = new Set(
      allProjects
        .filter(
          (p) =>
            p.createdByAdminId === auth.session.adminId ||
            (p.avenueId && allowedAvenues.has(p.avenueId))
        )
        .flatMap((p) => [p.coverImage, ...p.galleryImages.map((g) => g.url)])
    );
    const scoped = media.filter(
      (m) => m.uploadedByAdminId === auth.session.adminId || ownUrls.has(m.url)
    );
    return NextResponse.json({ status: 'ok', media: scoped });
  } catch (err) {
    console.error('[API /admin/media GET] Error:', err);
    return NextResponse.json({ status: 'error', error: 'Failed to load media.' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const auth = await requireAdminSession();
  if (!auth.ok) return auth.response;

  try {
    const formData = await request.formData();
    const associatedProject =
      sanitizeText(formData.get('associatedProject'), 160) || undefined;

    const files = formData
      .getAll('files')
      .filter((entry): entry is File => entry instanceof File && entry.size > 0);

    if (files.length === 0) {
      return NextResponse.json(
        { status: 'error', error: 'Please select at least one image file to upload.' },
        { status: 400 }
      );
    }

    if (files.length > 20) {
      return NextResponse.json(
        { status: 'error', error: 'Please upload up to 20 images per batch.' },
        { status: 400 }
      );
    }

    const uploaded = [];
    for (const file of files) {
      const stored = await optimizeAndStoreImage(file);
      const record = await registerMediaAdmin({
        filename: stored.filename,
        url: stored.url,
        mimeType: stored.mimeType,
        sizeBytes: stored.sizeBytes,
        width: stored.width,
        height: stored.height,
        associatedProject,
        uploadedByAdminId: auth.session.adminId,
      });
      uploaded.push(record);
    }

    return NextResponse.json({ status: 'ok', uploaded }, { status: 201 });
  } catch (err) {
    console.error('[API /admin/media POST] Error:', err);
    return NextResponse.json(
      { status: 'error', error: err instanceof Error ? err.message : 'Upload failed.' },
      { status: 400 }
    );
  }
}
