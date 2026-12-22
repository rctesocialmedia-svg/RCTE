// src/components/home/MomentsGallery.tsx
"use client";
import { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { CmsProject } from '@/lib/cmsTypes';

type GalleryCandidate = {
  id: string;
  src: string;
  alt: string;
  category?: string;
  slug?: string;
};

type FallbackItem = {
  src?: string;
  alt: string;
};

export default function MomentsGallery({
  cmsProjects,
  fallbackGallery,
}: {
  cmsProjects: CmsProject[] | null;
  fallbackGallery: FallbackItem[];
}) {
  const [brokenSrcs, setBrokenSrcs] = useState<Record<string, boolean>>({});
  const [objectPositions, setObjectPositions] = useState<Record<string, string>>({});

  const candidates = useMemo<GalleryCandidate[]>(() => {
    const seen = new Set<string>();
    const list: GalleryCandidate[] = [];

    if (cmsProjects && cmsProjects.length > 0) {
      // Prioritize featured projects first, then newest published projects
      const ordered = [...cmsProjects].sort(
        (a, b) => Number(b.featured) - Number(a.featured)
      );

      for (const proj of ordered) {
        const urls = [
          proj.coverImage,
          ...(proj.galleryImages ?? []).map((g) => g.url),
        ];
        for (const url of urls) {
          const clean = url?.trim();
          if (!clean || seen.has(clean)) continue;
          seen.add(clean);
          list.push({
            id: `${proj.slug}-${clean}`,
            src: clean,
            alt: proj.title,
            category: proj.category,
            slug: proj.slug,
          });
          // Take one primary photograph per project for variety across clubs/avenues
          break;
        }
      }
    } else {
      for (const item of fallbackGallery) {
        const clean = item.src?.trim();
        if (!clean || seen.has(clean)) continue;
        seen.add(clean);
        list.push({
          id: `fallback-${clean}`,
          src: clean,
          alt: item.alt,
        });
      }
    }

    return list;
  }, [cmsProjects, fallbackGallery]);

  const validItems = useMemo(
    () => candidates.filter((item) => item.src && !brokenSrcs[item.src]).slice(0, 3),
    [candidates, brokenSrcs]
  );

  if (validItems.length === 0) {
    return null;
  }

  const handleImageLoad = (src: string, img: HTMLImageElement) => {
    const w = img.naturalWidth;
    const h = img.naturalHeight;
    if (!w || !h) return;
    const ratio = w / h;
    // Wide group/landscape shots center naturally; tall/square shots keep faces near top
    const pos = ratio >= 1.2 ? 'object-center' : 'object-[50%_20%]';
    setObjectPositions((prev) => (prev[src] === pos ? prev : { ...prev, [src]: pos }));
  };

  const handleImageError = (src: string) => {
    setBrokenSrcs((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
  };

  return (
    <section className="border-t border-subtle bg-primarySurface/40">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16 lg:py-24">
        {/* Heading + Action */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-primaryAccent">
              Gallery
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-primaryText mt-2">
              Moments in focus.
            </h2>
          </div>
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-subtle bg-cardSurface text-primaryText text-sm font-medium hover:border-primaryAccent hover:text-primaryAccent transition-colors w-fit shrink-0"
          >
            Open Gallery <ArrowRight size={15} />
          </Link>
        </div>

        {/* Curated Asymmetric Composition */}
        {validItems.length === 1 && (
          <motion.figure
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45 }}
            className="group max-w-4xl rounded-2xl border border-subtle bg-cardSurface overflow-hidden"
          >
            <Link
              href={validItems[0].slug ? `/projects/${validItems[0].slug}` : '/gallery'}
              className="block relative aspect-[16/10] overflow-hidden bg-secondarySurface"
            >
              <Image
                src={validItems[0].src}
                alt={validItems[0].alt}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                onLoad={(e) => handleImageLoad(validItems[0].src, e.currentTarget)}
                onError={() => handleImageError(validItems[0].src)}
                className={`object-cover ${objectPositions[validItems[0].src] ?? 'object-center'} transition-transform duration-500 ease-out group-hover:scale-[1.02]`}
              />
            </Link>
            <figcaption className="px-4 py-3 border-t border-subtle flex items-center justify-between gap-3 text-xs">
              <span className="font-medium text-primaryText truncate">{validItems[0].alt}</span>
              {validItems[0].category && (
                <span className="text-secondaryText shrink-0">{validItems[0].category}</span>
              )}
            </figcaption>
          </motion.figure>
        )}

        {validItems.length === 2 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
            {validItems.map((item, idx) => (
              <motion.figure
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="group rounded-2xl border border-subtle bg-cardSurface overflow-hidden flex flex-col"
              >
                <Link
                  href={item.slug ? `/projects/${item.slug}` : '/gallery'}
                  className="block relative aspect-[4/3] overflow-hidden bg-secondarySurface"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    onLoad={(e) => handleImageLoad(item.src, e.currentTarget)}
                    onError={() => handleImageError(item.src)}
                    className={`object-cover ${objectPositions[item.src] ?? 'object-center'} transition-transform duration-500 ease-out group-hover:scale-[1.02]`}
                  />
                </Link>
                <figcaption className="px-4 py-3 border-t border-subtle flex items-center justify-between gap-3 text-xs">
                  <span className="font-medium text-primaryText truncate">{item.alt}</span>
                  {item.category && (
                    <span className="text-secondaryText shrink-0">{item.category}</span>
                  )}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        )}

        {validItems.length >= 3 && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6 items-start">
            {/* Primary Left Photograph */}
            <motion.figure
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45 }}
              className="md:col-span-7 group rounded-2xl border border-subtle bg-cardSurface overflow-hidden flex flex-col"
            >
              <Link
                href={validItems[0].slug ? `/projects/${validItems[0].slug}` : '/gallery'}
                className="block relative aspect-[4/3] overflow-hidden bg-secondarySurface"
              >
                <Image
                  src={validItems[0].src}
                  alt={validItems[0].alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 58vw"
                  onLoad={(e) => handleImageLoad(validItems[0].src, e.currentTarget)}
                  onError={() => handleImageError(validItems[0].src)}
                  className={`object-cover ${objectPositions[validItems[0].src] ?? 'object-center'} transition-transform duration-500 ease-out group-hover:scale-[1.02]`}
                />
              </Link>
              <figcaption className="px-4 py-3 border-t border-subtle flex items-center justify-between gap-3 text-xs">
                <span className="font-medium text-primaryText truncate">{validItems[0].alt}</span>
                {validItems[0].category && (
                  <span className="text-secondaryText shrink-0">{validItems[0].category}</span>
                )}
              </figcaption>
            </motion.figure>

            {/* Two Complementary Secondary Photographs */}
            <div className="md:col-span-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-5 lg:gap-6">
              {validItems.slice(1, 3).map((item, idx) => (
                <motion.figure
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="group rounded-2xl border border-subtle bg-cardSurface overflow-hidden flex flex-col"
                >
                  <Link
                    href={item.slug ? `/projects/${item.slug}` : '/gallery'}
                    className="block relative aspect-[16/9] overflow-hidden bg-secondarySurface"
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 40vw"
                      onLoad={(e) => handleImageLoad(item.src, e.currentTarget)}
                      onError={() => handleImageError(item.src)}
                      className={`object-cover ${objectPositions[item.src] ?? 'object-[50%_20%]'} transition-transform duration-500 ease-out group-hover:scale-[1.02]`}
                    />
                  </Link>
                  <figcaption className="px-4 py-2.5 border-t border-subtle flex items-center justify-between gap-3 text-xs">
                    <span className="font-medium text-primaryText truncate">{item.alt}</span>
                    {item.category && (
                      <span className="text-secondaryText shrink-0">{item.category}</span>
                    )}
                  </figcaption>
                </motion.figure>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
