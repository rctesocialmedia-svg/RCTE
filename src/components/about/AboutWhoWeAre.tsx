// src/components/about/AboutWhoWeAre.tsx
"use client";
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { clubData } from '@/data/clubData';

gsap.registerPlugin(ScrollTrigger);

export default function AboutWhoWeAre() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.who-photo',
        { clipPath: 'inset(12% 0% 0% 0%)', opacity: 0, scale: 1.04 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          scale: 1,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 78%', once: true },
        }
      );
      gsap.fromTo(
        '.who-copy',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 76%', once: true },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="who-we-are"
      ref={sectionRef}
      className="border-t border-subtle bg-primarySurface/45 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Large Club Photograph */}
        <div className="lg:col-span-6">
          <div className="who-photo relative aspect-[16/11] rounded-2xl overflow-hidden border border-subtle bg-secondarySurface">
            <Image
              src="/images/Projects/club service/Garba_scene_on/IMG-20261016-WA0085.jpg"
              alt="Rotaract Club of Thane East community fellowship"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Editorial Introduction */}
        <div className="lg:col-span-6 space-y-5">
          <span className="who-copy inline-block text-xs font-semibold uppercase tracking-[0.14em] text-primaryAccent">
            Who We Are
          </span>

          <h2 className="who-copy font-extrabold text-3xl sm:text-4xl lg:text-[44px] text-primaryText leading-[1.08] tracking-[-0.02em]">
            A LITTLE ABOUT US.
          </h2>

          <p className="who-copy text-secondaryText text-base sm:text-lg leading-relaxed">
            The <strong className="text-primaryText font-semibold">{clubData.clubName}</strong> is a
            youth-led community operating under{' '}
            <strong className="text-primaryText font-semibold">{clubData.district}</strong> and
            proudly sponsored by the{' '}
            <strong className="text-primaryText font-semibold">{clubData.parentClub}</strong>.
          </p>

          <p className="who-copy text-secondaryText text-base leading-relaxed">
            Bringing together students and young professionals across Thane, we unite service,
            fellowship, and hands-on leadership to turn shared energy into real civic impact. For{' '}
            {clubData.theme.rotaryYear}, our guiding theme is{' '}
            <span className="text-primaryAccent font-semibold">
              {clubData.theme.name} — {clubData.theme.tagline}
            </span>
            .
          </p>

          <div className="who-copy pt-3 border-t border-subtle grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs uppercase tracking-[0.1em]">
            <div>
              <span className="block text-secondaryText">Founded</span>
              <span className="block font-bold text-sm text-primaryText mt-0.5">2017</span>
            </div>
            <div>
              <span className="block text-secondaryText">District</span>
              <span className="block font-bold text-sm text-primaryText mt-0.5">RID 3142</span>
            </div>
            <div>
              <span className="block text-secondaryText">Sponsor</span>
              <span className="block font-bold text-sm text-primaryText mt-0.5">RC Thane East</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
