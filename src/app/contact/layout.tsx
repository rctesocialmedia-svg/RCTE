// src/app/contact/layout.tsx
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact Us',
  description:
    'Get in touch with Rotaract Club of Thane East (RCTE) for partnerships, sponsorships, community collaborations, and club enquiries in Thane.',
  path: '/contact',
  keywords: ['Contact RCTE', 'Rotaract Thane East email', 'collaborate with RCTE'],
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
