// src/app/admin/media/page.tsx
"use client";
import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { Search, Trash2, Upload, Copy, Check } from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import type { CmsMedia } from '@/lib/cmsTypes';

type MediaWithUsage = CmsMedia & {
  usedByProjects: Array<{ id: string; title: string; status: string }>;
};

export default function AdminMediaPage() {
  const [media, setMedia] = useState<MediaWithUsage[]>([]);
  const [search, setSearch] = useState('');
  const [uploading, setUploading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const loadMedia = async () => {
    const res = await fetch('/api/admin/media');
    if (res.ok) {
      const data = await res.json();
      setMedia(data.media ?? []);
    }
  };

  useEffect(() => {
    loadMedia();
  }, []);

  const filtered = useMemo(() => {
    if (!search.trim()) return media;
    const q = search.toLowerCase();
    return media.filter(
      (m) =>
        m.filename.toLowerCase().includes(q) ||
        (m.associatedProject || '').toLowerCase().includes(q) ||
        m.usedByProjects.some((u) => u.title.toLowerCase().includes(q))
    );
  }, [media, search]);

  const handleUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    setErrorMsg('');
    try {
      const fd = new FormData();
      Array.from(files).forEach((f) => fd.append('files', f));
      const res = await fetch('/api/admin/media', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data?.error || 'Upload failed.');
        return;
      }
      await loadMedia();
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (item: MediaWithUsage) => {
    setErrorMsg('');
    const res = await fetch(`/api/admin/media/${item.id}`, { method: 'DELETE' });
    const data = await res.json().catch(() => ({}));

    if (res.status === 409 && data?.requiresConfirmation) {
      const ok = window.confirm(
        `${data.error}\n\nAre you sure you want to delete this image anyway?`
      );
      if (!ok) return;
      const forceRes = await fetch(`/api/admin/media/${item.id}?force=true`, {
        method: 'DELETE',
      });
      if (forceRes.ok) {
        setMedia((prev) => prev.filter((m) => m.id !== item.id));
      }
      return;
    }

    if (!res.ok) {
      setErrorMsg(data?.error || 'Delete failed.');
      return;
    }
    setMedia((prev) => prev.filter((m) => m.id !== item.id));
  };

  const copyUrl = (item: MediaWithUsage) => {
    navigator.clipboard.writeText(item.url);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <AdminShell
      title="Media Library"
      subtitle="Browse, search, upload, and safely manage project photographs and event posters."
      actions={
        <label
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold cursor-pointer transition-all hover:brightness-110"
          style={{ backgroundColor: 'var(--color-cta-accent)', color: '#080D10' }}
        >
          <Upload size={16} />
          {uploading ? 'Uploading...' : 'Upload Images'}
          <input
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp,image/avif"
            className="hidden"
            onChange={(e) => handleUpload(e.target.files)}
          />
        </label>
      }
    >
      {errorMsg && (
        <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {errorMsg}
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-secondaryText" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by filename or associated project..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-subtle bg-cardSurface text-sm text-primaryText focus:outline-none focus:border-primaryAccent"
          />
        </div>
        <span className="text-xs font-medium text-secondaryText">{filtered.length} Assets</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-subtle bg-cardSurface overflow-hidden flex flex-col"
          >
            <div className="relative aspect-[4/3] bg-secondarySurface">
              <Image
                src={item.url}
                alt={item.filename}
                fill
                sizes="340px"
                className="object-cover"
              />
            </div>

            <div className="p-4 flex-1 flex flex-col justify-between gap-3">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-primaryText truncate">{item.filename}</p>
                {item.usedByProjects.length > 0 ? (
                  <div className="flex flex-wrap gap-1">
                    {item.usedByProjects.map((u) => (
                      <span
                        key={`${item.id}-${u.id}`}
                        className="text-[10px] px-2 py-0.5 rounded-full border border-primaryAccent/30 bg-primaryAccent/10 text-primaryAccent"
                      >
                        {u.title}
                      </span>
                    ))}
                  </div>
                ) : (
                  <span className="text-[10px] text-secondaryText">Unused media</span>
                )}
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-subtle">
                <button
                  type="button"
                  onClick={() => copyUrl(item)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-secondaryText hover:text-primaryAccent"
                >
                  {copiedId === item.id ? <Check size={13} /> : <Copy size={13} />}
                  {copiedId === item.id ? 'Copied' : 'Copy URL'}
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-red-400 hover:text-red-300"
                >
                  <Trash2 size={13} /> Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </AdminShell>
  );
}
