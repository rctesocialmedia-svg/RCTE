// src/components/team/BodHorizontalScroll.tsx
"use client";
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { TeamMember } from '@/data/clubData';

gsap.registerPlugin(ScrollTrigger);

export default function BodHorizontalScroll({ members }: { members: TeamMember[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth + 140);

      gsap.fromTo(
        '.bod-heading',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            once: true,
          },
        }
      );

      const tween = gsap.to(track, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.max(track.scrollWidth - window.innerWidth + 240, 800)}`,
          pin: true,
          scrub: 0.85,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, [members.length]);

  return (
    <section
      ref={sectionRef}
      aria-label="Board of Directors Horizontal Showcase"
      className="relative border-t border-subtle bg-primaryCanvas overflow-hidden"
    >
      <div className="lg:min-h-screen flex flex-col justify-center py-20 lg:py-24 space-y-10">
        {/* Heading */}
        <div className="bod-heading max-w-7xl w-full mx-auto px-6 sm:px-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primaryAccent">
              02 · Board of Directors (BOD)
            </span>
            <h2 className="font-bold text-3xl sm:text-4xl lg:text-[46px] text-primaryText mt-2 tracking-[-0.02em]">
              Portfolio Directors
            </h2>
          </div>
          <p className="text-secondaryText text-sm sm:text-base max-w-md">
            Twelve directors leading community service, sports, club service, international
            fellowship, and communications.
          </p>
        </div>

        {/* Desktop Horizontal Pinned Track / Mobile Swipeable Grid */}
        <div
          ref={trackRef}
          className="flex lg:w-max overflow-x-auto lg:overflow-visible gap-6 px-6 sm:px-8 lg:px-16 pb-4 lg:pb-0 snap-x snap-mandatory lg:snap-none"
        >
          {members.map((member, idx) => (
            <article
              key={`${member.role}-${member.name}`}
              className="group snap-start shrink-0 w-[260px] sm:w-[290px] lg:w-[310px] rounded-2xl border border-subtle bg-cardSurface overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-primaryAccent/60"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-secondarySurface">
                {member.avatar ? (
                  <Image
                    src={member.avatar}
                    alt={`${member.name} — ${member.role}`}
                    fill
                    sizes="(max-width: 640px) 260px, 310px"
                    className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-primaryText font-bold text-2xl">
                    {member.initials}
                  </div>
                )}
              </div>

              <div className="p-5 border-t border-subtle space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-primaryAccent">
                    {member.role}
                  </span>
                  <span className="text-[11px] font-medium text-secondaryText">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="font-bold text-lg text-primaryText group-hover:text-primaryAccent transition-colors">
                  {member.name}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
