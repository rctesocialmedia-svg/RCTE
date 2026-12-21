// src/app/gallery/page.tsx
"use client";
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { clubData } from '@/data/clubData';
import EditorialPlaceholder from '@/components/EditorialPlaceholder';

export default function GalleryPage() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <main className="max-w-7xl mx-auto px-6 sm:px-8 py-12 lg:py-20">
      <div className="border-b border-subtle pb-12">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-primaryAccent">
          Visual Archive · {clubData.shortName}
        </span>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-primaryText mt-2 leading-[1.05] tracking-[-0.03em]">
          Photo <span className="text-primaryAccent">Gallery</span>
        </h1>
        <p className="text-secondaryText mt-3 max-w-xl">
          Snapshots from {clubData.clubName} initiatives, fellowships, and district moments.
        </p>
      </div>

      {/* Asymmetric Masonry-style Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
        {clubData.gallery.map((item, i) => (
          <motion.div
            key={item.alt}
            className={`group rounded-3xl border border-subtle bg-cardSurface overflow-hidden cursor-pointer ${
              i === 0 ? 'sm:col-span-2 lg:col-span-2' : ''
            }`}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            onClick={() => setLightbox(i)}
          >
            <EditorialPlaceholder
              src={item.src}
              alt={item.alt}
              label={item.alt}
              aspectClass={i === 0 ? 'aspect-[16/9]' : 'aspect-[4/3]'}
            />
            {item.caption && (
              <div className="px-5 py-3.5 border-t border-subtle flex items-center justify-between">
                <span className="text-xs text-secondaryText">{item.caption}</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-primaryAccent">
                  Expand
                </span>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <motion.div
              className="relative max-w-3xl w-full bg-cardSurface rounded-3xl border border-subtle overflow-hidden"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <EditorialPlaceholder
                src={clubData.gallery[lightbox]?.src}
                alt={clubData.gallery[lightbox]?.alt ?? 'Gallery item'}
                label={clubData.gallery[lightbox]?.alt}
                aspectClass="aspect-video"
              />
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 w-10 h-10 bg-cardSurface/90 rounded-full border border-subtle flex items-center justify-center text-primaryText hover:text-primaryAccent"
              >
                <X size={18} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
