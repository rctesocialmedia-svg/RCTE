// src/components/about/AboutActivities.tsx
"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { MaskedText, MaskedReveal } from './MotionPrimitives';
import EditorialPlaceholder from '@/components/EditorialPlaceholder';

type ActivityArea = {
  code: string;
  title: string;
  summary: string;
  detail: string;
  related: string;
  href?: string;
  image?: string;
  size: 'feature' | 'medium' | 'small';
};

const areas: ActivityArea[] = [
  {
    code: '01',
    title: 'Community Service',
    summary: 'Grassroots welfare drives, festive donations, and civic care across Thane.',
    detail:
      'From Project Shaam Shaandar 2.0 to Project Hope on Streets, community service is the heartbeat of RCTE.',
    related: 'Shaam Shaandar 2.0 · Hope on Streets',
    href: '/projects',
    size: 'feature',
  },
  {
    code: '02',
    title: 'Club Service',
    summary: 'Fellowship gatherings and flagship club experiences built together.',
    detail:
      'Strengthening bonds within the club through collaborative events like Mahotsav 5.0 with Magical Vibes.',
    related: 'Mahotsav 5.0',
    size: 'medium',
  },
  {
    code: '03',
    title: 'Professional & Career Development',
    summary: 'Skill-building dialogues, workshops, and editorial growth.',
    detail:
      'Equipping young members with practical leadership, communication, and career readiness.',
    related: 'Career Development & Editorial Portfolio',
    size: 'medium',
  },
  {
    code: '04',
    title: 'International Service',
    summary: 'Cross-cultural exchange and global Rotaract friendships.',
    detail:
      'Building bridges beyond borders through joint fellowships with clubs such as Rotaract Club of Mandaue East, Philippines.',
    related: 'International Fellowship',
    size: 'small',
  },
  {
    code: '05',
    title: 'Sports & Fellowship',
    summary: 'Competitive spirit, teamwork, and camaraderie on the field.',
    detail:
      'Bringing youth together through signature sporting initiatives like Beast Cup 5.0.',
    related: 'Beast Cup 5.0',
    href: '/projects',
    size: 'small',
  },
  {
    code: '06',
    title: 'Public Image & Digital Communications',
    summary: 'Storytelling, campaigns, and interactive digital engagement.',
    detail:
      'Connecting the community through creative campaigns like Mizaaj-O-Masti and club media.',
    related: 'Mizaaj-O-Masti',
    image: '/images/core/Shivang.png',
    size: 'small',
  },
];

export default function AboutActivities() {
  const router = useRouter();
  const [expandedCode, setExpandedCode] = useState<string | null>(null);

  const handleClick = (area: ActivityArea) => {
    if (area.href) {
      router.push(area.href);
      return;
    }
    setExpandedCode((prev) => (prev === area.code ? null : area.code));
  };

  return (
    <section className="border-t border-subtle bg-primarySurface/40">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-20 lg:py-28 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primaryAccent">
              Chapter 04 · What We Do
            </span>
            <MaskedText
              as="h2"
              className="font-bold text-3xl sm:text-4xl lg:text-[46px] text-primaryText leading-[1.08] tracking-[-0.02em] mt-2"
            >
              DIFFERENT PASSIONS.
              <br />
              ONE COMMON PURPOSE.
            </MaskedText>
          </div>
          <p className="text-secondaryText text-sm sm:text-base max-w-md">
            Six avenues of action where young leaders collaborate, experiment, and create lasting
            community value.
          </p>
        </div>

        {/* Dynamic Asymmetrical 12-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {areas.map((area, idx) => {
            const spanClass =
              area.size === 'feature'
                ? 'md:col-span-2 lg:col-span-7 lg:row-span-2'
                : area.size === 'medium'
                ? 'lg:col-span-5'
                : 'lg:col-span-4';

            const aspectClass =
              area.size === 'feature'
                ? 'aspect-[16/10] lg:aspect-[4/3]'
                : area.size === 'medium'
                ? 'aspect-[16/9]'
                : 'aspect-[16/10]';

            const isExpanded = expandedCode === area.code;

            return (
              <motion.article
                key={area.code}
                onClick={() => handleClick(area)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: 'easeOut' }}
                className={`group cursor-pointer rounded-2xl border border-subtle bg-cardSurface overflow-hidden flex flex-col justify-between transition-colors duration-300 hover:border-primaryAccent/50 ${spanClass}`}
              >
                <MaskedReveal delay={idx * 0.05}>
                  <div className="overflow-hidden">
                    <EditorialPlaceholder
                      src={area.image}
                      alt={area.title}
                      label={`${area.title} · Photo Pending`}
                      aspectClass={aspectClass}
                      className="transition-transform duration-500 ease-out group-hover:scale-[1.03] group-hover:translate-x-0.5"
                    />
                  </div>
                </MaskedReveal>

                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-[0.12em] text-primaryAccent">
                        {area.code}
                      </span>
                      <ArrowUpRight
                        size={17}
                        className="text-secondaryText opacity-0 -translate-x-1 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:text-primaryAccent"
                      />
                    </div>

                    <div className="relative inline-block">
                      <h3 className="font-bold text-xl sm:text-2xl text-primaryText transition-transform duration-300 group-hover:translate-x-1">
                        {area.title}
                      </h3>
                      <span className="block h-[2px] w-0 bg-primaryAccent transition-all duration-300 group-hover:w-full mt-1" />
                    </div>

                    <p className="text-secondaryText text-sm sm:text-base leading-relaxed">
                      {area.summary}
                    </p>
                  </div>

                  {isExpanded && !area.href && (
                    <div className="pt-3 border-t border-subtle space-y-1.5 text-sm">
                      <p className="text-primaryText">{area.detail}</p>
                      <p className="text-xs font-semibold uppercase tracking-[0.08em] text-primaryAccent">
                        Highlight: {area.related}
                      </p>
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
