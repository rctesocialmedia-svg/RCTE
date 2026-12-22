// src/app/gallery/page.tsx
import { getPublicAvenues, getPublishedProjects } from '@/lib/cmsStore';
import GalleryClient from '@/components/gallery/GalleryClient';

export const dynamic = 'force-dynamic';

export default async function GalleryPage() {
  const [projects, avenues] = await Promise.all([
    getPublishedProjects(),
    getPublicAvenues(),
  ]);
  return <GalleryClient initialProjects={projects} initialAvenues={avenues} />;
}
