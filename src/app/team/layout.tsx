// src/app/team/layout.tsx
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Core Team & Board of Directors (RY 2026–27)',
  description:
    'Meet the Core Team and Board of Directors leading Rotaract Club of Thane East (RCTE) for Rotary Year 2026–27 across Community Service, Club Service, Sports, PRM, and more.',
  path: '/team',
  keywords: ['RCTE Team', 'RCTE Board of Directors', 'Rotaract Thane East leadership'],
});

export default function TeamLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
