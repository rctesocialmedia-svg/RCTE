// src/components/about/AboutProjects.tsx
"use client";
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { projectsData } from '@/data/projectsData';
import type { CmsProject } from '@/lib/cmsTypes';

gsap.registerPlugin(ScrollTrigger);

export default function AboutProjects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [cmsProjects, setCmsProjects] = useState<CmsProject[] | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/cms/projects')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && Array.isArray(data?.projects) && data.projects.length > 0) {
          setCmsProjects(data.projects);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const sourceList = cmsProjects ?? projectsData;
  const featured = sourceList.find((p) => p.featured) ?? sourceList[0];
  const supporting = sourceList.filter((p) => p.slug !== featured.slug).slice(0, 2);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-proj-card',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 78%', once: true },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="border-t border-subtle bg-primarySurface/40">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16 lg:py-24 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primaryAccent">
              Projects &amp; Initiatives
            </span>
            <h2 className="font-extrabold text-3xl sm:text-4xl lg:text-[46px] text-primaryText tracking-[-0.02em]">
              IDEAS BROUGHT TO LIFE.
            </h2>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-subtle bg-cardSurface text-primaryText text-sm font-semibold hover:border-primaryAccent hover:text-primaryAccent transition-colors w-fit"
          >
            All {sourceList.length} Projects <ArrowRight size={15} />
          </Link>
        </div>

        {/* 1 Large Featured Project + 2 Supporting Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
          {featured && (
            <Link
              href={`/projects/${featured.slug}`}
              className="about-proj-card group lg:col-span-7 rounded-2xl border border-subtle bg-cardSurface overflow-hidden flex flex-col hover:border-primaryAccent/55 transition-colors"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-secondarySurface">
                <Image
                  src={featured.coverImage}
                  alt={featured.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-7 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.12em] text-primaryAccent">
                      Featured · {featured.category}
                    </span>
                    <span className="text-xs text-secondaryText">{featured.date}</span>
                  </div>
                  <h3 className="font-bold text-2xl sm:text-3xl text-primaryText group-hover:text-primaryAccent transition-colors">
                    {featured.title}
                  </h3>
                  <p className="text-secondaryText text-sm sm:text-base leading-relaxed">
                    {featured.shortDescription}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-primaryAccent">
                  View Project <ArrowUpRight size={15} />
                </span>
              </div>
            </Link>
          )}

          <div className="lg:col-span-5 flex flex-col gap-7">
            {supporting.map((p) => (
              <Link
                key={p.slug}
                href={`/projects/${p.slug}`}
                className="about-proj-card group flex-1 rounded-2xl border border-subtle bg-cardSurface overflow-hidden flex flex-col hover:border-primaryAccent/55 transition-colors"
              >
                <div className="relative aspect-[16/8] overflow-hidden bg-secondarySurface">
                  <Image
                    src={p.coverImage}
                    alt={p.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-3">
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-primaryAccent">
                      {p.category}
                    </span>
                    <h3 className="font-bold text-xl text-primaryText group-hover:text-primaryAccent transition-colors">
                      {p.title}
                    </h3>
                    <p className="text-secondaryText text-sm leading-relaxed">
                      {p.shortDescription}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-primaryAccent">
                    View Project <ArrowUpRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
