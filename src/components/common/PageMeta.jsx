import React, { useEffect } from 'react';
import { COMPANY } from '../../data/company';

function upsertMeta(attribute, key, content) {
  if (!content) return;
  let tag = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

/**
 * Updates document title, meta description, Open Graph tags, canonical URL, and JSON-LD structured data.
 */
export default function PageMeta({
  title,
  description,
  path = '/',
  image,
  structuredData = null,
}) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${COMPANY.name}`
      : `${COMPANY.name} — ${COMPANY.tagline}`;
    document.title = fullTitle;

    const metaDesc =
      description ||
      'Mantra Experiences LLP crafts bespoke domestic, inbound, and international journeys, luxury destination weddings, and corporate meetings & incentive programmes.';

    upsertMeta('name', 'description', metaDesc);
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', metaDesc);
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:url', `${COMPANY.domain}${path}`);
    if (image) {
      upsertMeta('property', 'og:image', image);
    }

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `${COMPANY.domain}${path}`);

    const scriptId = 'mantra-structured-data';
    const existingScript = document.getElementById(scriptId);
    if (existingScript) {
      existingScript.remove();
    }

    if (structuredData) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(structuredData);
      document.head.appendChild(script);
    }
  }, [title, description, path, image, structuredData]);

  return null;
}
