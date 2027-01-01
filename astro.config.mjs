import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const isGitHubPages = process.env.GITHUB_PAGES === 'true';

export default defineConfig({
  site: isGitHubPages
    ? 'https://marcvilab.github.io'
    : 'https://cristinencs.local',
  base: isGitHubPages ? '/WEB-SANTA-CRISTINA' : '/',
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'ca',
        locales: {
          ca: 'ca-ES',
          es: 'es-ES',
          en: 'en-GB',
          fr: 'fr-FR',
        },
      },
    }),
  ],
});
