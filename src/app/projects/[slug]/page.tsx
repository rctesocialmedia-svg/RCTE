// src/app/projects/[slug]/page.tsx
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPublishedProjectBySlug, getPublishedProjects } from '@/lib/cmsStore';
import { breadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import ProjectDetailClient from '@/components/projects/ProjectDetailClient';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getPublishedProjectBySlug(slug);
  if (!project) {
    return buildPageMetadata({
      title: 'Project Not Found',
      description: 'The requested Rotaract Club of Thane East project could not be found.',
      path: `/projects/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: `${project.title} — ${project.category}`,
    description: project.shortDescription,
    path: `/projects/${project.slug}`,
    image: project.coverImage,
    keywords: [project.title, project.category, project.year, project.location || 'Thane'],
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const allProjects = await getPublishedProjects();
  const index = allProjects.findIndex((p) => p.slug === slug);
  if (index === -1) {
    notFound();
  }

  const project = allProjects[index];
  const prevProject = allProjects[(index - 1 + allProjects.length) % allProjects.length];
  const nextProject = allProjects[(index + 1) % allProjects.length];

  const sameCategory = allProjects.filter(
    (p) => p.slug !== project.slug && p.category === project.category
  );
  const others = allProjects.filter(
    (p) => p.slug !== project.slug && p.category !== project.category
  );
  const relatedProjects = [...sameCategory, ...others].slice(0, 3);

  const crumbsLd = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/projects' },
    { name: project.title, path: `/projects/${project.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbsLd) }}
      />
      <ProjectDetailClient
        project={project}
        relatedProjects={relatedProjects}
        prevProject={prevProject}
        nextProject={nextProject}
      />
    </>
  );
}
