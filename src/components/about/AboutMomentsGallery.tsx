// src/components/about/AboutMomentsGallery.tsx
"use client";
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const moments = [
  {
    src: '/images/Projects/community service/tree_plantation/IMG-20260718-WA0143.jpg',
    label: 'Community Activities',
    span: 'md:col-span-6 aspect-[16/10]',
  },
  {
    src: '/images/Projects/Sports/Avenue_alley/IMG-20260711-WA0031.jpg',
    label: 'Workshops & Avenues',
    span: 'md:col-span-6 aspect-[16/10]',
  },
  {
    src: '/images/Projects/club service/Potluck/IMG_0975.jpg',
    label: 'Fellowship',
    span: 'md:col-span-4 aspect-[4/3]',
  },
  {
    src: '/images/Projects/PRM/Pet_Parade/IMG_0843.jpg',
    label: 'Club Celebrations',
    span: 'md:col-span-4 aspect-[4/3]',
  },
  {
    src: '/images/Projects/social media/Lost_files/IMG_1296.JPG',
    label: 'Behind the Scenes',
    span: 'md:col-span-4 aspect-[4/3]',
  },
];

export default function AboutMomentsGallery() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.moment-tile',
        { clipPath: 'inset(10% 0% 0% 0%)', opacity: 0, y: 18 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 78%', once: true },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="border-t border-subtle bg-primaryCanvas">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16 lg:py-24 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primaryAccent">
              Moments That Define Us
            </span>
            <h2 className="font-extrabold text-3xl sm:text-4xl lg:text-[46px] text-primaryText leading-[1.08] tracking-[-0.02em]">
              NOT JUST WHAT WE DO.
              <br />
              WHO WE BECOME.
            </h2>
          </div>

          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-200 hover:brightness-110 w-fit"
            style={{ backgroundColor: 'var(--color-cta-accent)', color: '#080D10' }}
          >
            EXPLORE GALLERY <ArrowRight size={15} />
          </Link>
        </div>

        {/* Staggered Editorial Photo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {moments.map((item) => (
            <Link
              key={item.src}
              href="/gallery"
              className={`moment-tile group relative rounded-2xl overflow-hidden border border-subtle bg-secondarySurface ${item.span}`}
            >
              <Image
                src={item.src}
                alt={item.label}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
              <span className="absolute bottom-3.5 left-4 text-xs font-semibold uppercase tracking-[0.12em] text-white">
                {item.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
