import { DOMESTIC_DESTINATIONS } from './destinationsDomestic';
import { OUTBOUND_DESTINATIONS } from './destinationsOutbound';
import { INBOUND_COUNTRIES, INDIA_INBOUND_SUBDESTINATIONS } from './destinationsInbound';
import { DOMESTIC_INBOUND_GUIDES } from './guidesDomesticInbound';
import { OUTBOUND_GUIDES } from './guidesOutbound';
import { normalizeRoutePath } from '../config/site';

const GUIDE_ENRICHMENTS = {
  ...DOMESTIC_INBOUND_GUIDES,
  ...OUTBOUND_GUIDES,
};

function enrichDestination(dest) {
  if (!dest) return dest;
  const extra = GUIDE_ENRICHMENTS[dest.slug];
  if (!extra) return dest;
  return {
    ...dest,
    sampleItinerary:
      Array.isArray(dest.sampleItinerary) && dest.sampleItinerary.length > 0
        ? dest.sampleItinerary
        : extra.sampleItinerary || [],
    faqs:
      Array.isArray(dest.faqs) && dest.faqs.length > 0
        ? dest.faqs
        : extra.faqs || [],
  };
}

export function getAllDestinations() {
  return [
    ...DOMESTIC_DESTINATIONS,
    ...OUTBOUND_DESTINATIONS,
    ...INBOUND_COUNTRIES,
    ...INDIA_INBOUND_SUBDESTINATIONS,
  ].map(enrichDestination);
}

export function getDestinationByCategoryAndSlug(category, slug) {
  return getAllDestinations().find(
    (d) => d.category === category && d.slug === slug
  );
}

export function getDestinationUrl(dest) {
  return normalizeRoutePath(`/destinations/${dest.category}/${dest.slug}`);
}

export function getRelatedDestinations(dest) {
  const all = getAllDestinations();
  if (!dest?.relatedSlugs?.length) return [];
  return dest.relatedSlugs
    .map(
      (slug) =>
        all.find((item) => item.slug === slug && item.category === dest.category) ||
        all.find((item) => item.slug === slug)
    )
    .filter(Boolean);
}

export const MEGA_MENU_GROUPS = [
  {
    title: 'Domestic India',
    basePath: '/domestic/',
    items: [
      { label: 'Kashmir', slug: 'kashmir', category: 'domestic' },
      { label: 'Ladakh', slug: 'ladakh', category: 'domestic' },
      { label: 'Rajasthan', slug: 'rajasthan', category: 'domestic' },
      { label: 'Kerala', slug: 'kerala', category: 'domestic' },
      { label: 'Goa', slug: 'goa', category: 'domestic' },
      { label: 'Himachal Pradesh', slug: 'himachal-pradesh', category: 'domestic' },
      { label: 'Uttarakhand', slug: 'uttarakhand', category: 'domestic' },
      { label: 'Sikkim & Northeast', slug: 'sikkim', category: 'domestic' },
    ],
  },
  {
    title: 'Outbound — Europe & Polar',
    basePath: '/outbound/',
    items: [
      { label: 'Switzerland', slug: 'switzerland', category: 'outbound' },
      { label: 'France', slug: 'france', category: 'outbound' },
      { label: 'Italy', slug: 'italy', category: 'outbound' },
      { label: 'Greece', slug: 'greece', category: 'outbound' },
      { label: 'Spain', slug: 'spain', category: 'outbound' },
      { label: 'Iceland & Norway', slug: 'iceland', category: 'outbound' },
      { label: 'Arctic Expeditions', slug: 'arctic', category: 'outbound' },
      { label: 'Antarctica Expeditions', slug: 'antarctica', category: 'outbound' },
    ],
  },
  {
    title: 'Outbound — Asia & Beyond',
    basePath: '/outbound/',
    items: [
      { label: 'Dubai', slug: 'dubai', category: 'outbound' },
      { label: 'Singapore', slug: 'singapore', category: 'outbound' },
      { label: 'Thailand & Bali', slug: 'bali', category: 'outbound' },
      { label: 'Maldives', slug: 'maldives', category: 'outbound' },
      { label: 'Japan & South Korea', slug: 'japan', category: 'outbound' },
      { label: 'South Africa & Kenya', slug: 'south-africa', category: 'outbound' },
      { label: 'Australia & New Zealand', slug: 'australia', category: 'outbound' },
      { label: 'USA, Canada & Brazil', slug: 'canada', category: 'outbound' },
    ],
  },
  {
    title: 'Inbound Subcontinent',
    basePath: '/inbound/',
    items: [
      { label: 'India Overview', slug: 'india', category: 'inbound' },
      { label: 'Golden Triangle', slug: 'india-golden-triangle', category: 'inbound' },
      { label: 'Rajasthan (Inbound)', slug: 'india-rajasthan', category: 'inbound' },
      { label: 'Varanasi & Himalayas', slug: 'india-varanasi', category: 'inbound' },
      { label: 'Nepal', slug: 'nepal', category: 'inbound' },
      { label: 'Sri Lanka', slug: 'sri-lanka', category: 'inbound' },
      { label: 'Bhutan', slug: 'bhutan', category: 'inbound' },
      { label: 'Maldives (Indian Ocean)', slug: 'maldives', category: 'outbound' },
    ],
  },
];
