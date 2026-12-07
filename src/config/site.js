/**
 * Single source of truth for the canonical public website base URL.
 * Override via VITE_SITE_URL in environment configuration if needed.
 */
export const SITE_URL = (
  import.meta.env.VITE_SITE_URL || 'https://www.themantraexperiences.com'
).replace(/\/+$/, '');

export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;

/**
 * Builds a normalized self-referencing canonical URL matching sitemap.xml
 * (trailing slash only on root '/', no trailing slash on sub-routes).
 */
export function buildCanonicalUrl(routePath = '/') {
  const cleanPath = (routePath || '/').split('?')[0].split('#')[0].trim();
  const normalized =
    cleanPath === '/' || cleanPath === ''
      ? '/'
      : `/${cleanPath.replace(/^\/+|\/+$/g, '')}`;
  return `${SITE_URL}${normalized}`;
}
