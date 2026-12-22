// src/app/admin/page.tsx
"use client";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Lock, ArrowRight } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState<'checking' | 'idle' | 'submitting' | 'error'>('checking');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    fetch('/api/admin/login')
      .then((res) => {
        if (res.ok) {
          router.replace('/admin/dashboard');
        } else {
          setStatus('idle');
        }
      })
      .catch(() => setStatus('idle'));
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'submitting') return;
    setErrorMsg('');
    setStatus('submitting');

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(data?.error || 'Invalid credentials.');
        setStatus('error');
        return;
      }
      router.replace('/admin/dashboard');
    } catch {
      setErrorMsg('Network error. Please try again.');
      setStatus('error');
    }
  };

  if (status === 'checking') {
    return (
      <main className="min-h-[70vh] flex items-center justify-center px-6">
        <p className="text-sm text-secondaryText">Loading admin portal...</p>
      </main>
    );
  }

  return (
    <main className="min-h-[76vh] flex items-center justify-center px-6 py-16">
      <div className="max-w-md w-full rounded-3xl border border-subtle bg-cardSurface p-8 sm:p-10 space-y-6">
        <div className="flex items-center justify-between">
          <Image
            src="/images/RCTE-Official-White.png"
            alt="Rotaract Club of Thane East"
            width={110}
            height={44}
            className="hidden dark:block h-9 w-auto object-contain"
          />
          <Image
            src="/images/RCTE-Official-Black.png"
            alt="Rotaract Club of Thane East"
            width={110}
            height={44}
            className="block dark:hidden h-9 w-auto object-contain"
          />
          <span className="w-9 h-9 rounded-full border border-subtle bg-secondarySurface flex items-center justify-center text-primaryAccent">
            <Lock size={16} />
          </span>
        </div>

        <div className="space-y-1.5">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primaryAccent">
            Authorised Access Only
          </span>
          <h1 className="font-extrabold text-3xl text-primaryText">RCTE Admin Portal</h1>
          <p className="text-sm text-secondaryText">
            Sign in with your authorised administrator email and password to manage projects,
            events, and media.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="admin-email" className="block text-xs font-semibold uppercase tracking-[0.12em] text-secondaryText">
              Admin Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@rcte.org"
              className="w-full px-4 py-3 rounded-xl border border-subtle bg-primaryCanvas text-primaryText placeholder:text-secondaryText focus:outline-none focus:border-primaryAccent"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="admin-password" className="block text-xs font-semibold uppercase tracking-[0.12em] text-secondaryText">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full px-4 py-3 rounded-xl border border-subtle bg-primaryCanvas text-primaryText placeholder:text-secondaryText focus:outline-none focus:border-primaryAccent"
            />
          </div>

          {errorMsg && (
            <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-2.5 text-sm text-red-300">
              {errorMsg}
            </div>
          )}

          <button
            type="submit"
            disabled={status === 'submitting'}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all hover:brightness-110 disabled:opacity-50"
            style={{ backgroundColor: 'var(--color-cta-accent)', color: '#080D10' }}
          >
            {status === 'submitting' ? 'Signing In...' : 'Sign In to Dashboard'}{' '}
            <ArrowRight size={16} />
          </button>
        </form>
      </div>
    </main>
  );
}
