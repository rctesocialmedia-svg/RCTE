// src/app/join/layout.tsx
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Join Rotaract Club of Thane East',
  description:
    'Apply for membership at Rotaract Club of Thane East (RCTE). Volunteer in Thane, build leadership skills, and make an impact across Rotary District 3142.',
  path: '/join',
  keywords: ['Join Rotaract Thane', 'Youth volunteering in Thane', 'RCTE membership'],
});

export default function JoinLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
