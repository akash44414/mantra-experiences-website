const WEDDING_KEYWORD_RE =
  /\b(wedding|weddings|destination wedding|sangeet|mehendi|haldi|pheras|baraat|palace buyout|wedding buyout|matrimony)\b/i;

/**
 * Determine whether a public itinerary belongs to Destination Weddings,
 * either via explicit category === 'weddings' or wedding-specific themes/titles.
 */
export function isWeddingItinerary(item) {
  if (!item || typeof item !== 'object') return false;
  if (String(item.category || '').toLowerCase() === 'weddings') return true;
  const hay = `${item.theme || ''} ${item.title || ''} ${item.summary || ''}`;
  return WEDDING_KEYWORD_RE.test(hay);
}

/**
 * Subscribe to cross-tab localStorage updates and window focus/visibility events
 * so preview/browser tabs immediately reflect Admin Portal saves without reload.
 */
export function subscribeItinerarySync(onSync) {
  if (typeof window === 'undefined') return () => {};
  const handleStorage = (e) => {
    if (!e || !e.key || e.key === 'mantra_demo_overrides_v1' || e.key === 'mantra_itineraries_v3') {
      onSync();
    }
  };
  const handleVisibility = () => {
    if (document.visibilityState === 'visible') {
      onSync();
    }
  };
  window.addEventListener('storage', handleStorage);
  window.addEventListener('focus', onSync);
  window.addEventListener('mantra:itineraries-changed', onSync);
  document.addEventListener('visibilitychange', handleVisibility);
  return () => {
    window.removeEventListener('storage', handleStorage);
    window.removeEventListener('focus', onSync);
    window.removeEventListener('mantra:itineraries-changed', onSync);
    document.removeEventListener('visibilitychange', handleVisibility);
  };
}
