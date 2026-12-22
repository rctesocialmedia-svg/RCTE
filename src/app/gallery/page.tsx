// src/app/gallery/page.tsx
import type { Metadata } from 'next';
import { getPublicAvenues, getPublishedProjects } from '@/lib/cmsStore';
import { breadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import GalleryClient from '@/components/gallery/GalleryClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = buildPageMetadata({
  title: 'Photo Gallery',
  description:
    'Browse photographs from Rotaract Club of Thane East (RCTE) community service drives, sports tournaments, fellowships, and club milestones.',
  path: '/gallery',
  keywords: ['RCTE photo gallery', 'Rotaract Thane East photos'],
});

export default async function GalleryPage() {
  const [projects, avenues] = await Promise.all([
    getPublishedProjects(),
    getPublicAvenues(),
  ]);

  const crumbsLd = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Gallery', path: '/gallery' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbsLd) }}
      />
      <GalleryClient initialProjects={projects} initialAvenues={avenues} />
    </>
  );
}
