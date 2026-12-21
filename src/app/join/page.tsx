// src/app/join/page.tsx
"use client";
import { useState } from 'react';
import { motion } from 'framer-motion';
import { PartyPopper, ArrowRight } from 'lucide-react';
import { clubData } from '@/data/clubData';

const AREAS_OF_INTEREST = [
  'Community Service',
  'Club Service',
  'Sports',
  'Public Relations and Marketing',
  'Digital Communications',
  'International Service',
  'Professional Development',
  'Event Management',
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validatePhone(phone: string) {
  if (!/^[+\d\s().-]{7,20}$/.test(phone)) return false;
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

export default function JoinPage() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [ackStatus, setAckStatus] = useState<'sent' | 'skipped_testing_mode' | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'sending') return;

    const form = e.currentTarget;
    const fd = new FormData(form);

    const ageStr = String(fd.get('age') ?? '').trim();
    const ageNum = Number(ageStr);

    const payload = {
      fullName: String(fd.get('fullName') ?? '').trim(),
      email: String(fd.get('email') ?? '').trim(),
      phone: String(fd.get('phone') ?? '').trim(),
      age: ageStr,
      collegeOrOrg: String(fd.get('collegeOrOrg') ?? '').trim(),
      occupation: String(fd.get('occupation') ?? '').trim(),
      city: String(fd.get('city') ?? '').trim(),
      areasOfInterest: fd.getAll('areasOfInterest').map(String),
      motivation: String(fd.get('motivation') ?? '').trim(),
      consent: fd.get('consent') === 'on',
      website: String(fd.get('website') ?? '').trim(),
    };

    const errors: Record<string, string> = {};
    if (payload.fullName.length < 2) errors.fullName = 'Please enter your full name.';
    if (!EMAIL_REGEX.test(payload.email)) errors.email = 'Please enter a valid email address.';
    if (!validatePhone(payload.phone)) errors.phone = 'Please enter a valid phone number.';
    if (!Number.isInteger(ageNum) || ageNum < 15 || ageNum > 99) {
      errors.age = 'Please enter a valid age (15–99).';
    }
    if (payload.collegeOrOrg.length < 2) {
      errors.collegeOrOrg = 'Please enter your college or organisation.';
    }
    if (payload.occupation.length < 2) {
      errors.occupation = 'Please enter your current education or occupation.';
    }
    if (payload.city.length < 2) errors.city = 'Please enter your city.';
    if (payload.areasOfInterest.length === 0) {
      errors.areasOfInterest = 'Please select at least one area of interest.';
    }
    if (payload.motivation.length < 10) {
      errors.motivation = 'Please tell us why you want to join (at least 10 characters).';
    }
    if (!payload.consent) {
      errors.consent = 'Please agree to be contacted by the RCTE team.';
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatus('error');
      setErrorMsg('Please review the highlighted fields before submitting.');
      return;
    }

    setFieldErrors({});
    setErrorMsg('');
    setStatus('sending');

    try {
      const res = await fetch('/api/join', {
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
          body?.error || `Could not submit application. Please email ${clubData.contact.email} directly.`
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
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 space-y-5">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-primaryAccent">
            Membership · {clubData.theme.rotaryYear}
          </span>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-primaryText leading-[1.06] tracking-[-0.03em]">
            Join <span className="text-primaryAccent">{clubData.shortName}</span>
          </h1>
          <p className="text-secondaryText leading-relaxed">
            Become part of {clubData.clubName} ({clubData.district}). Complete the membership
            application and our team will reach out regarding the next steps.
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
              <h2 className="font-display font-bold text-2xl text-primaryText">
                Application Received!
              </h2>
              <p className="text-secondaryText max-w-md mx-auto">
                {ackStatus === 'sent'
                  ? `Thank you for applying to join ${clubData.clubName}. We've sent a confirmation email and our team will contact you regarding the next steps.`
                  : `Thank you for applying to join ${clubData.clubName}. Your application has been delivered to our team, who will contact you regarding the next steps.`}
              </p>
              <button
                type="button"
                onClick={() => {
                  setStatus('idle');
                  setAckStatus(null);
                }}
                className="text-sm font-semibold text-primaryAccent underline underline-offset-4"
              >
                Submit another response
              </button>
            </motion.div>
          ) : (
            <motion.form
              noValidate
              onSubmit={handleSubmit}
              className="rounded-3xl border border-subtle bg-cardSurface p-6 sm:p-8 space-y-5"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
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
                  <label htmlFor="join-fullName" className="block text-xs font-semibold uppercase tracking-[0.12em] text-secondaryText">
                    Full Name <span className="text-primaryAccent">*</span>
                  </label>
                  <input
                    id="join-fullName"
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
                  <label htmlFor="join-email" className="block text-xs font-semibold uppercase tracking-[0.12em] text-secondaryText">
                    Email Address <span className="text-primaryAccent">*</span>
                  </label>
                  <input
                    id="join-email"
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

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2 space-y-1.5">
                  <label htmlFor="join-phone" className="block text-xs font-semibold uppercase tracking-[0.12em] text-secondaryText">
                    Phone Number <span className="text-primaryAccent">*</span>
                  </label>
                  <input
                    id="join-phone"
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
                  <label htmlFor="join-age" className="block text-xs font-semibold uppercase tracking-[0.12em] text-secondaryText">
                    Age <span className="text-primaryAccent">*</span>
                  </label>
                  <input
                    id="join-age"
                    required
                    type="number"
                    min={15}
                    max={99}
                    name="age"
                    placeholder="e.g. 20"
                    className="w-full px-4 py-3 bg-primaryCanvas text-primaryText rounded-xl border border-subtle placeholder:text-secondaryText focus:outline-none focus:border-primaryAccent transition-colors"
                  />
                  {fieldErrors.age && (
                    <p className="text-xs text-red-400">{fieldErrors.age}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="join-collegeOrOrg" className="block text-xs font-semibold uppercase tracking-[0.12em] text-secondaryText">
                    College / Organisation <span className="text-primaryAccent">*</span>
                  </label>
                  <input
                    id="join-collegeOrOrg"
                    required
                    name="collegeOrOrg"
                    placeholder="Your college or workplace"
                    className="w-full px-4 py-3 bg-primaryCanvas text-primaryText rounded-xl border border-subtle placeholder:text-secondaryText focus:outline-none focus:border-primaryAccent transition-colors"
                  />
                  {fieldErrors.collegeOrOrg && (
                    <p className="text-xs text-red-400">{fieldErrors.collegeOrOrg}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="join-occupation" className="block text-xs font-semibold uppercase tracking-[0.12em] text-secondaryText">
                    Current Education / Occupation <span className="text-primaryAccent">*</span>
                  </label>
                  <input
                    id="join-occupation"
                    required
                    name="occupation"
                    placeholder="e.g. B.E. Computer Engineering / Analyst"
                    className="w-full px-4 py-3 bg-primaryCanvas text-primaryText rounded-xl border border-subtle placeholder:text-secondaryText focus:outline-none focus:border-primaryAccent transition-colors"
                  />
                  {fieldErrors.occupation && (
                    <p className="text-xs text-red-400">{fieldErrors.occupation}</p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="join-city" className="block text-xs font-semibold uppercase tracking-[0.12em] text-secondaryText">
                  City <span className="text-primaryAccent">*</span>
                </label>
                <input
                  id="join-city"
                  required
                  name="city"
                  placeholder="e.g. Thane"
                  className="w-full px-4 py-3 bg-primaryCanvas text-primaryText rounded-xl border border-subtle placeholder:text-secondaryText focus:outline-none focus:border-primaryAccent transition-colors"
                />
                {fieldErrors.city && (
                  <p className="text-xs text-red-400">{fieldErrors.city}</p>
                )}
              </div>

              <fieldset className="space-y-3 pt-1">
                <legend className="text-xs font-semibold uppercase tracking-[0.12em] text-secondaryText">
                  Areas of Interest <span className="text-primaryAccent">*</span>
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {AREAS_OF_INTEREST.map((area) => (
                    <label
                      key={area}
                      className="flex items-center gap-3 p-3 rounded-xl border border-subtle bg-primaryCanvas/60 cursor-pointer hover:border-primaryAccent transition-colors"
                    >
                      <input
                        type="checkbox"
                        name="areasOfInterest"
                        value={area}
                        className="w-4 h-4 rounded border-subtle text-primaryAccent focus:ring-0"
                      />
                      <span className="text-primaryText text-sm">{area}</span>
                    </label>
                  ))}
                </div>
                {fieldErrors.areasOfInterest && (
                  <p className="text-xs text-red-400">{fieldErrors.areasOfInterest}</p>
                )}
              </fieldset>

              <div className="space-y-1.5">
                <label htmlFor="join-motivation" className="block text-xs font-semibold uppercase tracking-[0.12em] text-secondaryText">
                  Why do you want to join Rotaract? <span className="text-primaryAccent">*</span>
                </label>
                <textarea
                  id="join-motivation"
                  required
                  name="motivation"
                  placeholder="Tell us about your motivation and what excites you about RCTE..."
                  rows={4}
                  className="w-full px-4 py-3 bg-primaryCanvas text-primaryText rounded-xl border border-subtle placeholder:text-secondaryText focus:outline-none focus:border-primaryAccent transition-colors resize-none"
                />
                {fieldErrors.motivation && (
                  <p className="text-xs text-red-400">{fieldErrors.motivation}</p>
                )}
              </div>

              <div className="space-y-1.5 pt-1">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="consent"
                    className="mt-1 w-4 h-4 rounded border-subtle text-primaryAccent focus:ring-0"
                  />
                  <span className="text-sm text-secondaryText leading-relaxed">
                    I agree to be contacted by the Rotaract Club of Thane East team regarding my
                    membership application. <span className="text-primaryAccent">*</span>
                  </span>
                </label>
                {fieldErrors.consent && (
                  <p className="text-xs text-red-400">{fieldErrors.consent}</p>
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
                {status === 'sending' ? 'Submitting Application...' : 'Submit Application'}{' '}
                <ArrowRight size={16} />
              </button>
            </motion.form>
          )}
        </div>
      </div>
    </main>
  );
}
