// src/components/gallery/GalleryClient.tsx
"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { clubData } from '@/data/clubData';
import type { CmsAvenue, CmsProject } from '@/lib/cmsTypes';

type PhotoEntry = {
  src: string;
  caption?: string;
  projectTitle: string;
  projectSlug: string;
  category: string;
};

export default function GalleryClient({
  initialProjects,
  initialAvenues = [],
}: {
  initialProjects: CmsProject[];
  initialAvenues?: CmsAvenue[];
}) {
  const [filter, setFilter] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const categories = useMemo(
    () =>
      Array.from(
        new Set([
          'All',
          ...initialAvenues.map((a) => a.name),
          ...initialProjects.map((p) => p.category).filter(Boolean),
        ])
      ),
    [initialProjects, initialAvenues]
  );

  const allPhotos = useMemo<PhotoEntry[]>(() => {
    return initialProjects.flatMap((project) => {
      const photos =
        project.galleryImages.length > 0
          ? project.galleryImages
          : project.coverImage
            ? [{ url: project.coverImage, caption: '' }]
            : [];
      return photos.map((photo) => ({
        src: photo.url,
        caption: photo.caption,
        projectTitle: project.title,
        projectSlug: project.slug,
        category: project.category,
      }));
    });
  }, [initialProjects]);

  const filteredPhotos = useMemo(() => {
    if (filter === 'All') return allPhotos;
    return allPhotos.filter((p) => p.category === filter);
  }, [allPhotos, filter]);

  const total = filteredPhotos.length;

  const goPrev = useCallback(() => {
    if (total === 0) return;
    setLightboxIndex((prev) => (prev === null ? null : (prev - 1 + total) % total));
  }, [total]);

  const goNext = useCallback(() => {
    if (total === 0) return;
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % total));
  }, [total]);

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

  const handleFilterChange = (cat: string) => {
    setFilter(cat);
    setLightboxIndex(null);
  };

  return (
    <MotionConfig reducedMotion="user">
      <main className="max-w-7xl mx-auto px-6 sm:px-8 pt-6 pb-24 lg:pt-10 lg:pb-28 space-y-12">
        {/* Header */}
        <div className="border-b border-subtle pb-10 space-y-4">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-primaryAccent">
            Visual Archive · {clubData.shortName}
          </span>
          <h1 className="font-extrabold text-5xl sm:text-6xl lg:text-[64px] text-primaryText leading-[1.04] tracking-[-0.025em]">
            Photo <span className="text-primaryAccent">Gallery</span>
          </h1>
          <p className="text-secondaryText text-base sm:text-lg max-w-2xl">
            Every moment captured across {clubData.clubName} initiatives, fellowships, and community
            drives.
          </p>
        </div>

        {/* Category Filter Bar */}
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
            {filteredPhotos.length} Photographs
          </span>
        </div>

        {/* Full Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPhotos.map((item, i) => (
            <motion.div
              key={`${item.projectSlug}-${item.src}-${i}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.35, delay: (i % 3) * 0.04 }}
              className="group rounded-2xl border border-subtle bg-cardSurface overflow-hidden flex flex-col transition-colors hover:border-primaryAccent/50"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(i)}
                className="relative aspect-[4/3] w-full overflow-hidden bg-secondarySurface block"
              >
                <Image
                  src={item.src}
                  alt={item.caption || item.projectTitle}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </button>
              <div className="px-5 py-3.5 border-t border-subtle flex items-center justify-between gap-3">
                <Link
                  href={`/projects/${item.projectSlug}`}
                  className="text-sm font-semibold text-primaryText hover:text-primaryAccent transition-colors truncate"
                >
                  {item.projectTitle}
                </Link>
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-primaryAccent shrink-0">
                  {item.category}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Immersive Lightbox */}
        <AnimatePresence>
          {lightboxIndex !== null && filteredPhotos[lightboxIndex] && (
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Gallery photo lightbox"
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
              className="fixed inset-0 z-50 bg-black/92 backdrop-blur-sm flex flex-col items-center justify-center p-4 sm:p-8"
            >
              <div className="absolute top-5 left-6 flex items-center gap-3">
                <span className="px-3.5 py-1.5 rounded-full bg-white/10 text-white text-xs font-semibold">
                  {lightboxIndex + 1} / {total}
                </span>
                <Link
                  href={`/projects/${filteredPhotos[lightboxIndex].projectSlug}`}
                  onClick={(e) => e.stopPropagation()}
                  className="hidden sm:inline-block px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors"
                >
                  {filteredPhotos[lightboxIndex].projectTitle}
                </Link>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="absolute top-5 right-6 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              >
                <X size={20} />
              </button>

              {total > 1 && (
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

              <motion.div
                key={filteredPhotos[lightboxIndex].src}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.22 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-5xl h-[78vh]"
              >
                <Image
                  src={filteredPhotos[lightboxIndex].src}
                  alt={filteredPhotos[lightboxIndex].caption || filteredPhotos[lightboxIndex].projectTitle}
                  fill
                  sizes="95vw"
                  className="object-contain"
                />
                {filteredPhotos[lightboxIndex].caption && (
                  <p className="absolute bottom-2 inset-x-4 text-center text-xs sm:text-sm text-white/90 bg-black/60 backdrop-blur-sm px-4 py-2 rounded-xl max-w-2xl mx-auto">
                    {filteredPhotos[lightboxIndex].caption}
                  </p>
                )}
              </motion.div>

              {total > 1 && (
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
