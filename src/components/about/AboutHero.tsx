// src/components/about/AboutHero.tsx
"use client";
import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';

const headlineLines = [
  { text: 'MORE THAN', accent: false },
  { text: 'A CLUB.', accent: true },
  { text: 'A COMMUNITY', accent: false },
  { text: 'IN MOTION.', accent: false },
];

export default function AboutHero() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const headlineY = useTransform(scrollYProgress, [0, 1], [0, -36]);
  const mainPhotoY = useTransform(scrollYProgress, [0, 1], [0, 44]);
  const accentPhotoY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[88svh] lg:min-h-[92svh] flex flex-col justify-between max-w-7xl mx-auto px-6 sm:px-8 pt-4 pb-10 lg:pt-8 lg:pb-12"
    >
      <motion.div
        style={{ opacity: heroOpacity }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center my-auto"
      >
        {/* Left Side (55-60%) */}
        <motion.div style={{ y: headlineY }} className="lg:col-span-7 space-y-6">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="text-xs font-semibold uppercase tracking-[0.14em] text-primaryAccent"
          >
            ROTARACT CLUB OF THANE EAST · EST. 2017 | DISTRICT 3142
          </motion.p>

          <h1 className="font-extrabold text-5xl sm:text-6xl lg:text-[70px] leading-[1.02] tracking-[-0.025em] text-primaryText">
            {headlineLines.map((line, i) => (
              <span key={line.text} className="block overflow-hidden">
                <motion.span
                  className={`block ${line.accent ? 'text-primaryAccent italic font-bold' : ''}`}
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.68,
                    delay: 0.08 + i * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {line.text}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.36, ease: 'easeOut' }}
            className="text-secondaryText text-base sm:text-lg leading-relaxed max-w-xl"
          >
            A community of young minds, bold ideas and meaningful impact. Since 2017, we have been
            creating opportunities to lead, connect, serve and grow.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.46, ease: 'easeOut' }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <a
              href="#our-story"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-200 hover:brightness-110 hover:scale-[1.02]"
              style={{ backgroundColor: 'var(--color-cta-accent)', color: '#080D10' }}
            >
              DISCOVER OUR STORY <ArrowRight size={15} />
            </a>
            <Link
              href="#our-people"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-subtle bg-cardSurface text-primaryText text-sm font-semibold hover:border-primaryAccent hover:text-primaryAccent transition-colors"
            >
              MEET OUR COMMUNITY
            </Link>
          </motion.div>
        </motion.div>

        {/* Right Side (40-45%) — Art-directed overlapping photographic composition */}
        <div className="lg:col-span-5 relative">
          <div className="relative h-[420px] sm:h-[490px] lg:h-[530px] w-full max-w-md mx-auto lg:max-w-none">
            {/* Dominant portrait frame */}
            <motion.div
              style={{ y: mainPhotoY }}
              initial={{ clipPath: 'inset(14% 0% 0% 0%)', opacity: 0 }}
              animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="absolute top-4 right-0 w-[76%] h-[78%] rounded-2xl overflow-hidden border border-subtle bg-secondarySurface"
            >
              <Image
                src="/images/core/Maulik.jpg"
                alt="RCTE Leadership — Maulik Zambad"
                fill
                priority
                sizes="(max-width: 1024px) 80vw, 35vw"
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
              <span className="absolute bottom-3 left-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/90">
                THANE, INDIA
              </span>
            </motion.div>

            {/* Smaller candid overlapping portrait */}
            <motion.div
              style={{ y: accentPhotoY }}
              initial={{ clipPath: 'inset(16% 0% 0% 0%)', opacity: 0 }}
              animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
              transition={{ duration: 0.78, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="hidden sm:block absolute bottom-2 left-0 w-[48%] h-[46%] rounded-2xl overflow-hidden border-2 border-primaryCanvas bg-secondarySurface shadow-xl"
            >
              <Image
                src="/images/core/Krish.jpg"
                alt="RCTE Community — Krish Ganagar"
                fill
                sizes="(max-width: 1024px) 45vw, 20vw"
                className="object-cover object-top"
              />
            </motion.div>

            {/* Narrow photographic strip */}
            <motion.div
              initial={{ clipPath: 'inset(0% 0% 100% 0%)', opacity: 0 }}
              animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
              transition={{ duration: 0.75, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
              className="hidden sm:block absolute top-12 left-4 w-[18%] h-[44%] rounded-xl overflow-hidden border border-subtle bg-secondarySurface"
            >
              <Image
                src="/images/core/Swatik.jpg"
                alt="RCTE Member — Swastik Thanekar"
                fill
                sizes="15vw"
                className="object-cover object-top"
              />
            </motion.div>

            {/* Editorial badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.52 }}
              className="absolute bottom-6 right-4 px-3.5 py-1.5 rounded-full border border-subtle bg-cardSurface/90 backdrop-blur-sm text-[11px] font-semibold uppercase tracking-[0.12em] text-primaryAccent"
            >
              EST. 2017 · RY 2026–27
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Bottom Scroll Indicator */}
      <motion.a
        href="#our-story"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-secondaryText hover:text-primaryAccent transition-colors w-fit"
      >
        <ArrowDown size={14} className="text-primaryAccent animate-bounce" />
        Scroll to explore the story
      </motion.a>
    </section>
  );
}
