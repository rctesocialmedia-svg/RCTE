// src/app/about/layout.tsx
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'About Us',
  description:
    'Learn about Rotaract Club of Thane East (RCTE), our journey since 2017 in Rotary District 3142, and our community service, leadership, and youth initiatives in Thane.',
  path: '/about',
  keywords: ['About RCTE', 'Rotary District 3142 Thane', 'Rotaract Thane East history'],
});

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
