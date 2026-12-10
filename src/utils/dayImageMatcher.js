import { getAllDestinations } from '../data/destinationsIndex';

const GENERIC_MOUNTAIN_FALLBACKS = new Set([
  '/images/home-hero.webp',
  '/images/intro-editorial.webp',
  '/images/about-hero.webp',
]);

const DEFAULT_FALLBACK_COVER = '/images/domestic-kashmir.webp';

const DESTINATION_ALIASES = [
  { pattern: /\b(dubai|abu dhabi|uae|palm jumeirah|burj khalifa|deira|dxb)\b/i, slug: 'dubai' },
  { pattern: /\b(pattaya|phuket|krabi|bangkok|koh samui|thailand)\b/i, slug: 'thailand' },
  { pattern: /\b(ubud|seminyak|uluwatu|denpasar|nusa dua|bali)\b/i, slug: 'bali' },
  { pattern: /\b(sentosa|marina bay|changi|singapore)\b/i, slug: 'singapore' },
  { pattern: /\b(spiti|kaza|manali|shimla|kasol|dharamshala|rohtang|kullu)\b/i, slug: 'himachal-pradesh' },
  { pattern: /\b(srinagar|dal lake|gulmarg|pahalgam|sonmarg|kashmir)\b/i, slug: 'kashmir' },
  { pattern: /\b(leh|pangong|nubra|khardung|ladakh)\b/i, slug: 'ladakh' },
  { pattern: /\b(udaipur|jaipur|jodhpur|jaisalmer|pushkar|rajasthan)\b/i, slug: 'rajasthan' },
  { pattern: /\b(alleppey|munnar|kochi|cochin|kumarakom|thekkady|kovalam|kerala)\b/i, slug: 'kerala' },
  { pattern: /\b(rishikesh|corbett|nainital|mussoorie|haridwar|auli|uttarakhand)\b/i, slug: 'uttarakhand' },
  { pattern: /\b(paris|nice|versailles|france)\b/i, slug: 'france' },
  { pattern: /\b(rome|venice|florence|milan|amalfi|italy)\b/i, slug: 'italy' },
  { pattern: /\b(zurich|lucerne|interlaken|zermatt|switzerland)\b/i, slug: 'switzerland' },
  { pattern: /\b(athens|santorini|mykonos|greece)\b/i, slug: 'greece' },
  { pattern: /\b(tokyo|kyoto|osaka|japan)\b/i, slug: 'japan' },
  { pattern: /\b(hanoi|halong|ho chi minh|da nang|hoi an|vietnam)\b/i, slug: 'vietnam' },
];

const DESTINATION_EXTRA_POOLS = {
  dubai: [
    '/images/outbound-dubai.webp',
    '/images/outbound-dubai-gallery-1.webp',
    '/images/dubai-desert-safari.jpg',
    '/images/dubai-marina-yacht.jpg',
    '/images/dubai-palm-atlantis.jpg',
    '/images/dubai-old-souk-frame.jpg',
  ],
};

