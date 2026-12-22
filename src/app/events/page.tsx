// src/app/events/page.tsx
import type { Metadata } from 'next';
import { getPublishedEvents } from '@/lib/cmsStore';
import { breadcrumbJsonLd, buildPageMetadata, eventsListJsonLd } from '@/lib/seo';
import EventsClient from '@/components/events/EventsClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = buildPageMetadata({
  title: 'Upcoming Events & Calendar (RY 2026–27)',
  description:
    'View upcoming events, fellowships, sports tournaments, and community service drives hosted by Rotaract Club of Thane East (RCTE) in RY 2026–27.',
  path: '/events',
  keywords: ['RCTE events', 'Rotaract Thane East calendar', 'Youth events in Thane'],
});

export default async function EventsPage() {
  const events = await getPublishedEvents();
  const crumbsLd = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Events', path: '/events' },
  ]);
  const eventsLd = eventsListJsonLd(events);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbsLd) }}
      />
      {eventsLd.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(eventsLd) }}
        />
      )}
      <EventsClient initialEvents={events} />
    </>
  );
}
