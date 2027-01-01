import type { Locale } from '../config/site';
import ca from '../messages/ca.json';
import es from '../messages/es.json';
import en from '../messages/en.json';
import fr from '../messages/fr.json';

export type Messages = typeof ca;

const DICTIONARIES: Record<Locale, Messages> = {
  ca,
  es,
  en,
  fr,
};

export function getMessages(locale: Locale): Messages {
  return DICTIONARIES[locale];
}

export const SECTION_SEGMENTS: Record<
  'events' | 'nature' | 'routes' | 'history' | 'live' | 'guides' | 'transparency' | 'legalNotice' | 'privacy' | 'cookies',
  Record<Locale, string>
> = {
  events: { ca: 'agenda', es: 'agenda', en: 'events', fr: 'agenda' },
  nature: { ca: 'natura', es: 'naturaleza', en: 'nature', fr: 'nature' },
  routes: { ca: 'rutes', es: 'rutas', en: 'routes', fr: 'routes' },
  history: { ca: 'historia', es: 'historia', en: 'history', fr: 'histoire' },
  live: { ca: 'viure', es: 'vivir', en: 'live', fr: 'vivre' },
  guides: { ca: 'guies', es: 'guias', en: 'guides', fr: 'guides' },
  transparency: { ca: 'transparencia', es: 'transparencia', en: 'transparency', fr: 'transparence' },
  legalNotice: { ca: 'avis-legal', es: 'aviso-legal', en: 'legal-notice', fr: 'mentions-legales' },
  privacy: { ca: 'privacitat', es: 'privacidad', en: 'privacy', fr: 'confidentialite' },
  cookies: { ca: 'galetes', es: 'cookies', en: 'cookies', fr: 'cookies' },
};

export const CATEGORY_PATHS: Record<
  Locale,
  {
    home: string;
    events: string;
    nature: string;
    routes: string;
    history: string;
    live: string;
    guides: string;
    transparency: string;
    legalNotice: string;
    privacy: string;
    cookies: string;
  }
> = {
  ca: {
    home: '/ca/',
    events: '/ca/agenda/',
    nature: '/ca/natura/',
    routes: '/ca/rutes/',
    history: '/ca/historia/',
    live: '/ca/viure/',
    guides: '/ca/guies/',
    transparency: '/ca/transparencia/',
    legalNotice: '/ca/avis-legal/',
    privacy: '/ca/privacitat/',
    cookies: '/ca/galetes/',
  },
  es: {
    home: '/es/',
    events: '/es/agenda/',
    nature: '/es/naturaleza/',
    routes: '/es/rutas/',
    history: '/es/historia/',
    live: '/es/vivir/',
    guides: '/es/guias/',
    transparency: '/es/transparencia/',
    legalNotice: '/es/aviso-legal/',
    privacy: '/es/privacidad/',
    cookies: '/es/cookies/',
  },
  en: {
    home: '/en/',
    events: '/en/events/',
    nature: '/en/nature/',
    routes: '/en/routes/',
    history: '/en/history/',
    live: '/en/live/',
    guides: '/en/guides/',
    transparency: '/en/transparency/',
    legalNotice: '/en/legal-notice/',
    privacy: '/en/privacy/',
    cookies: '/en/cookies/',
  },
  fr: {
    home: '/fr/',
    events: '/fr/agenda/',
    nature: '/fr/nature/',
    routes: '/fr/routes/',
    history: '/fr/histoire/',
    live: '/fr/vivre/',
    guides: '/fr/guides/',
    transparency: '/fr/transparence/',
    legalNotice: '/fr/mentions-legales/',
    privacy: '/fr/confidentialite/',
    cookies: '/fr/cookies/',
  },
};
