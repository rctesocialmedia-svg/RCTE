// src/components/about/AboutHero.tsx
"use client";
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { clubData } from '@/data/clubData';

gsap.registerPlugin(ScrollTrigger);

export default function AboutHero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set(['.about-eyebrow', '.about-hero-line', '.about-hero-copy', '.about-hero-cta', '.about-collage-item'], {
          opacity: 1,
          y: 0,
          clipPath: 'inset(0% 0% 0% 0%)',
        });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo('.about-eyebrow', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45 })
        .fromTo(
          '.about-hero-line',
          { y: '105%', opacity: 0 },
          { y: '0%', opacity: 1, duration: 0.72, stagger: 0.08, ease: 'power4.out' },
          '-=0.2'
        )
        .fromTo('.about-hero-copy', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.55 }, '-=0.35')
        .fromTo(
          '.about-hero-cta',
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.45, stagger: 0.08 },
          '-=0.35'
        )
        .fromTo(
          '.about-collage-item',
          { clipPath: 'inset(14% 0% 0% 0%)', opacity: 0, scale: 1.05 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            scale: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
          },
          '-=0.55'
        );

      if (window.innerWidth >= 1024) {
        gsap.to('.about-parallax-main', {
          y: 36,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
        gsap.to('.about-parallax-float', {
          y: -28,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[82svh] flex flex-col justify-between max-w-7xl mx-auto px-6 sm:px-8 pt-6 pb-10 lg:pt-10 lg:pb-12"
    >
      {/* Subtle cyan ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden dark:block absolute -top-10 right-8 w-80 h-80 rounded-full opacity-15 blur-3xl"
        style={{ background: '#00DDEB' }}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center my-auto">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7 space-y-6">
          <p className="about-eyebrow text-xs font-semibold uppercase tracking-[0.14em] text-primaryAccent">
            {clubData.clubName} · EST. 2017 · {clubData.district}
          </p>

          <h1 className="font-extrabold text-5xl sm:text-6xl lg:text-[68px] text-primaryText leading-[1.03] tracking-[-0.025em]">
            <span className="block overflow-hidden">
              <span className="about-hero-line block">MORE THAN</span>
            </span>
            <span className="block overflow-hidden">
              <span className="about-hero-line block text-primaryAccent">A CLUB.</span>
            </span>
            <span className="block overflow-hidden">
              <span className="about-hero-line block">A COMMUNITY</span>
            </span>
            <span className="block overflow-hidden">
              <span className="about-hero-line block">IN MOTION.</span>
            </span>
          </h1>

          <p className="about-hero-copy text-secondaryText text-base sm:text-lg leading-relaxed max-w-xl">
            A community of young minds, bold ideas and meaningful impact. Since 2017, we have been
            creating opportunities to lead, connect, serve and grow across Thane.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <a
              href="#our-journey"
              className="about-hero-cta inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-200 hover:brightness-110"
              style={{ backgroundColor: 'var(--color-cta-accent)', color: '#080D10' }}
            >
              OUR JOURNEY <ArrowRight size={15} />
            </a>
            <Link
              href="/projects"
              className="about-hero-cta inline-flex items-center gap-2 px-6 py-3 rounded-full border border-subtle bg-cardSurface text-primaryText text-sm font-semibold hover:border-primaryAccent hover:text-primaryAccent transition-colors"
            >
              EXPLORE OUR WORK
            </Link>
          </div>
        </div>

        {/* Right Collage of Real RCTE Photographs */}
        <div className="lg:col-span-5" style={{ perspective: '1200px' }}>
          <div className="relative h-[380px] sm:h-[450px] lg:h-[490px] w-full max-w-md mx-auto lg:max-w-none">
            {/* Primary Dominant Photograph */}
            <div
              className="about-collage-item about-parallax-main absolute top-2 right-0 w-[82%] h-[78%] rounded-2xl overflow-hidden border border-subtle bg-secondarySurface shadow-2xl"
              style={{ transform: 'rotateY(-4deg)' }}
            >
              <Image
                src="/images/Projects/club service/aapli_pahat/IMG-20261108-WA0021.jpg"
                alt="RCTE Members during Aapli Pahat"
                fill
                priority
                sizes="(max-width: 1024px) 82vw, 35vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
              <span className="absolute bottom-3 left-3.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/90">
                THANE, INDIA · EST. 2017
              </span>
            </div>

            {/* Overlapping Secondary Photograph */}
            <div className="about-collage-item about-parallax-float hidden sm:block absolute bottom-0 left-0 w-[52%] h-[46%] rounded-2xl overflow-hidden border-2 border-primaryCanvas bg-secondarySurface shadow-xl">
              <Image
                src="/images/Projects/PRM/Mahotsav5.0/IMG_1139.JPG"
                alt="Mahotsav 5.0 Celebration"
                fill
                sizes="(max-width: 1024px) 45vw, 22vw"
                className="object-cover"
              />
            </div>

            {/* Accent Photographic Strip */}
            <div className="about-collage-item hidden sm:block absolute top-10 left-3 w-[22%] h-[42%] rounded-xl overflow-hidden border border-subtle bg-secondarySurface shadow-lg">
              <Image
                src="/images/Projects/community service/tree_plantation/IMG-20260718-WA0140.jpg"
                alt="Tree Plantation Drive"
                fill
                sizes="15vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#who-we-are"
        className="mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-secondaryText hover:text-primaryAccent transition-colors w-fit"
      >
        <ArrowDown size={14} className="text-primaryAccent animate-bounce" />
        Scroll to explore
      </a>
    </section>
  );
}
