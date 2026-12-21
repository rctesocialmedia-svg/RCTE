// src/components/team/CoreTeam3DGallery.tsx
"use client";
import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { TeamMember } from '@/data/clubData';

export default function CoreTeam3DGallery({ members }: { members: TeamMember[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef<number | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const total = members.length;
  const activeMember = members[activeIndex] ?? members[0];

  const goTo = useCallback(
    (nextIndex: number) => {
      const normalized = ((nextIndex % total) + total) % total;
      setActiveIndex(normalized);
    },
    [total]
  );

  // Subtle GSAP transition on active member metadata
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    gsap.fromTo(
      '.core3d-meta',
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out' }
    );
  }, [activeIndex]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
    setIsDragging(true);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    if (delta > 42) goTo(activeIndex - 1);
    else if (delta < -42) goTo(activeIndex + 1);
    dragStartX.current = null;
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') goTo(activeIndex - 1);
    if (e.key === 'ArrowRight') goTo(activeIndex + 1);
  };

  return (
    <section
      aria-label="Core Team 3D Gallery"
      className="border-t border-subtle bg-primarySurface/35 py-20 lg:py-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primaryAccent">
              01 · Core Team · Interactive 3D Stage
            </span>
            <h2 className="font-bold text-3xl sm:text-4xl lg:text-[46px] text-primaryText mt-2 tracking-[-0.02em]">
              Executive Council
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-secondaryText mr-2">
              Drag or Click
            </span>
            <button
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              aria-label="Previous Core Team member"
              className="w-11 h-11 rounded-full border border-subtle bg-cardSurface flex items-center justify-center text-primaryText hover:border-primaryAccent hover:text-primaryAccent transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => goTo(activeIndex + 1)}
              aria-label="Next Core Team member"
              className="w-11 h-11 rounded-full border border-subtle bg-cardSurface flex items-center justify-center text-primaryText hover:border-primaryAccent hover:text-primaryAccent transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* 3D Curved Gallery Stage */}
        <div
          ref={stageRef}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            dragStartX.current = null;
            setIsDragging(false);
          }}
          className={`relative h-[400px] sm:h-[460px] lg:h-[500px] w-full flex items-center justify-center select-none outline-none ${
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
                key={`${member.role}-${member.name}`}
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

        {/* Focused Member Information Panel + Quick Dots */}
        {activeMember && (
          <div className="core3d-meta flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-subtle pt-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primaryAccent">
                {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')} ·{' '}
                {activeMember.role}
              </span>
              <h3 className="font-extrabold text-2xl sm:text-3xl text-primaryText mt-1">
                {activeMember.name}
              </h3>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {members.map((m, idx) => (
                <button
                  key={`${m.name}-dot`}
                  type="button"
                  onClick={() => goTo(idx)}
                  aria-label={`Focus ${m.name}`}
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
