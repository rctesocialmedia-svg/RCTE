// src/app/admin/projects/[id]/page.tsx
"use client";
import { useEffect, useState } from 'react';
import AdminShell from '@/components/admin/AdminShell';
import ProjectEditor from '@/components/admin/ProjectEditor';
import type { CmsProject } from '@/lib/cmsTypes';

export default function AdminEditProjectPage({ params }: { params: { id: string } }) {
  const [project, setProject] = useState<CmsProject | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/admin/projects/${params.id}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        setProject(data?.project ?? null);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [params.id]);

  return (
    <AdminShell
      title={project ? `Edit: ${project.title}` : 'Edit Project'}
      subtitle="Update project information, manage gallery photos, or change publish status."
    >
      {loading ? (
        <p className="text-sm text-secondaryText">Loading project details...</p>
      ) : project ? (
        <ProjectEditor initialProject={project} />
      ) : (
        <p className="text-sm text-red-300">Project not found.</p>
      )}
    </AdminShell>
  );
}
