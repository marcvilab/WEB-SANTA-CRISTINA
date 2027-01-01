/**
 * Resolves public media and internal routes consistently across local dev (base = '/')
 * and GitHub Pages (base = '/WEB-SANTA-CRISTINA/').
 */
export function resolveMediaUrl(path: string, baseUrl = import.meta.env.BASE_URL): string {
  const cleanBase = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${cleanBase}${cleanPath}`;
}

export function resolveLocalePath(path: string, baseUrl = import.meta.env.BASE_URL): string {
  const resolved = resolveMediaUrl(path, baseUrl);
  if (resolved.endsWith('/') || /\.[a-z0-9]+$/i.test(resolved) || resolved.includes('#')) {
    return resolved;
  }
  return `${resolved}/`;
}
