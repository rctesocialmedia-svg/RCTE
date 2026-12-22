// src/app/sitemap.ts
import type { MetadataRoute } from 'next';
import { getPublishedProjects } from '@/lib/cmsStore';
import { SITE_URL } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
    priority: number;
  }> = [
    { path: '/', changeFrequency: 'weekly', priority: 1.0 },
    { path: '/about', changeFrequency: 'monthly', priority: 0.85 },
    { path: '/team', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/projects', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/events', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/gallery', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/contact', changeFrequency: 'monthly', priority: 0.7 },
    { path: '/join', changeFrequency: 'monthly', priority: 0.85 },
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE_URL}${route.path === '/' ? '' : route.path}`,
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const publishedProjects = await getPublishedProjects().catch(() => []);
  const projectEntries: MetadataRoute.Sitemap = publishedProjects.map((project) => ({
    url: `${SITE_URL}/projects/${project.slug}`,
    lastModified: project.updatedAt ? new Date(project.updatedAt) : new Date(),
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  return [...staticEntries, ...projectEntries];
}
