// src/components/about/AboutNetworkYoloCta.tsx
"use client";
import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Globe2 } from 'lucide-react';
import { clubData } from '@/data/clubData';
import { MaskedReveal, MaskedText } from './MotionPrimitives';
import EditorialPlaceholder from '@/components/EditorialPlaceholder';

export default function AboutNetworkYoloCta() {
  const yoloRef = useRef<HTMLElement>(null);
  const { scrollYProgress: yoloProgress } = useScroll({
    target: yoloRef,
    offset: ['start end', 'end start'],
  });
  const yoloParallax = useTransform(yoloProgress, [0, 1], [28, -28]);

  return (
    <>
      {/* 9. OUR NETWORK — BEYOND BOUNDARIES */}
      <section className="border-t border-subtle bg-primarySurface/40">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 py-20 lg:py-28 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primaryAccent">
                Chapter 08 · Our Network
              </span>
              <MaskedText
                as="h2"
                className="font-bold text-3xl sm:text-4xl lg:text-[46px] text-primaryText leading-[1.08] tracking-[-0.02em] mt-2"
              >
                CONNECTED BY PURPOSE.
                <br />
                UNITED BEYOND BORDERS.
              </MaskedText>
            </div>
            <p className="lg:col-span-5 text-secondaryText text-base leading-relaxed">
              Proudly part of {clubData.district}, sponsored by {clubData.parentClub}, and actively
              building cross-cultural Rotaract friendships internationally.
            </p>
          </div>

          {/* Editorial Connection Visual */}
          <div className="rounded-3xl border border-subtle bg-cardSurface p-6 sm:p-10 space-y-8">
            <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.45 }}
                className="space-y-1.5 z-10"
              >
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-primaryAccent">
                  <span className="w-2 h-2 rounded-full bg-primaryAccent" />
                  Thane, India · {clubData.district}
                </span>
                <h3 className="font-bold text-xl text-primaryText">{clubData.clubName}</h3>
                <p className="text-sm text-secondaryText">Sponsored by {clubData.parentClub}</p>
              </motion.div>

              {/* Animated connection line */}
              <motion.div
                className="hidden md:block flex-1 px-6"
                initial={{ scaleX: 0, opacity: 0.3 }}
                whileInView={{ scaleX: 1, opacity: 0.95 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 1.0, ease: 'easeInOut' }}
                style={{ transformOrigin: 'left center' }}
              >
                <svg viewBox="0 0 300 24" className="w-full h-6 overflow-visible" aria-hidden="true">
                  <path
                    d="M 0 12 Q 150 2 300 12"
                    fill="none"
                    stroke="var(--color-primary-accent)"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                </svg>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.45, delay: 0.25 }}
                className="space-y-1.5 z-10 md:text-right"
              >
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-primaryAccent">
                  <Globe2 size={14} />
                  International Fellowship
                </span>
                <h3 className="font-bold text-xl text-primaryText">
                  Rotaract Club of Mandaue East
                </h3>
                <p className="text-sm text-secondaryText">Philippines · Cross-Cultural Exchange</p>
              </motion.div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-subtle">
              <MaskedReveal className="rounded-2xl border border-subtle">
                <EditorialPlaceholder
                  src="/images/BOD/sairaj.jpg"
                  alt="International Service Leadership — Sairaj Walawalkar"
                  label="International Service"
                  aspectClass="aspect-[16/9]"
                />
              </MaskedReveal>
              <MaskedReveal delay={0.12} className="rounded-2xl border border-subtle">
                <EditorialPlaceholder
                  alt="Rotaract Club of Mandaue East Collaboration"
                  label="International Fellowship Photo Pending"
                  aspectClass="aspect-[16/9]"
                />
              </MaskedReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 10. YOLO 2026–27 — THE CURRENT CHAPTER */}
      <section ref={yoloRef} className="relative overflow-hidden border-t border-subtle">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 py-24 lg:py-32 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primaryAccent">
              Chapter 09 · {clubData.theme.rotaryYear}
            </span>
            <MaskedText
              as="h2"
              className="font-extrabold text-5xl sm:text-6xl lg:text-[68px] text-primaryText leading-[1.02] tracking-[-0.03em]"
            >
              YOLO.
              <br />
              <span className="text-primaryAccent">YOU ONLY LIVE ONCE.</span>
            </MaskedText>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-semibold text-xl text-primaryText"
            >
              A new chapter. New experiences. New opportunities.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="text-secondaryText text-base sm:text-lg leading-relaxed max-w-xl"
            >
              This year, we embrace the idea of making every moment meaningful, taking bold
              initiatives, exploring opportunities and creating experiences that matter.
            </motion.p>
          </div>

          <motion.div
            style={{ y: yoloParallax }}
            className="lg:col-span-6 relative flex items-center justify-center py-6"
          >
            {/* Subtle radial glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(0, 143, 157, 0.16) 0%, rgba(0, 220, 235, 0.04) 50%, transparent 74%)',
              }}
            />

            {/* SVG color-matrix for light mode */}
            <svg width="0" height="0" className="absolute" aria-hidden="true">
              <defs>
                <filter id="about-yolo-light-recolor" colorInterpolationFilters="sRGB">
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

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65 }}
              className="relative z-10"
            >
              <Image
                src={clubData.theme.artwork}
                alt={`${clubData.theme.name} — ${clubData.theme.tagline}`}
                width={360}
                height={440}
                className="hidden dark:block w-64 sm:w-80 h-auto object-contain select-none"
              />
              <Image
                src={clubData.theme.artwork}
                alt={`${clubData.theme.name} — ${clubData.theme.tagline}`}
                width={360}
                height={440}
                style={{ filter: 'url(#about-yolo-light-recolor)' }}
                className="block dark:hidden w-64 sm:w-80 h-auto object-contain select-none"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 11. FINAL CTA — BECOME PART OF THE STORY */}
      <section className="border-t border-subtle bg-primarySurface/60">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primaryAccent">
              Chapter 10 · Join The Story
            </span>
            <MaskedText
              as="h2"
              className="font-extrabold text-5xl sm:text-6xl lg:text-[64px] text-primaryText leading-[1.03] tracking-[-0.025em]"
            >
              YOUR STORY
              <br />
              COULD BE PART
              <br />
              <span className="text-primaryAccent">OF OURS.</span>
            </MaskedText>

            <p className="text-secondaryText text-base sm:text-lg leading-relaxed max-w-xl">
              Have an idea? Want to make a difference? Looking for a community that inspires you to
              grow? Come be a part of something bigger.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <Link
                href="/join"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-semibold transition-all duration-200 hover:brightness-110"
                style={{ backgroundColor: 'var(--color-cta-accent)', color: '#080D10' }}
              >
                JOIN RCTE. <ArrowRight size={15} />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-subtle bg-cardSurface text-primaryText text-sm font-semibold hover:border-primaryAccent hover:text-primaryAccent transition-colors"
              >
                EXPLORE PROJECTS.
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-subtle bg-cardSurface text-primaryText text-sm font-semibold hover:border-primaryAccent hover:text-primaryAccent transition-colors"
              >
                GET IN TOUCH.
              </Link>
            </motion.div>
          </div>

          <div className="lg:col-span-5">
            <MaskedReveal className="rounded-3xl border border-subtle bg-cardSurface">
              <EditorialPlaceholder
                src="/images/core/Parigha.jpg"
                alt="Rotaract Club of Thane East Members"
                aspectClass="aspect-[4/5]"
              />
            </MaskedReveal>
          </div>
        </div>
      </section>
    </>
  );
}
