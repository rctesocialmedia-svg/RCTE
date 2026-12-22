// src/app/admin/projects/[id]/page.tsx
"use client";
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import AdminShell from '@/components/admin/AdminShell';
import ProjectEditor from '@/components/admin/ProjectEditor';
import type { CmsProject } from '@/lib/cmsTypes';

export default function AdminEditProjectPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id;
  const [project, setProject] = useState<CmsProject | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    fetch(`/api/admin/projects/${id}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        setProject(data?.project ?? null);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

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
