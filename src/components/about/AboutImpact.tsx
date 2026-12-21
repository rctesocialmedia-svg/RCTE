// src/components/about/AboutImpact.tsx
"use client";
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { clubData } from '@/data/clubData';
import { projectsData } from '@/data/projectsData';
import { CountUpMetric } from './MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

const documentaryFrames = [
  {
    label: 'Community Service',
    src: '/images/Projects/community service/Hope_on_Streets/IMG_2816.JPG',
  },
  {
    label: 'Sports',
    src: '/images/Projects/Sports/Beast_cup_5.0/IMG_9404.JPG',
  },
  {
    label: 'Club Service',
    src: '/images/Projects/club service/aapli_pahat/IMG-20261108-WA0261.jpg',
  },
  {
    label: 'International Service',
    src: '/images/Projects/International service/Paws_memory/Photo from Swastik Thanekar.jpg',
  },
  {
    label: 'PRM',
    src: '/images/Projects/PRM/Mahotsav5.0/IMG_9014.JPG',
  },
];

export default function AboutImpact() {
  const sectionRef = useRef<HTMLElement>(null);

  const metrics = [
    ...clubData.metrics.map((m) => ({ label: m.label, value: m.value })),
    { label: 'Documented Initiatives', value: String(projectsData.length) },
  ];

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.impact-stat',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 78%', once: true },
        }
      );

      gsap.fromTo(
        '.impact-frame',
        { clipPath: 'inset(12% 0% 0% 0%)', opacity: 0 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          duration: 0.65,
          stagger: 0.06,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.impact-strip', start: 'top 84%', once: true },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="border-t border-subtle bg-primaryCanvas">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16 lg:py-24 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primaryAccent">
              Our Impact
            </span>
            <h2 className="font-extrabold text-3xl sm:text-4xl lg:text-[46px] text-primaryText tracking-[-0.02em]">
              SMALL ACTIONS. MEANINGFUL CHANGE.
            </h2>
          </div>
          <p className="text-secondaryText text-sm sm:text-base max-w-md">
            Consistent grassroots action, fellowship, and youth leadership across Thane.
          </p>
        </div>

        {/* Statistics Band */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 border-y border-subtle py-10">
          {metrics.map((m) => (
            <div key={m.label} className="impact-stat space-y-2">
              <div className="font-extrabold text-4xl sm:text-5xl lg:text-6xl text-primaryText tracking-[-0.03em]">
                <CountUpMetric value={m.value} />
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primaryAccent">
                {m.label}
              </p>
            </div>
          ))}
        </div>

        {/* Real Documentary Photo Strip */}
        <div className="impact-strip grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {documentaryFrames.map((frame) => (
            <div
              key={frame.label}
              className="impact-frame group rounded-xl overflow-hidden border border-subtle bg-cardSurface"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-secondarySurface">
                <Image
                  src={frame.src}
                  alt={frame.label}
                  fill
                  sizes="(max-width: 640px) 50vw, 20vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                />
              </div>
              <div className="px-3.5 py-2.5 border-t border-subtle">
                <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-secondaryText group-hover:text-primaryAccent transition-colors">
                  {frame.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
