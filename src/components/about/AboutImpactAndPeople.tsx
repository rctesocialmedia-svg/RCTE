// src/components/about/AboutImpactAndPeople.tsx
"use client";
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { clubData } from '@/data/clubData';
import { CountUpMetric, MaskedReveal, MaskedText } from './MotionPrimitives';
import EditorialPlaceholder from '@/components/EditorialPlaceholder';

const impactMetrics = [
  { label: 'Years of Journey', value: '9+', note: 'Established in 2017 · District 3142' },
  ...clubData.metrics,
];

const momentStrips = [
  { title: 'Community Service', image: undefined },
  { title: 'Club Activities', image: '/images/core/Swatik.jpg' },
  { title: 'Sports', image: '/images/BOD/jai.jpg' },
  { title: 'Fellowship', image: '/images/BOD/tanisha.jpg' },
  { title: 'International Meetings', image: '/images/BOD/sairaj.jpg' },
];

export default function AboutImpactAndPeople() {
  const president = clubData.coreTeam[0];
  const featuredBod = clubData.bodTeam.slice(0, 6);

  return (
    <>
      {/* 7. OUR IMPACT */}
      <section className="border-y border-subtle bg-primarySurface/50">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 py-20 lg:py-28 space-y-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primaryAccent">
                Chapter 06 · Our Impact
              </span>
              <MaskedText
                as="h2"
                className="font-bold text-3xl sm:text-4xl lg:text-[46px] text-primaryText leading-[1.08] tracking-[-0.02em] mt-2"
              >
                SMALL ACTIONS.
                <br />
                MEANINGFUL CHANGE.
              </MaskedText>
            </div>
            <p className="text-secondaryText text-sm sm:text-base max-w-md">
              Consistent service, fellowship, and youth leadership across Thane since 2017.
            </p>
          </div>

          {/* Count-up Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-subtle pt-10">
            {impactMetrics.map((m, i) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="space-y-3"
              >
                <div className="font-extrabold text-5xl sm:text-6xl text-primaryText tracking-[-0.03em]">
                  <CountUpMetric value={m.value} />
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primaryAccent">
                  {m.label}
                </p>
                <p className="text-xs text-secondaryText">{m.note}</p>
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.7, delay: 0.15 + i * 0.08 }}
                  style={{ transformOrigin: 'left center' }}
                  className="h-[2px] w-16 bg-primaryAccent/60"
                />
              </motion.div>
            ))}
          </div>

          {/* Human Moments Photographic Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 pt-4">
            {momentStrips.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group rounded-xl overflow-hidden border border-subtle bg-cardSurface"
              >
                <EditorialPlaceholder
                  src={item.image}
                  alt={item.title}
                  label={`${item.title} · Photo Pending`}
                  aspectClass="aspect-[4/3]"
                />
                <div className="px-3 py-2.5 border-t border-subtle">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-secondaryText group-hover:text-primaryAccent transition-colors">
                    {item.title}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. OUR PEOPLE — THE HEART OF RCTE */}
      <section id="our-people" className="max-w-7xl mx-auto px-6 sm:px-8 py-20 lg:py-28 space-y-14 scroll-mt-28">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primaryAccent">
              Chapter 07 · Our People
            </span>
            <MaskedText
              as="h2"
              className="font-bold text-3xl sm:text-4xl lg:text-[46px] text-primaryText leading-[1.08] tracking-[-0.02em] mt-2"
            >
              THE PEOPLE
              <br />
              BEHIND THE PURPOSE.
            </MaskedText>
          </div>

          <Link
            href="/team"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-200 hover:brightness-110 w-fit"
            style={{ backgroundColor: 'var(--color-cta-accent)', color: '#080D10' }}
          >
            MEET THE COMPLETE BOARD <ArrowRight size={15} />
          </Link>
        </div>

        {/* President Feature Area */}
        {president && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center rounded-3xl border border-subtle bg-cardSurface p-6 sm:p-8 lg:p-10">
            <div className="lg:col-span-5">
              <MaskedReveal className="rounded-2xl border border-subtle max-w-md mx-auto lg:mx-0">
                <EditorialPlaceholder
                  src={president.avatar}
                  alt={`${president.name} — ${president.role}`}
                  initials={president.initials}
                  aspectClass="aspect-[4/5]"
                />
              </MaskedReveal>
            </div>
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.12em] px-3.5 py-1.5 rounded-full border border-subtle bg-secondarySurface text-primaryAccent">
                {president.role} · {clubData.theme.rotaryYear}
              </span>
              <MaskedText
                as="h3"
                className="font-extrabold text-4xl sm:text-5xl text-primaryText tracking-[-0.02em]"
              >
                {president.name}
              </MaskedText>
              <p className="text-secondaryText text-base sm:text-lg leading-relaxed max-w-xl">
                Leading {clubData.clubName} through {clubData.theme.rotaryYear} under the{' '}
                <strong className="text-primaryText font-semibold">{clubData.theme.name}</strong>{' '}
                theme — guiding the Core Team and Board of Directors to turn collective passion into
                action.
              </p>
            </div>
          </div>
        )}

        {/* Asymmetric BOD Preview Grid (Mixed Portrait & Landscape) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6">
          {featuredBod.map((member, idx) => {
            const isWide = idx === 1 || idx === 4;
            return (
              <motion.article
                key={`${member.role}-${member.name}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.48, delay: idx * 0.06 }}
                className={`group rounded-2xl border border-subtle bg-cardSurface overflow-hidden transition-colors hover:border-primaryAccent/50 ${
                  isWide ? 'lg:col-span-5' : 'lg:col-span-3'
                } ${idx === 2 || idx === 5 ? 'lg:col-span-4' : ''}`}
              >
                <EditorialPlaceholder
                  src={member.avatar}
                  alt={`${member.name} — ${member.role}`}
                  initials={member.initials}
                  aspectClass={isWide ? 'aspect-[16/11]' : 'aspect-[4/5]'}
                />
                <div className="p-5 border-t border-subtle">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-primaryAccent opacity-85 group-hover:opacity-100 transition-opacity">
                    {member.role}
                  </p>
                  <h3 className="font-semibold text-lg text-primaryText mt-1">{member.name}</h3>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>
    </>
  );
}
