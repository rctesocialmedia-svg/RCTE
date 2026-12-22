// src/components/admin/ProjectEditor.tsx
"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Check,
  GripVertical,
  ImagePlus,
  Images,
  Star,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import type {
  AdminRole,
  CmsAvenue,
  CmsGalleryPhoto,
  CmsMedia,
  CmsProject,
  ProjectMode,
  ProjectStatus,
} from '@/lib/cmsTypes';

const MODES: ProjectMode[] = ['On Ground', 'Online', 'Hybrid'];

export default function ProjectEditor({
  initialProject,
}: {
  initialProject?: CmsProject;
}) {
  const router = useRouter();
  const isEditing = Boolean(initialProject);

  const [title, setTitle] = useState(initialProject?.title ?? '');
  const [avenueId, setAvenueId] = useState(initialProject?.avenueId ?? '');
  const [category, setCategory] = useState(initialProject?.category ?? 'Community Service');
  const [avenues, setAvenues] = useState<CmsAvenue[]>([]);
  const [avenuesLoading, setAvenuesLoading] = useState(true);
  const [date, setDate] = useState(initialProject?.date ?? '');
  const [year, setYear] = useState(initialProject?.year ?? 'RY 2026–27');
  const [location, setLocation] = useState(initialProject?.location ?? '');
  const [mode, setMode] = useState<ProjectMode>(initialProject?.mode ?? 'On Ground');
  const [organisingTeam, setOrganisingTeam] = useState(initialProject?.organisingTeam ?? '');
  const [shortDescription, setShortDescription] = useState(
    initialProject?.shortDescription ?? ''
  );
  const [fullDescription, setFullDescription] = useState(
    initialProject?.fullDescription ?? ''
  );
  const [objective, setObjective] = useState(initialProject?.objective ?? '');
  const [outcomes, setOutcomes] = useState(initialProject?.outcomes ?? '');
  const [featured, setFeatured] = useState(initialProject?.featured ?? false);
  const [showOnHomepage, setShowOnHomepage] = useState(initialProject?.showOnHomepage ?? false);
  const [galleryImages, setGalleryImages] = useState<CmsGalleryPhoto[]>(
    initialProject?.galleryImages ?? []
  );
  const [coverImage, setCoverImage] = useState(initialProject?.coverImage ?? '');

  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [mediaPickerOpen, setMediaPickerOpen] = useState(false);
  const [libraryMedia, setLibraryMedia] = useState<CmsMedia[]>([]);
  const [currentAdmin, setCurrentAdmin] = useState<{
    id: string;
    role: AdminRole;
    assignedAvenueIds: string[];
  } | null>(null);
  const [approvalNote, setApprovalNote] = useState(initialProject?.approvalNote ?? '');
  const [rejectMode, setRejectMode] = useState(false);

  const isFullAdmin =
    currentAdmin === null ||
    currentAdmin.role === 'PRESIDENT' ||
    currentAdmin.role === 'SECRETARY';
  const isOwner =
    !isEditing ||
    !initialProject?.createdByAdminId ||
    initialProject.createdByAdminId === currentAdmin?.id;
  const canEdit = isFullAdmin || isOwner;

  useEffect(() => {
    let active = true;
    Promise.all([
      fetch('/api/admin/avenues').then((res) => (res.ok ? res.json() : null)),
      fetch('/api/admin/login').then((res) => (res.ok ? res.json() : null)),
    ])
      .then(([aveData, authData]) => {
        if (!active) return;
        const adminObj = authData?.admin
          ? {
              id: String(authData.admin.id),
              role: authData.admin.role as AdminRole,
              assignedAvenueIds: Array.isArray(authData.admin.assignedAvenueIds)
                ? (authData.admin.assignedAvenueIds as string[])
                : [],
            }
          : null;
        if (adminObj) setCurrentAdmin(adminObj);

        if (Array.isArray(aveData?.avenues)) {
          const list = aveData.avenues as CmsAvenue[];
          setAvenues(list);

          if (initialProject?.avenueId) {
            const matched = list.find((a) => a.id === initialProject.avenueId);
            if (matched) {
              setAvenueId(matched.id);
              setCategory(matched.name);
            }
          } else if (initialProject?.category) {
            const matched = list.find(
              (a) => a.name.toLowerCase() === initialProject.category.toLowerCase()
            );
            if (matched) {
              setAvenueId(matched.id);
              setCategory(matched.name);
            }
          } else {
            const isFull =
              !adminObj ||
              adminObj.role === 'PRESIDENT' ||
              adminObj.role === 'SECRETARY';
            const allowedSet = new Set(adminObj?.assignedAvenueIds ?? []);
            const firstActive =
              list.find((a) => a.isActive && (isFull || allowedSet.has(a.id))) ??
              list.find((a) => a.isActive) ??
              list[0];
            if (firstActive) {
              setAvenueId(firstActive.id);
              setCategory(firstActive.name);
            }
          }
        }
      })
      .finally(() => {
        if (active) setAvenuesLoading(false);
      });
    return () => {
      active = false;
    };
  }, [initialProject?.avenueId, initialProject?.category]);

  useEffect(() => {
    if (!coverImage && galleryImages.length > 0) {
      setCoverImage(galleryImages[0].url);
    }
  }, [coverImage, galleryImages]);

  const handleUploadFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setUploading(true);
    setErrorMsg('');

    try {
      const fd = new FormData();
      if (title.trim()) fd.append('associatedProject', title.trim());
      Array.from(fileList).forEach((file) => fd.append('files', file));

      const res = await fetch('/api/admin/media', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data?.error || 'Image upload failed.');
        return;
      }

      const newPhotos: CmsGalleryPhoto[] = (data.uploaded as CmsMedia[]).map((m) => ({
        id: m.id,
        url: m.url,
        mediaId: m.id,
      }));

      setGalleryImages((prev) => [...prev, ...newPhotos]);
      if (!coverImage && newPhotos[0]) {
        setCoverImage(newPhotos[0].url);
      }
    } catch {
      setErrorMsg('Network error while uploading images.');
    } finally {
      setUploading(false);
    }
  };

  const openMediaPicker = async () => {
    setMediaPickerOpen(true);
    const res = await fetch('/api/admin/media');
    if (res.ok) {
      const data = await res.json();
      setLibraryMedia(data.media ?? []);
    }
  };

  const addFromLibrary = (item: CmsMedia) => {
    if (galleryImages.some((g) => g.url === item.url)) return;
    const next: CmsGalleryPhoto = { id: item.id, url: item.url, mediaId: item.id };
    setGalleryImages((prev) => [...prev, next]);
    if (!coverImage) setCoverImage(item.url);
  };

  const removePhoto = (photoId: string) => {
    setGalleryImages((prev) => {
      const filtered = prev.filter((p) => p.id !== photoId);
      const removed = prev.find((p) => p.id === photoId);
      if (removed && removed.url === coverImage) {
        setCoverImage(filtered[0]?.url || '');
      }
      return filtered;
    });
  };

  const updateCaption = (photoId: string, caption: string) => {
    setGalleryImages((prev) =>
      prev.map((p) => (p.id === photoId ? { ...p, caption } : p))
    );
  };

  const handleDropReorder = (targetIdx: number) => {
    if (dragIndex === null || dragIndex === targetIdx) return;
    setGalleryImages((prev) => {
      const copy = [...prev];
      const [moved] = copy.splice(dragIndex, 1);
      copy.splice(targetIdx, 0, moved);
      return copy;
    });
    setDragIndex(null);
  };

  const handleSave = async (targetStatus: ProjectStatus) => {
    if (saving) return;
    setErrorMsg('');
    setSuccessMsg('');

    if (title.trim().length < 2 || shortDescription.trim().length < 5 || !coverImage) {
      setErrorMsg('Please fill in the title, short description, and select/upload a cover image.');
      return;
    }

    setSaving(true);
    try {
      const payload = {
        title: title.trim(),
        avenueId: avenueId || undefined,
        category,
        date: date.trim() || 'RY 2026–27',
        year: year.trim() || 'RY 2026–27',
        location: location.trim() || undefined,
        mode,
        organisingTeam: organisingTeam.trim() || undefined,
        shortDescription: shortDescription.trim(),
        fullDescription: fullDescription.trim() || shortDescription.trim(),
        objective: objective.trim() || undefined,
        outcomes: outcomes.trim() || undefined,
        featured: isFullAdmin ? featured : false,
        showOnHomepage: isFullAdmin ? showOnHomepage : false,
        status: targetStatus,
        approvalNote:
          isFullAdmin && targetStatus === 'rejected'
            ? approvalNote.trim() || 'Needs revision before publishing.'
            : undefined,
        coverImage,
        galleryImages,
      };

      const url = isEditing
        ? `/api/admin/projects/${initialProject!.id}`
        : '/api/admin/projects';
      const method = isEditing ? 'PATCH' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data?.error || 'Could not save project.');
        return;
      }

      setSuccessMsg(
        targetStatus === 'published'
          ? 'Project published and live on the website.'
          : targetStatus === 'pending_approval'
            ? 'Project submitted for President / Secretary approval.'
            : targetStatus === 'rejected'
              ? 'Project marked as needs revision.'
              : 'Draft saved securely.'
      );
      setRejectMode(false);
      if (!isEditing && data.project?.id) {
        router.replace(`/admin/projects/${data.project.id}`);
      } else {
        router.refresh();
      }
    } catch {
      setErrorMsg('Network error while saving project.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/admin/projects"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-secondaryText hover:text-primaryAccent"
        >
          <ArrowLeft size={14} /> Back to All Projects
        </Link>

        {isEditing && initialProject?.status === 'published' && (
          <Link
            href={`/projects/${initialProject.slug}`}
            target="_blank"
            className="text-xs font-semibold text-primaryAccent hover:underline underline-offset-4"
          >
            Preview Live Page →
          </Link>
        )}
      </div>

      {errorMsg && (
        <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {errorMsg}
        </div>
      )}
      {successMsg && (
        <div className="rounded-xl border border-primaryAccent/40 bg-primaryAccent/10 px-4 py-3 text-sm text-primaryAccent">
          {successMsg}
        </div>
      )}

      {/* Project Core Fields */}
      <div className="rounded-2xl border border-subtle bg-cardSurface p-6 sm:p-8 space-y-6">
        <h2 className="font-bold text-xl text-primaryText">Project Details</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-secondaryText">
              Project Title *
            </label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Project Hope on Streets"
              className="w-full px-4 py-2.5 rounded-xl border border-subtle bg-primaryCanvas text-primaryText focus:outline-none focus:border-primaryAccent"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-secondaryText">
                Avenue / Category *
              </label>
              <Link
                href="/admin/avenues"
                className="text-[11px] font-semibold text-primaryAccent hover:underline"
              >
                Manage Avenues →
              </Link>
            </div>
            <select
              value={avenueId || category}
              disabled={avenuesLoading}
              onChange={(e) => {
                const selectedId = e.target.value;
                const matched = avenues.find((a) => a.id === selectedId);
                if (matched) {
                  setAvenueId(matched.id);
                  setCategory(matched.name);
                } else {
                  setAvenueId('');
                  setCategory(selectedId);
                }
              }}
              className="w-full px-4 py-2.5 rounded-xl border border-subtle bg-primaryCanvas text-primaryText focus:outline-none focus:border-primaryAccent"
            >
              {avenuesLoading && <option value={category}>Loading avenues...</option>}
              {!avenuesLoading &&
                avenues
                  .filter((a) => {
                    const allowedForRole =
                      isFullAdmin ||
                      (currentAdmin?.assignedAvenueIds ?? []).includes(a.id);
                    const matchesCurrent =
                      isEditing &&
                      (a.id === avenueId ||
                        a.name.toLowerCase() === category.toLowerCase());
                    return (a.isActive && allowedForRole) || matchesCurrent;
                  })
                  .map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.name}
                      {!a.isActive ? ' (Inactive)' : ''}
                    </option>
                  ))}
              {!avenuesLoading &&
                category &&
                !avenues.some(
                  (a) => a.id === avenueId || a.name.toLowerCase() === category.toLowerCase()
                ) && <option value={category}>{category}</option>}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-secondaryText">
              Project Date
            </label>
            <input
              value={date}
              onChange={(e) => setDate(e.target.value)}
              placeholder="e.g. Nov 2026"
              className="w-full px-4 py-2.5 rounded-xl border border-subtle bg-primaryCanvas text-primaryText focus:outline-none focus:border-primaryAccent"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-secondaryText">
              Rotary Year
            </label>
            <input
              value={year}
              onChange={(e) => setYear(e.target.value)}
              placeholder="RY 2026–27"
              className="w-full px-4 py-2.5 rounded-xl border border-subtle bg-primaryCanvas text-primaryText focus:outline-none focus:border-primaryAccent"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-secondaryText">
              Venue / Location
            </label>
            <input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g. Thane East"
              className="w-full px-4 py-2.5 rounded-xl border border-subtle bg-primaryCanvas text-primaryText focus:outline-none focus:border-primaryAccent"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-secondaryText">
              Mode
            </label>
            <select
              value={mode}
              onChange={(e) => setMode(e.target.value as ProjectMode)}
              className="w-full px-4 py-2.5 rounded-xl border border-subtle bg-primaryCanvas text-primaryText focus:outline-none focus:border-primaryAccent"
            >
              {MODES.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-secondaryText">
            Short Description *
          </label>
          <textarea
            rows={2}
            value={shortDescription}
            onChange={(e) => setShortDescription(e.target.value)}
            placeholder="Concise summary displayed on the Projects archive card..."
            className="w-full px-4 py-2.5 rounded-xl border border-subtle bg-primaryCanvas text-primaryText focus:outline-none focus:border-primaryAccent resize-none"
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-secondaryText">
            Full Project Description
          </label>
          <textarea
            rows={4}
            value={fullDescription}
            onChange={(e) => setFullDescription(e.target.value)}
            placeholder="Detailed overview shown on the individual project detail page..."
            className="w-full px-4 py-2.5 rounded-xl border border-subtle bg-primaryCanvas text-primaryText focus:outline-none focus:border-primaryAccent resize-y"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-secondaryText">
              Organising Team / Chairpersons
            </label>
            <input
              value={organisingTeam}
              onChange={(e) => setOrganisingTeam(e.target.value)}
              placeholder="Optional"
              className="w-full px-4 py-2.5 rounded-xl border border-subtle bg-primaryCanvas text-primaryText focus:outline-none focus:border-primaryAccent"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-secondaryText">
              Objective
            </label>
            <input
              value={objective}
              onChange={(e) => setObjective(e.target.value)}
              placeholder="Optional"
              className="w-full px-4 py-2.5 rounded-xl border border-subtle bg-primaryCanvas text-primaryText focus:outline-none focus:border-primaryAccent"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-secondaryText">
              Verified Outcomes
            </label>
            <input
              value={outcomes}
              onChange={(e) => setOutcomes(e.target.value)}
              placeholder="Optional"
              className="w-full px-4 py-2.5 rounded-xl border border-subtle bg-primaryCanvas text-primaryText focus:outline-none focus:border-primaryAccent"
            />
          </div>
        </div>

        {isFullAdmin && (
          <div className="flex flex-wrap gap-6 pt-1">
            <label className="inline-flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="w-4 h-4 rounded border-subtle accent-[#00F2FD]"
              />
              <span className="text-sm text-primaryText">
                Feature this project at the top of the Projects archive
              </span>
            </label>

            <label className="inline-flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={showOnHomepage}
                onChange={(e) => setShowOnHomepage(e.target.checked)}
                className="w-4 h-4 rounded border-subtle accent-[#00F2FD]"
              />
              <span className="text-sm text-primaryText">
                Show on Homepage (Initiatives on the ground)
              </span>
            </label>
          </div>
        )}
      </div>

      {/* Photo Management */}
      <div className="rounded-2xl border border-subtle bg-cardSurface p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-bold text-xl text-primaryText">Project Photographs</h2>
            <p className="text-xs text-secondaryText mt-1">
              Upload multiple images, drag cards to reorder, select a cover image, and add optional
              captions.
            </p>
          </div>
          <button
            type="button"
            onClick={openMediaPicker}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-subtle bg-secondarySurface text-xs font-semibold text-primaryText hover:border-primaryAccent hover:text-primaryAccent transition-colors"
          >
            <Images size={15} /> Choose from Media Library
          </button>
        </div>

        {/* Multi-file Drag & Drop Upload Zone */}
        <label
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            handleUploadFiles(e.dataTransfer.files);
          }}
          className="flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-subtle bg-primaryCanvas/60 p-8 text-center cursor-pointer hover:border-primaryAccent transition-colors"
        >
          <Upload size={24} className="text-primaryAccent" />
          <p className="text-sm font-semibold text-primaryText">
            {uploading ? 'Optimizing and uploading images...' : 'Drop project photos here or click to browse'}
          </p>
          <p className="text-xs text-secondaryText">
            Supports JPG, PNG, WebP, AVIF (max 10 MB each · automatically optimized)
          </p>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            multiple
            disabled={uploading}
            onChange={(e) => handleUploadFiles(e.target.files)}
            className="hidden"
          />
        </label>

        {/* Gallery Grid with Drag-and-Drop Reorder */}
        {galleryImages.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {galleryImages.map((photo, idx) => {
              const isCover = photo.url === coverImage;
              return (
                <div
                  key={photo.id}
                  draggable
                  onDragStart={() => setDragIndex(idx)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => handleDropReorder(idx)}
                  className={`rounded-2xl border overflow-hidden bg-primaryCanvas transition-colors ${
                    isCover ? 'border-primaryAccent' : 'border-subtle'
                  }`}
                >
                  <div className="relative aspect-[4/3] bg-secondarySurface">
                    <Image
                      src={photo.url}
                      alt={photo.caption || `Project photo ${idx + 1}`}
                      fill
                      sizes="320px"
                      className="object-cover"
                    />
                    <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                      <span
                        title="Drag to reorder"
                        className="w-7 h-7 rounded-lg bg-black/65 text-white flex items-center justify-center cursor-grab"
                      >
                        <GripVertical size={14} />
                      </span>
                      {isCover && (
                        <span className="px-2.5 py-1 rounded-full bg-primaryAccent text-[#080D10] text-[10px] font-bold uppercase tracking-wider">
                          Cover
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => removePhoto(photo.id)}
                      aria-label="Remove photo"
                      className="absolute top-2.5 right-2.5 w-7 h-7 rounded-lg bg-black/70 text-red-300 hover:text-red-200 flex items-center justify-center"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                  <div className="p-3 space-y-2.5">
                    <input
                      value={photo.caption ?? ''}
                      onChange={(e) => updateCaption(photo.id, e.target.value)}
                      placeholder="Optional photo caption..."
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-subtle bg-cardSurface text-primaryText focus:outline-none focus:border-primaryAccent"
                    />
                    <button
                      type="button"
                      onClick={() => setCoverImage(photo.url)}
                      disabled={isCover}
                      className={`w-full py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 border transition-colors ${
                        isCover
                          ? 'border-primaryAccent/40 bg-primaryAccent/10 text-primaryAccent cursor-default'
                          : 'border-subtle text-secondaryText hover:text-primaryText hover:border-primaryAccent/50'
                      }`}
                    >
                      <Star size={12} />
                      {isCover ? 'Selected as Cover' : 'Set as Cover Image'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Save / Publish Action Bar */}
      {isEditing && initialProject?.status === 'rejected' && initialProject.approvalNote && (
        <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-sm text-amber-300">
          <strong className="font-semibold">Reviewer Note:</strong> {initialProject.approvalNote}
        </div>
      )}

      {!canEdit && (
        <div className="rounded-xl border border-subtle bg-secondarySurface/50 px-4 py-3 text-sm text-secondaryText">
          You are viewing this project under your assigned avenue. Only the project creator, President, or Secretary can edit it.
        </div>
      )}

      {errorMsg && (
        <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-400">
          {errorMsg}
        </div>
      )}
      {successMsg && (
        <div className="rounded-xl border border-primaryAccent/40 bg-primaryAccent/10 px-4 py-3 text-sm text-primaryAccent">
          {successMsg}
        </div>
      )}

      {isFullAdmin && rejectMode && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/5 p-4 space-y-3">
          <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-red-300">
            Rejection / Revision Note
          </label>
          <textarea
            rows={2}
            value={approvalNote}
            onChange={(e) => setApprovalNote(e.target.value)}
            placeholder="Explain what needs to be updated before publishing..."
            className="w-full px-4 py-2.5 rounded-xl border border-subtle bg-primaryCanvas text-primaryText text-sm focus:outline-none focus:border-red-400"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setRejectMode(false)}
              className="px-4 py-2 rounded-full border border-subtle text-xs font-semibold text-secondaryText"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={() => handleSave('rejected')}
              className="px-5 py-2 rounded-full bg-red-500 text-white text-xs font-semibold hover:bg-red-600 disabled:opacity-50"
            >
              Confirm Reject
            </button>
          </div>
        </div>
      )}

      {canEdit && (
        <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
          <button
            type="button"
            disabled={saving || uploading}
            onClick={() => handleSave('draft')}
            className="px-6 py-3 rounded-full border border-subtle bg-cardSurface text-primaryText text-sm font-semibold hover:border-primaryAccent transition-colors disabled:opacity-50"
          >
            {saving ? 'Saving...' : 'Save as Draft'}
          </button>

          {!isFullAdmin && (
            <button
              type="button"
              disabled={saving || uploading}
              onClick={() => handleSave('pending_approval')}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-semibold transition-all hover:brightness-110 disabled:opacity-50"
              style={{ backgroundColor: 'var(--color-cta-accent)', color: '#080D10' }}
            >
              <Check size={16} />
              {saving ? 'Submitting...' : 'Submit for Approval'}
            </button>
          )}

          {isFullAdmin && (
            <>
              {isEditing && initialProject?.status === 'pending_approval' && !rejectMode && (
                <button
                  type="button"
                  disabled={saving || uploading}
                  onClick={() => setRejectMode(true)}
                  className="px-5 py-3 rounded-full border border-red-500/40 text-red-400 text-sm font-semibold hover:bg-red-500/10 transition-colors disabled:opacity-50"
                >
                  Reject
                </button>
              )}
              <button
                type="button"
                disabled={saving || uploading}
                onClick={() => handleSave('published')}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-semibold transition-all hover:brightness-110 disabled:opacity-50"
                style={{ backgroundColor: 'var(--color-cta-accent)', color: '#080D10' }}
              >
                <Check size={16} />
                {saving
                  ? 'Publishing...'
                  : initialProject?.status === 'pending_approval'
                    ? 'Approve & Publish'
                    : 'Publish Project'}
              </button>
            </>
          )}
        </div>
      )}

      {/* Media Library Picker Modal */}
      {mediaPickerOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setMediaPickerOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full max-h-[80vh] rounded-2xl border border-subtle bg-cardSurface p-6 flex flex-col gap-4 overflow-hidden"
          >
            <div className="flex items-center justify-between border-b border-subtle pb-3">
              <h3 className="font-bold text-lg text-primaryText">Reuse Media Library Image</h3>
              <button
                type="button"
                onClick={() => setMediaPickerOpen(false)}
                className="w-8 h-8 rounded-full border border-subtle flex items-center justify-center text-secondaryText hover:text-primaryText"
              >
                <X size={16} />
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 overflow-y-auto pr-1">
              {libraryMedia.map((m) => {
                const alreadyAdded = galleryImages.some((g) => g.url === m.url);
                return (
                  <button
                    key={m.id}
                    type="button"
                    disabled={alreadyAdded}
                    onClick={() => addFromLibrary(m)}
                    className={`group rounded-xl border overflow-hidden text-left transition-colors ${
                      alreadyAdded
                        ? 'border-primaryAccent opacity-60 cursor-default'
                        : 'border-subtle hover:border-primaryAccent'
                    }`}
                  >
                    <div className="relative aspect-[4/3] bg-secondarySurface">
                      <Image src={m.url} alt={m.filename} fill sizes="200px" className="object-cover" />
                    </div>
                    <div className="p-2 text-[11px] truncate text-secondaryText">
                      {alreadyAdded ? 'Added ✓' : m.filename}
                    </div>
                  </button>
                );
              })}
              {libraryMedia.length === 0 && (
                <div className="col-span-full py-10 text-center text-sm text-secondaryText flex flex-col items-center gap-2">
                  <ImagePlus size={22} />
                  No media items found.
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
