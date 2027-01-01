import { z } from 'zod';
import { SUPPORTED_LOCALES } from '../config/site';

export const LocaleSchema = z.enum(SUPPORTED_LOCALES);

export const LocalizedStringSchema = z.object({
  ca: z.string().min(1),
  es: z.string().min(1),
  en: z.string().min(1),
  fr: z.string().min(1),
});

export const MediaAttributionSchema = z.object({
  src: z.string().startsWith('/media/'),
  alt: LocalizedStringSchema,
  author: z.string().min(1),
  license: z.string().min(1),
  sourceUrl: z.string().url(),
});

export const EventSessionSchema = z.object({
  sessionId: z.string().min(1),
  // ISO string with explicit Europe/Madrid offset, e.g. 2027-01-03T18:00:00+01:00
  startLocal: z.string().datetime({ offset: true }),
  endLocal: z.string().datetime({ offset: true }).nullable(),
  crossesMidnight: z.boolean().default(false),
});

export const EventItemSchema = z.object({
  eventId: z.string().regex(/^[a-z0-9-]+$/),
  slugs: LocalizedStringSchema,
  title: LocalizedStringSchema,
  summary: LocalizedStringSchema,
  venue: z.string().min(1),
  municipalityArea: z.string().min(1),
  priceStatus: z.enum(['free', 'paid', 'unknown']),
  priceLabel: LocalizedStringSchema.optional(),
  status: z.enum(['scheduled', 'postponed', 'cancelled']),
  statusNote: LocalizedStringSchema.optional(),
  sourceUrl: z.string().url(),
  lastVerifiedAt: z.string().datetime({ offset: true }),
  sourceHash: z.string().min(4),
  sessions: z.array(EventSessionSchema).min(1),
  draft: z.boolean().default(false),
});

export const RouteItemSchema = z.object({
  routeId: z.string().regex(/^[a-z0-9-]+$/),
  slugs: LocalizedStringSchema,
  title: LocalizedStringSchema,
  summary: LocalizedStringSchema,
  body: LocalizedStringSchema,
  distanceKm: z.number().positive(),
  elevationGainM: z.number().nonnegative(),
  durationMinutes: z.number().int().positive(),
  difficulty: z.enum(['easy', 'moderate', 'hard']),
  suitableForChildren: z.boolean(),
  suitableForStrollers: z.boolean(),
  startPoint: z.string().min(1),
  accessNote: LocalizedStringSchema,
  media: MediaAttributionSchema,
  sourceUrl: z.string().url(),
  lastVerifiedAt: z.string().datetime({ offset: true }),
  draft: z.boolean().default(false),
});

export const PlaceItemSchema = z.object({
  placeId: z.string().regex(/^[a-z0-9-]+$/),
  category: z.enum(['nature', 'history', 'live']),
  slugs: LocalizedStringSchema,
  title: LocalizedStringSchema,
  summary: LocalizedStringSchema,
  body: LocalizedStringSchema,
  area: z.string().min(1),
  accessFromCenter: LocalizedStringSchema,
  seasonalWarning: LocalizedStringSchema.optional(),
  media: MediaAttributionSchema,
  sourceUrl: z.string().url(),
  lastVerifiedAt: z.string().datetime({ offset: true }),
  draft: z.boolean().default(false),
});

export type EventItem = z.infer<typeof EventItemSchema>;
export type RouteItem = z.infer<typeof RouteItemSchema>;
export type PlaceItem = z.infer<typeof PlaceItemSchema>;
export type LocalizedString = z.infer<typeof LocalizedStringSchema>;
