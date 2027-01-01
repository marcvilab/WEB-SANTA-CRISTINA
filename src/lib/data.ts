import rawEvents from '../data/events.json';
import rawRoutes from '../data/routes.json';
import rawPlaces from '../data/places.json';
import {
  EventItemSchema,
  RouteItemSchema,
  PlaceItemSchema,
  type EventItem,
  type RouteItem,
  type PlaceItem,
} from './schemas';
import type { Locale } from '../config/site';
import { CATEGORY_PATHS } from '../i18n/messages';

export function getEvents(includeDrafts = false): EventItem[] {
  const parsed = EventItemSchema.array().parse(rawEvents);
  return includeDrafts ? parsed : parsed.filter((e) => !e.draft);
}

export function getRoutes(includeDrafts = false): RouteItem[] {
  const parsed = RouteItemSchema.array().parse(rawRoutes);
  return includeDrafts ? parsed : parsed.filter((r) => !r.draft);
}

export function getPlaces(includeDrafts = false): PlaceItem[] {
  const parsed = PlaceItemSchema.array().parse(rawPlaces);
  return includeDrafts ? parsed : parsed.filter((p) => !p.draft);
}

export interface SearchDoc {
  id: string;
  type: 'event' | 'route' | 'place';
  title: string;
  summary: string;
  url: string;
}

export function buildSearchDocs(locale: Locale): SearchDoc[] {
  const paths = CATEGORY_PATHS[locale];
  const docs: SearchDoc[] = [];

  for (const ev of getEvents(false)) {
    docs.push({
      id: `ev-${ev.eventId}`,
      type: 'event',
      title: ev.title[locale],
      summary: ev.summary[locale],
      url: `${paths.events}${ev.slugs[locale]}/`,
    });
  }

  for (const rt of getRoutes(false)) {
    docs.push({
      id: `rt-${rt.routeId}`,
      type: 'route',
      title: rt.title[locale],
      summary: rt.summary[locale],
      url: `${paths.routes}${rt.slugs[locale]}/`,
    });
  }

  for (const pl of getPlaces(false)) {
    const base = pl.category === 'nature' ? paths.nature : pl.category === 'history' ? paths.history : paths.live;
    docs.push({
      id: `pl-${pl.placeId}`,
      type: 'place',
      title: pl.title[locale],
      summary: pl.summary[locale],
      url: `${base}${pl.slugs[locale]}/`,
    });
  }

  return docs;
}
