// src/app/events/page.tsx
"use client";
import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';
import { clubData } from '@/data/clubData';

function formatEventDate(dateStr: string) {
  if (!dateStr || dateStr === 'TBD') return 'Date TBD';
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export default function EventsPage() {
  const now = new Date().toISOString();
  const upcoming = clubData.events.filter((e) => e.date === 'TBD' || e.date >= now);
  const past = clubData.events.filter((e) => e.date !== 'TBD' && e.date < now);

  return (
    <main className="max-w-7xl mx-auto px-6 sm:px-8 py-12 lg:py-20 space-y-16">
      <div className="border-b border-subtle pb-12">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-primaryAccent">
          Calendar · {clubData.theme.rotaryYear}
        </span>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-primaryText mt-2 leading-[1.05] tracking-[-0.03em]">
          Club <span className="text-primaryAccent">Events</span>
        </h1>
        <p className="text-secondaryText mt-3 max-w-xl">
          Upcoming gatherings, community drives, and fellowship experiences at {clubData.clubName}.
        </p>
      </div>

      {/* Upcoming / Scheduled Slots */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4">
          <h2 className="font-display font-bold text-2xl text-primaryText">Upcoming</h2>
          <p className="text-secondaryText text-sm mt-2">
            Confirmed dates and venues are published here as the {clubData.theme.rotaryYear} calendar unfolds.
          </p>
        </div>

        <div className="lg:col-span-8 space-y-5">
          {upcoming.map((e, i) => (
            <motion.div
              key={e.title}
              className="rounded-3xl border border-subtle bg-cardSurface p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-6"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <div className="w-14 h-14 rounded-2xl border border-subtle bg-secondarySurface flex items-center justify-center text-primaryAccent shrink-0">
                <Calendar size={24} />
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-primaryAccent">
                    {e.displayDate ?? formatEventDate(e.date)}
                  </span>
                  {e.isPlaceholder && (
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-0.5 rounded-full border border-subtle text-secondaryText">
                      Placeholder Slot
                    </span>
                  )}
                </div>
                <h3 className="font-display font-bold text-xl text-primaryText mt-1.5">{e.title}</h3>
                <p className="text-secondaryText text-sm mt-2 leading-relaxed">{e.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Past Events */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 border-t border-subtle pt-14">
        <div className="lg:col-span-4">
          <h2 className="font-display font-bold text-2xl text-primaryText">Past Highlights</h2>
          <p className="text-secondaryText text-sm mt-2">
            Archived events from {clubData.shortName} will appear here once completed.
          </p>
        </div>
        <div className="lg:col-span-8">
          {past.length > 0 ? (
            <div className="space-y-4">
              {past.map((e) => (
                <div key={e.title} className="rounded-2xl border border-subtle bg-cardSurface p-6">
                  <span className="font-mono text-xs text-primaryAccent">{formatEventDate(e.date)}</span>
                  <h3 className="font-display font-bold text-lg text-primaryText mt-1">{e.title}</h3>
                  <p className="text-secondaryText text-sm mt-1">{e.description}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-subtle bg-cardSurface/60 p-8 text-secondaryText text-sm">
              No past events archived yet for {clubData.theme.rotaryYear}.
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
