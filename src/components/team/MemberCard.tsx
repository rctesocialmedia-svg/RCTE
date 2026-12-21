// src/components/team/MemberCard.tsx
"use client";
import { useRef, useState } from 'react';
import Image from 'next/image';
import type { TeamMember } from '@/data/clubData';

type MemberCardProps = {
  member: TeamMember;
  index: number;
  isDimmed: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onSelect: () => void;
};

export default function MemberCard({
  member,
  index,
  isDimmed,
  onHoverStart,
  onHoverEnd,
  onSelect,
}: MemberCardProps) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = cardRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / Math.max(rect.width, 1);
    const y = (e.clientY - rect.top) / Math.max(rect.height, 1);

    setTilt({
      rx: (0.5 - y) * 9,
      ry: (x - 0.5) * 9,
      mx: x * 100,
      my: y * 100,
      active: true,
    });
  };

  const handleMouseEnter = () => {
    onHoverStart();
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50, active: false });
    onHoverEnd();
  };

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={onSelect}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label={`View profile of ${member.name}, ${member.role}`}
      data-wall-card
      data-row-index={Math.floor(index / 4)}
      style={{
        transform: tilt.active
          ? `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(14px)`
          : isDimmed
          ? 'perspective(950px) scale(0.985)'
          : 'perspective(950px) rotateX(0deg) rotateY(0deg) translateZ(0px)',
        transition: tilt.active
          ? 'transform 0.12s ease-out, opacity 0.3s ease, border-color 0.25s ease'
          : 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease, border-color 0.25s ease',
      }}
      className={`group relative text-left w-full rounded-2xl border bg-cardSurface overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-primaryAccent ${
        tilt.active
          ? 'border-primaryAccent/65 shadow-[0_22px_45px_-18px_rgba(0,242,253,0.22)] z-10'
          : 'border-subtle'
      } ${isDimmed ? 'opacity-70' : 'opacity-100'}`}
    >
      {/* Cursor-following cyan spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
        style={{
          opacity: tilt.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${tilt.mx}% ${tilt.my}%, rgba(0, 242, 253, 0.16), transparent 65%)`,
        }}
      />

      {/* Portrait container with masked reveal & subtle parallax target */}
      <div
        data-wall-mask
        className="relative aspect-[4/5] w-full overflow-hidden bg-secondarySurface"
      >
        <div data-wall-parallax className="relative w-full h-[112%] -top-[6%]">
          {member.avatar ? (
            <Image
              src={member.avatar}
              alt={`${member.name} — ${member.role}`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.06]"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-primaryText font-bold text-3xl">
              {member.initials}
            </div>
          )}
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/45 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />
      </div>

      {/* Member Info */}
      <div
        data-wall-meta
        className="relative z-10 p-5 border-t border-subtle flex flex-col gap-1"
      >
        <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-primaryAccent">
          {member.role}
        </span>
        <h3 className="font-bold text-lg text-primaryText group-hover:text-primaryAccent transition-colors duration-200 leading-snug">
          {member.name}
        </h3>
      </div>
    </button>
  );
}
