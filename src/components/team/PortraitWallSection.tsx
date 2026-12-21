// src/components/team/PortraitWallSection.tsx
"use client";
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import type { TeamMember } from '@/data/clubData';
import MemberCard from './MemberCard';

gsap.registerPlugin(ScrollTrigger);

type PortraitWallSectionProps = {
  sectionId?: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  members: TeamMember[];
  surfaceClass?: string;
};

export default function PortraitWallSection({
  sectionId,
  eyebrow,
  title,
  subtitle,
  members,
  surfaceClass = 'bg-primarySurface/35',
}: PortraitWallSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  // Close modal on Escape
  useEffect(() => {
    if (!selectedMember) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedMember(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedMember]);

  // GSAP ScrollTrigger staggered entrance, directional rows, and subtle image parallax
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.wall-heading',
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            once: true,
          },
        }
      );

      const cards = gsap.utils.toArray<HTMLElement>('[data-wall-card]', section);
      cards.forEach((card, idx) => {
        const rowIndex = Number(card.getAttribute('data-row-index') || 0);
        const xOffset = rowIndex % 2 === 0 ? -24 : 24;
        const mask = card.querySelector('[data-wall-mask]');
        const meta = card.querySelector('[data-wall-meta]');
        const parallaxEl = card.querySelector('[data-wall-parallax]');

        gsap.fromTo(
          card,
          { opacity: 0, y: 34, x: xOffset },
          {
            opacity: 1,
            y: 0,
            x: 0,
            duration: 0.65,
            delay: (idx % 4) * 0.07,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              once: true,
            },
          }
        );

        if (mask) {
          gsap.fromTo(
            mask,
            { clipPath: 'inset(14% 0% 0% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 0.75,
              delay: (idx % 4) * 0.07,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 88%',
                once: true,
              },
            }
          );
        }

        if (meta) {
          gsap.fromTo(
            meta,
            { opacity: 0, y: 12 },
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              delay: 0.14 + (idx % 4) * 0.07,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 88%',
                once: true,
              },
            }
          );
        }

        if (parallaxEl && window.innerWidth >= 1024) {
          gsap.fromTo(
            parallaxEl,
            { yPercent: -4 },
            {
              yPercent: 4,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [members.length]);

  return (
    <section
      id={sectionId}
      ref={sectionRef}
      className={`border-t border-subtle py-20 lg:py-28 ${surfaceClass}`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12">
        {/* Section Heading */}
        <div className="wall-heading flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-subtle pb-6">
          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primaryAccent">
              {eyebrow}
            </span>
            <h2 className="font-bold text-3xl sm:text-4xl lg:text-[46px] text-primaryText tracking-[-0.02em]">
              {title}
            </h2>
            <p className="text-secondaryText text-sm sm:text-base max-w-xl">{subtitle}</p>
          </div>
          <span className="text-xs font-semibold uppercase tracking-[0.12em] text-secondaryText shrink-0">
            {members.length} Members
          </span>
        </div>

        {/* Interactive 3D Portrait Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">
          {members.map((member, idx) => (
            <MemberCard
              key={`${member.role}-${member.name}-${idx}`}
              member={member}
              index={idx}
              isDimmed={hoveredIndex !== null && hoveredIndex !== idx}
              onHoverStart={() => setHoveredIndex(idx)}
              onHoverEnd={() => setHoveredIndex((prev) => (prev === idx ? null : prev))}
              onSelect={() => setSelectedMember(member)}
            />
          ))}
        </div>
      </div>

      {/* Animated Member Profile Modal */}
      <AnimatePresence>
        {selectedMember && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedMember.name} profile`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedMember(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full rounded-3xl border border-subtle bg-cardSurface overflow-hidden grid grid-cols-1 sm:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setSelectedMember(null)}
                aria-label="Close member profile"
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full border border-subtle bg-cardSurface/90 text-primaryText hover:text-primaryAccent hover:border-primaryAccent flex items-center justify-center transition-colors"
              >
                <X size={18} />
              </button>

              <div className="sm:col-span-6 relative aspect-[4/5] bg-secondarySurface">
                {selectedMember.avatar ? (
                  <Image
                    src={selectedMember.avatar}
                    alt={`${selectedMember.name} — ${selectedMember.role}`}
                    fill
                    sizes="(max-width: 640px) 100vw, 340px"
                    className="object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-primaryText font-bold text-4xl">
                    {selectedMember.initials}
                  </div>
                )}
              </div>

              <div className="sm:col-span-6 p-7 sm:p-8 flex flex-col justify-center gap-4">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primaryAccent">
                  {selectedMember.role}
                </span>
                <h3 className="font-extrabold text-3xl text-primaryText leading-tight">
                  {selectedMember.name}
                </h3>
                {selectedMember.bio && (
                  <p className="text-secondaryText text-sm sm:text-base leading-relaxed pt-2 border-t border-subtle">
                    {selectedMember.bio}
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
