// src/app/about/page.tsx
"use client";
import { MotionConfig } from 'framer-motion';
import AboutHero from '@/components/about/AboutHero';
import AboutStoryTimeline from '@/components/about/AboutStoryTimeline';
import AboutVisionMission from '@/components/about/AboutVisionMission';
import AboutActivities from '@/components/about/AboutActivities';
import AboutProjects from '@/components/about/AboutProjects';
import AboutImpactAndPeople from '@/components/about/AboutImpactAndPeople';
import AboutNetworkYoloCta from '@/components/about/AboutNetworkYoloCta';

export default function AboutPage() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="overflow-x-clip">
        <AboutHero />
        <AboutStoryTimeline />
        <AboutVisionMission />
        <AboutActivities />
        <AboutProjects />
        <AboutImpactAndPeople />
        <AboutNetworkYoloCta />
      </main>
    </MotionConfig>
  );
}
