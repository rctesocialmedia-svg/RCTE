// src/components/projects/ProjectsClient.tsx
"use client";
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, MotionConfig } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { CmsAvenue, CmsProject } from '@/lib/cmsTypes';

const INITIAL_VISIBLE = 9;

export default function ProjectsClient({
  initialProjects,
  initialAvenues = [],
}: {
  initialProjects: CmsProject[];
  initialAvenues?: CmsAvenue[];
}) {
  const [filter, setFilter] = useState<string>('All');
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);

  const featuredProject = initialProjects.find((p) => p.featured) ?? initialProjects[0];

  const categories = Array.from(
    new Set([
      'All',
      ...initialAvenues.map((a) => a.name),
      ...initialProjects.map((p) => p.category).filter(Boolean),
    ])
  );

  const filtered =
    filter === 'All'
      ? initialProjects
      : initialProjects.filter((p) => p.category === filter);

  const visibleProjects = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const handleFilterChange = (cat: string) => {
    setFilter(cat);
    setVisibleCount(INITIAL_VISIBLE);
  };

  return (
    <MotionConfig reducedMotion="user">
      <main className="max-w-7xl mx-auto px-6 sm:px-8 pt-6 pb-24 lg:pt-10 lg:pb-28 space-y-16">
        {/* A. HERO SECTION */}
        <section className="border-b border-subtle pb-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="max-w-3xl space-y-4"
          >
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-primaryAccent">
              PROJECT ARCHIVE / RCTE
            </span>
            <h1 className="font-extrabold text-5xl sm:text-6xl lg:text-[68px] text-primaryText leading-[1.04] tracking-[-0.025em]">
              Our <span className="text-primaryAccent">Projects</span>
            </h1>
            <p className="text-secondaryText text-base sm:text-lg leading-relaxed max-w-2xl">
              Initiatives led by Rotaract Club of Thane East across community service, sports, and
              youth empowerment.
            </p>
          </motion.div>
        </section>

        {/* B. FEATURED PROJECT */}
        {featuredProject && (
          <section aria-label="Featured project">
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-0 rounded-2xl border border-subtle bg-cardSurface overflow-hidden transition-colors duration-300 hover:border-primaryAccent/50"
            >
              {/* Left: Large Featured Photograph */}
              <Link
                href={`/projects/${featuredProject.slug}`}
                className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[380px] overflow-hidden bg-secondarySurface block"
              >
                <Image
                  src={featuredProject.coverImage}
                  alt={featuredProject.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </Link>

              {/* Right: Project Information */}
              <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.12em] text-primaryAccent">
                      Featured · {featuredProject.category}
                    </span>
                    <span className="text-xs font-medium px-3 py-1 rounded-full border border-subtle text-secondaryText">
                      {featuredProject.date}
                    </span>
                  </div>

                  <h2 className="font-bold text-3xl sm:text-4xl text-primaryText tracking-[-0.015em] leading-tight">
                    <Link
                      href={`/projects/${featuredProject.slug}`}
                      className="hover:text-primaryAccent transition-colors"
                    >
                      {featuredProject.title}
                    </Link>
                  </h2>

                  <p className="text-secondaryText text-base leading-relaxed line-clamp-4">
                    {featuredProject.shortDescription}
                  </p>
                </div>

                <div className="pt-4 border-t border-subtle flex items-center justify-between">
                  <span className="text-xs font-medium text-secondaryText">
                    {featuredProject.galleryImages.length} Photographs
                  </span>
                  <Link
                    href={`/projects/${featuredProject.slug}`}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 hover:brightness-110"
                    style={{ backgroundColor: 'var(--color-cta-accent)', color: '#080D10' }}
                  >
                    View Project <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </motion.article>
          </section>
        )}

        {/* C. CATEGORY FILTERS */}
        <section className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-subtle pb-5">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const active = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleFilterChange(cat)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all duration-200 ${
                      active
                        ? 'border-transparent'
                        : 'bg-cardSurface text-secondaryText border-subtle hover:text-primaryText hover:border-primaryAccent/40'
                    }`}
                    style={
                      active
                        ? { backgroundColor: 'var(--color-cta-accent)', color: '#080D10' }
                        : undefined
                    }
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
            <span className="text-xs font-medium text-secondaryText shrink-0">
              Showing {visibleProjects.length} of {filtered.length} Projects
            </span>
          </div>

          {/* D. THREE-COLUMN PROJECT GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
            {visibleProjects.map((p, i) => (
              <motion.div
                key={p.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.4, delay: (i % 3) * 0.06 }}
                className="h-full"
              >
                <Link
                  href={`/projects/${p.slug}`}
                  className="group h-full rounded-2xl border border-subtle bg-cardSurface overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:border-primaryAccent/50"
                >
                  <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-secondarySurface">
                    <Image
                      src={p.coverImage}
                      alt={p.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-primaryAccent truncate">
                        {p.category}
                      </span>
                      <span className="text-xs font-medium text-secondaryText shrink-0">
                        {p.date}
                      </span>
                    </div>

                    <h3 className="font-bold text-xl text-primaryText leading-snug break-words group-hover:text-primaryAccent transition-colors mb-2.5">
                      {p.title}
                    </h3>

                    <p className="text-secondaryText text-sm leading-relaxed line-clamp-3 mb-5">
                      {p.shortDescription}
                    </p>

                    <div className="mt-auto pt-3.5 border-t border-subtle flex items-center justify-between text-xs font-semibold text-primaryAccent">
                      <span>View Project</span>
                      <ArrowUpRight
                        size={15}
                        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Load More Projects */}
          {hasMore && (
            <div className="pt-6 flex justify-center">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 9)}
                className="px-7 py-3 rounded-full border border-subtle bg-cardSurface text-primaryText text-sm font-semibold hover:border-primaryAccent hover:text-primaryAccent transition-colors"
              >
                Load More Projects ({filtered.length - visibleProjects.length} remaining)
              </button>
            </div>
          )}
        </section>
      </main>
    </MotionConfig>
  );
}
