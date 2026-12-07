import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { buildCanonicalUrl } from '../../config/site';
import { COMPANY } from '../../data/company';

/**
 * Reusable SEO component powered by react-helmet-async.
 * Builds self-referencing canonical and og:url from SITE_URL + current route
 * (matching sitemap.xml trailing-slash rules).
 */
export default function PageMeta({
  title,
  description,
  path,
  image,
  structuredData = null,
  noIndex = false,
}) {
  const { pathname } = useLocation();
  const fullTitle = title
    ? `${title} | ${COMPANY.name}`
    : `${COMPANY.name} — ${COMPANY.tagline}`;

  const metaDesc =
    description ||
    'Mantra Experiences LLP crafts bespoke domestic, inbound, and international journeys, luxury destination weddings, and corporate meetings & incentive programmes.';

  const canonicalUrl = buildCanonicalUrl(path || pathname);

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDesc} />
      {noIndex ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <link rel="canonical" href={canonicalUrl} />
      )}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={COMPANY.name} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDesc} />
      <meta property="og:url" content={canonicalUrl} />
      {image && <meta property="og:image" content={image} />}
      {structuredData && (
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      )}
    </Helmet>
  );
}
