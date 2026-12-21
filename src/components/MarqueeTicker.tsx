// src/components/MarqueeTicker.tsx
"use client";
import { motion } from 'framer-motion';

const items = [
  'Rotaract Club of Thane East',
  'Rotary District 3142',
  'RY 2026–27 · YOLO',
  'Don’t Just Live, Make It Count',
  'Rotary Club of Thane East',
  'Service Above Self',
];

export default function MarqueeTicker() {
  const track = [...items, ...items];

  return (
    <div className="relative w-full overflow-hidden border-y border-subtle bg-primarySurface/60 py-3.5">
      {/* Edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10"
        style={{ background: 'linear-gradient(to right, var(--color-primary-canvas), transparent)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10"
        style={{ background: 'linear-gradient(to left, var(--color-primary-canvas), transparent)' }}
      />

      <motion.div
        className="flex w-max items-center gap-10 whitespace-nowrap"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ repeat: Infinity, duration: 28, ease: 'linear' }}
      >
        {track.map((text, i) => (
          <div key={`${text}-${i}`} className="flex items-center gap-10">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-secondaryText">
              {text}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-primaryAccent/70" aria-hidden="true" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
