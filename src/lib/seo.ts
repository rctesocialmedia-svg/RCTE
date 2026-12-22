// src/lib/seo.ts
import type { Metadata } from 'next';
import type { CmsEvent } from './cmsTypes';

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://rotaract-thane-east.vercel.app'
).replace(/\/+$/, '');

export const SITE_NAME = 'Rotaract Club of Thane East';
export const SHORT_NAME = 'RCTE';
export const DEFAULT_OG_IMAGE = '/images/theme-yolo.png';

export const BASE_KEYWORDS = [
  'Rotaract Club of Thane East',
  'RCTE',
  'Rotaract Club in Thane',
  'Rotaract District 3142',
  'Community service in Thane',
  'Youth leadership and volunteering in Thane',
  'RCTE projects and events',
  'YOLO RY 2026-27',
];

export function absoluteUrl(pathOrUrl: string): string {
  if (!pathOrUrl) return `${SITE_URL}${DEFAULT_OG_IMAGE}`;
  if (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://')) {
    return pathOrUrl;
  }
  const clean = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${SITE_URL}${clean}`;
}

export function buildPageMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  keywords = [],
  noIndex = false,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  keywords?: string[];
  noIndex?: boolean;
}): Metadata {
  const canonicalPath = path.startsWith('/') ? path : `/${path}`;
  const ogImageUrl = absoluteUrl(image);

  return {
    title,
    description,
    keywords: Array.from(new Set([...BASE_KEYWORDS, ...keywords])),
    alternates: noIndex ? undefined : { canonical: canonicalPath },
    robots: noIndex
      ? { index: false, follow: false, nocache: true }
      : { index: true, follow: true },
    openGraph: noIndex
      ? undefined
      : {
          type: 'website',
          locale: 'en_IN',
          url: absoluteUrl(canonicalPath),
          siteName: SITE_NAME,
          title,
          description,
          images: [{ url: ogImageUrl, alt: title }],
        },
    twitter: noIndex
      ? undefined
      : {
          card: 'summary_large_image',
          title,
          description,
          images: [ogImageUrl],
        },
  };
}

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    alternateName: SHORT_NAME,
    url: SITE_URL,
    logo: absoluteUrl('/images/RCTE-Official-White.png'),
    email: 'rcthaneast@gmail.com',
    areaServed: 'Thane, Maharashtra, India',
    sameAs: ['https://www.instagram.com/rotaract_thane_east/'],
    memberOf: {
      '@type': 'Organization',
      name: 'Rotary District 3142',
    },
  };
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    alternateName: SHORT_NAME,
    url: SITE_URL,
  };
}

export function breadcrumbJsonLd(
  items: Array<{ name: string; path: string }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function eventsListJsonLd(events: CmsEvent[]) {
  const valid = events.filter((ev) => /^\d{4}-\d{2}-\d{2}$/.test(ev.eventDate));
  return valid.map((ev) => ({
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: ev.title,
    description: ev.shortDescription,
    startDate: ev.eventDate,
    eventStatus:
      ev.eventStatus === 'Cancelled'
        ? 'https://schema.org/EventCancelled'
        : 'https://schema.org/EventScheduled',
    organizer: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
    ...(ev.venue
      ? {
          location: {
            '@type': 'Place',
            name: ev.venue,
          },
        }
      : {}),
    ...(ev.posterImage ? { image: absoluteUrl(ev.posterImage) } : {}),
  }));
}
