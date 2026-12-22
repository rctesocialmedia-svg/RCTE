// src/app/admin/settings/page.tsx
"use client";
import { useEffect, useState } from 'react';
import { CheckCircle2, ShieldAlert, UserPlus } from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import type { AdminRole, CmsAvenue } from '@/lib/cmsTypes';

type AdminRecord = {
  id: string;
  email: string;
  name: string;
  role: AdminRole;
  assignedAvenueIds: string[];
  createdAt: string;
};

type SettingsPayload = {
  admins: AdminRecord[];
  environment: {
    postgresConfigured: boolean;
    blobConfigured: boolean;
    sessionSecretConfigured: boolean;
    resendConfigured: boolean;
  };
};

const ROLE_LABELS: Record<AdminRole, string> = {
  PRESIDENT: 'President',
  SECRETARY: 'Secretary',
  BOD_MEMBER: 'BOD Member',
};

export default function AdminSettingsPage() {
  const [data, setData] = useState<SettingsPayload | null>(null);
  const [avenues, setAvenues] = useState<CmsAvenue[]>([]);
  const [newPassword, setNewPassword] = useState('');
  const [adminEmail, setAdminEmail] = useState('');
  const [adminName, setAdminName] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [adminRole, setAdminRole] = useState<AdminRole>('BOD_MEMBER');
  const [selectedAvenueIds, setSelectedAvenueIds] = useState<string[]>([]);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  const load = async () => {
    const [settingsRes, aveRes] = await Promise.all([
      fetch('/api/admin/settings'),
      fetch('/api/admin/avenues'),
    ]);
    if (settingsRes.ok) setData(await settingsRes.json());
    if (aveRes.ok) {
      const aveData = await aveRes.json();
      setAvenues((aveData.avenues ?? []).filter((a: CmsAvenue) => a.isActive));
    }
  };

  useEffect(() => {
    load();
  }, []);

  const toggleAvenue = (id: string) => {
    setSelectedAvenueIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg('');
    setErr('');
    const res = await fetch('/api/admin/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'change_password', newPassword }),
    });
    const body = await res.json();
    if (!res.ok) {
      setErr(body?.error || 'Could not update password.');
      return;
    }
    setNewPassword('');
    setMsg(body.message || 'Password updated.');
  };

  const handleAddAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg('');
    setErr('');
    if (adminRole === 'BOD_MEMBER' && selectedAvenueIds.length === 0) {
      setErr('Please assign at least one avenue to a BOD Member.');
      return;
    }

    const res = await fetch('/api/admin/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'create_admin',
        email: adminEmail,
        name: adminName,
        password: adminPassword,
        role: adminRole,
        assignedAvenueIds: adminRole === 'BOD_MEMBER' ? selectedAvenueIds : [],
      }),
    });
    const body = await res.json();
    if (!res.ok) {
      setErr(body?.error || 'Could not create admin account.');
      return;
    }
    setAdminEmail('');
    setAdminName('');
    setAdminPassword('');
    setAdminRole('BOD_MEMBER');
    setSelectedAvenueIds([]);
    setMsg(`Authorised ${ROLE_LABELS[adminRole]} account (${body.admin?.email}) created.`);
    await load();
  };

  const envRows = data
    ? [
        { label: 'PostgreSQL Database (DATABASE_URL)', ok: data.environment.postgresConfigured },
        { label: 'Vercel Public Blob Storage (BLOB_PUBLIC_READ_WRITE_TOKEN)', ok: data.environment.blobConfigured },
        { label: 'Session Signing Secret (ADMIN_SESSION_SECRET)', ok: data.environment.sessionSecretConfigured },
        { label: 'Resend Email Service (RESEND_API_KEY)', ok: data.environment.resendConfigured },
      ]
    : [];

  const avenueNameById = new Map(avenues.map((a) => [a.id, a.name]));

  return (
    <AdminShell
      requireFullAdmin
      title="Admin Settings"
      subtitle="Manage authorised club administrators, role assignments, password security, and cloud environment status."
    >
      {err && (
        <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {err}
        </div>
      )}
      {msg && (
        <div className="rounded-xl border border-primaryAccent/40 bg-primaryAccent/10 px-4 py-3 text-sm text-primaryAccent">
          {msg}
        </div>
      )}

      {/* Cloud Configuration Status */}
      <div className="rounded-2xl border border-subtle bg-cardSurface p-6 space-y-4">
        <h2 className="font-bold text-lg text-primaryText">Production Environment Status</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {envRows.map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between gap-3 rounded-xl border border-subtle bg-primaryCanvas px-4 py-3 text-xs"
            >
              <span className="text-primaryText font-medium">{row.label}</span>
              {row.ok ? (
                <span className="inline-flex items-center gap-1 text-primaryAccent font-semibold">
                  <CheckCircle2 size={14} /> Configured
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-amber-300 font-semibold">
                  <ShieldAlert size={14} /> Not Set
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Update Password */}
        <form
          onSubmit={handlePasswordChange}
          className="rounded-2xl border border-subtle bg-cardSurface p-6 space-y-4 h-fit"
        >
          <h2 className="font-bold text-lg text-primaryText">Change Your Password</h2>
          <input
            type="password"
            required
            minLength={8}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="New password (min 8 characters)"
            className="w-full px-4 py-2.5 rounded-xl border border-subtle bg-primaryCanvas text-primaryText"
          />
          <button
            type="submit"
            className="px-5 py-2.5 rounded-full text-sm font-semibold"
            style={{ backgroundColor: 'var(--color-cta-accent)', color: '#080D10' }}
          >
            Update Password
          </button>
        </form>

        {/* Add Authorised Admin */}
        <form
          onSubmit={handleAddAdmin}
          className="rounded-2xl border border-subtle bg-cardSurface p-6 space-y-4"
        >
          <h2 className="font-bold text-lg text-primaryText flex items-center gap-2">
            <UserPlus size={18} className="text-primaryAccent" /> Add Authorised Admin
          </h2>
          <input
            required
            value={adminName}
            onChange={(e) => setAdminName(e.target.value)}
            placeholder="Full name"
            className="w-full px-4 py-2.5 rounded-xl border border-subtle bg-primaryCanvas text-primaryText"
          />
          <input
            type="email"
            required
            value={adminEmail}
            onChange={(e) => setAdminEmail(e.target.value)}
            placeholder="Admin email"
            className="w-full px-4 py-2.5 rounded-xl border border-subtle bg-primaryCanvas text-primaryText"
          />
          <input
            type="password"
            required
            minLength={8}
            value={adminPassword}
            onChange={(e) => setAdminPassword(e.target.value)}
            placeholder="Initial password (min 8 characters)"
            className="w-full px-4 py-2.5 rounded-xl border border-subtle bg-primaryCanvas text-primaryText"
          />

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-secondaryText">
              Administrator Role *
            </label>
            <select
              value={adminRole}
              onChange={(e) => setAdminRole(e.target.value as AdminRole)}
              className="w-full px-4 py-2.5 rounded-xl border border-subtle bg-primaryCanvas text-primaryText"
            >
              <option value="PRESIDENT">President (Full CMS Access)</option>
              <option value="SECRETARY">Secretary (Full CMS Access)</option>
              <option value="BOD_MEMBER">BOD Member (Assigned Avenues Only)</option>
            </select>
          </div>

          {adminRole === 'BOD_MEMBER' && (
            <div className="space-y-2 rounded-xl border border-subtle bg-primaryCanvas p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-secondaryText">
                Assign Avenues * (Select one or more)
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {avenues.map((ave) => (
                  <label
                    key={ave.id}
                    className="flex items-center gap-2 text-xs text-primaryText cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selectedAvenueIds.includes(ave.id)}
                      onChange={() => toggleAvenue(ave.id)}
                      className="w-4 h-4 accent-[#00F2FD]"
                    />
                    <span className="truncate">{ave.name}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          <button
            type="submit"
            className="px-5 py-2.5 rounded-full border border-subtle bg-secondarySurface text-sm font-semibold text-primaryText hover:border-primaryAccent"
          >
            Create Admin Account
          </button>
        </form>
      </div>

      {/* Existing Admins List */}
      <div className="rounded-2xl border border-subtle bg-cardSurface p-6 space-y-4">
        <h2 className="font-bold text-lg text-primaryText">
          Authorised Administrators ({data?.admins.length ?? 0})
        </h2>
        <div className="divide-y divide-subtle">
          {(data?.admins ?? []).map((adm) => (
            <div
              key={adm.id}
              className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <div>
                <div className="flex items-center gap-2.5">
                  <p className="font-semibold text-sm text-primaryText">{adm.name}</p>
                  <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-primaryAccent/15 text-primaryAccent">
                    {ROLE_LABELS[adm.role]}
                  </span>
                </div>
                <p className="text-xs text-secondaryText">{adm.email}</p>
              </div>
              <div className="text-xs text-secondaryText">
                {adm.role === 'BOD_MEMBER' ? (
                  <span>
                    Avenues:{' '}
                    {adm.assignedAvenueIds.length > 0
                      ? adm.assignedAvenueIds
                          .map((id) => avenueNameById.get(id) || id)
                          .join(', ')
                      : 'None'}
                  </span>
                ) : (
                  <span className="text-primaryAccent">Full CMS Access</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
