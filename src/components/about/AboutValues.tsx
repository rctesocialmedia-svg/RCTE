// src/components/about/AboutValues.tsx
"use client";
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HeartHandshake, Users, Compass, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const values = [
  {
    code: '01',
    title: 'Community Service',
    desc: 'Purpose-driven local action — from environmental drives to animal welfare and festive outreach across Thane.',
    Icon: HeartHandshake,
  },
  {
    code: '02',
    title: 'Fellowship',
    desc: 'Meaningful friendships forged through cultural celebrations, sports, and shared club moments.',
    Icon: Users,
  },
  {
    code: '03',
    title: 'Leadership',
    desc: 'Hands-on ownership where young individuals plan, lead, and grow through real-world projects.',
    Icon: Compass,
  },
  {
    code: '04',
    title: 'Innovation',
    desc: 'Fresh ideas, creative digital campaigns, and modern formats that keep youth engaged.',
    Icon: Sparkles,
  },
];

function ValueCard({
  item,
}: {
  item: (typeof values)[number];
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50, active: false });
  const Icon = item.Icon;

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / Math.max(r.width, 1);
    const y = (e.clientY - r.top) / Math.max(r.height, 1);
    setTilt({ rx: (0.5 - y) * 8, ry: (x - 0.5) * 8, mx: x * 100, my: y * 100, active: true });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0, mx: 50, my: 50, active: false })}
      style={{
        transform: tilt.active
          ? `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(10px)`
          : 'perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px)',
        transition: tilt.active ? 'transform 0.12s ease-out' : 'transform 0.4s ease-out',
      }}
      className="value-card group relative rounded-2xl border border-subtle bg-cardSurface p-7 space-y-5 overflow-hidden hover:border-primaryAccent/55 transition-colors"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: tilt.active ? 1 : 0,
          background: `radial-gradient(240px circle at ${tilt.mx}% ${tilt.my}%, rgba(0, 221, 235, 0.14), transparent 65%)`,
        }}
      />

      <div className="relative z-10 flex items-center justify-between">
        <div className="w-11 h-11 rounded-xl border border-subtle bg-secondarySurface flex items-center justify-center text-primaryAccent">
          <Icon size={20} strokeWidth={1.75} />
        </div>
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-secondaryText">
          {item.code}
        </span>
      </div>

      <div className="relative z-10 space-y-2">
        <h3 className="font-bold text-xl text-primaryText group-hover:text-primaryAccent transition-colors">
          {item.title}
        </h3>
        <p className="text-secondaryText text-sm leading-relaxed">{item.desc}</p>
      </div>
    </div>
  );
}

export default function AboutValues() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.value-card',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 78%', once: true },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="border-t border-subtle bg-primarySurface/40">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16 lg:py-24 space-y-10">
        <div className="space-y-2">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primaryAccent">
            Our Values
          </span>
          <h2 className="font-extrabold text-3xl sm:text-4xl lg:text-[46px] text-primaryText tracking-[-0.02em]">
            MORE THAN JUST MEMBERSHIP.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((item) => (
            <ValueCard key={item.code} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
