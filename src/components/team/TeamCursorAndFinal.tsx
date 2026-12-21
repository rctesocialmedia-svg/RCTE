// src/components/team/TeamCursorAndFinal.tsx
"use client";
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const FINAL_LINES = ['ONE TEAM.', 'ONE MOVEMENT.', 'INFINITE STORIES.'];

export default function TeamCursorAndFinal() {
  const sectionRef = useRef<HTMLElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);

  // Desktop-only interactive cursor follower + magnetic CTA button
  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    const dot = cursorDotRef.current;
    const section = sectionRef.current;
    const cta = ctaRef.current;
    if (!dot || !section) return;

    const pos = { x: -100, y: -100, tx: -100, ty: -100 };
    let active = false;

    const onMove = (e: PointerEvent) => {
      pos.tx = e.clientX;
      pos.ty = e.clientY;
    };

    const onEnter = () => {
      active = true;
      gsap.to(dot, { opacity: 1, scale: 1, duration: 0.25 });
    };

    const onLeave = () => {
      active = false;
      gsap.to(dot, { opacity: 0, scale: 0.6, duration: 0.25 });
    };

    section.addEventListener('pointerenter', onEnter);
    section.addEventListener('pointerleave', onLeave);
    window.addEventListener('pointermove', onMove, { passive: true });

    // Magnetic button pull
    const onCtaMove = (e: MouseEvent) => {
      if (!cta) return;
      const rect = cta.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.25;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.25;
      gsap.to(cta, { x: dx, y: dy, duration: 0.3, ease: 'power2.out' });
    };
    const onCtaLeave = () => {
      if (!cta) return;
      gsap.to(cta, { x: 0, y: 0, duration: 0.4, ease: 'elastic.out(1, 0.4)' });
    };

    cta?.addEventListener('mousemove', onCtaMove);
    cta?.addEventListener('mouseleave', onCtaLeave);

    let rafId = 0;
    const tick = () => {
      rafId = requestAnimationFrame(tick);
      if (!active) return;
      pos.x += (pos.tx - pos.x) * 0.16;
      pos.y += (pos.ty - pos.y) * 0.16;
      dot.style.transform = `translate3d(${pos.x - 16}px, ${pos.y - 16}px, 0)`;
    };
    tick();

    return () => {
      cancelAnimationFrame(rafId);
      section.removeEventListener('pointerenter', onEnter);
      section.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('pointermove', onMove);
      cta?.removeEventListener('mousemove', onCtaMove);
      cta?.removeEventListener('mouseleave', onCtaLeave);
    };
  }, []);

  // Final SplitText + Cyan light sweep
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set(['.final-char', '.final-cta'], { opacity: 1, y: 0 });
        return;
      }

      gsap.fromTo(
        '.final-char',
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.02,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.final-sweep',
        { x: '-100%' },
        {
          x: '220%',
          duration: 1.4,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-t border-subtle bg-primarySurface/50 py-24 lg:py-36"
    >
      {/* Desktop-only subtle cyan cursor aura */}
      <div
        ref={cursorDotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-40 w-8 h-8 rounded-full border border-primaryAccent/60 bg-primaryAccent/15 opacity-0 hidden lg:block"
      />

      {/* Subtle cyan light sweep */}
      <div
        aria-hidden="true"
        className="final-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 opacity-15 blur-3xl"
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(0, 242, 253, 0.45), transparent)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 space-y-10">
        <h2 className="font-extrabold text-5xl sm:text-7xl lg:text-[84px] leading-[1.0] tracking-[-0.03em]">
          {FINAL_LINES.map((line, lineIdx) => (
            <span
              key={line}
              className={`block overflow-hidden ${
                lineIdx === 2 ? 'text-primaryAccent' : 'text-primaryText'
              }`}
            >
              {line.split('').map((ch, idx) => (
                <span key={`${ch}-${idx}`} className="final-char inline-block" aria-hidden="true">
                  {ch === ' ' ? '\u00A0' : ch}
                </span>
              ))}
              <span className="sr-only">{line}</span>
            </span>
          ))}
        </h2>

        <div className="final-cta flex flex-wrap items-center gap-4">
          <Link
            ref={ctaRef}
            href="/join"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold transition-all duration-200 hover:brightness-110"
            style={{ backgroundColor: 'var(--color-cta-accent)', color: '#080D10' }}
          >
            Join the Movement <ArrowRight size={16} />
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-subtle bg-cardSurface text-primaryText text-sm font-semibold hover:border-primaryAccent hover:text-primaryAccent transition-colors"
          >
            Explore Our Work
          </Link>
        </div>
      </div>
    </section>
  );
}
