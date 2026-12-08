import { getInitialLocalItineraries } from '../data/sampleItineraries';
import { slugifyText } from '../utils/itineraryParser';

const LOCAL_STORAGE_KEY = 'mantra_itineraries_v3';
const LOCAL_AUTH_KEY = 'mantra_admin_local_auth';
export const LOCAL_PREVIEW_ADMIN_PASSWORD = 'MantraAdmin@2026';

let cachedMode = null; // 'php' | 'local'

function isBrowser() {
  return typeof window !== 'undefined';
}

function readLocalItems() {
  if (!isBrowser()) return getInitialLocalItineraries();
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) {
      const seed = getInitialLocalItineraries();
      window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(seed));
      return seed;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : getInitialLocalItineraries();
  } catch {
    return getInitialLocalItineraries();
  }
}

function writeLocalItems(items) {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors in private mode
  }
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
  if (!isBrowser()) return { mode: 'local', authenticated: false };
  try {
    const { res, data } = await fetchJsonSafe('/api/auth.php', { method: 'GET' });
    if (res.ok && data && typeof data.authenticated === 'boolean') {
      cachedMode = 'php';
      return { mode: 'php', authenticated: data.authenticated };
    }
  } catch {
    // Fallback cleanly when Vite dev/preview runs without Apache/PHP
  }
  cachedMode = 'local';
  const localAuth = window.localStorage.getItem(LOCAL_AUTH_KEY) === '1';
  return { mode: 'local', authenticated: localAuth };
}

export async function adminLogin(password) {
  const status = await getBackendStatus();
  if (status.mode === 'php') {
    const { res, data } = await fetchJsonSafe('/api/auth.php', {
      method: 'POST',
      body: JSON.stringify({ password }),
    });
    if (!res.ok) throw new Error(data?.error || 'Login failed.');
    return { mode: 'php', authenticated: true };
  }

  if (password !== LOCAL_PREVIEW_ADMIN_PASSWORD) {
    throw new Error(`Incorrect password. (Local preview password: ${LOCAL_PREVIEW_ADMIN_PASSWORD})`);
  }
  window.localStorage.setItem(LOCAL_AUTH_KEY, '1');
  return { mode: 'local', authenticated: true };
}

export async function adminLogout() {
  const mode = cachedMode || (await getBackendStatus()).mode;
  if (mode === 'php') {
    await fetchJsonSafe('/api/auth.php', { method: 'DELETE' }).catch(() => {});
  } else if (isBrowser()) {
    window.localStorage.removeItem(LOCAL_AUTH_KEY);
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
    // Local preview fallback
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
    // Fallback to local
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

  const items = readLocalItems();
  const now = new Date().toISOString();

  if (payload.id) {
    const idx = items.findIndex((i) => i.id === payload.id);
    const updated = {
      ...items[idx],
      ...payload,
      updatedAt: now,
    };
    if (idx >= 0) items[idx] = updated;
    else items.unshift(updated);
    writeLocalItems(items);
    return { item: updated, mode: 'local' };
  }

  let candidate = slugifyText(payload.slug || payload.title || payload.destinationName);
  if (!candidate) candidate = `itinerary-${Date.now()}`;
  let suffix = 2;
  while (items.some((i) => i.slug === candidate)) {
    candidate = `${slugifyText(payload.slug || payload.title)}-${suffix}`;
    suffix++;
  }

  const nextId = items.reduce((max, i) => Math.max(max, Number(i.id) || 0), 0) + 1;
  const created = {
    ...payload,
    id: nextId,
    slug: candidate,
    createdAt: now,
    updatedAt: now,
  };
  items.unshift(created);
  writeLocalItems(items);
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

  const items = readLocalItems().filter((i) => i.id !== id);
  writeLocalItems(items);
  return true;
}
