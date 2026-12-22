// src/app/admin/projects/page.tsx
"use client";
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Edit3, ExternalLink, PlusCircle, Search, Trash2 } from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import type { CmsProject } from '@/lib/cmsTypes';

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<CmsProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'pending_approval' | 'draft' | 'rejected'>('all');
  const [errorMsg, setErrorMsg] = useState('');
  const [currentAdmin, setCurrentAdmin] = useState<{ id: string; role: string } | null>(null);

  const loadProjects = async () => {
    setLoading(true);
    const [projRes, authRes] = await Promise.all([
      fetch('/api/admin/projects'),
      fetch('/api/admin/login'),
    ]);
    if (projRes.ok) {
      const data = await projRes.json();
      setProjects(data.projects ?? []);
    }
    if (authRes.ok) {
      const authData = await authRes.json();
      if (authData?.admin) setCurrentAdmin(authData.admin);
    }
    setLoading(false);
  };

  const isFullAdmin =
    currentAdmin?.role === 'PRESIDENT' || currentAdmin?.role === 'SECRETARY';

  useEffect(() => {
    loadProjects();
  }, []);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      if (statusFilter !== 'all' && p.status !== statusFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.date.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [projects, search, statusFilter]);

  const toggleStatus = async (project: CmsProject) => {
    setErrorMsg('');
    const nextStatus = project.status === 'published' ? 'draft' : 'published';
    const res = await fetch(`/api/admin/projects/${project.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: nextStatus }),
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      setErrorMsg(body?.error || 'Could not update project status.');
      return;
    }
    setProjects((prev) =>
      prev.map((p) => (p.id === project.id ? { ...p, status: nextStatus } : p))
    );
  };

  const toggleHomepage = async (project: CmsProject) => {
    setErrorMsg('');
    const nextShow = !project.showOnHomepage;
    const res = await fetch(`/api/admin/projects/${project.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ showOnHomepage: nextShow }),
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      setErrorMsg(body?.error || 'Could not update homepage visibility.');
      return;
    }
    setProjects((prev) =>
      prev.map((p) => (p.id === project.id ? { ...p, showOnHomepage: nextShow } : p))
    );
  };

  const handleDelete = async (project: CmsProject) => {
    if (!window.confirm(`Delete "${project.title}" permanently? This cannot be undone.`)) return;
    setErrorMsg('');
    const res = await fetch(`/api/admin/projects/${project.id}`, { method: 'DELETE' });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      setErrorMsg(body?.error || 'Failed to delete project.');
      return;
    }
    setProjects((prev) => prev.filter((p) => p.id !== project.id));
  };

  return (
    <AdminShell
      title="All Projects"
      subtitle="Create, edit, publish, or archive RCTE projects."
      actions={
        <Link
          href="/admin/projects/new"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all hover:brightness-110"
          style={{ backgroundColor: 'var(--color-cta-accent)', color: '#080D10' }}
        >
          <PlusCircle size={16} /> Add New Project
        </Link>
      }
    >
      {errorMsg && (
        <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {errorMsg}
        </div>
      )}

      {/* Search & Status Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-secondaryText" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title, category, or date..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-subtle bg-cardSurface text-sm text-primaryText focus:outline-none focus:border-primaryAccent"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { key: 'all', label: 'All' },
              { key: 'published', label: 'Published' },
              { key: 'pending_approval', label: 'Pending Approval' },
              { key: 'draft', label: 'Draft' },
              { key: 'rejected', label: 'Rejected' },
            ] as const
          ).map((st) => (
            <button
              key={st.key}
              type="button"
              onClick={() => setStatusFilter(st.key)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider border transition-colors ${
                statusFilter === st.key
                  ? 'border-transparent'
                  : 'border-subtle bg-cardSurface text-secondaryText hover:text-primaryText'
              }`}
              style={
                statusFilter === st.key
                  ? { backgroundColor: 'var(--color-cta-accent)', color: '#080D10' }
                  : undefined
              }
            >
              {st.label}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Table */}
      <div className="rounded-2xl border border-subtle bg-cardSurface overflow-hidden">
        {loading ? (
          <div className="p-8 text-sm text-secondaryText">Loading projects...</div>
        ) : filtered.length === 0 ? (
          <div className="p-8 text-sm text-secondaryText">No projects match your filter.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-subtle text-[11px] uppercase tracking-[0.12em] text-secondaryText">
                  <th className="py-3.5 px-4">Project</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Photos</th>
                  <th className="py-3.5 px-4">Homepage</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-subtle text-sm">
                {filtered.map((p) => (
                  <tr key={p.id} className="hover:bg-secondarySurface/25 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="relative w-14 h-10 rounded-lg overflow-hidden bg-secondarySurface shrink-0">
                          <Image
                            src={p.coverImage}
                            alt={p.title}
                            fill
                            sizes="56px"
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <Link
                            href={`/admin/projects/${p.id}`}
                            className="font-semibold text-primaryText hover:text-primaryAccent"
                          >
                            {p.title}
                          </Link>
                          <p className="text-xs text-secondaryText">{p.date}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-secondaryText">{p.category}</td>
                    <td className="py-3.5 px-4 text-secondaryText">{p.galleryImages.length}</td>
                    <td className="py-3.5 px-4">
                      {isFullAdmin ? (
                        <button
                          type="button"
                          onClick={() => toggleHomepage(p)}
                          title="Toggle visibility in Homepage 'Initiatives on the ground'"
                          className={`text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full border transition-colors ${
                            p.showOnHomepage
                              ? 'border-primaryAccent/40 bg-primaryAccent/10 text-primaryAccent'
                              : 'border-subtle text-secondaryText hover:text-primaryText'
                          }`}
                        >
                          {p.showOnHomepage ? 'Shown' : 'Hidden'}
                        </button>
                      ) : (
                        <span className="text-xs text-secondaryText">
                          {p.showOnHomepage ? 'Shown' : '—'}
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      {isFullAdmin ? (
                        <button
                          type="button"
                          onClick={() => toggleStatus(p)}
                          title="Click to toggle Published / Draft"
                          className={`text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full border transition-colors ${
                            p.status === 'published'
                              ? 'border-primaryAccent/40 bg-primaryAccent/10 text-primaryAccent'
                              : p.status === 'pending_approval'
                                ? 'border-amber-500/40 bg-amber-500/10 text-amber-400'
                                : p.status === 'rejected'
                                  ? 'border-red-500/40 bg-red-500/10 text-red-400'
                                  : 'border-subtle text-secondaryText hover:text-primaryText'
                          }`}
                        >
                          {p.status.replace('_', ' ')}
                        </button>
                      ) : (
                        <span
                          className={`inline-block text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full border ${
                            p.status === 'published'
                              ? 'border-primaryAccent/40 bg-primaryAccent/10 text-primaryAccent'
                              : p.status === 'pending_approval'
                                ? 'border-amber-500/40 bg-amber-500/10 text-amber-400'
                                : p.status === 'rejected'
                                  ? 'border-red-500/40 bg-red-500/10 text-red-400'
                                  : 'border-subtle text-secondaryText'
                          }`}
                        >
                          {p.status.replace('_', ' ')}
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center justify-end gap-2">
                        {p.status === 'published' && (
                          <Link
                            href={`/projects/${p.slug}`}
                            target="_blank"
                            title="Preview live page"
                            className="p-2 rounded-lg border border-subtle text-secondaryText hover:text-primaryAccent"
                          >
                            <ExternalLink size={14} />
                          </Link>
                        )}
                        {(isFullAdmin || p.createdByAdminId === currentAdmin?.id) && (
                          <Link
                            href={`/admin/projects/${p.id}`}
                            title="Edit project"
                            className="p-2 rounded-lg border border-subtle text-secondaryText hover:text-primaryAccent"
                          >
                            <Edit3 size={14} />
                          </Link>
                        )}
                        {(isFullAdmin ||
                          (p.createdByAdminId === currentAdmin?.id && p.status !== 'published')) && (
                          <button
                            type="button"
                            onClick={() => handleDelete(p)}
                            title="Delete project"
                            className="p-2 rounded-lg border border-subtle text-red-400 hover:bg-red-500/10"
                          >
                            <Trash2 size={14} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminShell>
  );
}
