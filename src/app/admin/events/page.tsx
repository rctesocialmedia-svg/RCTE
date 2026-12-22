// src/app/admin/events/page.tsx
"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { CalendarPlus, CheckCircle2, Edit3, FolderPlus, Trash2, Upload } from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import type { CmsEvent, CmsEventStatus, ProjectStatus } from '@/lib/cmsTypes';

const EVENT_CATEGORIES = ['Fellowship', 'Sports', 'Community Service', 'Meetings', 'Cultural'];

const EMPTY_FORM = {
  title: '',
  posterImage: '',
  shortDescription: '',
  fullDescription: '',
  eventDate: '',
  displayDate: '',
  startTime: '',
  endTime: '',
  venue: '',
  category: 'Fellowship',
  registrationLink: '',
  contactPerson: '',
  contactDetails: '',
  eventStatus: 'Upcoming' as CmsEventStatus,
  publishStatus: 'published' as ProjectStatus,
};

export default function AdminEventsPage() {
  const [events, setEvents] = useState<CmsEvent[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploadingPoster, setUploadingPoster] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [statusMsg, setStatusMsg] = useState('');

  const loadEvents = async () => {
    const res = await fetch('/api/admin/events');
    if (res.ok) {
      const data = await res.json();
      setEvents(data.events ?? []);
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  const startCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setShowForm(true);
    setErrorMsg('');
    setStatusMsg('');
  };

  const startEdit = (ev: CmsEvent) => {
    setEditingId(ev.id);
    setForm({
      title: ev.title,
      posterImage: ev.posterImage ?? '',
      shortDescription: ev.shortDescription,
      fullDescription: ev.fullDescription,
      eventDate: ev.eventDate,
      displayDate: ev.displayDate ?? '',
      startTime: ev.startTime ?? '',
      endTime: ev.endTime ?? '',
      venue: ev.venue ?? '',
      category: ev.category,
      registrationLink: ev.registrationLink ?? '',
      contactPerson: ev.contactPerson ?? '',
      contactDetails: ev.contactDetails ?? '',
      eventStatus: ev.eventStatus,
      publishStatus: ev.publishStatus,
    });
    setShowForm(true);
    setErrorMsg('');
    setStatusMsg('');
  };

  const handlePosterUpload = async (file: File | undefined) => {
    if (!file) return;
    setUploadingPoster(true);
    setErrorMsg('');
    try {
      const fd = new FormData();
      if (form.title) fd.append('associatedProject', `Event: ${form.title}`);
      fd.append('files', file);
      const res = await fetch('/api/admin/media', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data?.error || 'Poster upload failed.');
        return;
      }
      if (data.uploaded?.[0]?.url) {
        setForm((prev) => ({ ...prev, posterImage: data.uploaded[0].url }));
      }
    } finally {
      setUploadingPoster(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;
    setSaving(true);
    setErrorMsg('');
    setStatusMsg('');

    try {
      const url = editingId ? `/api/admin/events/${editingId}` : '/api/admin/events';
      const method = editingId ? 'PATCH' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data?.error || 'Failed to save event.');
        return;
      }
      setStatusMsg(editingId ? 'Event updated.' : 'Upcoming event created.');
      setShowForm(false);
      await loadEvents();
    } finally {
      setSaving(false);
    }
  };

  const markCompleted = async (ev: CmsEvent) => {
    const res = await fetch(`/api/admin/events/${ev.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ eventStatus: 'Completed' }),
    });
    if (res.ok) {
      await loadEvents();
      setStatusMsg(`Marked "${ev.title}" as Completed.`);
    }
  };

  const convertToProject = async (ev: CmsEvent) => {
    const res = await fetch(`/api/admin/events/${ev.id}`, { method: 'POST' });
    const data = await res.json();
    if (res.ok) {
      await loadEvents();
      setStatusMsg(`Created draft project "${data.project?.title}" from "${ev.title}".`);
    } else {
      setErrorMsg(data?.error || 'Could not convert event.');
    }
  };

  const handleDelete = async (ev: CmsEvent) => {
    if (!window.confirm(`Delete event "${ev.title}"?`)) return;
    const res = await fetch(`/api/admin/events/${ev.id}`, { method: 'DELETE' });
    if (res.ok) {
      setEvents((prev) => prev.filter((item) => item.id !== ev.id));
    }
  };

  return (
    <AdminShell
      requireFullAdmin
      title="Upcoming Events"
      subtitle="Manage upcoming initiatives, mark events completed, or convert them into project archive drafts."
      actions={
        <button
          type="button"
          onClick={startCreate}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all hover:brightness-110"
          style={{ backgroundColor: 'var(--color-cta-accent)', color: '#080D10' }}
        >
          <CalendarPlus size={16} /> Add Upcoming Event
        </button>
      }
    >
      {errorMsg && (
        <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {errorMsg}
        </div>
      )}
      {statusMsg && (
        <div className="rounded-xl border border-primaryAccent/40 bg-primaryAccent/10 px-4 py-3 text-sm text-primaryAccent">
          {statusMsg}
        </div>
      )}

      {showForm && (
        <form
          onSubmit={handleSave}
          className="rounded-2xl border border-subtle bg-cardSurface p-6 sm:p-8 space-y-5"
        >
          <div className="flex items-center justify-between border-b border-subtle pb-3">
            <h2 className="font-bold text-xl text-primaryText">
              {editingId ? 'Edit Event' : 'New Upcoming Event'}
            </h2>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="text-xs font-semibold text-secondaryText hover:text-primaryText"
            >
              Cancel
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Event / Project Title *"
              className="px-4 py-2.5 rounded-xl border border-subtle bg-primaryCanvas text-primaryText"
            />
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="px-4 py-2.5 rounded-xl border border-subtle bg-primaryCanvas text-primaryText"
            >
              {EVENT_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <input
              required
              type="date"
              value={form.eventDate}
              onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
              className="px-4 py-2.5 rounded-xl border border-subtle bg-primaryCanvas text-primaryText"
            />
            <input
              value={form.displayDate}
              onChange={(e) => setForm({ ...form, displayDate: e.target.value })}
              placeholder="Display date (e.g. 3 / 17 January 2027)"
              className="px-4 py-2.5 rounded-xl border border-subtle bg-primaryCanvas text-primaryText"
            />
            <input
              value={form.startTime}
              onChange={(e) => setForm({ ...form, startTime: e.target.value })}
              placeholder="Start time (e.g. 6:00 PM)"
              className="px-4 py-2.5 rounded-xl border border-subtle bg-primaryCanvas text-primaryText"
            />
            <input
              value={form.endTime}
              onChange={(e) => setForm({ ...form, endTime: e.target.value })}
              placeholder="End time (e.g. 9:00 PM)"
              className="px-4 py-2.5 rounded-xl border border-subtle bg-primaryCanvas text-primaryText"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              value={form.venue}
              onChange={(e) => setForm({ ...form, venue: e.target.value })}
              placeholder="Venue"
              className="px-4 py-2.5 rounded-xl border border-subtle bg-primaryCanvas text-primaryText"
            />
            <input
              value={form.registrationLink}
              onChange={(e) => setForm({ ...form, registrationLink: e.target.value })}
              placeholder="Registration link (optional)"
              className="px-4 py-2.5 rounded-xl border border-subtle bg-primaryCanvas text-primaryText"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              value={form.contactPerson}
              onChange={(e) => setForm({ ...form, contactPerson: e.target.value })}
              placeholder="Contact person (optional)"
              className="px-4 py-2.5 rounded-xl border border-subtle bg-primaryCanvas text-primaryText"
            />
            <input
              value={form.contactDetails}
              onChange={(e) => setForm({ ...form, contactDetails: e.target.value })}
              placeholder="Contact details (phone/email)"
              className="px-4 py-2.5 rounded-xl border border-subtle bg-primaryCanvas text-primaryText"
            />
          </div>

          <textarea
            required
            rows={2}
            value={form.shortDescription}
            onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
            placeholder="Short description *"
            className="w-full px-4 py-2.5 rounded-xl border border-subtle bg-primaryCanvas text-primaryText resize-none"
          />

          <textarea
            rows={3}
            value={form.fullDescription}
            onChange={(e) => setForm({ ...form, fullDescription: e.target.value })}
            placeholder="Full description"
            className="w-full px-4 py-2.5 rounded-xl border border-subtle bg-primaryCanvas text-primaryText"
          />

          {/* Poster Upload */}
          <div className="flex flex-wrap items-center gap-4">
            <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-subtle bg-secondarySurface text-xs font-semibold text-primaryText cursor-pointer hover:border-primaryAccent">
              <Upload size={14} />
              {uploadingPoster ? 'Uploading Poster...' : 'Upload Event Poster'}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/avif"
                className="hidden"
                onChange={(e) => handlePosterUpload(e.target.files?.[0])}
              />
            </label>
            {form.posterImage && (
              <div className="relative w-16 h-12 rounded-lg overflow-hidden border border-subtle">
                <Image src={form.posterImage} alt="Poster" fill sizes="64px" className="object-cover" />
              </div>
            )}

            <select
              value={form.eventStatus}
              onChange={(e) =>
                setForm({ ...form, eventStatus: e.target.value as CmsEventStatus })
              }
              className="px-3.5 py-2 rounded-xl border border-subtle bg-primaryCanvas text-xs font-semibold text-primaryText"
            >
              <option value="Upcoming">Upcoming</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>

            <select
              value={form.publishStatus}
              onChange={(e) =>
                setForm({ ...form, publishStatus: e.target.value as ProjectStatus })
              }
              className="px-3.5 py-2 rounded-xl border border-subtle bg-primaryCanvas text-xs font-semibold text-primaryText"
            >
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="submit"
              disabled={saving || uploadingPoster}
              className="px-6 py-2.5 rounded-full text-sm font-semibold transition-all hover:brightness-110 disabled:opacity-50"
              style={{ backgroundColor: 'var(--color-cta-accent)', color: '#080D10' }}
            >
              {saving ? 'Saving...' : editingId ? 'Update Event' : 'Create Event'}
            </button>
          </div>
        </form>
      )}

      {/* Events List */}
      <div className="rounded-2xl border border-subtle bg-cardSurface divide-y divide-subtle">
        {events.map((ev) => (
          <div
            key={ev.id}
            className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-primaryAccent">
                  {ev.displayDate || ev.eventDate}
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-subtle text-secondaryText">
                  {ev.category}
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-subtle text-primaryText">
                  {ev.eventStatus}
                </span>
                <span
                  className={`text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                    ev.publishStatus === 'published'
                      ? 'border-primaryAccent/40 text-primaryAccent bg-primaryAccent/10'
                      : 'border-subtle text-secondaryText'
                  }`}
                >
                  {ev.publishStatus}
                </span>
              </div>
              <h3 className="font-bold text-lg text-primaryText">{ev.title}</h3>
              <p className="text-xs text-secondaryText">{ev.shortDescription}</p>
              {ev.linkedProjectId && (
                <Link
                  href={`/admin/projects/${ev.linkedProjectId}`}
                  className="inline-block text-xs font-semibold text-primaryAccent hover:underline pt-1"
                >
                  Linked Project Draft →
                </Link>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {ev.eventStatus !== 'Completed' && (
                <button
                  type="button"
                  onClick={() => markCompleted(ev)}
                  title="Mark Completed"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-subtle text-xs font-semibold text-primaryText hover:border-primaryAccent"
                >
                  <CheckCircle2 size={13} /> Mark Completed
                </button>
              )}
              {!ev.linkedProjectId && (
                <button
                  type="button"
                  onClick={() => convertToProject(ev)}
                  title="Convert to Project Archive Draft"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-subtle text-xs font-semibold text-primaryAccent hover:border-primaryAccent"
                >
                  <FolderPlus size={13} /> Convert to Project
                </button>
              )}
              <button
                type="button"
                onClick={() => startEdit(ev)}
                className="p-2 rounded-lg border border-subtle text-secondaryText hover:text-primaryAccent"
                title="Edit event"
              >
                <Edit3 size={14} />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(ev)}
                className="p-2 rounded-lg border border-subtle text-red-400 hover:bg-red-500/10"
                title="Delete event"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </AdminShell>
  );
}
