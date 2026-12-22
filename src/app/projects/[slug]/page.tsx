// src/app/projects/[slug]/page.tsx
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPublishedProjectBySlug, getPublishedProjects } from '@/lib/cmsStore';
import ProjectDetailClient from '@/components/projects/ProjectDetailClient';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const project = await getPublishedProjectBySlug(params.slug);
  if (!project) {
    return { title: 'Project Not Found — RCTE' };
  }
  return {
    title: `${project.title} — Rotaract Club of Thane East`,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const allProjects = await getPublishedProjects();
  const index = allProjects.findIndex((p) => p.slug === params.slug);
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

  return (
    <ProjectDetailClient
      project={project}
      relatedProjects={relatedProjects}
      prevProject={prevProject}
      nextProject={nextProject}
    />
  );
}
