// src/app/team/page.tsx
"use client";
import { useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import { clubData, type TeamMember } from '@/data/clubData';
import EditorialPlaceholder from '@/components/EditorialPlaceholder';

type TeamFilter = 'ALL' | 'CORE' | 'BOD';

function MemberCard({
  member,
  index,
}: {
  member: TeamMember;
  index: number;
}) {
  return (
    <motion.article
      className="group relative rounded-2xl border border-subtle bg-cardSurface overflow-hidden transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-primaryAccent/50"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Portrait container with subtle image reveal */}
      <motion.div
        className="overflow-hidden"
        initial={{ opacity: 0.6, scale: 1.04 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, delay: (index % 4) * 0.08, ease: 'easeOut' }}
      >
        <EditorialPlaceholder
          src={member.avatar}
          alt={`${member.name} — ${member.role}`}
          initials={member.initials}
          label={member.isPlaceholder ? 'Name Pending' : 'Photo Pending'}
          aspectClass="aspect-[4/5]"
        />
      </motion.div>

      {/* Editorial info footer */}
      <div className="p-5 border-t border-subtle flex flex-col gap-1.5">
        <span className="text-xs font-semibold uppercase tracking-[0.06em] text-primaryAccent">
          {member.role}
        </span>
        <h3
          className={`font-semibold text-lg leading-snug transition-colors duration-200 ${
            member.isPlaceholder
              ? 'text-secondaryText'
              : 'text-primaryText group-hover:text-primaryAccent'
          }`}
        >
          {member.name}
        </h3>
      </div>
    </motion.article>
  );
}

