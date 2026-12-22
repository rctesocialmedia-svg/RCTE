// src/app/admin/dashboard/page.tsx
"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { PlusCircle, CalendarPlus, ArrowUpRight, AlertTriangle } from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import type { CmsProject } from '@/lib/cmsTypes';

type OverviewData = {
  counts: {
    publishedProjects: number;
    pendingApprovalProjects: number;
    draftProjects: number;
    rejectedProjects: number;
    totalProjects: number;
    upcomingEvents: number;
    totalMedia: number;
  };
  recentlyAdded: CmsProject[];
  recentlyUpdated: CmsProject[];
  storageMode: 'postgres' | 'local-file';
  blobConfigured: boolean;
};

export default function AdminDashboardPage() {
  const [data, setData] = useState<OverviewData | null>(null);
  const [role, setRole] = useState<string>('');

  useEffect(() => {
    fetch('/api/admin/overview')
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (json) setData(json);
      })
      .catch(() => undefined);
    fetch('/api/admin/login')
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (json?.admin?.role) setRole(json.admin.role);
      })
      .catch(() => undefined);
  }, []);

  const isFullAdmin = role === 'PRESIDENT' || role === 'SECRETARY';

  const stats = [
    { label: 'Published Projects', value: data?.counts.publishedProjects ?? '—' },
    { label: 'Pending Approval', value: data?.counts.pendingApprovalProjects ?? '—' },
    { label: 'Draft Projects', value: data?.counts.draftProjects ?? '—' },
    isFullAdmin
      ? { label: 'Upcoming Events', value: data?.counts.upcomingEvents ?? '—' }
      : { label: 'Media Assets', value: data?.counts.totalMedia ?? '—' },
  ];

  return (
    <AdminShell
      title="Dashboard"
      subtitle={
        isFullAdmin
          ? 'Overview of RCTE projects, approvals, upcoming events, and media assets.'
          : 'Your assigned avenue projects, drafts, and approval status.'
      }
      actions={
        <>
          <Link
            href="/admin/projects/new"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all hover:brightness-110"
            style={{ backgroundColor: 'var(--color-cta-accent)', color: '#080D10' }}
          >
            <PlusCircle size={16} /> Add Project
          </Link>
          {isFullAdmin && (
            <Link
              href="/admin/events"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-subtle bg-cardSurface text-sm font-semibold text-primaryText hover:border-primaryAccent transition-colors"
            >
              <CalendarPlus size={16} /> Add Upcoming Event
            </Link>
          )}
        </>
      }
    >
      {data && (data.storageMode !== 'postgres' || !data.blobConfigured) && (
        <div className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 flex items-start gap-3 text-sm text-amber-200">
          <AlertTriangle size={18} className="shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-semibold">Production Storage Configuration Check</p>
            <p className="text-xs opacity-90">
              {data.storageMode !== 'postgres' &&
                'DATABASE_URL is not set (currently using local dev storage). '}
              {!data.blobConfigured &&
                'BLOB_PUBLIC_READ_WRITE_TOKEN is not set (uploads currently save locally). '}
              Configure both in Vercel Environment Variables for cloud persistence.
            </p>
          </div>
        </div>
      )}

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-subtle bg-cardSurface p-6 space-y-2"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-secondaryText">
              {s.label}
            </span>
            <p className="font-extrabold text-4xl text-primaryText">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Recently Added & Recently Updated */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-subtle bg-cardSurface p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-subtle pb-3">
            <h2 className="font-bold text-lg text-primaryText">Recently Added Projects</h2>
            <Link href="/admin/projects" className="text-xs font-semibold text-primaryAccent">
              View All
            </Link>
          </div>
          <div className="divide-y divide-subtle">
            {(data?.recentlyAdded ?? []).map((p) => (
              <Link
                key={p.id}
                href={`/admin/projects/${p.id}`}
                className="py-3 flex items-center justify-between gap-3 group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="relative w-12 h-9 rounded-lg overflow-hidden bg-secondarySurface shrink-0">
                    <Image src={p.coverImage} alt={p.title} fill sizes="48px" className="object-cover" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-primaryText group-hover:text-primaryAccent truncate">
                      {p.title}
                    </p>
                    <p className="text-[11px] text-secondaryText">{p.category}</p>
                  </div>
                </div>
                <span
                  className={`text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full border shrink-0 ${
                    p.status === 'published'
                      ? 'border-primaryAccent/40 text-primaryAccent bg-primaryAccent/10'
                      : 'border-subtle text-secondaryText'
                  }`}
                >
                  {p.status}
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-subtle bg-cardSurface p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-subtle pb-3">
            <h2 className="font-bold text-lg text-primaryText">Recently Updated</h2>
            <Link href="/admin/projects" className="text-xs font-semibold text-primaryAccent">
              Manage
            </Link>
          </div>
          <div className="divide-y divide-subtle">
            {(data?.recentlyUpdated ?? []).map((p) => (
              <Link
                key={p.id}
                href={`/admin/projects/${p.id}`}
                className="py-3 flex items-center justify-between gap-3 group"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-primaryText group-hover:text-primaryAccent truncate">
                    {p.title}
                  </p>
                  <p className="text-[11px] text-secondaryText">
                    {p.galleryImages.length} photos · {p.date}
                  </p>
                </div>
                <ArrowUpRight size={15} className="text-secondaryText group-hover:text-primaryAccent shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