const DAY_KEYWORD_POOLS = [
  // Wedding ceremonies
  {
    pattern: /\b(haldi|turmeric)\b/i,
    images: [
      '/images/wedding-haldi.jpg',
      '/images/wedding-mehendi.jpg',
      '/images/domestic-rajasthan-gallery-2.webp',
    ],
  },
  {
    pattern: /\b(mehendi|mehndi|henna)\b/i,
    images: [
      '/images/wedding-mehendi.jpg',
      '/images/wedding-haldi.jpg',
      '/images/domestic-rajasthan-gallery-3.webp',
    ],
  },
  {
    pattern: /\b(sangeet|cocktail|gala night|musical night|dj night|dance night)\b/i,
    images: [
      '/images/wedding-sangeet.jpg',
      '/images/wedding-baraat-pheras.jpg',
      '/images/domestic-rajasthan-gallery-2.webp',
    ],
  },
  {
    pattern: /\b(baraat|pheras|phera|mandap|varmala|jaimala|royal reception|reception dinner|vows)\b/i,
    images: [
      '/images/wedding-baraat-pheras.jpg',
      '/images/wedding-sangeet.jpg',
      '/images/wedding-palace.webp',
    ],
  },
  {
    pattern: /\b(welcome desk|placard|wedding buyout|palace buyout|bride|groom)\b/i,
    images: [
      '/images/wedding-airport-welcome.jpg',
      '/images/wedding-international.webp',
      '/images/wedding-palace.webp',
    ],
  },

  // Dubai & UAE specific day activities
  {
    pattern: /\b(desert safari|dune|conservation reserve|bedouin|bbq dinner|camel|quad bike)\b/i,
    images: ['/images/dubai-desert-safari.jpg'],
  },
  {
    pattern: /\b(dubai marina|dhow cruise|marina cruise|yacht|dinner cruise)\b/i,
    images: ['/images/dubai-marina-yacht.jpg'],
  },
  {
    pattern: /\b(palm jumeirah|atlantis|aquaventure|jumeirah beach|burj al arab|la mer|jbr)\b/i,
    images: ['/images/dubai-palm-atlantis.jpg'],
  },
  {
    pattern: /\b(dubai creek|abra|gold souk|spice souk|al fahidi|bastakiya|dubai frame|old dubai|grand mosque|abu dhabi)\b/i,
    images: ['/images/dubai-old-souk-frame.jpg'],
  },
  {
    pattern: /\b(burj khalifa|dubai mall|downtown dubai|dubai fountain|museum of the future|miracle garden|global village)\b/i,
    images: ['/images/outbound-dubai.webp', '/images/outbound-dubai-gallery-1.webp'],
  },

  // Destination-specific travel keywords
  {
    pattern: /\b(honeymoon|maldives|mauritius|island getaway|couple extension)\b/i,
    images: [
      '/images/outbound-maldives.webp',
      '/images/outbound-mauritius.webp',
      '/images/wedding-beach.webp',
      '/images/outbound-greece-gallery-1.webp',
    ],
  },
  {
    pattern: /\b(udaipur|pichola|fatehgarh|jaipur|jodhpur|jaisalmer|rajasthan|palace|haveli|amber|fort)\b/i,
    images: [
      '/images/wedding-palace.webp',
      '/images/domestic-rajasthan.webp',
      '/images/domestic-rajasthan-gallery-2.webp',
      '/images/domestic-rajasthan-gallery-3.webp',
      '/images/inbound-india-rajasthan-gallery-1.webp',
    ],
  },
  {
    pattern: /\b(srinagar|dal lake|shikara|gulmarg|pahalgam|sonmarg|kashmir)\b/i,
    images: [
      '/images/domestic-kashmir-gallery-1.webp',
      '/images/domestic-kashmir-gallery-2.webp',
      '/images/domestic-kashmir-gallery-3.webp',
      '/images/domestic-kashmir.webp',
    ],
  },
  {
    pattern: /\b(leh|ladakh|pangong|nubra|khardung|shanti stupa|hemis|thiksey|diskit|alchi|kaza|spiti|key monastery)\b/i,
    images: [
      '/images/domestic-ladakh.webp',
      '/images/domestic-ladakh-gallery-2.webp',
      '/images/domestic-ladakh-gallery-3.webp',
    ],
  },
  {
    pattern: /\b(alleppey|kumarakom|houseboat|munnar|kochi|cochin|kerala|thekkady|backwater)\b/i,
    images: [
      '/images/domestic-kerala-gallery-1.webp',
      '/images/domestic-kerala-gallery-2.webp',
      '/images/domestic-kerala-gallery-3.webp',
      '/images/domestic-kerala.webp',
    ],
  },
  {
    pattern: /\b(goa|coastal|seaside)\b/i,
    images: [
      '/images/domestic-goa-gallery-1.webp',
      '/images/domestic-goa-gallery-2.webp',
      '/images/domestic-goa.webp',
      '/images/wedding-beach.webp',
    ],
  },
  {
    pattern: /\b(shimla|manali|spiti|himachal|rohtang|solang|dharamshala|kasol|kullu)\b/i,
    images: [
      '/images/domestic-himachal-pradesh-gallery-1.webp',
      '/images/domestic-himachal-pradesh-gallery-2.webp',
      '/images/domestic-himachal-pradesh-gallery-3.webp',
      '/images/domestic-himachal-pradesh.webp',
    ],
  },
  {
    pattern: /\b(rishikesh|haridwar|corbett|nainital|mussoorie|uttarakhand|aarti|ashram|wellness|yoga|ganga)\b/i,
    images: [
      '/images/wedding-mountain.webp',
      '/images/domestic-uttarakhand-gallery-1.webp',
      '/images/domestic-uttarakhand.webp',
      '/images/inbound-india-varanasi-gallery-1.webp',
    ],
  },
  {
    pattern: /\b(varanasi|banaras|kashi|agra|taj mahal|delhi|golden triangle|qutub)\b/i,
    images: [
      '/images/inbound-india-golden-triangle-gallery-1.webp',
      '/images/inbound-india-golden-triangle-gallery-2.webp',
      '/images/inbound-india-varanasi-gallery-1.webp',
      '/images/inbound-india-gallery-1.webp',
    ],
  },
  {
    pattern: /\b(sikkim|gangtok|tsomgo|pelling|meghalaya|cherrapunji|shillong|assam|kaziranga|gujarat|rann|odisha|puri)\b/i,
    images: [
      '/images/domestic-sikkim-gallery-1.webp',
      '/images/domestic-sikkim-gallery-2.webp',
      '/images/domestic-meghalaya-gallery-1.webp',
      '/images/domestic-assam-gallery-1.webp',
      '/images/domestic-gujarat-gallery-1.webp',
      '/images/domestic-odisha-gallery-1.webp',
    ],
  },
  {
    pattern: /\b(paris|eiffel|louvre|seine|versailles|france)\b/i,
    images: [
      '/images/outbound-france.webp',
      '/images/outbound-france-gallery-1.webp',
      '/images/outbound-france-gallery-2.webp',
    ],
  },
  {
    pattern: /\b(rome|colosseum|venice|gondola|florence|milan|italy|vatican|amalfi|tuscany)\b/i,
    images: [
      '/images/outbound-italy.webp',
      '/images/outbound-italy-gallery-1.webp',
      '/images/outbound-italy-gallery-2.webp',
    ],
  },
  {
    pattern: /\b(zurich|lucerne|interlaken|jungfrau|titlis|zermatt|switzerland|glacier|alpine)\b/i,
    images: [
      '/images/outbound-switzerland.webp',
      '/images/outbound-switzerland-gallery-1.webp',
      '/images/outbound-switzerland-gallery-2.webp',
    ],
  },
  {
    pattern: /\b(greece|athens|santorini|mykonos|acropolis)\b/i,
    images: [
      '/images/outbound-greece.webp',
      '/images/outbound-greece-gallery-1.webp',
      '/images/outbound-greece-gallery-2.webp',
    ],
  },
  {
    pattern: /\b(singapore|sentosa|marina bay|gardens by the bay)\b/i,
    images: ['/images/outbound-singapore.webp', '/images/outbound-singapore-gallery-1.webp'],
  },
  {
    pattern: /\b(bali|ubud|seminyak|uluwatu|kintamani)\b/i,
    images: ['/images/outbound-bali.webp', '/images/outbound-bali-gallery-1.webp'],
  },
  {
    pattern: /\b(thailand|bangkok|phuket|krabi|phi phi|pattaya)\b/i,
    images: ['/images/outbound-thailand.webp', '/images/outbound-thailand-gallery-1.webp'],
  },
  {
    pattern: /\b(vietnam|hanoi|halong|ho chi minh|da nang|hoi an)\b/i,
    images: ['/images/outbound-vietnam.webp', '/images/outbound-vietnam-gallery-1.webp'],
  },
  {
    pattern: /\b(japan|tokyo|kyoto|osaka|fuji|shinkansen)\b/i,
    images: ['/images/outbound-japan.webp', '/images/outbound-japan-gallery-1.webp'],
  },
  {
    pattern: /\b(bhutan|paro|thimphu|punakha|tiger.?s nest)\b/i,
    images: ['/images/inbound-bhutan.webp', '/images/inbound-bhutan-gallery-1.webp', '/images/inbound-bhutan-gallery-2.webp'],
  },
  {
    pattern: /\b(nepal|kathmandu|pokhara|chitwan|everest)\b/i,
    images: ['/images/inbound-nepal.webp', '/images/inbound-nepal-gallery-1.webp', '/images/inbound-nepal-gallery-2.webp'],
  },
  {
    pattern: /\b(sri lanka|colombo|kandy|galle|ella|sigiriya)\b/i,
    images: ['/images/inbound-sri-lanka.webp', '/images/inbound-sri-lanka-gallery-1.webp', '/images/inbound-sri-lanka-gallery-2.webp'],
  },
  {
    pattern: /\b(kenya|masai mara|safari|nairobi|kruger|south africa|cape town)\b/i,
    images: ['/images/outbound-kenya.webp', '/images/outbound-kenya-gallery-1.webp', '/images/outbound-south-africa.webp', '/images/outbound-south-africa-gallery-1.webp'],
  },
  {
    pattern: /\b(australia|sydney|melbourne|new zealand|queenstown|usa|new york|canada|banff|iceland|norway|spain|brazil)\b/i,
    images: [
      '/images/outbound-australia.webp',
      '/images/outbound-new-zealand.webp',
      '/images/outbound-iceland.webp',
      '/images/outbound-norway.webp',
      '/images/outbound-spain.webp',
    ],
  },
];

