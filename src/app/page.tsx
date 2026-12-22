// src/app/page.tsx
"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Calendar, Instagram } from 'lucide-react';
import { clubData } from '@/data/clubData';
import type { CmsEvent, CmsProject } from '@/lib/cmsTypes';
import MarqueeTicker from '@/components/MarqueeTicker';
import EditorialPlaceholder from '@/components/EditorialPlaceholder';
import MomentsGallery from '@/components/home/MomentsGallery';

const avenues = [
  {
    code: '01',
    title: 'Community Service',
    desc: 'Grassroots drives, health initiatives, and sustainable welfare efforts across Thane.',
  },
  {
    code: '02',
    title: 'Leadership Development',
    desc: 'Hands-on project ownership, mentorship, and district-level leadership training.',
  },
  {
    code: '03',
    title: 'Events & Fellowship',
    desc: 'Sporting tournaments, cultural gatherings, and meaningful bonds across Rotary District 3142.',
  },
  {
    code: '04',
    title: 'Professional Growth',
    desc: 'Skill-building workshops, career dialogues, and peer networking for young leaders.',
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.55, ease: 'easeOut' as const },
};

export default function Home() {
  const { theme, metrics, projects, team, events, gallery } = clubData;
  const [cmsProjects, setCmsProjects] = useState<CmsProject[] | null>(null);
  const [cmsEvents, setCmsEvents] = useState<CmsEvent[] | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/cms/projects')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && Array.isArray(data?.projects)) {
          setCmsProjects(data.projects);
        }
      })
      .catch(() => {});
    fetch('/api/cms/events')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && Array.isArray(data?.events)) {
          setCmsEvents(data.events);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const displayProjects = cmsProjects
    ? cmsProjects.map((p) => ({
        slug: p.slug,
        title: p.title,
        category: p.category,
        month: p.date,
        description: p.shortDescription,
        image: p.coverImage,
        isPlaceholder: false,
      }))
    : projects;

  const homepageMarked = cmsProjects
    ? cmsProjects.filter((p) => Boolean(p.showOnHomepage))
    : [];

  const sortedCmsProjects = cmsProjects
    ? [...cmsProjects].sort((a, b) => {
        if (homepageMarked.length > 0) {
          return (
            Number(Boolean(b.showOnHomepage)) - Number(Boolean(a.showOnHomepage)) ||
            Number(b.featured) - Number(a.featured)
          );
        }
        return Number(b.featured) - Number(a.featured);
      })
    : null;

  const orderedDisplayProjects = sortedCmsProjects
    ? sortedCmsProjects.map((p) => ({
        slug: p.slug,
        title: p.title,
        category: p.category,
        month: p.date,
        description: p.shortDescription,
        image: p.coverImage,
        isPlaceholder: false,
      }))
    : displayProjects;

  const [leadProject, ...restProjects] = orderedDisplayProjects;
  const secondaryProjects = restProjects.slice(0, 2);

  const displayEvents = cmsEvents
    ? cmsEvents
        .filter((e) => e.eventStatus !== 'Completed')
        .map((e) => ({
          date: e.eventDate,
          displayDate: e.displayDate,
          title: e.title,
          description: e.shortDescription,
          isPlaceholder: false,
        }))
    : events;

  return (
    <main className="flex flex-col">
      {/* 1. HERO — ASYMMETRIC EDITORIAL YOLO COMPOSITION */}
      <section className="relative max-w-7xl w-full mx-auto px-6 sm:px-8 pt-6 pb-16 lg:pt-12 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <motion.div
            className="lg:col-span-7 flex flex-col gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-subtle bg-cardSurface font-mono text-[11px] uppercase tracking-[0.18em] text-primaryAccent">
                <span className="w-1.5 h-1.5 rounded-full bg-primaryAccent" />
                {clubData.district}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-secondaryText">
                {theme.rotaryYear} · {theme.name}
              </span>
            </div>

            <h1 className="font-display font-extrabold text-5xl sm:text-6xl lg:text-[68px] text-primaryText leading-[1.08] tracking-[-0.02em]">
              Don&apos;t just live.{' '}
              <span className="text-primaryAccent block sm:inline">Make it count.</span>
            </h1>

            <p className="text-secondaryText text-base sm:text-[17px] leading-relaxed max-w-xl">
              {clubData.clubName} is a youth-led community in {clubData.contact.address}, sponsored by the{' '}
              {clubData.parentClub}. Under our {theme.rotaryYear} theme{' '}
              <strong className="text-primaryText font-semibold">{theme.name}</strong>, we turn collective energy into
              lasting civic impact.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/join"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold text-sm transition-all duration-200 hover:brightness-110 hover:scale-[1.02] active:scale-[0.98]"
                style={{ backgroundColor: 'var(--color-cta-accent)', color: '#080D10' }}
              >
                Join RCTE <ArrowRight size={16} />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-subtle bg-secondarySurface/70 dark:bg-cardSurface text-primaryText text-sm font-medium hover:border-primaryAccent hover:text-primaryAccent transition-colors"
              >
                Explore Projects
              </Link>
            </div>
          </motion.div>

          {/* Right Theme Artwork Stage (Card-Free in Both Themes) */}
          <motion.div
            className="lg:col-span-5 relative py-10 sm:py-12 flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: 'easeOut' }}
          >
            {/* SVG color-matrix filter for light mode visibility without adding a card */}
            <svg width="0" height="0" className="absolute" aria-hidden="true">
              <defs>
                <filter id="yolo-light-recolor" colorInterpolationFilters="sRGB">
                  <feColorMatrix
                    type="matrix"
                    values="
                      0.08 0    0    0 0
                     -0.41 0.56 0    0 0
                     -0.45 0    0.62 0 0
                      0    0    0    1 0
                    "
                  />
                </filter>
              </defs>
            </svg>

            {/* Dark mode: restrained atmospheric cyan/teal radial glow */}
            <div
              aria-hidden="true"
              className="hidden dark:flex pointer-events-none absolute inset-0 items-center justify-center"
            >
              <div
                className="w-72 h-72 sm:w-80 sm:h-80 rounded-full"
                style={{
                  background:
                    'radial-gradient(circle, rgba(0, 242, 253, 0.13) 0%, rgba(0, 143, 157, 0.04) 48%, transparent 74%)',
                }}
              />
            </div>

            {/* Light mode: subtle low-opacity pale teal glow */}
            <div
              aria-hidden="true"
              className="flex dark:hidden pointer-events-none absolute inset-0 items-center justify-center"
            >
              <div
                className="w-72 h-72 sm:w-80 sm:h-80 rounded-full"
                style={{
                  background:
                    'radial-gradient(circle, rgba(0, 143, 157, 0.14) 0%, rgba(0, 220, 235, 0.05) 48%, transparent 74%)',
                }}
              />
            </div>

            {/* Minimal floating typographic labels */}
            <span className="absolute top-2 right-2 sm:right-6 font-mono text-[10px] uppercase tracking-[0.2em] text-primaryAccent">
              {theme.rotaryYear}
            </span>
            <span className="absolute bottom-2 left-2 sm:left-6 font-mono text-[10px] uppercase tracking-[0.2em] text-secondaryText">
              {clubData.shortName} · Thane East
            </span>
            <span className="absolute bottom-2 right-2 sm:right-6 font-mono text-[10px] uppercase tracking-[0.2em] text-primaryAccent">
              {theme.name}
            </span>

            {/* Original YOLO Artwork */}
            <div className="relative z-10 flex items-center justify-center px-4">
              <Image
                src={theme.artwork}
                alt={`${theme.name} — ${theme.tagline} (${clubData.shortName} ${theme.rotaryYear})`}
                width={340}
                height={420}
                priority
                className="hidden dark:block w-60 sm:w-72 h-auto object-contain select-none"
              />
              <Image
                src={theme.artwork}
                alt={`${theme.name} — ${theme.tagline} (${clubData.shortName} ${theme.rotaryYear})`}
                width={340}
                height={420}
                priority
                style={{ filter: 'url(#yolo-light-recolor)' }}
                className="block dark:hidden w-60 sm:w-72 h-auto object-contain select-none"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* MARQUEE RIBBON */}
      <MarqueeTicker />

      {/* 2. ABOUT US — STICKY EDITORIAL SPLIT */}
      <section className="max-w-7xl w-full mx-auto px-6 sm:px-8 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Left Narrative */}
          <motion.div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5" {...fadeUp}>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-primaryAccent">
              About RCTE
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[44px] text-primaryText leading-[1.12] tracking-[-0.015em]">
              Young leaders turning ideas into civic action.
            </h2>
            <p className="text-secondaryText leading-relaxed">
              Part of {clubData.district}, {clubData.clubName} brings together students and young professionals who
              believe service, fellowship, and leadership belong together.
            </p>
            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primaryAccent hover:underline underline-offset-4"
              >
                Read our story <ArrowUpRight size={16} />
              </Link>
            </div>
          </motion.div>

          {/* Right Editorial Index List */}
          <div className="lg:col-span-7 border-t border-subtle">
            {avenues.map((item, i) => (
              <motion.div
                key={item.code}
                className="group border-b border-subtle py-7 sm:py-8 flex flex-col sm:flex-row sm:items-baseline gap-3 sm:gap-8 transition-colors"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
              >
                <span className="font-mono text-xs text-primaryAccent tracking-[0.16em] shrink-0">
                  {item.code}
                </span>
                <div className="space-y-1.5">
                  <h3 className="font-display font-semibold text-[22px] sm:text-[24px] text-primaryText group-hover:text-primaryAccent transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-secondaryText text-base leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. OUR IMPACT — ARCHITECTURAL STAT BAND */}
      <section className="border-y border-subtle bg-primarySurface/50">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16 lg:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-primaryAccent">
                Our Impact
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-primaryText mt-2">
                Measured by action.
              </h2>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-secondaryText">
              Verified club figures · Placeholder slots pending update
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-subtle border-y border-subtle">
            {metrics.map((m, i) => (
              <motion.div
                key={m.label}
                className="py-8 md:py-10 md:px-8 first:md:pl-0 last:md:pr-0 flex flex-col justify-between gap-3"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
              >
                <span className="font-display font-extrabold text-5xl sm:text-6xl text-primaryText tracking-tight">
                  {m.value}
                </span>
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-primaryAccent">
                    {m.label}
                  </p>
                  <p className="text-xs text-secondaryText mt-1">{m.note}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PROJECTS — FEATURED SPOTLIGHT + SECONDARY RAIL */}
      <section id="projects" className="max-w-7xl w-full mx-auto px-6 sm:px-8 py-16 lg:py-24 scroll-mt-28">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-primaryAccent">
              Projects
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-primaryText mt-2">
              Initiatives on the ground.
            </h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-subtle bg-cardSurface text-primaryText text-sm font-medium hover:border-primaryAccent hover:text-primaryAccent transition-colors w-fit shrink-0"
          >
            All Projects <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
          {/* Lead Spotlight Project */}
          {leadProject && (
            <motion.article
              className="lg:col-span-7 group rounded-2xl border border-subtle bg-cardSurface overflow-hidden flex flex-col transition-colors duration-300 hover:border-primaryAccent/50"
              {...fadeUp}
            >
              <Link
                href={`/projects/${leadProject.slug}`}
                className="block relative overflow-hidden bg-secondarySurface lg:flex-1 lg:min-h-[380px]"
              >
                <EditorialPlaceholder
                  src={leadProject.image}
                  alt={leadProject.title}
                  label={`${leadProject.title} · Photo Pending`}
                  aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  imgClassName="object-center"
                />
              </Link>
              <div className="p-6 sm:p-7 shrink-0 flex flex-col">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-primaryAccent">
                    Featured · {leadProject.category}
                  </span>
                  <span className="font-mono text-[11px] px-3 py-1 rounded-full border border-subtle text-secondaryText shrink-0">
                    {leadProject.month}
                  </span>
                </div>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-primaryText leading-snug break-words group-hover:text-primaryAccent transition-colors mb-2.5">
                  <Link href={`/projects/${leadProject.slug}`}>{leadProject.title}</Link>
                </h3>
                <p className="text-secondaryText text-sm sm:text-base leading-relaxed line-clamp-4 mb-5">
                  {leadProject.description}
                </p>
                <div className="mt-auto pt-4 border-t border-subtle flex items-center justify-between">
                  <Link
                    href={`/projects/${leadProject.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primaryAccent hover:underline underline-offset-4 w-fit"
                  >
                    View project <ArrowUpRight size={15} />
                  </Link>
                </div>
              </div>
            </motion.article>
          )}

          {/* Stacked Secondary Projects */}
          <div className="lg:col-span-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">
            {secondaryProjects.map((p, i) => (
              <motion.article
                key={p.title}
                className="group rounded-2xl border border-subtle bg-cardSurface overflow-hidden flex flex-col transition-colors duration-300 hover:border-primaryAccent/50"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
              >
                <Link
                  href={`/projects/${p.slug}`}
                  className="block relative overflow-hidden bg-secondarySurface shrink-0"
                >
                  <EditorialPlaceholder
                    src={p.image}
                    alt={p.title}
                    label={p.isPlaceholder ? 'Project Slot Placeholder' : 'Photo Pending'}
                    aspectClass="aspect-[16/9]"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 38vw"
                    imgClassName="object-center"
                  />
                </Link>
                <div className="p-5 sm:p-6 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-primaryAccent truncate">
                      {p.category}
                    </span>
                    <span className="font-mono text-[11px] text-secondaryText shrink-0">
                      {p.month}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg sm:text-xl text-primaryText leading-snug break-words group-hover:text-primaryAccent transition-colors mb-2">
                    <Link href={`/projects/${p.slug}`}>{p.title}</Link>
                  </h3>
                  <p className="text-secondaryText text-sm leading-relaxed line-clamp-2 mb-4">
                    {p.description}
                  </p>
                  <div className="mt-auto pt-3 border-t border-subtle flex items-center justify-between">
                    <Link
                      href={`/projects/${p.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-primaryAccent hover:underline underline-offset-4"
                    >
                      View project <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. MEET THE TEAM — STAGGERED EDITORIAL PORTRAITS */}
      <section id="team" className="border-t border-subtle bg-primarySurface/40">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 py-20 lg:py-28">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-primaryAccent">
                Core Team · {theme.rotaryYear}
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-primaryText mt-2">
                Meet the Team
              </h2>
            </div>
            <Link
              href="/team"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-subtle bg-cardSurface text-primaryText text-sm font-medium hover:border-primaryAccent hover:text-primaryAccent transition-colors w-fit"
            >
              Full Board <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <motion.div
                key={`${member.role}-${member.name}`}
                className={`group rounded-2xl border border-subtle bg-cardSurface overflow-hidden ${
                  i % 2 === 1 ? 'lg:translate-y-6' : ''
                }`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
              >
                <EditorialPlaceholder
                  src={member.avatar}
                  alt={`${member.name} — ${member.role}`}
                  initials={member.initials}
                  label="Portrait Pending"
                  aspectClass="aspect-[4/5]"
                />
                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-primaryAccent">
                    {member.role}
                  </p>
                  <h3 className="font-semibold text-lg text-primaryText mt-1">
                    {member.name}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. EVENTS — EDITORIAL SPLIT CALENDAR */}
      <section className="max-w-7xl w-full mx-auto px-6 sm:px-8 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <motion.div className="lg:col-span-5 space-y-4" {...fadeUp}>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-primaryAccent">
              Events Calendar
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-primaryText leading-tight">
              Gatherings, drives &amp; fellowship.
            </h2>
            <p className="text-secondaryText leading-relaxed">
              Track upcoming {clubData.shortName} initiatives and revisit highlights from across the Rotary year.
            </p>
            <div className="pt-2">
              <Link
                href="/events"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-subtle bg-cardSurface text-primaryText text-sm font-medium hover:border-primaryAccent hover:text-primaryAccent transition-colors"
              >
                View All Events <ArrowRight size={15} />
              </Link>
            </div>
          </motion.div>

          <div className="lg:col-span-7 space-y-4">
            {displayEvents.slice(0, 4).map((ev, i) => (
              <motion.div
                key={ev.title}
                className="rounded-2xl border border-subtle bg-cardSurface p-6 flex flex-col sm:flex-row sm:items-center gap-5"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
              >
                <div className="w-14 h-14 rounded-2xl border border-subtle bg-secondarySurface flex items-center justify-center text-primaryAccent shrink-0">
                  <Calendar size={22} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-primaryAccent">
                      {ev.displayDate ?? ev.date}
                    </span>
                    {ev.isPlaceholder && (
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-0.5 rounded-full border border-subtle text-secondaryText">
                        Placeholder
                      </span>
                    )}
                  </div>
                  <h3 className="font-display font-bold text-lg text-primaryText mt-1">
                    {ev.title}
                  </h3>
                  <p className="text-secondaryText text-sm mt-1">{ev.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. GALLERY — CURATED EDITORIAL PHOTO COLLECTION */}
      <MomentsGallery cmsProjects={cmsProjects} fallbackGallery={gallery} />

      {/* 8. JOIN ROTARACT — MEMBERSHIP CTA + INSTAGRAM */}
      <section className="max-w-7xl w-full mx-auto px-6 sm:px-8 py-20 lg:py-28">
        <motion.div
          className="rounded-3xl border border-subtle bg-cardSurface p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
          {...fadeUp}
        >
          <div className="lg:col-span-8 space-y-5">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-primaryAccent">
              Join {clubData.shortName} · {theme.rotaryYear}
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-primaryText leading-[1.06] tracking-[-0.02em]">
              Ready to make it count?
            </h2>
            <p className="text-secondaryText text-base sm:text-lg max-w-xl leading-relaxed">
              Become part of {clubData.clubName} and collaborate with young changemakers across {clubData.district}.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/join"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold text-sm transition-all duration-200 hover:brightness-110 hover:scale-[1.02] active:scale-[0.98]"
                style={{ backgroundColor: '#00F2FD', color: '#080D10' }}
              >
                Apply for Membership <ArrowRight size={16} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-subtle text-primaryText text-sm font-medium hover:border-primaryAccent hover:text-primaryAccent transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 rounded-2xl border border-subtle bg-secondarySurface/60 p-6 space-y-4">
            <div className="flex items-center gap-3 text-primaryAccent">
              <Instagram size={22} />
              <span className="font-mono text-xs uppercase tracking-[0.16em]">Community Feed</span>
            </div>
            <div>
              <p className="font-display font-bold text-xl text-primaryText">
                {clubData.social.instagramHandle}
              </p>
              <p className="text-secondaryText text-sm mt-1">
                Follow our latest drives, announcements, and club stories on Instagram.
              </p>
            </div>
            <a
              href={clubData.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primaryAccent hover:underline underline-offset-4"
            >
              Open Instagram <ArrowUpRight size={15} />
            </a>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
