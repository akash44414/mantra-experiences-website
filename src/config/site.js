/**
 * Single source of truth for the canonical public website base URL.
 * Override via VITE_SITE_URL in environment configuration if needed.
 */
export const SITE_URL = (
  import.meta.env.VITE_SITE_URL || 'https://www.themantraexperiences.com'
).replace(/\/+$/, '');

export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;

/**
 * Normalizes an internal route path so the homepage stays '/'
 * and all inner routes end with a trailing slash (matching Apache prerendered folders).
 */
export function normalizeRoutePath(routePath = '/') {
  const cleanPath = (routePath || '/').split('?')[0].split('#')[0].trim();
  if (cleanPath === '/' || cleanPath === '') {
    return '/';
  }
  return `/${cleanPath.replace(/^\/+|\/+$/g, '')}/`;
}

/**
 * Builds a normalized self-referencing canonical / og:url / JSON-LD URL
 * matching sitemap.xml with trailing-slash consistency.
 */
export function buildCanonicalUrl(routePath = '/') {
  return `${SITE_URL}${normalizeRoutePath(routePath)}`;
}

/**
 * Returns the local 1200x630 Open Graph image URL for a given page slug.
 */
export function buildOgImageUrl(ogSlug) {
  if (!ogSlug || ogSlug === 'home') {
    return DEFAULT_OG_IMAGE;
  }
  return `${SITE_URL}/og/${ogSlug}.jpg`;
}
