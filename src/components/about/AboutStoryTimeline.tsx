// src/components/about/AboutStoryTimeline.tsx
"use client";
import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { MaskedText } from './MotionPrimitives';
import EditorialPlaceholder from '@/components/EditorialPlaceholder';

export type StoryMilestone = {
  year: string;
  tag: string;
  title: string;
  description: string;
  photoLabel: string;
  image?: string;
};

// Editable historical milestones
export const storyMilestones: StoryMilestone[] = [
  {
    year: '2017',
    tag: 'Chapter 01 · Charter Year',
    title: 'The Beginning.',
    description:
      'Rotaract Club of Thane East was established in 2017 under the guidance of Rotary Club of Thane East in District 3142 — built on service and united by friendship.',
    photoLabel: '2017 Charter Moment — Photo Pending',
  },
  {
    year: '2017–2026',
    tag: 'Chapter 02 · Growth & Impact',
    title: 'Growing Through Experiences.',
    description:
      'Over nearly a decade of community drives, sporting tournaments, cultural collaborations, and international fellowships, RCTE evolved into a vibrant hub for young changemakers.',
    photoLabel: '2017–2026 Club Journey — Photo Pending',
  },
  {
    year: '2026–27',
    tag: 'Chapter 03 · Current Rotary Year',
    title: 'A New Chapter.',
    description:
      'Entering RY 2026–27 with the theme YOLO — You Only Live Once: Don’t Just Live, Make It Count — turning bold ideas into lasting civic and fellowship experiences.',
    photoLabel: 'RY 2026–27 Leadership — Core Team',
    image: '/images/core/Maulik.jpg',
  },
];

export default function AboutStoryTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const trackX = useTransform(scrollYProgress, [0, 1], ['0%', '-66.666%']);
  const progressWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (latest < 0.33) setActiveIndex(0);
    else if (latest < 0.68) setActiveIndex(1);
    else setActiveIndex(2);
  });

  const scrollToMilestone = (index: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const docTop = window.scrollY + rect.top;
    const scrollable = containerRef.current.offsetHeight - window.innerHeight;
    const targetY = docTop + (scrollable * index) / (storyMilestones.length - 1);
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  return (
    <section
      id="our-story"
      className="border-y border-subtle bg-primarySurface/50 scroll-mt-28"
    >
      {/* Desktop Pinned Horizontal Timeline */}
      <div ref={containerRef} className="hidden lg:block relative h-[220vh]">
        <div className="sticky top-24 h-[calc(100vh-6rem)] max-w-7xl mx-auto px-8 flex flex-col justify-between py-10 overflow-hidden">
          {/* Header Row */}
          <div className="flex items-end justify-between gap-8">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primaryAccent">
                ESTABLISHED IN 2017 · BUILT ON SERVICE. UNITED BY FRIENDSHIP.
              </span>
              <MaskedText
                as="h2"
                className="font-bold text-4xl lg:text-[46px] text-primaryText leading-[1.08] tracking-[-0.02em] mt-2"
              >
                EVERY JOURNEY HAS A STORY.
              </MaskedText>
            </div>

            {/* Interactive Milestone Tabs */}
            <div className="flex items-center gap-2">
              {storyMilestones.map((m, idx) => (
                <button
                  key={m.year}
                  type="button"
                  onClick={() => scrollToMilestone(idx)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                    activeIndex === idx
                      ? 'border-transparent'
                      : 'border-subtle bg-cardSurface text-secondaryText hover:text-primaryText'
                  }`}
                  style={
                    activeIndex === idx
                      ? { backgroundColor: 'var(--color-cta-accent)', color: '#080D10' }
                      : undefined
                  }
                >
                  {m.year}
                </button>
              ))}
            </div>
          </div>

          {/* Horizontal Sliding Track */}
          <div className="relative overflow-hidden my-auto py-6">
            <motion.div
              style={{ x: trackX }}
              className="flex w-[300%]"
            >
              {storyMilestones.map((m, idx) => (
                <div
                  key={m.year}
                  className={`w-1/3 pr-8 grid grid-cols-12 gap-10 items-center transition-opacity duration-300 ${
                    activeIndex === idx ? 'opacity-100' : 'opacity-45'
                  }`}
                >
                  {/* Large Year Indicator & Story */}
                  <div className="col-span-6 space-y-4">
                    <span className="inline-block text-xs font-semibold uppercase tracking-[0.12em] text-primaryAccent">
                      {m.tag}
                    </span>
                    <div className="font-extrabold text-7xl xl:text-8xl tracking-[-0.03em] text-primaryText leading-none">
                      {m.year}
                    </div>
                    <h3 className="font-bold text-2xl text-primaryText pt-1">{m.title}</h3>
                    <p className="text-secondaryText text-base leading-relaxed max-w-lg">
                      {m.description}
                    </p>
                  </div>

                  {/* Photographic Storytelling Frame */}
                  <div className="col-span-6">
                    <div className="rounded-2xl overflow-hidden border border-subtle bg-cardSurface">
                      <EditorialPlaceholder
                        src={m.image}
                        alt={m.title}
                        label={m.photoLabel}
                        aspectClass="aspect-[16/10]"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Animated Progress Line */}
          <div className="space-y-2">
            <div className="h-[2px] w-full bg-subtle overflow-hidden rounded-full">
              <motion.div
                style={{ width: progressWidth }}
                className="h-full bg-primaryAccent"
              />
            </div>
            <div className="flex justify-between text-[11px] font-semibold uppercase tracking-[0.12em] text-secondaryText">
              <span>2017 · Inception</span>
              <span>Scroll to travel through the chapters</span>
              <span>2026–27 · YOLO</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tablet & Mobile Vertical Timeline */}
      <div className="lg:hidden max-w-4xl mx-auto px-6 sm:px-8 py-16 space-y-10">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primaryAccent">
            ESTABLISHED IN 2017 · BUILT ON SERVICE. UNITED BY FRIENDSHIP.
          </span>
          <MaskedText
            as="h2"
            className="font-bold text-3xl sm:text-4xl text-primaryText leading-[1.1] tracking-[-0.02em] mt-2"
          >
            EVERY JOURNEY HAS A STORY.
          </MaskedText>
        </div>

        <div className="relative pl-6 sm:pl-8 border-l-2 border-subtle space-y-12">
          {storyMilestones.map((m, idx) => (
            <motion.div
              key={m.year}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="relative space-y-4"
            >
              {/* Timeline dot */}
              <span
                aria-hidden="true"
                className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-3 h-3 rounded-full bg-primaryAccent ring-4 ring-primaryCanvas"
              />
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-primaryAccent">
                {m.tag}
              </span>
              <div className="font-extrabold text-4xl sm:text-5xl text-primaryText tracking-[-0.02em]">
                {m.year}
              </div>
              <h3 className="font-bold text-xl text-primaryText">{m.title}</h3>
              <p className="text-secondaryText text-sm sm:text-base leading-relaxed">
                {m.description}
              </p>
              <div className="rounded-2xl overflow-hidden border border-subtle bg-cardSurface">
                <EditorialPlaceholder
                  src={m.image}
                  alt={m.title}
                  label={m.photoLabel}
                  aspectClass="aspect-[16/10]"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