export function findDestinationRecord(item) {
  if (!item) return null;
  const all = getAllDestinations();
  const slug = String(item.destinationSlug || '').toLowerCase().trim();
  const destName = String(item.destinationName || '').toLowerCase().trim();
  const titleName = String(item.title || '').toLowerCase().trim();
  const searchText = `${destName} ${titleName}`.trim();

  if (slug) {
    const exact = all.find((d) => d.slug === slug);
    if (exact) return exact;
  }

  for (const alias of DESTINATION_ALIASES) {
    if (alias.pattern.test(searchText)) {
      const matched = all.find((d) => d.slug === alias.slug);
      if (matched) return matched;
    }
  }

  if (searchText) {
    const partial = all.find(
      (d) =>
        searchText.includes(d.name.toLowerCase()) ||
        searchText.includes(d.slug.replace(/-/g, ' '))
    );
    if (partial) return partial;
  }

  return null;
}

/**
 * Resolves the clean cover photo for an itinerary card or hero banner,
 * healing stale default Kashmir images when the itinerary belongs elsewhere.
 */
export function resolveCoverImage(item) {
  const dest = findDestinationRecord(item);
  const rawCover = String(item?.coverImage || '').trim();
  const isStaleDefault =
    rawCover === DEFAULT_FALLBACK_COVER && dest && dest.slug !== 'kashmir';

  if (rawCover && !isStaleDefault) return rawCover;
  if (dest?.heroImage) return dest.heroImage;
  return rawCover || DEFAULT_FALLBACK_COVER;
}

