// src/components/about/AboutStoryTimeline.tsx
"use client";
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';
import { clubData } from '@/data/clubData';

gsap.registerPlugin(ScrollTrigger);

type Milestone = {
  year: string;
  tag: string;
  title: string;
  summary: string;
  detail: string;
  image: string;
  imageAlt: string;
};

const milestones: Milestone[] = [
  {
    year: '2017',
    tag: 'The Beginning',
    title: 'Chartered in District 3142',
    summary:
      'Rotaract Club of Thane East was established in 2017 under the guidance of Rotary Club of Thane East.',
    detail:
      'Built on service and united by friendship, RCTE began as a platform for young individuals in Thane East to collaborate on civic initiatives and leadership development.',
    image: '/images/Projects/community service/Mayechi/IMG_3521.JPG',
    imageAlt: 'RCTE community service heritage',
  },
  {
    year: '2017–2026',
    tag: 'Growing Through Experiences',
    title: 'Service, Sports & Cultural Identity',
    summary:
      'Years of grassroots drives, community outreach, sporting tournaments, and club fellowships.',
    detail:
      'Across multiple Rotary years, RCTE expanded its footprint through flagship properties such as Beast Cup, Shaam Shaandar, Mahotsav, and cross-club fellowship initiatives.',
    image: '/images/Projects/Sports/Beast_cup_5.0/IMG_9404.JPG',
    imageAlt: 'Beast Cup 5.0 sporting initiative',
  },
  {
    year: 'Jul–Nov 2026',
    tag: 'Recent Initiatives',
    title: 'On the Ground Across Thane',
    summary:
      'From Avenue Alley and Tree Plantation Drive in July to Garba Scene On and Aapli Pahat in the festive season.',
    detail:
      'Members delivered environmental drives, animal welfare initiatives like Project Hope on Streets, and vibrant cultural & club service gatherings.',
    image: '/images/Projects/community service/Hope_on_Streets/IMG_2808.JPG',
    imageAlt: 'Project Hope on Streets animal welfare drive',
  },
  {
    year: 'RY 2026–27',
    tag: 'Current Chapter',
    title: `${clubData.theme.name} — ${clubData.theme.tagline}`,
    summary:
      'Stepping into 2026–27 with a renewed spirit of taking bold initiatives and making every moment count.',
    detail:
      'Led by the RY 2026–27 Core Team and Board of Directors, RCTE continues to connect young changemakers through community service, sports, PRM, and international fellowship.',
    image: '/images/Projects/club service/aapli_pahat/IMG-20261108-WA0142.jpg',
    imageAlt: 'RY 2026-27 RCTE team in action',
  },
];

export default function AboutStoryTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.timeline-line-fill',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          transformOrigin: 'top center',
          scrollTrigger: {
            trigger: '.timeline-track',
            start: 'top 75%',
            end: 'bottom 70%',
            scrub: 0.6,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>('.timeline-item').forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="our-journey"
      ref={sectionRef}
      className="border-t border-subtle bg-primaryCanvas scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16 lg:py-24 space-y-12">
        <div className="max-w-3xl space-y-3">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primaryAccent">
            Our Journey · Est. 2017
          </span>
          <h2 className="font-extrabold text-3xl sm:text-4xl lg:text-[46px] text-primaryText leading-[1.08] tracking-[-0.02em]">
            EVERY MOVEMENT HAS A BEGINNING.
          </h2>
          <p className="text-secondaryText text-base sm:text-lg">
            Click any milestone below to expand its story.
          </p>
        </div>

        {/* Interactive Scroll-Drawn Vertical Timeline */}
        <div className="timeline-track relative pl-7 sm:pl-10 space-y-10">
          {/* Background track + animated fill line */}
          <div aria-hidden="true" className="absolute left-2 sm:left-3 top-2 bottom-2 w-[2px] bg-subtle">
            <div className="timeline-line-fill w-full h-full bg-primaryAccent" />
          </div>

          {milestones.map((m, idx) => {
            const isOpen = expandedIndex === idx;
            return (
              <article
                key={m.year}
                className="timeline-item relative rounded-2xl border border-subtle bg-cardSurface p-5 sm:p-7 transition-colors hover:border-primaryAccent/50"
              >
                {/* Node marker */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[27px] sm:-left-[35px] top-8 w-3.5 h-3.5 rounded-full border-2 border-primaryCanvas transition-colors ${
                    isOpen ? 'bg-primaryAccent scale-110' : 'bg-secondarySurface'
                  }`}
                />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-7 space-y-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-extrabold text-2xl sm:text-3xl text-primaryAccent tracking-tight">
                        {m.year}
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.12em] px-2.5 py-1 rounded-full border border-subtle bg-secondarySurface text-secondaryText">
                        {m.tag}
                      </span>
                    </div>

                    <h3 className="font-bold text-xl sm:text-2xl text-primaryText">{m.title}</h3>
                    <p className="text-secondaryText text-sm sm:text-base leading-relaxed">
                      {m.summary}
                    </p>

                    <button
                      type="button"
                      onClick={() => setExpandedIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-primaryAccent pt-1"
                    >
                      {isOpen ? 'Hide details' : 'Read milestone'}
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </button>

                    {isOpen && (
                      <p className="text-primaryText/90 text-sm sm:text-base leading-relaxed pt-3 border-t border-subtle">
                        {m.detail}
                      </p>
                    )}
                  </div>

                  <div className="lg:col-span-5">
                    <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-subtle bg-secondarySurface">
                      <Image
                        src={m.image}
                        alt={m.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 35vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
