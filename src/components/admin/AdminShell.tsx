// src/components/admin/AdminShell.tsx
"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  FolderKanban,
  PlusCircle,
  CalendarClock,
  Images,
  Settings,
  Tags,
  LogOut,
  Menu,
  X,
  ExternalLink,
} from 'lucide-react';
import type { AdminRole } from '@/lib/cmsTypes';

export type AdminUser = {
  id: string;
  email: string;
  name: string;
  role: AdminRole;
  assignedAvenueIds: string[];
};

const ROLE_LABELS: Record<AdminRole, string> = {
  PRESIDENT: 'President',
  SECRETARY: 'Secretary',
  BOD_MEMBER: 'BOD Member',
};

const navItems = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard, fullOnly: false },
  { href: '/admin/projects', label: 'All Projects', icon: FolderKanban, fullOnly: false },
  { href: '/admin/projects/new', label: 'Add New Project', icon: PlusCircle, fullOnly: false },
  { href: '/admin/avenues', label: 'Manage Avenues', icon: Tags, fullOnly: true },
  { href: '/admin/events', label: 'Upcoming Events', icon: CalendarClock, fullOnly: true },
  { href: '/admin/media', label: 'Media Library', icon: Images, fullOnly: false },
  { href: '/admin/settings', label: 'Admin Settings', icon: Settings, fullOnly: true },
];

export default function AdminShell({
  title,
  subtitle,
  actions,
  requireFullAdmin = false,
  children,
}: {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  requireFullAdmin?: boolean;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [checking, setChecking] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/api/admin/login')
      .then(async (res) => {
        if (!res.ok) {
          router.replace('/admin');
          return;
        }
        const data = await res.json();
        if (active) {
          setAdmin(data.admin);
          setChecking(false);
        }
      })
      .catch(() => {
        router.replace('/admin');
      });
    return () => {
      active = false;
    };
  }, [router]);

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.replace('/admin');
  };

  if (checking) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-6">
        <div className="text-sm font-medium text-secondaryText">Verifying admin session...</div>
      </div>
    );
  }

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Mobile Sidebar Toggle */}
        <div className="lg:hidden flex items-center justify-between rounded-2xl border border-subtle bg-cardSurface px-4 py-3">
          <div className="flex items-center gap-3">
            <Image
              src="/images/RCTE-Official-White.png"
              alt="RCTE"
              width={90}
              height={36}
              className="hidden dark:block h-7 w-auto object-contain"
            />
            <Image
              src="/images/RCTE-Official-Black.png"
              alt="RCTE"
              width={90}
              height={36}
              className="block dark:hidden h-7 w-auto object-contain"
            />
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-primaryAccent">
              CMS Admin
            </span>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label="Toggle admin menu"
            className="w-10 h-10 rounded-xl border border-subtle flex items-center justify-center text-primaryText"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* Sidebar */}
        <aside
          className={`lg:col-span-3 lg:sticky lg:top-28 rounded-2xl border border-subtle bg-cardSurface p-5 space-y-6 ${
            mobileOpen ? 'block' : 'hidden lg:block'
          }`}
        >
          <div className="flex items-center justify-between border-b border-subtle pb-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-primaryAccent">
                  RCTE CMS
                </span>
                {admin?.role && (
                  <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-primaryAccent/15 text-primaryAccent">
                    {ROLE_LABELS[admin.role]}
                  </span>
                )}
              </div>
              <p className="font-bold text-base text-primaryText mt-1 truncate">
                {admin?.name || 'Administrator'}
              </p>
              <p className="text-xs text-secondaryText truncate">{admin?.email}</p>
            </div>
          </div>

          <nav aria-label="Admin sidebar" className="space-y-1">
            {navItems
              .filter((item) => {
                if (!item.fullOnly) return true;
                return admin?.role === 'PRESIDENT' || admin?.role === 'SECRETARY';
              })
              .map((item) => {
              const Icon = item.icon;
              const active =
                item.href === '/admin/projects'
                  ? pathname === '/admin/projects' ||
                    (pathname.startsWith('/admin/projects/') && pathname !== '/admin/projects/new')
                  : pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    active
                      ? 'bg-primaryAccent/12 text-primaryAccent border border-primaryAccent/30'
                      : 'text-secondaryText hover:text-primaryText hover:bg-secondarySurface/50 border border-transparent'
                  }`}
                >
                  <Icon size={17} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="pt-4 border-t border-subtle space-y-2">
            <Link
              href="/projects"
              target="_blank"
              className="flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-semibold text-secondaryText hover:text-primaryAccent transition-colors"
            >
              <span>View Public Site</span>
              <ExternalLink size={14} />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 transition-colors"
            >
              <LogOut size={17} />
              <span>Logout</span>
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <section className="lg:col-span-9 space-y-8 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-subtle pb-6">
            <div>
              <h1 className="font-extrabold text-3xl sm:text-4xl text-primaryText tracking-[-0.02em]">
                {title}
              </h1>
              {subtitle && <p className="text-secondaryText text-sm sm:text-base mt-1">{subtitle}</p>}
            </div>
            {actions && <div className="flex flex-wrap items-center gap-3 shrink-0">{actions}</div>}
          </div>

          {requireFullAdmin &&
          admin?.role !== 'PRESIDENT' &&
          admin?.role !== 'SECRETARY' ? (
            <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-8 space-y-3">
              <h2 className="font-bold text-xl text-primaryText">Access Restricted</h2>
              <p className="text-sm text-secondaryText">
                Only the President and Secretary have permission to access this section.
              </p>
              <Link
                href="/admin/dashboard"
                className="inline-flex items-center px-5 py-2.5 rounded-full text-sm font-semibold"
                style={{ backgroundColor: 'var(--color-cta-accent)', color: '#080D10' }}
              >
                Return to Dashboard
              </Link>
            </div>
          ) : (
            children
          )}
        </section>
      </div>
    </div>
  );
}
