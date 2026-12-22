// src/components/projects/ProjectDetailClient.tsx
"use client";
import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { CmsProject } from '@/lib/cmsTypes';

type Props = {
  project: CmsProject;
  relatedProjects: CmsProject[];
  prevProject: CmsProject;
  nextProject: CmsProject;
};

export default function ProjectDetailClient({
  project,
  relatedProjects,
  prevProject,
  nextProject,
}: Props) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const galleryPhotos =
    project.galleryImages.length > 0
      ? project.galleryImages
      : project.coverImage
        ? [{ url: project.coverImage, caption: '' }]
        : [];

  const totalImages = galleryPhotos.length;

  const goPrev = useCallback(() => {
    if (totalImages === 0) return;
    setLightboxIndex((prev) => (prev === null ? null : (prev - 1 + totalImages) % totalImages));
  }, [totalImages]);

  const goNext = useCallback(() => {
    if (totalImages === 0) return;
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % totalImages));
  }, [totalImages]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, goPrev, goNext]);

  const infoItems = [
    { label: 'Category', value: project.category },
    { label: 'Date', value: project.date },
    ...(project.location ? [{ label: 'Location', value: project.location }] : []),
    ...(project.mode ? [{ label: 'Mode', value: project.mode }] : []),
    { label: 'Rotary Year', value: project.year },
    ...(project.organisingTeam ? [{ label: 'Organising Team', value: project.organisingTeam }] : []),
  ];

  const extended = project as CmsProject & {
    participants?: string;
    beneficiaries?: string;
    impact?: string;
  };
  const impactItems = [
    ...(extended.participants ? [{ label: 'Participants', value: extended.participants }] : []),
    ...(extended.beneficiaries ? [{ label: 'Beneficiaries', value: extended.beneficiaries }] : []),
    ...(extended.impact ? [{ label: 'Community Impact', value: extended.impact }] : []),
  ];

  return (
    <MotionConfig reducedMotion="user">
      <main className="max-w-7xl mx-auto px-6 sm:px-8 pt-6 pb-24 lg:pt-10 lg:pb-28 space-y-20">
        {/* A. PROJECT HERO */}
        <section className="space-y-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-secondaryText hover:text-primaryAccent transition-colors"
          >
            <ArrowLeft size={14} /> Back to Projects
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="space-y-4 max-w-4xl"
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primaryAccent">
                {project.category}
              </span>
              <span className="text-secondaryText">·</span>
              <span className="text-xs font-medium text-secondaryText">{project.date}</span>
            </div>

            <h1 className="font-extrabold text-4xl sm:text-5xl lg:text-[64px] text-primaryText leading-[1.05] tracking-[-0.025em]">
              {project.title}
            </h1>

            <p className="text-secondaryText text-base sm:text-xl leading-relaxed max-w-3xl">
              {project.shortDescription}
            </p>
          </motion.div>

          {/* Large Hero Photograph */}
          <motion.div
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: 'easeOut' }}
            className="relative aspect-[16/9] lg:aspect-[21/10] w-full rounded-2xl overflow-hidden border border-subtle bg-secondarySurface cursor-pointer"
            onClick={() => setLightboxIndex(0)}
          >
            <Image
              src={project.coverImage}
              alt={project.title}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
        </section>

        {/* B. ABOUT THE PROJECT & C. PROJECT INFORMATION */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start border-t border-subtle pt-14">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primaryAccent">
                About the Project
              </span>
              <h2 className="font-bold text-3xl text-primaryText">Initiative Overview</h2>
              <p className="text-secondaryText text-base sm:text-lg leading-relaxed">
                {project.fullDescription}
              </p>
            </div>

            {project.objective && (
              <div className="space-y-2 pt-4 border-t border-subtle">
                <h3 className="font-semibold text-xl text-primaryText">Objective</h3>
                <p className="text-secondaryText text-base leading-relaxed">{project.objective}</p>
              </div>
            )}

            {project.outcomes && (
              <div className="space-y-2 pt-4 border-t border-subtle">
                <h3 className="font-semibold text-xl text-primaryText">Outcomes</h3>
                <p className="text-secondaryText text-base leading-relaxed">{project.outcomes}</p>
              </div>
            )}
          </div>

          {/* C. Project Information Panel */}
          <aside className="lg:col-span-5 rounded-2xl border border-subtle bg-cardSurface p-6 sm:p-8 space-y-5">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-primaryAccent">
              Project Information
            </h2>
            <dl className="divide-y divide-subtle">
              {infoItems.map((item) => (
                <div key={item.label} className="py-3.5 flex items-baseline justify-between gap-4">
                  <dt className="text-sm text-secondaryText">{item.label}</dt>
                  <dd className="text-sm font-semibold text-primaryText text-right">{item.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </section>

        {/* D. PROJECT IMPACT (Rendered only when verified data exists) */}
        {impactItems.length > 0 && (
          <section className="border-t border-subtle pt-14 space-y-8">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primaryAccent">
                Impact
              </span>
              <h2 className="font-bold text-3xl text-primaryText mt-1">Measured Outcomes</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {impactItems.map((item) => (
                <div key={item.label} className="space-y-2 border-l-2 border-primaryAccent pl-5">
                  <p className="font-extrabold text-4xl text-primaryText">{item.value}</p>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-secondaryText">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 4. PROJECT PHOTOGRAPHY GALLERY */}
        <section className="border-t border-subtle pt-14 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primaryAccent">
                Photography Gallery
              </span>
              <h2 className="font-bold text-3xl sm:text-4xl text-primaryText mt-1">
                Moments from {project.title}
              </h2>
            </div>
            <span className="text-xs font-medium text-secondaryText">
              {totalImages} {totalImages === 1 ? 'Photograph' : 'Photographs'} · Click any photo to
              expand
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryPhotos.map((photo, idx) => (
              <motion.button
                key={`${photo.url}-${idx}`}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: (idx % 3) * 0.06 }}
                className={`group relative overflow-hidden rounded-2xl border border-subtle bg-secondarySurface text-left transition-colors hover:border-primaryAccent/60 ${
                  idx === 0 && totalImages > 2
                    ? 'sm:col-span-2 aspect-[16/10]'
                    : 'aspect-[4/3]'
                }`}
              >
                <Image
                  src={photo.url}
                  alt={photo.caption || `${project.title} — Photo ${idx + 1}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                {photo.caption && (
                  <span className="absolute inset-x-0 bottom-0 px-4 py-2.5 bg-gradient-to-t from-black/80 via-black/40 to-transparent text-xs text-white/90 line-clamp-2">
                    {photo.caption}
                  </span>
                )}
              </motion.button>
            ))}
          </div>
        </section>

        {/* 5. PREVIOUS / NEXT & RELATED PROJECTS */}
        <section className="border-t border-subtle pt-14 space-y-12">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <Link
              href={`/projects/${prevProject.slug}`}
              className="flex items-center gap-3 px-5 py-3.5 rounded-2xl border border-subtle bg-cardSurface hover:border-primaryAccent transition-colors"
            >
              <ArrowLeft size={16} className="text-primaryAccent shrink-0" />
              <div className="text-left">
                <span className="block text-[11px] uppercase tracking-[0.12em] text-secondaryText">
                  Previous Project
                </span>
                <span className="font-semibold text-sm text-primaryText">{prevProject.title}</span>
              </div>
            </Link>

            <Link
              href="/projects"
              className="px-6 py-3 rounded-full border border-subtle bg-cardSurface text-sm font-semibold text-primaryText hover:border-primaryAccent hover:text-primaryAccent transition-colors text-center"
            >
              Back to All Projects
            </Link>

            <Link
              href={`/projects/${nextProject.slug}`}
              className="flex items-center justify-end gap-3 px-5 py-3.5 rounded-2xl border border-subtle bg-cardSurface hover:border-primaryAccent transition-colors"
            >
              <div className="text-right">
                <span className="block text-[11px] uppercase tracking-[0.12em] text-secondaryText">
                  Next Project
                </span>
                <span className="font-semibold text-sm text-primaryText">{nextProject.title}</span>
              </div>
              <ArrowRight size={16} className="text-primaryAccent shrink-0" />
            </Link>
          </div>

          <div className="space-y-6">
            <h2 className="font-bold text-2xl sm:text-3xl text-primaryText">Related Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {relatedProjects.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/projects/${rel.slug}`}
                  className="group rounded-2xl border border-subtle bg-cardSurface overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:border-primaryAccent/50"
                >
                  <div className="relative aspect-[16/10] bg-secondarySurface overflow-hidden">
                    <Image
                      src={rel.coverImage}
                      alt={rel.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-5 flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-primaryAccent">
                        {rel.category}
                      </span>
                      <h3 className="font-bold text-lg text-primaryText group-hover:text-primaryAccent transition-colors mt-0.5">
                        {rel.title}
                      </h3>
                    </div>
                    <ArrowUpRight size={16} className="text-primaryAccent shrink-0" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* IMMERSIVE LIGHTBOX */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${project.title} photo lightbox`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setLightboxIndex(null)}
              onTouchStart={(e) => {
                touchStartX.current = e.touches[0]?.clientX ?? null;
              }}
              onTouchEnd={(e) => {
                if (touchStartX.current === null) return;
                const delta = e.changedTouches[0].clientX - touchStartX.current;
                if (delta > 50) goPrev();
                if (delta < -50) goNext();
                touchStartX.current = null;
              }}
              className="fixed inset-0 z-50 bg-black/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            >
              {/* Counter */}
              <div className="absolute top-5 left-6 px-3.5 py-1.5 rounded-full bg-white/10 text-white text-xs font-semibold tracking-wide">
                {lightboxIndex + 1} / {totalImages}
              </div>

              {/* Close button */}
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="absolute top-5 right-6 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              >
                <X size={20} />
              </button>

              {/* Previous */}
              {totalImages > 1 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goPrev();
                  }}
                  aria-label="Previous photograph"
                  className="absolute left-3 sm:left-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors z-10"
                >
                  <ChevronLeft size={22} />
                </button>
              )}

              {/* Image */}
              <motion.div
                key={galleryPhotos[lightboxIndex]?.url}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.22 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-5xl h-[78vh] flex flex-col items-center justify-center"
              >
                <Image
                  src={galleryPhotos[lightboxIndex]?.url || ''}
                  alt={galleryPhotos[lightboxIndex]?.caption || `${project.title} — Photo ${lightboxIndex + 1}`}
                  fill
                  sizes="95vw"
                  className="object-contain"
                />
                {galleryPhotos[lightboxIndex]?.caption && (
                  <p className="absolute bottom-2 inset-x-4 text-center text-xs sm:text-sm text-white/90 bg-black/60 backdrop-blur-sm px-4 py-2 rounded-xl max-w-2xl mx-auto">
                    {galleryPhotos[lightboxIndex].caption}
                  </p>
                )}
              </motion.div>

              {/* Next */}
              {totalImages > 1 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goNext();
                  }}
                  aria-label="Next photograph"
                  className="absolute right-3 sm:right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors z-10"
                >
                  <ChevronRight size={22} />
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </MotionConfig>
  );
}
