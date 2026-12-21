// src/app/join/page.tsx
"use client";
import { useState } from 'react';
import { motion } from 'framer-motion';
import { PartyPopper, ArrowRight } from 'lucide-react';
import { clubData } from '@/data/clubData';

const avenues = [
  'Community Service',
  'Leadership',
  'Events & Fellowship',
  'Professional Growth',
  'International Service',
];

export default function JoinPage() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');
    setErrorMsg('');
    const form = e.currentTarget;
    const fd = new FormData(form);

    const payload = {
      name: fd.get('name'),
      email: fd.get('email'),
      phone: fd.get('phone'),
      avenues: fd.getAll('avenues'),
      motivation: fd.get('motivation'),
    };

    try {
      const res = await fetch('/api/join', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        setErrorMsg(
          body?.error || `Could not submit application. Please email ${clubData.contact.email} directly.`
        );
        setStatus('error');
        return;
      }
      setStatus('sent');
      form.reset();
    } catch {
      setErrorMsg(`Network error. Please email ${clubData.contact.email} directly.`);
      setStatus('error');
    }
  };

  return (
    <main className="max-w-7xl mx-auto px-6 sm:px-8 py-12 lg:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 space-y-5">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-primaryAccent">
            Membership · {clubData.theme.rotaryYear}
          </span>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-primaryText leading-[1.06] tracking-[-0.03em]">
            Join <span className="text-primaryAccent">{clubData.shortName}</span>
          </h1>
          <p className="text-secondaryText leading-relaxed">
            Become part of {clubData.clubName} ({clubData.district}). Fill out the interest form and our team will
            connect with you.
          </p>
          <div className="rounded-2xl border border-subtle bg-cardSurface p-5 space-y-1">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-primaryAccent">
              {clubData.theme.rotaryYear} Theme
            </p>
            <p className="font-display font-bold text-lg text-primaryText">
              {clubData.theme.name} — {clubData.theme.tagline}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          {status === 'sent' ? (
            <motion.div
              className="bg-cardSurface rounded-3xl border border-subtle p-10 text-center space-y-4"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.35 }}
            >
              <PartyPopper className="text-primaryAccent mx-auto" size={44} />
              <h2 className="font-display font-bold text-2xl text-primaryText">Application Received!</h2>
              <p className="text-secondaryText max-w-md mx-auto">
                Thank you for your interest in joining {clubData.clubName}. Our team will reach out soon.
              </p>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="text-sm font-semibold text-primaryAccent underline underline-offset-4"
              >
                Submit another response
              </button>
            </motion.div>
          ) : (
            <motion.form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-subtle bg-cardSurface p-6 sm:p-8 space-y-5"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <input
                required
                name="name"
                placeholder="Full name"
                className="w-full px-4 py-3 bg-primaryCanvas text-primaryText rounded-xl border border-subtle placeholder:text-secondaryText focus:outline-none focus:border-primaryAccent transition-colors"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  required
                  type="email"
                  name="email"
                  placeholder="Email address"
                  className="w-full px-4 py-3 bg-primaryCanvas text-primaryText rounded-xl border border-subtle placeholder:text-secondaryText focus:outline-none focus:border-primaryAccent transition-colors"
                />
                <input
                  name="phone"
                  placeholder="Phone number (optional)"
                  className="w-full px-4 py-3 bg-primaryCanvas text-primaryText rounded-xl border border-subtle placeholder:text-secondaryText focus:outline-none focus:border-primaryAccent transition-colors"
                />
              </div>

              <fieldset className="space-y-3 pt-1">
                <legend className="font-mono text-xs uppercase tracking-[0.16em] text-secondaryText">
                  Avenues of interest
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {avenues.map((a) => (
                    <label
                      key={a}
                      className="flex items-center gap-3 p-3 rounded-xl border border-subtle bg-primaryCanvas/60 cursor-pointer hover:border-primaryAccent transition-colors"
                    >
                      <input
                        type="checkbox"
                        name="avenues"
                        value={a}
                        className="w-4 h-4 rounded border-subtle text-primaryAccent focus:ring-0"
                      />
                      <span className="text-primaryText text-sm">{a}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <textarea
                name="motivation"
                placeholder="Why do you want to join RCTE? (optional)"
                rows={3}
                className="w-full px-4 py-3 bg-primaryCanvas text-primaryText rounded-xl border border-subtle placeholder:text-secondaryText focus:outline-none focus:border-primaryAccent transition-colors resize-none"
              />

              {status === 'error' && errorMsg && (
                <p className="text-sm text-red-400">{errorMsg}</p>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold text-sm transition-all hover:brightness-110 disabled:opacity-50"
                style={{ backgroundColor: 'var(--color-cta-accent)', color: '#080D10' }}
              >
                {status === 'sending' ? 'Submitting...' : 'Submit Application'} <ArrowRight size={16} />
              </button>
            </motion.form>
          )}
        </div>
      </div>
    </main>
  );
}
