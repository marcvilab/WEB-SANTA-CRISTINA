import { describe, expect, it } from 'vitest';
import { SUPPORTED_LOCALES } from '../src/config/site';
import { CATEGORY_PATHS, getMessages } from '../src/i18n/messages';

function flattenKeys(obj: Record<string, unknown>, prefix = ''): string[] {
  const out: string[] = [];
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      out.push(...flattenKeys(v as Record<string, unknown>, key));
    } else {
      out.push(key);
    }
  }
  return out.sort();
}

describe('i18n parity across ca, es, en, fr', () => {
  it('has 100% key parity across all 4 locales', () => {
    const baseKeys = flattenKeys(getMessages('ca'));
    for (const locale of SUPPORTED_LOCALES) {
      expect(flattenKeys(getMessages(locale))).toEqual(baseKeys);
    }
  });

  it('defines canonical paths for every category in all 4 locales', () => {
    const baseSections = Object.keys(CATEGORY_PATHS.ca).sort();
    for (const locale of SUPPORTED_LOCALES) {
      expect(Object.keys(CATEGORY_PATHS[locale]).sort()).toEqual(baseSections);
    }
  });
});
