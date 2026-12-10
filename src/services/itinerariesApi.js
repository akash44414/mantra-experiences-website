import { getInitialLocalItineraries } from '../data/sampleItineraries';
import { slugifyText } from '../utils/itineraryParser';

const DEMO_OVERRIDES_KEY = 'mantra_demo_overrides_v1';
const LEGACY_LOCAL_KEY = 'mantra_itineraries_v3';
const LOCAL_AUTH_KEY = 'mantra_admin_local_auth';

let cachedMode = null; // 'php' | 'local'

function isBrowser() {
  return typeof window !== 'undefined';
}

function getConfiguredDemoAdminPassword() {
  const raw = import.meta.env.VITE_DEMO_ADMIN_PASSWORD;
  return typeof raw === 'string' && raw.trim() ? raw.trim() : '';
}

export function isDemoLoginEnabled() {
  return Boolean(getConfiguredDemoAdminPassword());
}

function emitLocalCatalogSync() {
  if (!isBrowser()) return;
  window.dispatchEvent(new Event('mantra:itineraries-changed'));
}

function readLocalOverrides() {
  const empty = { upserted: [], deletedKeys: [] };
  if (!isBrowser()) return empty;
  try {
    const raw = window.localStorage.getItem(DEMO_OVERRIDES_KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw);
    return {
      upserted: Array.isArray(parsed?.upserted) ? parsed.upserted : [],
      deletedKeys: Array.isArray(parsed?.deletedKeys) ? parsed.deletedKeys : [],
    };
  } catch {
    return empty;
  }
}

function writeLocalOverrides(overrides) {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(DEMO_OVERRIDES_KEY, JSON.stringify(overrides));
    emitLocalCatalogSync();
  } catch {
    // Seed data still works in-memory even if browser storage is restricted
  }
}

/**
 * Merges browser edits/additions/deletions on top of always-present seed demo data
 * so every visitor immediately sees public packages & shareable demo quotes without relying solely on localStorage.
 */
function readLocalItems() {
  const seeds = getInitialLocalItineraries();
  const { upserted, deletedKeys } = readLocalOverrides();
  const deletedSet = new Set(deletedKeys.map((k) => String(k)));

  const overrideById = new Map();
  const overrideBySlug = new Map();
  const customAdditions = [];

  for (const entry of upserted) {
    if (!entry || typeof entry !== 'object') continue;
    const idKey = entry.id != null ? String(entry.id) : '';
    const slugKey = String(entry.slug || '');
    const matchesSeed = seeds.some(
      (s) => (idKey && String(s.id) === idKey) || (slugKey && s.slug === slugKey)
    );
    if (matchesSeed) {
      if (idKey) overrideById.set(idKey, entry);
      if (slugKey) overrideBySlug.set(slugKey, entry);
    } else {
      customAdditions.push(entry);
    }
  }

  const mergedSeeds = [];
  for (const seed of seeds) {
    const idStr = String(seed.id);
    if (deletedSet.has(idStr) || deletedSet.has(seed.slug)) continue;
    const edited = overrideById.get(idStr) || overrideBySlug.get(seed.slug);
    mergedSeeds.push(edited ? { ...seed, ...edited } : seed);
  }

  return [...customAdditions, ...mergedSeeds];
}

export function resetDemoData() {
  if (isBrowser()) {
    try {
      window.localStorage.removeItem(DEMO_OVERRIDES_KEY);
      window.localStorage.removeItem(LEGACY_LOCAL_KEY);
    } catch {
      // Ignore storage restrictions
    }
    emitLocalCatalogSync();
  }
  return getInitialLocalItineraries();
}

