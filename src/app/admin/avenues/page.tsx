// src/app/admin/avenues/page.tsx
"use client";
import { useEffect, useState } from 'react';
import { Check, Edit3, Plus, Power, Trash2, X } from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import type { CmsAvenue } from '@/lib/cmsTypes';

export default function AdminAvenuesPage() {
  const [avenues, setAvenues] = useState<CmsAvenue[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Create form state
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [displayOrder, setDisplayOrder] = useState('0');
  const [isActive, setIsActive] = useState(true);
  const [creating, setCreating] = useState(false);

  // Edit modal / inline state
  const [editing, setEditing] = useState<CmsAvenue | null>(null);
  const [editName, setEditName] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editOrder, setEditOrder] = useState('0');
  const [editActive, setEditActive] = useState(true);
  const [savingEdit, setSavingEdit] = useState(false);

  const loadAvenues = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/avenues');
      if (res.ok) {
        const data = await res.json();
        setAvenues(data.avenues ?? []);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAvenues();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    if (name.trim().length < 2) {
      setErrorMsg('Avenue name must be at least 2 characters.');
      return;
    }

    setCreating(true);
    try {
      const res = await fetch('/api/admin/avenues', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          description: description.trim() || undefined,
          displayOrder: Number(displayOrder) || 0,
          isActive,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data?.error || 'Could not create avenue.');
        return;
      }
      setAvenues((prev) =>
        [...prev, data.avenue as CmsAvenue].sort(
          (a, b) => a.displayOrder - b.displayOrder || a.name.localeCompare(b.name)
        )
      );
      setName('');
      setDescription('');
      setDisplayOrder('0');
      setIsActive(true);
      setSuccessMsg(`Avenue "${data.avenue.name}" created.`);
    } catch {
      setErrorMsg('Network error while creating avenue.');
    } finally {
      setCreating(false);
    }
  };

  const openEdit = (ave: CmsAvenue) => {
    setEditing(ave);
    setEditName(ave.name);
    setEditDescription(ave.description ?? '');
    setEditOrder(String(ave.displayOrder));
    setEditActive(ave.isActive);
    setErrorMsg('');
    setSuccessMsg('');
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setErrorMsg('');
    setSuccessMsg('');
    if (editName.trim().length < 2) {
      setErrorMsg('Avenue name must be at least 2 characters.');
      return;
    }

    setSavingEdit(true);
    try {
      const res = await fetch(`/api/admin/avenues/${editing.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: editName.trim(),
          description: editDescription.trim() || null,
          displayOrder: Number(editOrder) || 0,
          isActive: editActive,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data?.error || 'Failed to update avenue.');
        return;
      }
      setAvenues((prev) =>
        prev
          .map((a) => (a.id === editing.id ? (data.avenue as CmsAvenue) : a))
          .sort((a, b) => a.displayOrder - b.displayOrder || a.name.localeCompare(b.name))
      );
      setSuccessMsg(`Updated avenue "${data.avenue.name}".`);
      setEditing(null);
    } catch {
      setErrorMsg('Network error while updating avenue.');
    } finally {
      setSavingEdit(false);
    }
  };

  const handleToggleActive = async (ave: CmsAvenue) => {
    setErrorMsg('');
    setSuccessMsg('');
    const res = await fetch(`/api/admin/avenues/${ave.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isActive: !ave.isActive }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setErrorMsg(data?.error || 'Could not toggle avenue status.');
      return;
    }
    setAvenues((prev) =>
      prev.map((a) => (a.id === ave.id ? (data.avenue as CmsAvenue) : a))
    );
    setSuccessMsg(
      `${ave.name} is now ${!ave.isActive ? 'active' : 'inactive (hidden for new projects)'}.`
    );
  };

  const handleDelete = async (ave: CmsAvenue) => {
    if ((ave.projectCount ?? 0) > 0) {
      setErrorMsg(
        `Cannot delete "${ave.name}" because ${ave.projectCount} project(s) are assigned to it. Reassign those projects first.`
      );
      return;
    }
    if (!window.confirm(`Delete avenue "${ave.name}" permanently?`)) return;
    setErrorMsg('');
    setSuccessMsg('');

    const res = await fetch(`/api/admin/avenues/${ave.id}`, { method: 'DELETE' });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setErrorMsg(data?.error || 'Could not delete avenue.');
      return;
    }
    setAvenues((prev) => prev.filter((a) => a.id !== ave.id));
    setSuccessMsg(`Deleted avenue "${ave.name}".`);
  };

  return (
    <AdminShell
      requireFullAdmin
      title="Manage Avenues"
      subtitle="Add, edit, reorder, activate, or remove project avenues dynamically."
    >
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

      {/* Create New Avenue */}
      <form
        onSubmit={handleCreate}
        className="rounded-2xl border border-subtle bg-cardSurface p-6 space-y-5"
      >
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-lg text-primaryText">Add New Avenue</h2>
          <span className="text-xs text-secondaryText">
            New active avenues appear immediately in project forms
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-4 space-y-1.5">
            <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-secondaryText">
              Avenue Name *
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Environment & Sustainability"
              className="w-full px-4 py-2.5 rounded-xl border border-subtle bg-primaryCanvas text-primaryText text-sm focus:outline-none focus:border-primaryAccent"
              required
            />
          </div>

          <div className="md:col-span-5 space-y-1.5">
            <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-secondaryText">
              Description (Optional)
            </label>
            <input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief summary of this avenue's focus"
              className="w-full px-4 py-2.5 rounded-xl border border-subtle bg-primaryCanvas text-primaryText text-sm focus:outline-none focus:border-primaryAccent"
            />
          </div>

          <div className="md:col-span-3 space-y-1.5">
            <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-secondaryText">
              Display Order
            </label>
            <input
              type="number"
              min={0}
              max={9999}
              value={displayOrder}
              onChange={(e) => setDisplayOrder(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-subtle bg-primaryCanvas text-primaryText text-sm focus:outline-none focus:border-primaryAccent"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
          <label className="inline-flex items-center gap-2.5 cursor-pointer text-sm text-primaryText">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="w-4 h-4 accent-[#00F2FD]"
            />
            Active (available when creating new projects)
          </label>

          <button
            type="submit"
            disabled={creating}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-all hover:brightness-110 disabled:opacity-50"
            style={{ backgroundColor: 'var(--color-cta-accent)', color: '#080D10' }}
          >
            <Plus size={16} />
            {creating ? 'Adding...' : 'Add Avenue'}
          </button>
        </div>
      </form>

      {/* Avenues List */}
      <div className="rounded-2xl border border-subtle bg-cardSurface overflow-hidden">
        <div className="px-6 py-4 border-b border-subtle flex items-center justify-between">
          <h2 className="font-bold text-lg text-primaryText">
            All Avenues ({avenues.length})
          </h2>
          <span className="text-xs text-secondaryText">
            Avenues with assigned projects cannot be deleted until reassigned
          </span>
        </div>

        {loading ? (
          <div className="p-6 text-sm text-secondaryText">Loading avenues...</div>
        ) : avenues.length === 0 ? (
          <div className="p-6 text-sm text-secondaryText">No avenues configured yet.</div>
        ) : (
          <div className="divide-y divide-subtle">
            {avenues.map((ave) => {
              const count = ave.projectCount ?? 0;
              return (
                <div
                  key={ave.id}
                  className="p-5 sm:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-primarySurface/30 transition-colors"
                >
                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-xs font-mono px-2 py-0.5 rounded-md border border-subtle text-secondaryText">
                        #{ave.displayOrder}
                      </span>
                      <h3 className="font-bold text-base text-primaryText">{ave.name}</h3>
                      <span
                        className={`text-[11px] font-semibold uppercase tracking-[0.1em] px-2.5 py-0.5 rounded-full ${
                          ave.isActive
                            ? 'bg-emerald-500/15 text-emerald-400'
                            : 'bg-amber-500/15 text-amber-400'
                        }`}
                      >
                        {ave.isActive ? 'Active' : 'Inactive'}
                      </span>
                      <span className="text-xs font-medium text-primaryAccent">
                        {count} {count === 1 ? 'project' : 'projects'}
                      </span>
                    </div>
                    {ave.description && (
                      <p className="text-sm text-secondaryText">{ave.description}</p>
                    )}
                    <p className="text-[11px] text-secondaryText/70 font-mono">
                      slug: {ave.slug}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleToggleActive(ave)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-subtle bg-secondarySurface text-xs font-semibold text-primaryText hover:border-primaryAccent transition-colors"
                    >
                      <Power size={13} />
                      {ave.isActive ? 'Deactivate' : 'Activate'}
                    </button>

                    <button
                      type="button"
                      onClick={() => openEdit(ave)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-subtle bg-secondarySurface text-xs font-semibold text-primaryText hover:border-primaryAccent transition-colors"
                    >
                      <Edit3 size={13} /> Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(ave)}
                      title={
                        count > 0
                          ? `Reassign ${count} project(s) before deleting`
                          : 'Delete avenue'
                      }
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border text-xs font-semibold transition-colors ${
                        count > 0
                          ? 'border-subtle text-secondaryText/50 cursor-not-allowed'
                          : 'border-red-500/30 text-red-400 hover:bg-red-500/10'
                      }`}
                    >
                      <Trash2 size={13} /> Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Edit Avenue Modal */}
      {editing && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setEditing(null)}
        >
          <form
            onSubmit={handleSaveEdit}
            onClick={(e) => e.stopPropagation()}
            className="max-w-lg w-full rounded-2xl border border-subtle bg-cardSurface p-6 space-y-5"
          >
            <div className="flex items-center justify-between border-b border-subtle pb-3">
              <h3 className="font-bold text-lg text-primaryText">Edit Avenue</h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="w-8 h-8 rounded-full border border-subtle flex items-center justify-center text-secondaryText hover:text-primaryText"
              >
                <X size={16} />
              </button>
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-secondaryText">
                  Avenue Name *
                </label>
                <input
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-subtle bg-primaryCanvas text-primaryText text-sm focus:outline-none focus:border-primaryAccent"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-secondaryText">
                  Description
                </label>
                <input
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-subtle bg-primaryCanvas text-primaryText text-sm focus:outline-none focus:border-primaryAccent"
                />
              </div>

              <div className="grid grid-cols-2 gap-4 items-center">
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-secondaryText">
                    Display Order
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={9999}
                    value={editOrder}
                    onChange={(e) => setEditOrder(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-subtle bg-primaryCanvas text-primaryText text-sm focus:outline-none focus:border-primaryAccent"
                  />
                </div>

                <label className="inline-flex items-center gap-2.5 cursor-pointer text-sm text-primaryText pt-5">
                  <input
                    type="checkbox"
                    checked={editActive}
                    onChange={(e) => setEditActive(e.target.checked)}
                    className="w-4 h-4 accent-[#00F2FD]"
                  />
                  Active
                </label>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2 border-t border-subtle">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-5 py-2.5 rounded-full border border-subtle text-sm font-semibold text-secondaryText hover:text-primaryText"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={savingEdit}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-all hover:brightness-110 disabled:opacity-50"
                style={{ backgroundColor: 'var(--color-cta-accent)', color: '#080D10' }}
              >
                <Check size={15} />
                {savingEdit ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      )}
    </AdminShell>
  );
}
