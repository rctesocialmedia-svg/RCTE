// src/app/events/page.tsx
import { getPublishedEvents } from '@/lib/cmsStore';
import EventsClient from '@/components/events/EventsClient';

export const dynamic = 'force-dynamic';

export default async function EventsPage() {
  const events = await getPublishedEvents();
  return <EventsClient initialEvents={events} />;
}
