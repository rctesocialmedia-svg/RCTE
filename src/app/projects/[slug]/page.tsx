// src/app/projects/[slug]/page.tsx
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getProjectBySlug, getRelatedProjects, projectsData } from '@/data/projectsData';
import ProjectDetailClient from '@/components/projects/ProjectDetailClient';

export function generateStaticParams() {
  return projectsData.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = getProjectBySlug(params.slug);
  if (!project) {
    return { title: 'Project Not Found — RCTE' };
  }
  return {
    title: `${project.title} — Rotaract Club of Thane East`,
    description: project.shortDescription,
  };
}

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const index = projectsData.findIndex((p) => p.slug === params.slug);
  if (index === -1) {
    notFound();
  }

  const project = projectsData[index];
  const prevProject = projectsData[(index - 1 + projectsData.length) % projectsData.length];
  const nextProject = projectsData[(index + 1) % projectsData.length];
  const relatedProjects = getRelatedProjects(project, 3);

  return (
    <ProjectDetailClient
      project={project}
      relatedProjects={relatedProjects}
      prevProject={prevProject}
      nextProject={nextProject}
    />
  );
}
