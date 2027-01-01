import { siteConfig } from '../config/site';
import type { EventItem } from './schemas';

export interface AgendaDisplayState {
  isFresh: boolean;
  latestVerifiedAt: string | null;
  todayEvents: EventItem[];
  upcomingEvents: EventItem[];
  cancelledOrPostponedEvents: EventItem[];
}

/**
 * Returns YYYY-MM-DD in Europe/Madrid timezone.
 */
export function getMadridDateKey(date: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: siteConfig.timezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);

  const year = parts.find((p) => p.type === 'year')?.value ?? '1970';
  const month = parts.find((p) => p.type === 'month')?.value ?? '01';
  const day = parts.find((p) => p.type === 'day')?.value ?? '01';
  return `${year}-${month}-${day}`;
}

export function isAgendaFresh(
  events: EventItem[],
  now: Date = new Date(),
  maxHours: number = siteConfig.agendaFreshnessMaxHours
): { isFresh: boolean; latestVerifiedAt: string | null } {
  const published = events.filter((e) => !e.draft);
  if (published.length === 0) {
    return { isFresh: false, latestVerifiedAt: null };
  }

  let latestMs = 0;
  let latestIso: string | null = null;
  for (const ev of published) {
    const ms = Date.parse(ev.lastVerifiedAt);
    if (!Number.isNaN(ms) && ms > latestMs) {
      latestMs = ms;
      latestIso = ev.lastVerifiedAt;
    }
  }

  if (!latestIso) {
    return { isFresh: false, latestVerifiedAt: null };
  }

  const ageHours = (now.getTime() - latestMs) / (1000 * 60 * 60);
  return {
    isFresh: ageHours <= maxHours && ageHours >= -24,
    latestVerifiedAt: latestIso,
  };
}

/**
 * Computes safe agenda view:
 * - Cancelled/postponed events are excluded from available plans ("today" / "upcoming"),
 *   but remain accessible on their canonical URL and in the status notices list.
 * - If agenda data is stale beyond maxHours, "today" label is suppressed (todayEvents = [])
 *   to avoid displaying misleading "Avui" highlights.
 */
export function buildAgendaDisplayState(
  events: EventItem[],
  now: Date = new Date(),
  maxHours: number = siteConfig.agendaFreshnessMaxHours
): AgendaDisplayState {
  const published = events.filter((e) => !e.draft);
  const { isFresh, latestVerifiedAt } = isAgendaFresh(published, now, maxHours);
  const todayKey = getMadridDateKey(now);
  const nowMs = now.getTime();

  const available = published.filter((e) => e.status === 'scheduled');
  const cancelledOrPostponedEvents = published.filter(
    (e) => e.status === 'cancelled' || e.status === 'postponed'
  );

  const upcomingEvents = available
    .filter((ev) =>
      ev.sessions.some((s) => {
        const endMs = s.endLocal ? Date.parse(s.endLocal) : Date.parse(s.startLocal) + 3 * 3600 * 1000;
        return endMs >= nowMs;
      })
    )
    .sort((a, b) => Date.parse(a.sessions[0].startLocal) - Date.parse(b.sessions[0].startLocal));

  const todayEvents = isFresh
    ? upcomingEvents.filter((ev) =>
        ev.sessions.some((s) => getMadridDateKey(new Date(s.startLocal)) === todayKey)
      )
    : [];

  return {
    isFresh,
    latestVerifiedAt,
    todayEvents,
    upcomingEvents,
    cancelledOrPostponedEvents,
  };
}
