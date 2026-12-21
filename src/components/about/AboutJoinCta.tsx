// src/components/about/AboutJoinCta.tsx
"use client";
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function AboutJoinCta() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.join-reveal',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 78%', once: true },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-t border-subtle bg-primarySurface/55"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none hidden dark:block absolute -bottom-24 right-0 w-96 h-96 rounded-full opacity-15 blur-3xl"
        style={{ background: '#00DDEB' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 py-20 lg:py-28 space-y-8">
        <span className="join-reveal inline-block text-xs font-semibold uppercase tracking-[0.14em] text-primaryAccent">
          Join The Movement
        </span>

        <h2 className="join-reveal font-extrabold text-4xl sm:text-6xl lg:text-[68px] text-primaryText leading-[1.03] tracking-[-0.025em] max-w-4xl">
          MORE THAN A CLUB.
          <br />
          <span className="text-primaryAccent">A PLACE TO MAKE A DIFFERENCE.</span>
        </h2>

        <p className="join-reveal text-secondaryText text-base sm:text-xl leading-relaxed max-w-2xl">
          Bring your ideas, your energy and your passion. Be part of a community that believes in
          making every moment count.
        </p>

        <div className="join-reveal flex flex-wrap items-center gap-4 pt-2">
          <Link
            href="/join"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold transition-all duration-200 hover:brightness-110"
            style={{ backgroundColor: 'var(--color-cta-accent)', color: '#080D10' }}
          >
            BECOME A ROTARACTOR. <ArrowRight size={15} />
          </Link>
          <Link
            href="/team"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-subtle bg-cardSurface text-primaryText text-sm font-semibold hover:border-primaryAccent hover:text-primaryAccent transition-colors"
          >
            MEET OUR TEAM.
          </Link>
        </div>
      </div>
    </section>
  );
}