/**
 * Returns destination-locked curated local photos for an itinerary.
 * Never leaks unrelated mountain/palace fallbacks when a destination exists.
 */
export function getDestinationImagePool(item) {
  const dest = findDestinationRecord(item);
  const pool = [];

  if (dest?.slug && DESTINATION_EXTRA_POOLS[dest.slug]) {
    pool.push(...DESTINATION_EXTRA_POOLS[dest.slug]);
  }
  if (dest?.gallery?.length) {
    dest.gallery.forEach((g) => {
      if (g?.src) pool.push(g.src);
    });
  }
  if (dest?.heroImage) pool.push(dest.heroImage);

  const rawCover = String(item?.coverImage || '').trim();
  const coverMismatch =
    dest && dest.slug !== 'kashmir' && rawCover === DEFAULT_FALLBACK_COVER;
  if (rawCover && !coverMismatch) {
    pool.push(rawCover);
  }

  const isWedding =
    String(item?.category || '').toLowerCase() === 'weddings' ||
    /wedding|buyout/i.test(item?.theme || '');

  if (isWedding) {
    pool.push(
      '/images/wedding-mehendi.jpg',
      '/images/wedding-haldi.jpg',
      '/images/wedding-sangeet.jpg',
      '/images/wedding-baraat-pheras.jpg',
      '/images/wedding-airport-welcome.jpg',
      '/images/wedding-palace.webp',
      '/images/wedding-beach.webp',
      '/images/wedding-mountain.webp',
      '/images/wedding-international.webp'
    );
  } else if (String(item?.category || '').toLowerCase() === 'mice' && !dest) {
    pool.push(
      '/images/outbound-dubai-gallery-1.webp',
      '/images/outbound-singapore-gallery-1.webp',
      '/images/wedding-international.webp'
    );
  }

  // Only fall back to global editorial covers if ZERO destination or cover images exist
  if (pool.length === 0) {
    pool.push('/images/intro-editorial.webp', '/images/about-hero.webp');
  }

  return [...new Set(pool.filter(Boolean))];
}

