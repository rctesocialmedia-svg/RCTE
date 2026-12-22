// src/components/events/EventsClient.tsx
"use client";
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Calendar } from 'lucide-react';
import { clubData } from '@/data/clubData';
import type { CmsEvent } from '@/lib/cmsTypes';

const BASE_EVENT_FILTERS = [
  'All Events',
  'Fellowship',
  'Sports',
  'Community Service',
  'Meetings',
  'Cultural',
];

function getDateParts(dateStr: string, displayDate?: string) {
  if (displayDate) {
    const parts = displayDate.split(' ');
    if (parts.length >= 3) {
      const year = parts[parts.length - 1];
      const month = parts[parts.length - 2];
      const day = parts.slice(0, parts.length - 2).join(' ');
      return { day, monthShort: month.slice(0, 3).toUpperCase(), monthFull: month, year };
    }
  }
  const parsed = new Date(dateStr);
  if (!Number.isNaN(parsed.getTime())) {
    return {
      day: String(parsed.getDate()),
      monthShort: parsed.toLocaleDateString('en-IN', { month: 'short' }).toUpperCase(),
      monthFull: parsed.toLocaleDateString('en-IN', { month: 'long' }),
      year: String(parsed.getFullYear()),
    };
  }
  return { day: 'TBD', monthShort: 'RY', monthFull: 'RY 2026–27', year: '' };
}

