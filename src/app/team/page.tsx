// src/app/team/page.tsx
"use client";
import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { clubData } from '@/data/clubData';
import TeamHeroParticles from '@/components/team/TeamHeroParticles';
import PortraitWallSection from '@/components/team/PortraitWallSection';
import TeamCursorAndFinal from '@/components/team/TeamCursorAndFinal';

gsap.registerPlugin(ScrollTrigger);

export default function TeamPage() {
  // Integrate Lenis smooth scrolling with GSAP ScrollTrigger on desktop
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReduced || isTouch) return;

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    const onScroll = () => ScrollTrigger.update();
    lenis.on('scroll', onScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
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
      {/* Scene 1: Particle Universe Hero */}
      <TeamHeroParticles />

      {/* 1. Core Team — Interactive 3D Portrait Wall */}
      <PortraitWallSection
        sectionId="president-scene"
        eyebrow={`01 · ${clubData.theme.rotaryYear}`}
        title="Core Team"
        subtitle="The executive council guiding club operations, finance, training, and communications."
        members={clubData.coreTeam}
        surfaceClass="bg-primarySurface/35"
      />

      {/* 2. Board of Directors — Identical Interactive 3D Portrait Wall */}
      <PortraitWallSection
        sectionId="bod-scene"
        eyebrow={`02 · ${clubData.theme.rotaryYear}`}
        title="Board of Directors"
        subtitle="Portfolio directors leading community service, sports, club service, international outreach, and media."
        members={clubData.bodTeam}
        surfaceClass="bg-primaryCanvas"
      />

      {/* Final Cinematic Transition */}
      <TeamCursorAndFinal />
    </main>
  );
}
