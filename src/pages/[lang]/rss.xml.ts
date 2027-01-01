import type { APIRoute } from 'astro';
import { SUPPORTED_LOCALES, siteConfig, type Locale } from '../../config/site';
import { getMessages, CATEGORY_PATHS } from '../../i18n/messages';
import { getEvents, getRoutes, getPlaces } from '../../lib/data';
import { resolveMediaUrl } from '../../lib/media-url';

export function getStaticPaths() {
  return SUPPORTED_LOCALES.map((lang) => ({ params: { lang } }));
}

function escapeXml(str: string): string {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export const GET: APIRoute = ({ params, site }) => {
  const locale = params.lang as Locale;
  const t = getMessages(locale);
  const paths = CATEGORY_PATHS[locale];
  const base = site ? site.toString().replace(/\/$/, '') : 'https://marcvilab.github.io';

  const items: Array<{ title: string; description: string; link: string; date: string }> = [
    ...getEvents(false).map((ev) => ({
      title: ev.title[locale],
      description: ev.summary[locale],
      link: `${base}${resolveMediaUrl(`${paths.events}${ev.slugs[locale]}/`)}`,
      date: new Date(ev.lastVerifiedAt).toUTCString(),
    })),
    ...getRoutes(false).map((rt) => ({
      title: rt.title[locale],
      description: rt.summary[locale],
      link: `${base}${resolveMediaUrl(`${paths.routes}${rt.slugs[locale]}/`)}`,
      date: new Date(rt.lastVerifiedAt).toUTCString(),
    })),
    ...getPlaces(false).map((pl) => {
      const catPath = pl.category === 'nature' ? paths.nature : pl.category === 'history' ? paths.history : paths.live;
      return {
        title: pl.title[locale],
        description: pl.summary[locale],
        link: `${base}${resolveMediaUrl(`${catPath}${pl.slugs[locale]}/`)}`,
        date: new Date(pl.lastVerifiedAt).toUTCString(),
      };
    }),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(t.meta.siteTitle)}</title>
    <description>${escapeXml(t.meta.siteDescription)}</description>
    <link>${base}${resolveMediaUrl(paths.home)}</link>
    <language>${locale}</language>
${items
  .map(
    (item) => `    <item>
      <title>${escapeXml(item.title)}</title>
      <description>${escapeXml(item.description)}</description>
      <link>${escapeXml(item.link)}</link>
      <guid>${escapeXml(item.link)}</guid>
      <pubDate>${item.date}</pubDate>
    </item>`
  )
  .join('\n')}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