async function fetchJsonSafe(url, options = {}) {
  const res = await fetch(url, {
    credentials: 'same-origin',
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new Error('NON_JSON_BACKEND');
  }
  const data = await res.json();
  return { res, data };
}

export async function getBackendStatus() {
  const demoLoginEnabled = isDemoLoginEnabled();
  if (!isBrowser()) {
    return { mode: 'local', authenticated: false, demoLoginEnabled };
  }
  try {
    const { res, data } = await fetchJsonSafe('/api/auth.php', { method: 'GET' });
    if (res.ok && data && typeof data.authenticated === 'boolean') {
      cachedMode = 'php';
      return { mode: 'php', authenticated: data.authenticated, demoLoginEnabled: true };
    }
  } catch {
    // Fallback cleanly when Vite dev/preview or Netlify static demo runs without Apache/PHP
  }
  cachedMode = 'local';
  if (!demoLoginEnabled) {
    try {
      window.localStorage.removeItem(LOCAL_AUTH_KEY);
    } catch {
      // Ignore storage restrictions
    }
    return { mode: 'local', authenticated: false, demoLoginEnabled: false };
  }
  let localAuth = false;
  try {
    localAuth = window.localStorage.getItem(LOCAL_AUTH_KEY) === '1';
  } catch {
    localAuth = false;
  }
  return { mode: 'local', authenticated: localAuth, demoLoginEnabled: true };
}

export async function adminLogin(password) {
  const status = await getBackendStatus();
  if (status.mode === 'php') {
    const { res, data } = await fetchJsonSafe('/api/auth.php', {
      method: 'POST',
      body: JSON.stringify({ password }),
    });
    if (!res.ok) throw new Error(data?.error || 'Login failed.');
    return { mode: 'php', authenticated: true, demoLoginEnabled: true };
  }

  const demoPassword = getConfiguredDemoAdminPassword();
  if (!demoPassword) {
    throw new Error(
      'Demo admin login is disabled because VITE_DEMO_ADMIN_PASSWORD is not configured.'
    );
  }
  if (password !== demoPassword) {
    throw new Error('Incorrect admin password.');
  }
  try {
    window.localStorage.setItem(LOCAL_AUTH_KEY, '1');
  } catch {
    // Ignore storage restrictions
  }
  return { mode: 'local', authenticated: true, demoLoginEnabled: true };
}

export async function adminLogout() {
  const mode = cachedMode || (await getBackendStatus()).mode;
  if (mode === 'php') {
    await fetchJsonSafe('/api/auth.php', { method: 'DELETE' }).catch(() => {});
  } else if (isBrowser()) {
    try {
      window.localStorage.removeItem(LOCAL_AUTH_KEY);
    } catch {
      // Ignore storage restrictions
    }
  }
}

export async function fetchPublicItineraries(filters = {}) {
  const params = new URLSearchParams();
  if (filters.category) params.set('category', filters.category);
  if (filters.destinationSlug) params.set('destination_slug', filters.destinationSlug);
  const query = params.toString() ? `?${params.toString()}` : '';

  try {
    const { res, data } = await fetchJsonSafe(`/api/itineraries.php${query}`);
    if (res.ok && Array.isArray(data?.items)) {
      cachedMode = 'php';
      return { items: data.items, mode: 'php' };
    }
  } catch {
    // Demo fallback when PHP backend is unavailable
  }

  cachedMode = 'local';
  let items = readLocalItems().filter((i) => i.visibility === 'public' && i.isPublished !== false);
  if (filters.category) {
    items = items.filter((i) => i.category === filters.category);
  }
  if (filters.destinationSlug) {
    items = items.filter((i) => i.destinationSlug === filters.destinationSlug);
  }
  return { items, mode: 'local' };
}

export async function fetchAllAdminItineraries() {
  const status = await getBackendStatus();
  if (status.mode === 'php') {
    const { res, data } = await fetchJsonSafe('/api/itineraries.php?scope=admin');
    if (!res.ok) {
      throw new Error(data?.error || 'Unable to load itineraries from MySQL.');
    }
    return { items: data.items || [], mode: 'php' };
  }

  return { items: readLocalItems(), mode: 'local' };
}

export async function fetchItineraryBySlug(slug) {
  try {
    const { res, data } = await fetchJsonSafe(
      `/api/itineraries.php?slug=${encodeURIComponent(slug)}`
    );
    if (res.ok && data?.item) {
      cachedMode = 'php';
      return { item: data.item, mode: 'php' };
    }
    if (res.status === 404) {
      return { item: null, mode: 'php' };
    }
  } catch {
    // Fallback to demo data
  }

  cachedMode = 'local';
  const items = readLocalItems();
  const item = items.find((i) => i.slug === slug && i.isPublished !== false) || null;
  return { item, mode: 'local' };
}

export async function saveItinerary(payload) {
  const status = await getBackendStatus();
  if (status.mode === 'php') {
    const method = payload.id ? 'PUT' : 'POST';
    const { res, data } = await fetchJsonSafe('/api/itineraries.php', {
      method,
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      throw new Error(data?.error || 'Could not save itinerary to server.');
    }
    return { item: data.item, mode: 'php' };
  }

  const allItems = readLocalItems();
  const overrides = readLocalOverrides();
  const now = new Date().toISOString();

  if (payload.id) {
    const existing = allItems.find((i) => i.id === payload.id);
    const updated = {
      ...(existing || {}),
      ...payload,
      updatedAt: now,
    };
    const nextUpserted = overrides.upserted.filter((i) => i.id !== payload.id);
    nextUpserted.unshift(updated);
    const deletedKeys = overrides.deletedKeys.filter(
      (k) => String(k) !== String(payload.id) && k !== updated.slug
    );
    writeLocalOverrides({ upserted: nextUpserted, deletedKeys });
    return { item: updated, mode: 'local' };
  }

  let candidate = slugifyText(payload.slug || payload.title || payload.destinationName);
  if (!candidate) candidate = `itinerary-${Date.now()}`;
  let suffix = 2;
  while (allItems.some((i) => i.slug === candidate)) {
    candidate = `${slugifyText(payload.slug || payload.title)}-${suffix}`;
    suffix++;
  }

  const nextId = allItems.reduce((max, i) => Math.max(max, Number(i.id) || 0), 100) + 1;
  const created = {
    ...payload,
    id: nextId,
    slug: candidate,
    createdAt: now,
    updatedAt: now,
  };
  writeLocalOverrides({
    upserted: [created, ...overrides.upserted],
    deletedKeys: overrides.deletedKeys,
  });
  return { item: created, mode: 'local' };
}

export async function deleteItinerary(id) {
  const status = await getBackendStatus();
  if (status.mode === 'php') {
    const { res, data } = await fetchJsonSafe(`/api/itineraries.php?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    if (!res.ok) throw new Error(data?.error || 'Delete failed.');
    return true;
  }

  const seeds = getInitialLocalItineraries();
  const seedMatch = seeds.find((s) => s.id === id);
  const overrides = readLocalOverrides();
  const nextUpserted = overrides.upserted.filter((i) => i.id !== id);
  const nextDeleted = seedMatch
    ? [...new Set([...overrides.deletedKeys, String(id), seedMatch.slug])]
    : overrides.deletedKeys;

  writeLocalOverrides({ upserted: nextUpserted, deletedKeys: nextDeleted });
  return true;
}
