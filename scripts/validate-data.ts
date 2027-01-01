import fs from 'node:fs';
import path from 'node:path';
import { SUPPORTED_LOCALES } from '../src/config/site';
import { EventItemSchema, RouteItemSchema, PlaceItemSchema } from '../src/lib/schemas';
import ca from '../src/messages/ca.json';
import es from '../src/messages/es.json';
import en from '../src/messages/en.json';
import fr from '../src/messages/fr.json';

function flattenKeys(obj: Record<string, unknown>, prefix = ''): string[] {
  const keys: string[] = [];
  for (const [k, v] of Object.entries(obj)) {
    const full = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      keys.push(...flattenKeys(v as Record<string, unknown>, full));
    } else {
      keys.push(full);
    }
  }
  return keys.sort();
}

const dicts = { ca, es, en, fr };
const baseKeys = flattenKeys(ca);
for (const loc of SUPPORTED_LOCALES) {
  const k = flattenKeys(dicts[loc]);
  if (JSON.stringify(k) !== JSON.stringify(baseKeys)) {
    console.error(`i18n key mismatch in locale "${loc}"`);
    process.exit(1);
  }
}

const events = EventItemSchema.array().parse(
  JSON.parse(fs.readFileSync(path.resolve('src/data/events.json'), 'utf8'))
);
const routes = RouteItemSchema.array().parse(
  JSON.parse(fs.readFileSync(path.resolve('src/data/routes.json'), 'utf8'))
);
const places = PlaceItemSchema.array().parse(
  JSON.parse(fs.readFileSync(path.resolve('src/data/places.json'), 'utf8'))
);

const allPublicText = JSON.stringify({ events, routes, places });
if (allPublicText.includes('[PENDENT]') || /\bTBD\b/.test(allPublicText)) {
  console.error('Found unconfirmed TBD/[PENDENT] marker inside public data files.');
  process.exit(1);
}

for (const mediaPath of [...routes.map((r) => r.media.src), ...places.map((p) => p.media.src)]) {
  const diskPath = path.resolve('public', mediaPath.replace(/^\//, ''));
  if (!fs.existsSync(diskPath)) {
    console.error(`Missing media asset on disk: ${diskPath}`);
    process.exit(1);
  }
}

console.log(
  `validate-data OK: ${events.length} events, ${routes.length} routes, ${places.length} places, 4 locales at 100% parity.`
);
