// src/app/projects/page.tsx
import { getPublicAvenues, getPublishedProjects } from '@/lib/cmsStore';
import ProjectsClient from '@/components/projects/ProjectsClient';

export const dynamic = 'force-dynamic';

export default async function ProjectsPage() {
  const [projects, avenues] = await Promise.all([
    getPublishedProjects(),
    getPublicAvenues(),
  ]);
  return <ProjectsClient initialProjects={projects} initialAvenues={avenues} />;
}
