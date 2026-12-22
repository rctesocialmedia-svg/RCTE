// src/app/admin/projects/new/page.tsx
"use client";
import AdminShell from '@/components/admin/AdminShell';
import ProjectEditor from '@/components/admin/ProjectEditor';

export default function AdminNewProjectPage() {
  return (
    <AdminShell
      title="Add New Project"
      subtitle="Create a new project, upload photographs, and publish or save as a draft."
    >
      <ProjectEditor />
    </AdminShell>
  );
}
