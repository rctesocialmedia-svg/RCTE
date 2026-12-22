// src/app/projects/page.tsx
import type { Metadata } from 'next';
import { getPublicAvenues, getPublishedProjects } from '@/lib/cmsStore';
import { breadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import ProjectsClient from '@/components/projects/ProjectsClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = buildPageMetadata({
  title: 'Projects & Community Initiatives',
  description:
    'Explore projects led by Rotaract Club of Thane East (RCTE) across Community Service, Club Service, Sports, International Service, PRM, and Youth Empowerment.',
  path: '/projects',
  keywords: ['RCTE projects', 'Community service projects in Thane', 'Rotaract initiatives'],
});

export default async function ProjectsPage() {
  const [projects, avenues] = await Promise.all([
    getPublishedProjects(),
    getPublicAvenues(),
  ]);

  const crumbsLd = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/projects' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbsLd) }}
      />
      <ProjectsClient initialProjects={projects} initialAvenues={avenues} />
    </>
  );
}