/**
 * Resolves a unique, context-matched local photo for every Day card inside an itinerary,
 * honoring explicit `day.image` when valid for the destination and avoiding leaks/duplicates.
 */
export function resolveDayImagesForItinerary(days = [], item = {}) {
  if (!Array.isArray(days) || days.length === 0) return [];
  const dest = findDestinationRecord(item);
  const basePool = getDestinationImagePool(item);
  const used = new Set();

  return days.map((day, idx) => {
    const rawExplicit =
      day?.image && typeof day.image === 'string' ? day.image.trim() : '';
    const isStaleFallbackLeak =
      rawExplicit &&
      dest &&
      dest.slug !== 'ladakh' &&
      dest.slug !== 'kashmir' &&
      dest.slug !== 'rajasthan' &&
      (GENERIC_MOUNTAIN_FALLBACKS.has(rawExplicit) || rawExplicit === DEFAULT_FALLBACK_COVER);

    if (rawExplicit && !isStaleFallbackLeak) {
      used.add(rawExplicit);
      return rawExplicit;
    }

    const slotText = Array.isArray(day?.slots)
      ? day.slots.map((s) => `${s.time || ''} ${s.activity || ''}`).join(' ')
      : '';
    const titleStr = String(day?.title || '');
    const detailStr = `${day?.summary || ''} ${slotText}`;

    const isMultiRegion = !dest || dest.slug === 'india';
    const dayCandidates = [];
    for (const rule of DAY_KEYWORD_POOLS) {
      if (rule.pattern.test(titleStr) && (isMultiRegion || basePool.some((b) => rule.images.includes(b)) || /wedding|haldi|mehendi|sangeet|baraat|pheras|welcome desk/i.test(rule.pattern.source))) {
        rule.images.forEach((img) => dayCandidates.push(img));
      }
    }
    for (const rule of DAY_KEYWORD_POOLS) {
      if (rule.pattern.test(detailStr) && (isMultiRegion || basePool.some((b) => rule.images.includes(b)) || /wedding|haldi|mehendi|sangeet|baraat|pheras|welcome desk/i.test(rule.pattern.source))) {
        rule.images.forEach((img) => dayCandidates.push(img));
      }
    }

    const mergedCandidates = [...new Set([...dayCandidates, ...basePool])];
    const freshChoice =
      mergedCandidates.find((img) => !used.has(img)) ||
      mergedCandidates[idx % mergedCandidates.length] ||
      resolveCoverImage(item);

    used.add(freshChoice);
    return freshChoice;
  });
}
