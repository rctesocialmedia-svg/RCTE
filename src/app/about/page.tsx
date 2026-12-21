// src/app/about/page.tsx
"use client";
import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AboutHero from '@/components/about/AboutHero';
import AboutWhoWeAre from '@/components/about/AboutWhoWeAre';
import AboutStoryTimeline from '@/components/about/AboutStoryTimeline';
import AboutValues from '@/components/about/AboutValues';
import AboutImpact from '@/components/about/AboutImpact';
import AboutProjects from '@/components/about/AboutProjects';
import AboutMomentsGallery from '@/components/about/AboutMomentsGallery';
import AboutJoinCta from '@/components/about/AboutJoinCta';

gsap.registerPlugin(ScrollTrigger);

export default function AboutPage() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReduced || isTouch) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    const onScroll = () => ScrollTrigger.update();
    lenis.on('scroll', onScroll);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.off('scroll', onScroll);
      lenis.destroy();
    };
  }, []);

  return (
    <main className="overflow-x-clip">
      <AboutHero />
      <AboutWhoWeAre />
      <AboutStoryTimeline />
      <AboutValues />
      <AboutImpact />
      <AboutProjects />
      <AboutMomentsGallery />
      <AboutJoinCta />
    </main>
  );
}
