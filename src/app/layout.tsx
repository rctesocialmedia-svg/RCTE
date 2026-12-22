// src/app/layout.tsx
import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsAppFAB from '@/components/FloatingWhatsAppFAB';
import {
  BASE_KEYWORDS,
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
  organizationJsonLd,
  websiteJsonLd,
} from '@/lib/seo';

const googleVerification = process.env.GOOGLE_SITE_VERIFICATION?.trim();
const bingVerification = process.env.BING_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Rotaract Club of Thane East | Youth Leadership & Community Service',
    template: '%s | Rotaract Club of Thane East',
  },
  description:
    'Discover Rotaract Club of Thane East (RCTE), a youth-led organisation creating meaningful community impact through service projects, leadership, fellowship and professional development.',
  keywords: BASE_KEYWORDS,
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: 'Rotaract Club of Thane East | Youth Leadership & Community Service',
    description:
      'Discover Rotaract Club of Thane East (RCTE), a youth-led organisation creating meaningful community impact through service projects, leadership, fellowship and professional development.',
    images: [
      {
        url: absoluteUrl(DEFAULT_OG_IMAGE),
        alt: 'Rotaract Club of Thane East — RY 2026–27 YOLO Theme',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rotaract Club of Thane East | Youth Leadership & Community Service',
    description:
      'Discover Rotaract Club of Thane East (RCTE) in Rotary District 3142 — community service, sports, leadership, and fellowship in Thane.',
    images: [absoluteUrl(DEFAULT_OG_IMAGE)],
  },
  verification: {
    ...(googleVerification ? { google: googleVerification } : {}),
    ...(bingVerification ? { other: { 'msvalidate.01': bingVerification } } : {}),
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const orgLd = organizationJsonLd();
  const webLd = websiteJsonLd();

  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-primaryCanvas text-primaryText font-sans min-h-screen flex flex-col antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webLd) }}
        />
        <Navbar />
        <div className="flex-1 pt-6 sm:pt-8">{children}</div>
        <Footer />
        <FloatingWhatsAppFAB />
      </body>
    </html>
  );
}