export default function EventsClient({ initialEvents }: { initialEvents: CmsEvent[] }) {
  const [activeFilter, setActiveFilter] = useState<string>('All Events');

  const filters = useMemo(
    () =>
      Array.from(
        new Set([...BASE_EVENT_FILTERS, ...initialEvents.map((e) => e.category).filter(Boolean)])
      ),
    [initialEvents]
  );

  const upcoming = useMemo(
    () => initialEvents.filter((e) => e.eventStatus !== 'Completed'),
    [initialEvents]
  );
  const past = useMemo(
    () => initialEvents.filter((e) => e.eventStatus === 'Completed'),
    [initialEvents]
  );

  const featuredEvent = upcoming[0] ?? initialEvents[0];
  const featuredParts = featuredEvent
    ? getDateParts(featuredEvent.eventDate, featuredEvent.displayDate)
    : null;

  const filteredEvents = useMemo(() => {
    const base = upcoming.length > 0 ? upcoming : initialEvents;
    if (activeFilter === 'All Events') return base;
    return base.filter((e) => e.category === activeFilter);
  }, [upcoming, initialEvents, activeFilter]);

  return (
    <MotionConfig reducedMotion="user">
      <main className="max-w-7xl mx-auto px-6 sm:px-8 pt-6 pb-28 lg:pt-10 lg:pb-32 space-y-20">
        {/* 1. EDITORIAL HERO SECTION */}
        <section className="relative border-b border-subtle pb-14 lg:pb-16">
          <div
            aria-hidden="true"
            className="pointer-events-none hidden dark:block absolute -top-12 right-0 w-72 h-72 rounded-full opacity-15 blur-3xl"
            style={{ background: '#00DDEB' }}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="lg:col-span-8 space-y-5"
            >
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-primaryAccent">
                CALENDAR · {clubData.theme.rotaryYear}
              </span>

              <h1 className="font-extrabold text-5xl sm:text-6xl lg:text-[72px] text-primaryText leading-[1.03] tracking-[-0.025em]">
                The Year, In <span className="text-primaryAccent">Motion.</span>
              </h1>

              <p className="text-secondaryText text-base sm:text-lg leading-relaxed max-w-2xl">
                Discover the moments, movements and meaningful experiences that bring our Rotaract
                community together.
              </p>
            </motion.div>

            {/* Minimal Decorative Year / Calendar Element */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: 'easeOut' }}
              className="lg:col-span-4 flex lg:justify-end"
            >
              <div className="rounded-2xl border border-subtle bg-cardSurface px-6 py-5 flex items-center gap-5 w-full sm:w-auto">
                <div className="w-11 h-11 rounded-xl border border-subtle bg-secondarySurface flex items-center justify-center text-primaryAccent shrink-0">
                  <Calendar size={20} strokeWidth={1.75} />
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-primaryText leading-none">
                    {upcoming.length}
                  </p>
                  <p className="text-xs font-medium uppercase tracking-[0.1em] text-secondaryText mt-1">
                    Scheduled Initiatives
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 2. FEATURED EVENT SECTION (Nearest Upcoming Event) */}
        {featuredEvent && featuredParts && (
          <section aria-label="Featured upcoming event">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="relative rounded-3xl border border-subtle bg-primarySurface/70 p-7 sm:p-10 lg:p-12 overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full opacity-15 blur-3xl"
                style={{ background: 'var(--color-primary-accent)' }}
              />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Left Content */}
                <div className="lg:col-span-8 space-y-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-subtle bg-cardSurface text-xs font-semibold uppercase tracking-[0.12em] text-primaryAccent">
                      <span className="w-1.5 h-1.5 rounded-full bg-primaryAccent" />
                      Next Up · Featured Event
                    </span>
                    {featuredEvent.category && (
                      <span className="text-xs font-semibold uppercase tracking-[0.12em] text-secondaryText">
                        {featuredEvent.category}
                      </span>
                    )}
                    {featuredEvent.venue && (
                      <span className="text-xs font-medium text-secondaryText">
                        · {featuredEvent.venue}
                      </span>
                    )}
                  </div>

                  <h2 className="font-extrabold text-3xl sm:text-4xl lg:text-[42px] text-primaryText leading-[1.1] tracking-[-0.02em]">
                    {featuredEvent.title}
                  </h2>

                  <p className="text-secondaryText text-base sm:text-lg leading-relaxed max-w-2xl">
                    {featuredEvent.shortDescription}
                  </p>

                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    {featuredEvent.registrationLink ? (
                      <a
                        href={featuredEvent.registrationLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 hover:brightness-110"
                        style={{ backgroundColor: 'var(--color-cta-accent)', color: '#080D10' }}
                      >
                        Register Now <ArrowRight size={15} />
                      </a>
                    ) : (
                      <Link
                        href="/join"
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 hover:brightness-110"
                        style={{ backgroundColor: 'var(--color-cta-accent)', color: '#080D10' }}
                      >
                        Join RCTE <ArrowRight size={15} />
                      </Link>
                    )}
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-primaryAccent hover:underline underline-offset-4"
                    >
                      Enquire about this event <ArrowUpRight size={15} />
                    </Link>
                  </div>
                </div>

                {/* Right Oversized Editorial Date Block */}
                <div className="lg:col-span-4 lg:border-l lg:border-subtle lg:pl-10 flex lg:flex-col items-baseline lg:items-start justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primaryAccent">
                    Scheduled Date
                  </span>
                  <div className="font-extrabold text-5xl sm:text-6xl lg:text-[72px] text-primaryText leading-none tracking-[-0.03em]">
                    {featuredParts.day}
                  </div>
                  <p className="text-sm sm:text-base font-semibold uppercase tracking-[0.12em] text-secondaryText">
                    {featuredParts.monthFull} {featuredParts.year}
                  </p>
                </div>
              </div>
            </motion.div>
          </section>
        )}

        {/* 3. UPCOMING EVENTS — EDITORIAL CALENDAR + FILTERS */}
        <section className="space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-subtle pb-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primaryAccent">
                Full Chronological Schedule · {filteredEvents.length} Events
              </span>
              <h2 className="font-bold text-3xl sm:text-4xl text-primaryText mt-1.5 tracking-[-0.015em]">
                Upcoming Events
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {filters.map((cat) => {
                const active = activeFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveFilter(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold border transition-all duration-200 ${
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
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="border-t border-subtle"
            >
              {filteredEvents.map((ev, i) => {
                const parts = getDateParts(ev.eventDate, ev.displayDate);
                const indexLabel = String(i + 1).padStart(2, '0');
                const targetHref = ev.linkedProjectSlug
                  ? `/projects/${ev.linkedProjectSlug}`
                  : '/contact';

                return (
                  <motion.article
                    key={ev.id}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.35, delay: Math.min(i * 0.04, 0.24) }}
                    className="group border-b border-subtle py-6 sm:py-7 px-3 sm:px-5 -mx-3 sm:-mx-5 rounded-xl transition-colors duration-200 hover:bg-primarySurface/45 flex flex-col md:flex-row md:items-center gap-4 md:gap-8"
                  >
                    {/* Left: Sequence Number + Cyan Date & Month/Year */}
                    <div className="flex items-baseline md:items-center gap-4 md:w-56 shrink-0">
                      <span className="text-xs font-semibold text-secondaryText w-6 shrink-0">
                        {indexLabel}
                      </span>
                      <div className="md:border-l md:border-subtle md:pl-5">
                        <span className="block font-extrabold text-2xl sm:text-3xl text-primaryAccent leading-none">
                          {parts.day}
                        </span>
                        <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-primaryAccent/85 mt-1">
                          {parts.monthFull} {parts.year}
                        </span>
                      </div>
                    </div>

                    {/* Middle: Category, Title & Short Description */}
                    <div className="flex-1 min-w-0 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        {ev.category && (
                          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.12em] text-primaryAccent">
                            {ev.category}
                          </span>
                        )}
                        {ev.venue && (
                          <span className="text-[11px] text-secondaryText">· {ev.venue}</span>
                        )}
                        {ev.startTime && (
                          <span className="text-[11px] text-secondaryText">· {ev.startTime}</span>
                        )}
                      </div>
                      <h3 className="font-bold text-lg sm:text-xl text-primaryText group-hover:text-primaryAccent transition-colors leading-snug">
                        {ev.title}
                      </h3>
                      <p className="text-secondaryText text-sm sm:text-base leading-relaxed">
                        {ev.shortDescription}
                      </p>
                    </div>

                    {/* Right: Minimal Arrow Indicator */}
                    <div className="hidden md:flex items-center justify-end shrink-0">
                      <Link
                        href={targetHref}
                        aria-label={`Details for ${ev.title}`}
                        className="w-10 h-10 rounded-full border border-subtle bg-cardSurface flex items-center justify-center text-secondaryText group-hover:text-primaryAccent group-hover:border-primaryAccent/50 transition-colors"
                      >
                        <ArrowUpRight
                          size={16}
                          className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </Link>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          </AnimatePresence>

          {filteredEvents.length === 0 && (
            <p className="text-secondaryText text-sm py-8">
              No upcoming events in this category right now.
            </p>
          )}
        </section>

        {/* 4. PAST HIGHLIGHTS — MOMENTS THAT MADE US */}
        <section className="border-t border-subtle pt-16 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primaryAccent">
                Archive
              </span>
              <h2 className="font-bold text-3xl sm:text-4xl text-primaryText tracking-[-0.015em]">
                Moments That Made Us
              </h2>
              <p className="text-secondaryText text-base leading-relaxed">
                A look back at the experiences, connections and milestones that shaped our year.
              </p>
            </div>

            <div className="lg:col-span-7">
              {past.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {past.map((e) => {
                    const parts = getDateParts(e.eventDate, e.displayDate);
                    return (
                      <div
                        key={e.id}
                        className="rounded-2xl border border-subtle bg-cardSurface p-6 space-y-2"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold uppercase tracking-[0.1em] text-primaryAccent">
                            {parts.day} {parts.monthFull} {parts.year}
                          </span>
                          {e.category && (
                            <span className="text-[11px] font-medium text-secondaryText">
                              {e.category}
                            </span>
                          )}
                        </div>
                        <h3 className="font-bold text-lg text-primaryText">{e.title}</h3>
                        <p className="text-secondaryText text-sm leading-relaxed">
                          {e.shortDescription}
                        </p>
                        {e.linkedProjectSlug && (
                          <Link
                            href={`/projects/${e.linkedProjectSlug}`}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-primaryAccent hover:underline pt-1"
                          >
                            View project recap <ArrowUpRight size={13} />
                          </Link>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="border-l-2 border-primaryAccent/50 pl-6 py-2 space-y-3">
                  <p className="text-primaryText font-semibold text-lg">
                    Our {clubData.theme.rotaryYear} archive is just getting started.
                  </p>
                  <p className="text-secondaryText text-sm leading-relaxed max-w-lg">
                    Completed events will move here automatically as the year unfolds. In the
                    meantime, browse highlights from our initiatives on the ground.
                  </p>
                  <Link
                    href="/gallery"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primaryAccent hover:underline underline-offset-4 pt-1"
                  >
                    Explore our photo gallery <ArrowRight size={15} />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
    </MotionConfig>
  );
}
