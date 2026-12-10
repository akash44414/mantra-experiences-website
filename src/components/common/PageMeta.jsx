import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { buildCanonicalUrl, buildOgImageUrl, DEFAULT_OG_IMAGE } from '../../config/site';
import { COMPANY } from '../../data/company';

/**
 * Reusable SEO component powered by react-helmet-async.
 * Builds self-referencing canonical and og:url from SITE_URL + current route
 * with trailing-slash consistency, plus optional BreadcrumbList and extra JSON-LD schemas.
 */
export default function PageMeta({
  title,
  description,
  path,
  image,
  ogSlug,
  breadcrumbs = null,
  structuredData = null,
  noIndex = false,
}) {
  const { pathname } = useLocation();
  const isDemoMode = import.meta.env.VITE_DEMO_MODE === 'true';
  const shouldNoIndex = Boolean(noIndex || isDemoMode);
  const fullTitle = title
    ? title.includes(COMPANY.name)
      ? title
      : `${title} | ${COMPANY.name}`
    : `${COMPANY.name} — ${COMPANY.tagline}`;

  const metaDesc =
    description ||
    'From journeys across India to extraordinary experiences around the world, we bring thoughtfully curated travel experiences to life.';

  const canonicalUrl = buildCanonicalUrl(path || pathname);
  const ogImage = image || (ogSlug ? buildOgImageUrl(ogSlug) : DEFAULT_OG_IMAGE);

  const extraSchemas = Array.isArray(structuredData)
    ? structuredData.filter(Boolean)
    : structuredData
      ? [structuredData]
      : [];

  const breadcrumbSchema =
    Array.isArray(breadcrumbs) && breadcrumbs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: breadcrumbs.map((crumb, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: crumb.name,
            item: buildCanonicalUrl(crumb.path || '/'),
          })),
        }
      : null;

  const allSchemas = [
    ...(breadcrumbSchema ? [breadcrumbSchema] : []),
    ...extraSchemas,
  ];

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDesc} />
      {shouldNoIndex ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <link rel="canonical" href={canonicalUrl} />
      )}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={COMPANY.name} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDesc} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={ogImage} />
      <meta name="twitter:card" content="summary_large_image" />
      {allSchemas.map((schema, idx) => (
        <script key={idx} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
}
