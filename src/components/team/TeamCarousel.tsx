// src/components/team/TeamCarousel.tsx
"use client";
import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { TeamMember } from '@/data/clubData';

type TeamCarouselProps = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  members: TeamMember[];
  sectionId?: string;
  surfaceClass?: string;
};

export default function TeamCarousel({
  eyebrow,
  title,
  subtitle,
  members,
  sectionId,
  surfaceClass = 'bg-primarySurface/35',
}: TeamCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef<number | null>(null);
  const metaRef = useRef<HTMLDivElement>(null);

  const total = members.length;
  const activeMember = members[activeIndex] ?? members[0];

  const goTo = useCallback(
    (nextIndex: number) => {
      if (total === 0) return;
      const normalized = ((nextIndex % total) + total) % total;
      setActiveIndex(normalized);
    },
    [total]
  );

  // Animate selected member metadata smoothly on change
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !metaRef.current) return;
    gsap.fromTo(
      metaRef.current,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.38, ease: 'power3.out' }
    );
  }, [activeIndex]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
    setIsDragging(true);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    if (delta > 40) goTo(activeIndex - 1);
    else if (delta < -40) goTo(activeIndex + 1);
    dragStartX.current = null;
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goTo(activeIndex - 1);
    }
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goTo(activeIndex + 1);
    }
  };

  if (total === 0) return null;

  const counterText = `${String(activeIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

  return (
    <section
      id={sectionId}
      aria-label={`${title} 3D Carousel`}
      className={`border-t border-subtle py-20 lg:py-28 overflow-hidden ${surfaceClass}`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12">
        {/* Section Header + Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primaryAccent">
              {eyebrow}
            </span>
            <h2 className="font-bold text-3xl sm:text-4xl lg:text-[46px] text-primaryText tracking-[-0.02em]">
              {title}
            </h2>
            {subtitle && (
              <p className="text-secondaryText text-sm sm:text-base max-w-xl">{subtitle}</p>
            )}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-secondaryText mr-1">
              {counterText}
            </span>
            <button
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              aria-label={`Previous ${title} member`}
              className="w-11 h-11 rounded-full border border-subtle bg-cardSurface flex items-center justify-center text-primaryText hover:border-primaryAccent hover:text-primaryAccent transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => goTo(activeIndex + 1)}
              aria-label={`Next ${title} member`}
              className="w-11 h-11 rounded-full border border-subtle bg-cardSurface flex items-center justify-center text-primaryText hover:border-primaryAccent hover:text-primaryAccent transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* 3D Curved Gallery Stage */}
        <div
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label={title}
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            dragStartX.current = null;
            setIsDragging(false);
          }}
          className={`relative h-[400px] sm:h-[460px] lg:h-[500px] w-full flex items-center justify-center select-none outline-none focus-visible:ring-1 focus-visible:ring-primaryAccent/50 rounded-2xl ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
          style={{ perspective: '1400px', touchAction: 'pan-y' }}
        >
          {members.map((member, idx) => {
            let offset = idx - activeIndex;
            if (offset > total / 2) offset -= total;
            if (offset < -total / 2) offset += total;

            const absOffset = Math.abs(offset);
            const isVisible = absOffset <= 3;
            if (!isVisible) return null;

            const translateX = offset * 215;
            const translateZ = -absOffset * 130;
            const rotateY = offset * -18;
            const scale = offset === 0 ? 1 : Math.max(0.7, 1 - absOffset * 0.13);
            const opacity = offset === 0 ? 1 : Math.max(0.28, 1 - absOffset * 0.28);
            const zIndex = 20 - absOffset;

            return (
              <div
                key={`${member.role}-${member.name}-${idx}`}
                onClick={() => {
                  if (offset !== 0) goTo(idx);
                }}
                style={{
                  transform: `translate3d(${translateX}px, 0px, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                  opacity,
                  zIndex,
                  transition:
                    'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.55s ease',
                }}
                className={`absolute w-[230px] sm:w-[270px] lg:w-[300px] aspect-[4/5] rounded-2xl overflow-hidden border bg-cardSurface shadow-2xl ${
                  offset === 0
                    ? 'border-primaryAccent/70 ring-1 ring-primaryAccent/30'
                    : 'border-subtle cursor-pointer hover:border-primaryAccent/40'
                }`}
              >
                {member.avatar ? (
                  <Image
                    src={member.avatar}
                    alt={`${member.name} — ${member.role}`}
                    fill
                    sizes="(max-width: 640px) 230px, 300px"
                    className="object-cover object-top pointer-events-none"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-secondarySurface text-primaryText font-bold text-3xl">
                    {member.initials}
                  </div>
                )}

                <div
                  className={`absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/85 via-black/45 to-transparent transition-opacity duration-300 ${
                    offset === 0 ? 'opacity-100' : 'opacity-70'
                  }`}
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#00F2FD]">
                    {member.role}
                  </p>
                  <p className="font-bold text-base sm:text-lg text-white leading-tight mt-0.5">
                    {member.name}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Member Information Panel + Pagination */}
        {activeMember && (
          <div
            ref={metaRef}
            className="flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-subtle pt-6"
          >
            <div className="text-center sm:text-left">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primaryAccent">
                {counterText} · {activeMember.role}
              </span>
              <h3 className="font-extrabold text-2xl sm:text-3xl text-primaryText mt-1">
                {activeMember.name}
              </h3>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {members.map((m, idx) => (
                <button
                  key={`${m.name}-${m.role}-${idx}`}
                  type="button"
                  onClick={() => goTo(idx)}
                  aria-label={`Select ${m.name} (${m.role})`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? 'w-7 bg-primaryAccent'
                      : 'w-2 bg-subtle hover:bg-primaryAccent/50'
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
