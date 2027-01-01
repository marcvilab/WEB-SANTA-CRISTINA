export const SUPPORTED_LOCALES = ['ca', 'es', 'en', 'fr'] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'ca';

export const LOCALE_LABELS: Record<Locale, string> = {
  ca: 'Català',
  es: 'Español',
  en: 'English',
  fr: 'Français',
};

export type TbdValue = string | null;

export const siteConfig = {
  brandName: 'cristinencs.',
  municipality: "Santa Cristina d'Aro",
  region: 'Baix Empordà, Catalunya',
  timezone: 'Europe/Madrid',
  coordinates: {
    lat: 41.8139,
    lng: 2.9972,
  },
  // Camps oficials pendents (TBD): mai exposar a la UI pública mentre siguin TBD/null
  legal: {
    ownerName: 'TBD' as TbdValue,
    ownerTaxId: 'TBD' as TbdValue,
    ownerAddress: 'TBD' as TbdValue,
    contactEmail: 'TBD' as TbdValue,
    customDomain: 'TBD' as TbdValue,
  },
  analytics: {
    // Igual que ganxons.com: GA opcional bloquejat fins a consentiment, i desactivat mentre sigui null
    gaMeasurementId: null as string | null,
  },
  robots: {
    // Actiu fins a completar revisió final i dades legals (Fase 6)
    noindex: true,
  },
  agendaFreshnessMaxHours: 48,
  officialSources: {
    municipality: 'https://santacristina.cat/',
    agenda: 'https://santacristina.cat/actualitat/agenda-mes/',
    tourism: 'https://visitsantacristina.cat/',
  },
} as const;

export function isConfirmed(value: string | null | undefined): value is string {
  return Boolean(value && value.trim() !== '' && value.trim().toUpperCase() !== 'TBD' && !value.includes('[PENDENT]'));
}
