// src/components/about/AboutVisionMission.tsx
"use client";
import { motion } from 'framer-motion';
import { MaskedText } from './MotionPrimitives';

export default function AboutVisionMission() {
  return (
    <section className="max-w-7xl mx-auto px-6 sm:px-8 py-24 lg:py-32">
      {/* VISION */}
      <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-baseline pb-16 lg:pb-24">
        <span
          aria-hidden="true"
          className="pointer-events-none select-none hidden lg:block absolute -top-6 right-0 font-extrabold text-[130px] leading-none tracking-[-0.04em] text-primaryText/[0.03]"
        >
          VISION
        </span>

        <div className="lg:col-span-5 space-y-2">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primaryAccent">
            Chapter 02 · Purpose
          </span>
          <MaskedText
            as="h2"
            className="font-extrabold text-4xl sm:text-5xl lg:text-[56px] text-primaryText tracking-[-0.025em] leading-none"
          >
            OUR VISION
          </MaskedText>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.12, ease: 'easeOut' }}
          className="lg:col-span-7 text-xl sm:text-2xl lg:text-[28px] font-medium text-primaryText leading-[1.4]"
        >
          Building a community of empowered, compassionate and responsible young leaders who create
          meaningful change in society.
        </motion.p>
      </div>

      {/* Fine Animated Divider Line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: 'left center' }}
        className="h-px w-full bg-subtle"
      />

      {/* MISSION */}
      <motion.div
        initial={{ opacity: 0.85 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-baseline pt-16 lg:pt-24"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none select-none hidden lg:block absolute bottom-0 right-0 font-extrabold text-[130px] leading-none tracking-[-0.04em] text-primaryAccent/[0.04]"
        >
          MISSION
        </span>

        <div className="lg:col-span-5 space-y-2">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primaryAccent">
            Chapter 03 · Action
          </span>
          <MaskedText
            as="h2"
            className="font-extrabold text-4xl sm:text-5xl lg:text-[56px] text-primaryText tracking-[-0.025em] leading-none"
          >
            OUR MISSION
          </MaskedText>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.12, ease: 'easeOut' }}
          className="lg:col-span-7 text-xl sm:text-2xl lg:text-[28px] font-medium text-secondaryText leading-[1.4]"
        >
          Providing young individuals with opportunities to serve, lead, learn and grow through
          impactful initiatives and meaningful collaborations.
        </motion.p>
      </motion.div>
    </section>
  );
}
