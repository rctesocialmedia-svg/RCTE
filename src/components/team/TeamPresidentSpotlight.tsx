// src/components/team/TeamPresidentSpotlight.tsx
"use client";
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { clubData, type TeamMember } from '@/data/clubData';
import LiquidPortrait from './LiquidPortrait';

gsap.registerPlugin(ScrollTrigger);

export default function TeamPresidentSpotlight({ president }: { president: TeamMember }) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set(
          ['.pres-frame', '.pres-mask', '.pres-char', '.pres-badge', '.pres-line', '.pres-meta'],
          { opacity: 1, y: 0, scale: 1, scaleX: 1, clipPath: 'inset(0% 0% 0% 0%)' }
        );
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          once: true,
        },
      });

      tl.fromTo(
        '.pres-frame',
        { opacity: 0, y: 36 },
        { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' }
      )
        .fromTo(
          '.pres-mask',
          { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.08 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1,
            duration: 0.9,
            ease: 'power3.out',
          },
          '-=0.35'
        )
        .fromTo(
          '.pres-badge',
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' },
          '-=0.55'
        )
        .fromTo(
          '.pres-char',
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.025,
            ease: 'power3.out',
          },
          '-=0.45'
        )
        .fromTo(
          '.pres-line',
          { scaleX: 0 },
          { scaleX: 1, duration: 0.7, ease: 'power3.out', transformOrigin: 'left center' },
          '-=0.35'
        )
        .fromTo(
          '.pres-meta',
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.45, stagger: 0.08, ease: 'power2.out' },
          '-=0.45'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="president-scene"
      ref={sectionRef}
      className="max-w-7xl mx-auto px-6 sm:px-8 py-20 lg:py-28 scroll-mt-24"
    >
      <div className="pres-frame relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center rounded-3xl border border-subtle bg-cardSurface p-6 sm:p-10 lg:p-12 overflow-hidden">
        {/* Decorative Cyan Corner Accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full opacity-15 blur-3xl"
          style={{ background: 'var(--color-primary-accent)' }}
        />

        {/* Masked Portrait */}
        <div className="lg:col-span-5 relative">
          <div className="pres-mask rounded-2xl overflow-hidden border border-subtle max-w-md mx-auto lg:mx-0">
            <LiquidPortrait
              src={president.avatar || '/images/core/Maulik.jpg'}
              alt={`${president.name} — ${president.role}`}
              aspectClass="aspect-[4/5]"
              priority
            />
          </div>
        </div>

        {/* Cinematic Typography */}
        <div className="lg:col-span-7 space-y-6 relative z-10">
          <div className="pres-badge">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-subtle bg-secondarySurface text-xs font-semibold uppercase tracking-[0.12em] text-primaryAccent">
              <span className="w-1.5 h-1.5 rounded-full bg-primaryAccent" />
              {president.role} · {clubData.theme.rotaryYear}
            </span>
          </div>

          <h2 className="font-extrabold text-4xl sm:text-5xl lg:text-[60px] text-primaryText leading-[1.04] tracking-[-0.025em] overflow-hidden">
            {president.name.split('').map((ch, idx) => (
              <span key={`${ch}-${idx}`} className="pres-char inline-block" aria-hidden="true">
                {ch === ' ' ? '\u00A0' : ch}
              </span>
            ))}
            <span className="sr-only">{president.name}</span>
          </h2>

          <div className="pres-line h-[2px] w-28 bg-primaryAccent" />

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm sm:text-base text-secondaryText">
            <span className="pres-meta">{clubData.clubName}</span>
            <span className="pres-meta text-primaryAccent">·</span>
            <span className="pres-meta">{clubData.district}</span>
            <span className="pres-meta text-primaryAccent">·</span>
            <span className="pres-meta">
              Theme: <strong className="text-primaryText">{clubData.theme.name}</strong>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
