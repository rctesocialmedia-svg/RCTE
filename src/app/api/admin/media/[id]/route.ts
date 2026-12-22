// src/app/api/admin/media/[id]/route.ts
import { NextResponse } from 'next/server';
import { requireAdminSession } from '@/lib/adminGuard';
import { isFullAdminRole } from '@/lib/adminAuth';
import { deleteMediaAdmin, listMediaWithUsageAdmin } from '@/lib/cmsStore';
import { deleteStoredImage } from '@/lib/mediaStorage';

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminSession();
  if (!auth.ok) return auth.response;

  try {
    const { id } = await params;
    const urlObj = new URL(request.url);
    const force = urlObj.searchParams.get('force') === 'true';

    const mediaList = await listMediaWithUsageAdmin();
    const target = mediaList.find((m) => m.id === id);
    if (!target) {
      return NextResponse.json({ status: 'error', error: 'Media item not found.' }, { status: 404 });
    }

    if (!isFullAdminRole(auth.session.role)) {
      if (target.uploadedByAdminId !== auth.session.adminId) {
        return NextResponse.json(
          { status: 'error', error: 'Forbidden. You can only delete images you uploaded.' },
          { status: 403 }
        );
      }
    }

    const publishedRefs = target.usedByProjects.filter((u) => u.status === 'published');
    if (publishedRefs.length > 0 && !force) {
      return NextResponse.json(
        {
          status: 'error',
          requiresConfirmation: true,
          usedBy: publishedRefs,
          error: `This image is currently used by published content (${publishedRefs
            .map((r) => r.title)
            .join(', ')}). Confirm deletion to proceed.`,
        },
        { status: 409 }
      );
    }

    const res = await deleteMediaAdmin(id);
    if (res.deleted && res.url) {
      await deleteStoredImage(res.url).catch(() => undefined);
    }

    return NextResponse.json({ status: 'ok' });
  } catch (err) {
    console.error('[API /admin/media/[id] DELETE] Error:', err);
    return NextResponse.json(
      { status: 'error', error: 'Failed to delete media.' },
      { status: 500 }
    );
  }
}
