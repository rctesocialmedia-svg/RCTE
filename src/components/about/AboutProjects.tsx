// src/components/about/AboutProjects.tsx
"use client";
import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { MaskedText } from './MotionPrimitives';
import EditorialPlaceholder from '@/components/EditorialPlaceholder';

type FeaturedProject = {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  photoLabel: string;
  image?: string;
};

const featuredProjects: FeaturedProject[] = [
  {
    id: 'shaam-shaandar',
    title: 'Project Shaam Shaandar 2.0',
    category: 'Community Service',
    year: 'Diwali Initiative',
    description: 'Diwali pharal donation drive focused on sharing festive happiness.',
    photoLabel: 'Shaam Shaandar',
    image: '/images/Projects/community service/Shyam_shandar_5.0/IMG_3476.jpg',
  },
  {
    id: 'hope-on-streets',
    title: 'Project Hope on Streets',
    category: 'Community Welfare',
    year: 'Animal Welfare',
    description: 'Street dog welfare initiative, including neon collaring.',
    photoLabel: 'Hope on Streets',
    image: '/images/Projects/community service/Hope_on_Streets/IMG_2808.JPG',
  },
  {
    id: 'mahotsav',
    title: 'Mahotsav 5.0',
    category: 'Club Service · Collaboration',
    year: 'With Magical Vibes',
    description: 'A club event organised by RCTE in collaboration with Magical Vibes.',
    photoLabel: 'Mahotsav 5.0',
    image: '/images/Projects/PRM/Mahotsav5.0/IMG_1139.JPG',
  },
  {
    id: 'beast-cup',
    title: 'Beast Cup 5.0',
    category: 'Sports & Fellowship',
    year: 'Flagship Tournament',
    description: 'Sports initiative encouraging sportsmanship and fellowship.',
    photoLabel: 'Beast Cup 5.0',
    image: '/images/Projects/Sports/Beast_cup_5.0/IMG_9404.JPG',
  },
  {
    id: 'mizaaj-o-masti',
    title: 'Mizaaj-O-Masti',
    category: 'Digital Campaign',
    year: 'Diwali Campaign',
    description: 'Interactive Diwali personality quiz campaign.',
    photoLabel: 'Mizaaj-O-Masti · Photo Pending',
  },
  {
    id: 'international-fellowship',
    title: 'International Fellowship',
    category: 'International Service',
    year: 'Cross-Cultural',
    description: 'Cross-cultural collaborations with international Rotaract clubs.',
    photoLabel: 'International Fellowship · Photo Pending',
  },
];

export default function AboutProjects() {
  const [activeId, setActiveId] = useState<string>(featuredProjects[0].id);
  const activeProject =
    featuredProjects.find((p) => p.id === activeId) ?? featuredProjects[0];

  const sideProjects = featuredProjects.slice(1, 3);
  const bottomProjects = featuredProjects.slice(3, 6);

  return (
    <section className="max-w-7xl mx-auto px-6 sm:px-8 py-20 lg:py-28 space-y-12">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primaryAccent">
            Chapter 05 · Our Projects
          </span>
          <MaskedText
            as="h2"
            className="font-bold text-3xl sm:text-4xl lg:text-[46px] text-primaryText leading-[1.08] tracking-[-0.02em] mt-2"
          >
            WE DON&apos;T JUST HAVE IDEAS.
            <br />
            WE BRING THEM TO LIFE.
          </MaskedText>
        </div>

        <Link
          href="/projects"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-subtle bg-cardSurface text-primaryText text-sm font-semibold hover:border-primaryAccent hover:text-primaryAccent transition-colors w-fit"
        >
          Explore All Projects <ArrowRight size={15} />
        </Link>
      </div>

      {/* Magazine-Inspired Interactive Spotlight + Editorial Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Large Featured Project Spotlight (Interactive transitions) */}
        <div className="lg:col-span-8 rounded-2xl border border-subtle bg-cardSurface overflow-hidden flex flex-col">
          <div className="relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <EditorialPlaceholder
                  src={activeProject.image}
                  alt={activeProject.title}
                  label={activeProject.photoLabel}
                  aspectClass="aspect-[16/10]"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
                className="space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-primaryAccent">
                    {activeProject.category}
                  </span>
                  <span className="text-xs font-medium px-3 py-1 rounded-full border border-subtle text-secondaryText">
                    {activeProject.year}
                  </span>
                </div>
                <h3 className="font-bold text-2xl sm:text-3xl text-primaryText">
                  {activeProject.title}
                </h3>
                <p className="text-secondaryText text-base leading-relaxed">
                  {activeProject.description}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Quick Project Switcher */}
            <div className="pt-4 border-t border-subtle flex flex-wrap gap-2">
              {featuredProjects.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActiveId(p.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                    activeId === p.id
                      ? 'border-transparent'
                      : 'border-subtle bg-secondarySurface/50 text-secondaryText hover:text-primaryText'
                  }`}
                  style={
                    activeId === p.id
                      ? { backgroundColor: 'var(--color-cta-accent)', color: '#080D10' }
                      : undefined
                  }
                >
                  {p.title}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Two Stacked Companion Projects */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {sideProjects.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setActiveId(p.id)}
              className={`group text-left rounded-2xl border overflow-hidden bg-cardSurface transition-colors flex-1 flex flex-col ${
                activeId === p.id ? 'border-primaryAccent' : 'border-subtle hover:border-primaryAccent/50'
              }`}
            >
              <EditorialPlaceholder
                src={p.image}
                alt={p.title}
                label={p.photoLabel}
                aspectClass="aspect-[16/9]"
              />
              <div className="p-5 space-y-1.5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-primaryAccent">
                  {p.category}
                </span>
                <h3 className="font-bold text-lg text-primaryText group-hover:text-primaryAccent transition-colors">
                  {p.title}
                </h3>
                <p className="text-secondaryText text-sm leading-relaxed">{p.description}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Second Row — Wide Editorial Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {bottomProjects.map((p, i) => (
          <motion.button
            key={p.id}
            type="button"
            onClick={() => setActiveId(p.id)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className={`group text-left rounded-2xl border overflow-hidden bg-cardSurface transition-colors ${
              activeId === p.id ? 'border-primaryAccent' : 'border-subtle hover:border-primaryAccent/50'
            }`}
          >
            <EditorialPlaceholder
              src={p.image}
              alt={p.title}
              label={p.photoLabel}
              aspectClass="aspect-[16/9]"
            />
            <div className="p-5 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-primaryAccent">
                  {p.category}
                </span>
                <span className="text-[11px] text-secondaryText">{p.year}</span>
              </div>
              <h3 className="font-bold text-lg text-primaryText group-hover:text-primaryAccent transition-colors">
                {p.title}
              </h3>
              <p className="text-secondaryText text-sm">{p.description}</p>
            </div>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
