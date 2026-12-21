// src/app/contact/page.tsx
"use client";
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, ArrowRight, CheckCircle2 } from 'lucide-react';
import { clubData } from '@/data/clubData';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validatePhone(phone: string) {
  if (!/^[+\d\s().-]{7,20}$/.test(phone)) return false;
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

export default function ContactPage() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [ackStatus, setAckStatus] = useState<'sent' | 'skipped_testing_mode' | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'sending') return;

    const form = e.currentTarget;
    const fd = new FormData(form);

    const payload = {
      fullName: String(fd.get('fullName') ?? '').trim(),
      email: String(fd.get('email') ?? '').trim(),
      phone: String(fd.get('phone') ?? '').trim(),
      subject: String(fd.get('subject') ?? '').trim(),
      message: String(fd.get('message') ?? '').trim(),
      website: String(fd.get('website') ?? '').trim(),
    };

    const errors: Record<string, string> = {};
    if (payload.fullName.length < 2) errors.fullName = 'Please enter your full name.';
    if (!EMAIL_REGEX.test(payload.email)) errors.email = 'Please enter a valid email address.';
    if (!validatePhone(payload.phone)) errors.phone = 'Please enter a valid phone number.';
    if (payload.subject.length < 2) errors.subject = 'Please enter a subject.';
    if (payload.message.length < 10) {
      errors.message = 'Please enter a message (at least 10 characters).';
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatus('error');
      setErrorMsg('Please fix the highlighted fields before submitting.');
      return;
    }

    setFieldErrors({});
    setErrorMsg('');
    setStatus('sending');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const body = await res.json().catch(() => ({}));

      if (!res.ok) {
        if (body?.fieldErrors && typeof body.fieldErrors === 'object') {
          setFieldErrors(body.fieldErrors);
        }
        setErrorMsg(
          body?.error || `Could not send enquiry. Please email ${clubData.contact.email} directly.`
        );
        setStatus('error');
        return;
      }

      setAckStatus(body?.visitorAckStatus === 'sent' ? 'sent' : 'skipped_testing_mode');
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
            <div className="rounded-3xl border border-subtle bg-cardSurface p-10 text-center space-y-4">
              <CheckCircle2 className="text-primaryAccent mx-auto" size={44} />
              <p className="font-display font-bold text-2xl text-primaryAccent">Enquiry Sent!</p>
              <p className="text-secondaryText max-w-md mx-auto">
                {ackStatus === 'sent'
                  ? `Thank you for reaching out to ${clubData.clubName}. We've sent a confirmation to your email and our team will respond soon.`
                  : `Thank you for reaching out to ${clubData.clubName}. Your enquiry has been delivered to our team, who will respond soon.`}
              </p>
              <button
                type="button"
                onClick={() => {
                  setStatus('idle');
                  setAckStatus(null);
                }}
                className="mt-2 text-sm font-semibold text-primaryAccent underline underline-offset-4"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form
              noValidate
              onSubmit={handleSubmit}
              className="rounded-3xl border border-subtle bg-cardSurface p-6 sm:p-8 space-y-5"
            >
              {/* Honeypot field */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-fullName" className="block text-xs font-semibold uppercase tracking-[0.12em] text-secondaryText">
                    Full Name <span className="text-primaryAccent">*</span>
                  </label>
                  <input
                    id="contact-fullName"
                    required
                    name="fullName"
                    placeholder="Your full name"
                    className="w-full px-4 py-3 bg-primaryCanvas text-primaryText rounded-xl border border-subtle placeholder:text-secondaryText focus:outline-none focus:border-primaryAccent transition-colors"
                  />
                  {fieldErrors.fullName && (
                    <p className="text-xs text-red-400">{fieldErrors.fullName}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-[0.12em] text-secondaryText">
                    Email Address <span className="text-primaryAccent">*</span>
                  </label>
                  <input
                    id="contact-email"
                    required
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 bg-primaryCanvas text-primaryText rounded-xl border border-subtle placeholder:text-secondaryText focus:outline-none focus:border-primaryAccent transition-colors"
                  />
                  {fieldErrors.email && (
                    <p className="text-xs text-red-400">{fieldErrors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-phone" className="block text-xs font-semibold uppercase tracking-[0.12em] text-secondaryText">
                    Phone Number <span className="text-primaryAccent">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    required
                    type="tel"
                    name="phone"
                    placeholder="+91 98XXXXXXXX"
                    className="w-full px-4 py-3 bg-primaryCanvas text-primaryText rounded-xl border border-subtle placeholder:text-secondaryText focus:outline-none focus:border-primaryAccent transition-colors"
                  />
                  {fieldErrors.phone && (
                    <p className="text-xs text-red-400">{fieldErrors.phone}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-subject" className="block text-xs font-semibold uppercase tracking-[0.12em] text-secondaryText">
                    Subject <span className="text-primaryAccent">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    required
                    name="subject"
                    placeholder="What is this regarding?"
                    className="w-full px-4 py-3 bg-primaryCanvas text-primaryText rounded-xl border border-subtle placeholder:text-secondaryText focus:outline-none focus:border-primaryAccent transition-colors"
                  />
                  {fieldErrors.subject && (
                    <p className="text-xs text-red-400">{fieldErrors.subject}</p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-[0.12em] text-secondaryText">
                  Message <span className="text-primaryAccent">*</span>
                </label>
                <textarea
                  id="contact-message"
                  required
                  name="message"
                  placeholder="Write your message here..."
                  rows={5}
                  className="w-full px-4 py-3 bg-primaryCanvas text-primaryText rounded-xl border border-subtle placeholder:text-secondaryText focus:outline-none focus:border-primaryAccent transition-colors resize-none"
                />
                {fieldErrors.message && (
                  <p className="text-xs text-red-400">{fieldErrors.message}</p>
                )}
              </div>

              {status === 'error' && errorMsg && (
                <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold text-sm transition-all hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ backgroundColor: 'var(--color-cta-accent)', color: '#080D10' }}
              >
                {status === 'sending' ? 'Sending Enquiry...' : 'Send Message'} <ArrowRight size={16} />
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </main>
  );
}