export default function TeamPage() {
  const [filter, setFilter] = useState<TeamFilter>('ALL');

  const tabs: { key: TeamFilter; label: string }[] = [
    { key: 'ALL', label: 'All Members' },
    { key: 'CORE', label: 'Core Team' },
    { key: 'BOD', label: 'Board of Directors' },
  ];

  const [president, ...otherCoreMembers] = clubData.coreTeam;

  return (
    <MotionConfig reducedMotion="user">
      <main className="pb-24">
        {/* 1. EDITORIAL HERO SECTION */}
        <section className="max-w-7xl mx-auto px-6 sm:px-8 pt-6 pb-14 lg:pt-10 lg:pb-20 border-b border-subtle">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <motion.span
                className="inline-block text-xs font-semibold uppercase tracking-[0.08em] text-primaryAccent"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
              >
                {clubData.clubName} · {clubData.theme.rotaryYear}
              </motion.span>

              <motion.h1
                className="font-extrabold text-5xl sm:text-6xl lg:text-[72px] text-primaryText leading-[1.04] tracking-[-0.025em]"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              >
                MEET THE <span className="text-primaryAccent">TEAM</span>
              </motion.h1>

              <motion.p
                className="font-semibold text-xl sm:text-2xl text-primaryText/90"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.16, ease: 'easeOut' }}
              >
                The people behind the movement.
              </motion.p>

              <motion.p
                className="text-secondaryText text-base sm:text-[17px] leading-relaxed max-w-2xl"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.26, ease: 'easeOut' }}
              >
                Every initiative at {clubData.shortName} is shaped by young leaders who step up to serve,
                organise, and build community across {clubData.district}.
              </motion.p>
            </div>

            {/* Filter Controls */}
            <motion.div
              className="lg:col-span-4 flex flex-wrap lg:justify-end gap-2"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilter(tab.key)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold border transition-all duration-200 ${
                    filter === tab.key
                      ? 'border-transparent'
                      : 'bg-cardSurface text-secondaryText border-subtle hover:text-primaryText hover:border-primaryAccent/40'
                  }`}
                  style={
                    filter === tab.key
                      ? { backgroundColor: 'var(--color-cta-accent)', color: '#080D10' }
                      : undefined
                  }
                >
                  {tab.label}
                </button>
              ))}
            </motion.div>
          </div>
        </section>

        {/* 2. CORE TEAM SECTION */}
        {(filter === 'ALL' || filter === 'CORE') && (
          <section className="max-w-7xl mx-auto px-6 sm:px-8 py-16 lg:py-24 space-y-14 scroll-mt-32">
            {/* Section Heading */}
            <motion.div
              className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-subtle pb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
            >
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.08em] text-primaryAccent">
                  01 · Executive Council
                </span>
                <h2 className="font-bold text-3xl sm:text-4xl lg:text-[44px] text-primaryText mt-1.5 tracking-[-0.015em]">
                  Core Team
                </h2>
              </div>
              <p className="text-sm font-medium text-secondaryText">
                {clubData.coreTeam.length} Core Leadership Roles
              </p>
            </motion.div>

            {/* President Editorial Spotlight */}
            {president && (
              <motion.div
                className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center rounded-3xl border border-subtle bg-cardSurface p-6 sm:p-8 lg:p-10 transition-colors duration-300 hover:border-primaryAccent/40"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* President Portrait with smooth reveal */}
                <div className="lg:col-span-5">
                  <motion.div
                    className="relative rounded-2xl overflow-hidden border border-subtle max-w-md mx-auto lg:mx-0"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <EditorialPlaceholder
                      src={president.avatar}
                      alt={`${president.name} — ${president.role}`}
                      initials={president.initials}
                      aspectClass="aspect-[4/5]"
                    />
                  </motion.div>
                </div>

                {/* President Typography Animated Separately */}
                <div className="lg:col-span-7 space-y-5">
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.35 }}
                  >
                    <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-subtle bg-secondarySurface text-xs font-semibold uppercase tracking-[0.06em] text-primaryAccent">
                      <span className="w-1.5 h-1.5 rounded-full bg-primaryAccent" />
                      {president.role} · {clubData.theme.rotaryYear}
                    </span>
                  </motion.div>

                  <motion.h3
                    className="font-extrabold text-4xl sm:text-5xl text-primaryText tracking-[-0.02em] leading-[1.08] group-hover:text-primaryAccent transition-colors duration-300"
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.42 }}
                  >
                    {president.name}
                  </motion.h3>

                  <motion.div
                    className="pt-2 border-t border-subtle flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-secondaryText"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                  >
                    <span>{clubData.clubName}</span>
                    <span className="text-primaryAccent">·</span>
                    <span>{clubData.district}</span>
                    <span className="text-primaryAccent">·</span>
                    <span>Theme: {clubData.theme.name}</span>
                  </motion.div>
                </div>
              </motion.div>
            )}

            {/* Remaining Core Team Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">
              {otherCoreMembers.map((member, i) => (
                <MemberCard
                  key={`${member.role}-${member.name}`}
                  member={member}
                  index={i}
                />
              ))}
            </div>
          </section>
        )}

        {/* 3. BOARD OF DIRECTORS (BOD) — DISTINCT ASYMMETRIC EDITORIAL SECTION */}
        {(filter === 'ALL' || filter === 'BOD') && (
          <section className="border-t border-subtle bg-primarySurface/50 scroll-mt-32">
            <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16 lg:py-24">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                {/* Sticky Left Editorial Intro */}
                <motion.div
                  className="lg:col-span-4 lg:sticky lg:top-32 space-y-4"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, ease: 'easeOut' }}
                >
                  <span className="text-xs font-semibold uppercase tracking-[0.08em] text-primaryAccent">
                    02 · Portfolios &amp; Avenues
                  </span>
                  <h2 className="font-bold text-3xl sm:text-4xl lg:text-[42px] text-primaryText leading-[1.1] tracking-[-0.015em]">
                    Board of Directors
                  </h2>
                  <p className="text-secondaryText text-base leading-relaxed">
                    Directors leading community service, sports, club service, international outreach,
                    and communications for {clubData.theme.rotaryYear}.
                  </p>
                  <div className="pt-2 border-t border-subtle text-xs font-semibold uppercase tracking-[0.06em] text-secondaryText">
                    {clubData.bodTeam.length} Directors
                  </div>
                </motion.div>

                {/* Right 3-Column Portrait Grid */}
                <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-7">
                  {clubData.bodTeam.map((member, i) => (
                    <MemberCard
                      key={`${member.role}-${member.name}`}
                      member={member}
                      index={i}
                    />
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
    </MotionConfig>
  );
}
