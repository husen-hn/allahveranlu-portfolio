const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/**
 * Prefix a root-relative path with Astro's configured base path.
 * Absolute URLs, protocol-relative URLs, and in-page anchors pass through.
 */
export function withBase(path: string): string {
  if (/^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(path)) return path;
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

export const basePath = base;
