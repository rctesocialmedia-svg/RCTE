// src/app/projects/page.tsx
"use client";
import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { clubData } from '@/data/clubData';
import EditorialPlaceholder from '@/components/EditorialPlaceholder';

export default function ProjectsPage() {
  const allCategories = ['ALL', ...Array.from(new Set(clubData.projects.map((p) => p.category)))];
  const [filter, setFilter] = useState('ALL');
  const [selected, setSelected] = useState<(typeof clubData.projects)[0] | null>(null);

  const filtered =
    filter === 'ALL'
      ? clubData.projects
      : clubData.projects.filter((p) => p.category === filter);

  return (
    <main className="max-w-7xl mx-auto px-6 sm:px-8 py-12 lg:py-20">
      <div className="border-b border-subtle pb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-primaryAccent">
            Project Archive · {clubData.shortName}
          </span>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-primaryText mt-2 leading-[1.05] tracking-[-0.03em]">
            Our <span className="text-primaryAccent">Projects</span>
          </h1>
          <p className="text-secondaryText mt-3 max-w-xl">
            Initiatives led by {clubData.clubName} across community service, sports, and youth empowerment.
          </p>
        </div>

        {/* Filter pills */}
        <div className="flex flex-wrap gap-2">
          {allCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full font-mono text-[11px] uppercase tracking-[0.14em] border transition-colors ${
                filter === cat
                  ? 'border-transparent font-semibold'
                  : 'bg-cardSurface text-secondaryText border-subtle hover:text-primaryText'
              }`}
              style={
                filter === cat
                  ? { backgroundColor: '#00F2FD', color: '#080D10' }
                  : undefined
              }
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Editorial Project Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
        {filtered.map((p, i) => (
          <motion.article
            key={p.title}
            className="group rounded-3xl border border-subtle bg-cardSurface overflow-hidden cursor-pointer flex flex-col"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            onClick={() => setSelected(p)}
          >
            <EditorialPlaceholder
              src={p.image}
              alt={p.title}
              label={p.isPlaceholder ? 'Project Slot Placeholder' : `${p.title} · Photo Pending`}
              aspectClass="aspect-[16/10]"
            />
            <div className="p-6 flex-1 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-primaryAccent">
                    {p.category}
                  </span>
                  <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full border border-subtle text-secondaryText">
                    {p.month}
                  </span>
                </div>
                <h2 className="font-display font-bold text-xl text-primaryText group-hover:text-primaryAccent transition-colors">
                  {p.title}
                </h2>
                <p className="text-secondaryText text-sm mt-2 leading-relaxed">{p.description}</p>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-primaryAccent">
                View Details →
              </span>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Modal detail view */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="bg-cardSurface rounded-3xl border border-subtle max-w-xl w-full overflow-hidden"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <EditorialPlaceholder
                  src={selected.image}
                  alt={selected.title}
                  label={selected.isPlaceholder ? 'Project Slot Placeholder' : 'Photo Pending'}
                  aspectClass="aspect-video"
                />
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close project details"
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-cardSurface/90 border border-subtle flex items-center justify-center text-primaryText hover:text-primaryAccent"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="p-7 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-primaryAccent">
                    {selected.category}
                  </span>
                  <span className="font-mono text-xs text-secondaryText">{selected.month}</span>
                </div>
                <h2 className="font-display font-bold text-2xl text-primaryText">{selected.title}</h2>
                <p className="text-secondaryText leading-relaxed">{selected.description}</p>
                {selected.images && selected.images.length > 1 && (
                  <div className="grid grid-cols-3 gap-2.5 pt-2">
                    {selected.images.slice(1).map((imgSrc) => (
                      <div
                        key={imgSrc}
                        className="relative aspect-[4/3] rounded-xl overflow-hidden border border-subtle bg-secondarySurface"
                      >
                        <Image
                          src={imgSrc}
                          alt={selected.title}
                          fill
                          sizes="160px"
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
