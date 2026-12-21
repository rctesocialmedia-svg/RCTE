// src/app/contact/page.tsx
"use client";
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import { clubData } from '@/data/clubData';

export default function ContactPage() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');
    setErrorMsg('');
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        setErrorMsg(
          body?.error || `Could not send message. Please email ${clubData.contact.email} directly.`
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
      <div className="border-b border-subtle pb-12">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-primaryAccent">
          Connect · {clubData.shortName}
        </span>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-primaryText mt-2 leading-[1.05] tracking-[-0.03em]">
          Get in <span className="text-primaryAccent">Touch</span>
        </h1>
        <p className="text-secondaryText mt-3 max-w-xl">
          Reach out to {clubData.clubName} for collaborations, partnerships, or membership questions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-12">
        {/* Contact info */}
        <motion.div
          className="lg:col-span-5 space-y-5"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <div className="rounded-2xl border border-subtle bg-cardSurface p-6 flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl border border-subtle bg-secondarySurface flex items-center justify-center text-primaryAccent shrink-0">
              <Mail size={18} />
            </div>
            <div>
              <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-secondaryText">Email</h2>
              <p className="text-primaryText font-medium mt-1">{clubData.contact.email}</p>
            </div>
          </div>

          <div className="rounded-2xl border border-subtle bg-cardSurface p-6 flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl border border-subtle bg-secondarySurface flex items-center justify-center text-primaryAccent shrink-0">
              <Phone size={18} />
            </div>
            <div>
              <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-secondaryText">Phone</h2>
              <p className="text-primaryText font-medium mt-1">{clubData.contact.phone}</p>
            </div>
          </div>

          <div className="rounded-2xl border border-subtle bg-cardSurface p-6 flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl border border-subtle bg-secondarySurface flex items-center justify-center text-primaryAccent shrink-0">
              <MapPin size={18} />
            </div>
            <div>
              <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-secondaryText">Location</h2>
              <p className="text-primaryText font-medium mt-1">{clubData.contact.address}</p>
            </div>
          </div>
        </motion.div>

        {/* Contact form */}
        <motion.div
          className="lg:col-span-7"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
        >
          {status === 'sent' ? (
            <div className="rounded-3xl border border-subtle bg-cardSurface p-10 text-center space-y-3">
              <p className="font-display font-bold text-2xl text-primaryAccent">Message sent!</p>
              <p className="text-secondaryText">
                Thank you for reaching out to {clubData.clubName}. We&apos;ll respond soon.
              </p>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="mt-2 text-sm font-semibold text-primaryAccent underline underline-offset-4"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-subtle bg-cardSurface p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  required
                  name="name"
                  placeholder="Your name"
                  className="w-full px-4 py-3 bg-primaryCanvas text-primaryText rounded-xl border border-subtle placeholder:text-secondaryText focus:outline-none focus:border-primaryAccent transition-colors"
                />
                <input
                  required
                  type="email"
                  name="email"
                  placeholder="Your email"
                  className="w-full px-4 py-3 bg-primaryCanvas text-primaryText rounded-xl border border-subtle placeholder:text-secondaryText focus:outline-none focus:border-primaryAccent transition-colors"
                />
              </div>
              <textarea
                required
                name="message"
                placeholder="Your message"
                rows={5}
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
                {status === 'sending' ? 'Sending...' : 'Send Message'} <ArrowRight size={16} />
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </main>
  );
}
