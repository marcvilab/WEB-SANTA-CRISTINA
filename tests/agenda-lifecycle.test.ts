import { describe, expect, it } from 'vitest';
import { buildAgendaDisplayState, getMadridDateKey } from '../src/lib/agenda';
import { EventItemSchema, type EventItem } from '../src/lib/schemas';

const baseEvent: EventItem = EventItemSchema.parse({
  eventId: 'prova-acte-municipal',
  slugs: {
    ca: 'prova-acte-municipal',
    es: 'prueba-acto-municipal',
    en: 'sample-municipal-event',
    fr: 'exemple-evenement-municipal',
  },
  title: {
    ca: 'Acte de prova',
    es: 'Acto de prueba',
    en: 'Sample event',
    fr: 'Événement test',
  },
  summary: {
    ca: 'Resum en català',
    es: 'Resumen en español',
    en: 'Summary in English',
    fr: 'Résumé en français',
  },
  venue: 'Espai Ridaura',
  municipalityArea: "Santa Cristina d'Aro",
  priceStatus: 'unknown',
  status: 'scheduled',
  sourceUrl: 'https://santacristina.cat/actualitat/agenda-mes/',
  lastVerifiedAt: '2027-01-03T10:00:00+01:00',
  sourceHash: 'v1-scheduled',
  sessions: [
    {
      sessionId: 's1',
      startLocal: '2027-01-03T18:00:00+01:00',
      endLocal: '2027-01-03T20:00:00+01:00',
      crossesMidnight: false,
    },
  ],
  draft: false,
});

describe('Agenda lifecycle & Europe/Madrid safety rules', () => {
  it('simulates scheduled -> postponed -> cancelled without losing URL and removing from available plans', () => {
    const now = new Date('2027-01-03T12:00:00+01:00');

    // 1. Scheduled: appears once in todayEvents and upcomingEvents
    const state1 = buildAgendaDisplayState([baseEvent], now);
    expect(state1.isFresh).toBe(true);
    expect(state1.todayEvents).toHaveLength(1);
    expect(state1.upcomingEvents).toHaveLength(1);
    expect(state1.cancelledOrPostponedEvents).toHaveLength(0);

    // 2. Postponed: removed from available plans, stays tracked for status notice
    const postponed: EventItem = {
      ...baseEvent,
      status: 'postponed',
      sourceHash: 'v2-postponed',
    };
    const state2 = buildAgendaDisplayState([postponed], now);
    expect(state2.todayEvents).toHaveLength(0);
    expect(state2.upcomingEvents).toHaveLength(0);
    expect(state2.cancelledOrPostponedEvents).toHaveLength(1);
    expect(state2.cancelledOrPostponedEvents[0].slugs.en).toBe('sample-municipal-event');

    // 3. Cancelled: excluded from available plans, URL slugs preserved across 4 locales
    const cancelled: EventItem = {
      ...baseEvent,
      status: 'cancelled',
      sourceHash: 'v3-cancelled',
    };
    const state3 = buildAgendaDisplayState([cancelled], now);
    expect(state3.todayEvents).toHaveLength(0);
    expect(state3.upcomingEvents).toHaveLength(0);
    expect(state3.cancelledOrPostponedEvents[0].status).toBe('cancelled');
  });

  it('suppresses "Today" highlight when verification data is stale (>48h)', () => {
    const staleNow = new Date('2027-01-06T12:00:00+01:00');
    const state = buildAgendaDisplayState([baseEvent], staleNow, 48);
    expect(state.isFresh).toBe(false);
    expect(state.todayEvents).toHaveLength(0);
  });

  it('computes Europe/Madrid local date key accurately across midnight', () => {
    const utcLate = new Date('2027-01-02T23:30:00Z'); // 00:30 on Jan 3 in Europe/Madrid (+01:00)
    expect(getMadridDateKey(utcLate)).toBe('2027-01-03');
  });
});
