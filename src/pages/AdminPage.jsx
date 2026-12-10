import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Copy,
  Edit3,
  ExternalLink,
  Eye,
  GripVertical,
  Lock,
  LogOut,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
  UploadCloud,
} from 'lucide-react';
import PageMeta from '../components/common/PageMeta';
import SafeImage from '../components/common/SafeImage';
import { getAllDestinations } from '../data/destinationsIndex';
import { RAW_SAMPLE_TEMPLATES } from '../data/sampleItineraries';
import { SPECIAL_PACKAGES, detectSpecialCategoriesFromFields } from '../data/specialPackagesData';
import { parseRawItineraryText, slugifyText } from '../utils/itineraryParser';
import { findDestinationRecord, getDestinationImagePool, resolveDayImagesForItinerary } from '../utils/dayImageMatcher';
import {
  adminLogin,
  adminLogout,
  deleteItinerary,
  fetchAllAdminItineraries,
  getBackendStatus,
  resetDemoData,
  saveItinerary,
} from '../services/itinerariesApi';
import './ItineraryPages.css';

const EMPTY_ITINERARY = {
  id: null,
  slug: '',
  title: '',
  destinationName: '',
  destinationSlug: '',
  category: 'domestic',
  theme: '',
  specialCategories: [],
  nights: 3,
  daysCount: 4,
  travelDates: '',
  guestsSummary: '',
  roomsSummary: '',
  mealPlan: '',
  hotelCategory: '',
  coverImage: '/images/domestic-kashmir.webp',
  visibility: 'public',
  priceMode: 'exact',
  priceDisplay: '',
  summary: '',
  pricingTiers: [],
  supplements: [],
  hotels: [],
  days: [{ dayNumber: 1, dateLabel: '', weekday: '', title: '', summary: '', meals: '', slots: [] }],
  inclusions: [],
  exclusions: [],
  flights: [],
  cancellationPolicy: [],
  paymentTerms: '',
  termsNotes: [],
  rawText: '',
  isPublished: true,
};

function linesToArray(text) {
  return String(text || '')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
}

function arrayToLines(arr) {
  return Array.isArray(arr) ? arr.join('\n') : '';
}

function deriveAutoSections(item) {
  if (!item) {
    return {
      guestRooms: false,
      pricingTiers: false,
      hotels: true,
      flights: false,
      policies: false,
    };
  }
  return {
    guestRooms: Boolean(item.guestsSummary || item.roomsSummary || item.mealPlan || item.hotelCategory),
    pricingTiers: Boolean(
      item.priceMode === 'tiers' || (item.pricingTiers && item.pricingTiers.length > 0) || (item.supplements && item.supplements.length > 0)
    ),
    hotels: Boolean(item.hotels && item.hotels.length > 0),
    flights: Boolean(item.flights && item.flights.length > 0),
    policies: Boolean(
      item.paymentTerms || (item.cancellationPolicy && item.cancellationPolicy.length > 0) || (item.termsNotes && item.termsNotes.length > 0)
    ),
  };
}

export default function AdminPage() {
  const allDestinations = useMemo(() => getAllDestinations(), []);
  const coverImageOptions = useMemo(() => {
    const seen = new Set();
    const list = [
      { label: 'Wedding — Royal Palace Buyout', value: '/images/wedding-palace.webp' },
      { label: 'Wedding — Coastal Beachfront', value: '/images/wedding-beach.webp' },
      { label: 'Wedding — Himalayan Sanctuary', value: '/images/wedding-mountain.webp' },
      { label: 'Wedding — Airport Welcome Desk', value: '/images/wedding-airport-welcome.jpg' },
      { label: 'Wedding — Mehendi Afternoon', value: '/images/wedding-mehendi.jpg' },
      { label: 'Wedding — Courtyard Haldi', value: '/images/wedding-haldi.jpg' },
      { label: 'Wedding — Twilight Sangeet', value: '/images/wedding-sangeet.jpg' },
      { label: 'Wedding — Baraat & Pheras', value: '/images/wedding-baraat-pheras.jpg' },
    ];
    list.forEach((opt) => seen.add(opt.value));
    for (const d of allDestinations) {
      if (d.heroImage && !seen.has(d.heroImage)) {
        seen.add(d.heroImage);
        list.push({ label: `${d.name} (${d.category})`, value: d.heroImage });
      }
    }
    return list;
  }, [allDestinations]);

  const [authState, setAuthState] = useState({
    loading: true,
    authenticated: false,
    mode: 'local',
    demoLoginEnabled: false,
  });
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [items, setItems] = useState([]);
  const [listFilter, setListFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const [editing, setEditing] = useState(null);
  const [rawPaste, setRawPaste] = useState('');
  const [openSections, setOpenSections] = useState(() => deriveAutoSections(null));
  const [saving, setSaving] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [isDropActive, setIsDropActive] = useState(false);
  const [dragDayIdx, setDragDayIdx] = useState(null);
  const [dragOverDayIdx, setDragOverDayIdx] = useState(null);
  const fileInputRef = useRef(null);

  const loadAdminItems = async () => {
    try {
      const { items: fetched, mode } = await fetchAllAdminItineraries();
      setItems(fetched);
      setAuthState((prev) => ({ ...prev, mode }));
    } catch (err) {
      setErrorMessage(err.message || 'Could not load itineraries.');
    }
  };

  useEffect(() => {
    getBackendStatus().then((st) => {
      setAuthState({
        loading: false,
        authenticated: st.authenticated,
        mode: st.mode,
        demoLoginEnabled: Boolean(st.demoLoginEnabled),
      });
      if (st.authenticated) {
        loadAdminItems();
      }
    });
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    try {
      const res = await adminLogin(password);
      setAuthState({
        loading: false,
        authenticated: true,
        mode: res.mode,
        demoLoginEnabled: Boolean(res.demoLoginEnabled),
      });
      setPassword('');
      await loadAdminItems();
    } catch (err) {
      setLoginError(err.message || 'Login failed.');
    }
  };

  const handleLogout = async () => {
    await adminLogout();
    setAuthState((prev) => ({ ...prev, authenticated: false }));
    setEditing(null);
  };

  const applyRawTextAndParse = (textInput, sourceLabel = 'text') => {
    const cleaned = String(textInput || '').trim();
    if (!cleaned) return;
    setRawPaste(cleaned);
    const parsed = parseRawItineraryText(cleaned);
    setEditing((prev) => ({
      ...(prev || EMPTY_ITINERARY),
      ...parsed,
      id: prev?.id || null,
    }));
    setOpenSections(deriveAutoSections(parsed));
    setStatusMessage(
      `Imported from ${sourceLabel}: parsed ${parsed.days.length} days, ${parsed.hotels.length} hotel entries, ${parsed.pricingTiers.length} pricing options, ${parsed.inclusions.length} inclusions, and ${parsed.exclusions.length} exclusions.`
    );
    setErrorMessage('');
  };

  const handleParseRawText = () => {
    applyRawTextAndParse(rawPaste, 'pasted text');
  };

  const handleImportedFile = async (file) => {
    if (!file) return;
    setErrorMessage('');
    setStatusMessage(`Reading "${file.name}"...`);
    try {
      const { extractItineraryFromFile } = await import('../utils/fileTextExtractor');
      const extracted = await extractItineraryFromFile(file);
      if (extracted.kind === 'json' && extracted.data) {
        setEditing((prev) => ({ ...(prev || EMPTY_ITINERARY), ...extracted.data, id: prev?.id || null }));
        setOpenSections(deriveAutoSections(extracted.data));
        setStatusMessage(`Loaded JSON itinerary from "${file.name}". Review below and click Publish.`);
        return;
      }
      applyRawTextAndParse(extracted.text, file.name);
    } catch (err) {
      setStatusMessage('');
      setErrorMessage(
        err?.message ||
          `Could not extract text from "${file.name}". Try saving as .docx, .pdf, or .txt, or copy-paste the text directly.`
      );
    }
  };

  const handleImporterDrop = async (e) => {
    e.preventDefault();
    setIsDropActive(false);
    const files = e.dataTransfer?.files;
    if (files && files.length > 0) {
      await handleImportedFile(files[0]);
      return;
    }
    const droppedText = e.dataTransfer?.getData('text/plain');
    if (droppedText && droppedText.trim()) {
      applyRawTextAndParse(droppedText, 'dragged text');
    }
  };

  const reorderDays = (fromIdx, toIdx) => {
    if (fromIdx === null || toIdx === null || fromIdx === toIdx) return;
    setEditing((prev) => {
      if (!prev?.days?.length) return prev;
      const list = [...prev.days];
      const [moved] = list.splice(fromIdx, 1);
      list.splice(toIdx, 0, moved);
      const renumbered = list.map((d, idx) => ({ ...d, dayNumber: idx + 1 }));
      return { ...prev, days: renumbered, daysCount: renumbered.length };
    });
  };

  const handleSave = async (publishFlag) => {
    if (!editing) return;
    setErrorMessage('');
    setStatusMessage('');

    if (!editing.title.trim() || !editing.destinationName.trim()) {
      setErrorMessage('Title and Destination Name are required.');
      return;
    }

    setSaving(true);
    try {
      const payload = {
        ...editing,
        slug: editing.slug ? slugifyText(editing.slug) : slugifyText(editing.title),
        specialCategories: Array.isArray(editing.specialCategories) ? editing.specialCategories : [],
        specialCategoriesManual: true,
        isPublished: publishFlag,
      };
      const { item } = await saveItinerary(payload);
      await loadAdminItems();
      setEditing(null);
      setRawPaste('');
      setStatusMessage(
        `${publishFlag ? 'Published' : 'Saved draft'}: "${item.title}" (${item.visibility === 'private' ? `/quote/${item.slug}/` : `/packages/${item.slug}/`})`
      );
    } catch (err) {
      setErrorMessage(err.message || 'Failed to save itinerary.');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleVisibility = async (item) => {
    try {
      const nextVis = item.visibility === 'public' ? 'private' : 'public';
      await saveItinerary({ ...item, visibility: nextVis });
      await loadAdminItems();
      setStatusMessage(`Updated "${item.title}" to ${nextVis.toUpperCase()}.`);
    } catch (err) {
      setErrorMessage(err.message || 'Could not update visibility.');
    }
  };

  const handleDelete = async (item) => {
    if (!window.confirm(`Delete "${item.title}" permanently?`)) return;
    try {
      await deleteItinerary(item.id);
      await loadAdminItems();
      setStatusMessage(`Deleted "${item.title}".`);
    } catch (err) {
      setErrorMessage(err.message || 'Could not delete item.');
    }
  };

  const handleCopyShareUrl = (item) => {
    const rel = item.visibility === 'private' ? `/quote/${item.slug}/` : `/packages/${item.slug}/`;
    const full = `${window.location.origin}${rel}`;
    navigator.clipboard?.writeText(full).catch(() => {});
    setCopiedId(item.id || item.slug);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      if (listFilter === 'public' && item.visibility !== 'public') return false;
      if (listFilter === 'private' && item.visibility !== 'private') return false;
      if (listFilter === 'draft' && item.isPublished) return false;
      if (!q) return true;
      return `${item.title} ${item.destinationName} ${item.theme}`.toLowerCase().includes(q);
    });
  }, [items, listFilter, searchQuery]);

  return (
    <>
      <PageMeta title="Admin Portal — Itinerary & Quote Manager" noIndex />

      <section className="contact-hero-plain">
        <div className="container">
          <span className="eyebrow">Mantra Experiences LLP · Internal System</span>
          <h1 className="display-title">Itinerary Upload &amp; Quote Manager</h1>
          <p className="lead-copy">
            Paste Word or WhatsApp tour quotations, auto-parse schedules, publish public packages, or generate private shareable client quote links.
          </p>
        </div>
      </section>

      <section className="section section--ivory">
        <div className="container">
          {authState.mode === 'local' ? (
            <div className="admin-mode-banner" role="status" aria-live="polite">
              <div>
                <span className="admin-mode-badge">Demo Mode</span>{' '}
                <span style={{ marginLeft: '0.5rem' }}>
                  Demo mode: data sirf is browser mein save hota hai.
                </span>
              </div>
              {authState.authenticated && (
                <button type="button" className="btn btn--outline-light btn--sm" onClick={handleLogout}>
                  <LogOut size={14} /> Log Out
                </button>
              )}
            </div>
          ) : authState.authenticated ? (
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1.25rem' }}>
              <button type="button" className="btn btn--outline btn--sm" onClick={handleLogout}>
                <LogOut size={14} /> Log Out
              </button>
            </div>
          ) : null}

          {authState.loading ? (
            <p className="lead-copy">Checking portal status...</p>
          ) : !authState.authenticated ? (
            <form className="admin-login-box" onSubmit={handleLogin}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                <Lock size={18} />
                <h2 style={{ fontSize: '1.65rem' }}>Team Sign In</h2>
              </div>
              <p style={{ color: 'var(--color-muted)', fontSize: '0.92rem', marginBottom: '1.25rem' }}>
                Enter your Mantra Admin Password to manage public packages and private client quotations.
              </p>

              {authState.mode === 'local' && !authState.demoLoginEnabled ? (
                <p
                  style={{
                    fontSize: '0.88rem',
                    background: '#fff3e6',
                    border: '1px solid rgba(242, 139, 24, 0.45)',
                    color: '#7c3f00',
                    padding: '0.75rem 0.9rem',
                    marginBottom: '1rem',
                  }}
                >
                  Admin login is disabled in demo mode because <code>VITE_DEMO_ADMIN_PASSWORD</code> is not set. Set it in your environment variables (e.g. Netlify Site Settings) to enable demo editing.
                </p>
              ) : null}

              <div className="admin-field" style={{ marginBottom: '1rem' }}>
                <label htmlFor="admin-password">Admin Password</label>
                <input
                  id="admin-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  required
                  disabled={authState.mode === 'local' && !authState.demoLoginEnabled}
                  style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--color-border-strong)' }}
                />
              </div>

              {loginError && (
                <p style={{ color: '#b43d3d', fontSize: '0.88rem', marginBottom: '1rem' }}>{loginError}</p>
              )}

              <button
                type="submit"
                className="btn btn--primary"
                style={{ width: '100%' }}
                disabled={authState.mode === 'local' && !authState.demoLoginEnabled}
              >
                Access Itinerary Portal
              </button>
            </form>
          ) : editing ? (
            <div className="admin-editor-panel">
              <div className="admin-topbar">
                <div>
                  <span className="eyebrow">{editing.id ? 'Edit Itinerary' : 'New Itinerary'}</span>
                  <h2 style={{ fontSize: '1.85rem', marginTop: '0.25rem' }}>
                    {editing.title || 'Import or Create Itinerary'}
                  </h2>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
                  <button
                    type="button"
                    className="btn btn--primary btn--sm"
                    disabled={saving}
                    onClick={() => handleSave(true)}
                  >
                    {saving ? 'Saving...' : 'Save & Publish Live'}
                  </button>
                  <button
                    type="button"
                    className="btn btn--outline btn--sm"
                    disabled={saving}
                    onClick={() => handleSave(false)}
                  >
                    Save Draft
                  </button>
                  <button
                    type="button"
                    className="btn btn--outline btn--sm"
                    onClick={() => {
                      setEditing(null);
                      setStatusMessage('');
                      setErrorMessage('');
                    }}
                  >
                    ← Back to All Itineraries
                  </button>
                </div>
              </div>

              {/* Drag & Drop + Copy-Paste Smart Importer */}
              <div
                className={`admin-importer-box ${isDropActive ? 'is-dragover' : ''}`}
                onDragOver={(e) => {
                  e.preventDefault();
                  if (!isDropActive) setIsDropActive(true);
                }}
                onDragLeave={() => setIsDropActive(false)}
                onDrop={handleImporterDrop}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.75rem', marginBottom: '0.75rem' }}>
                  <div>
                    <strong style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--color-navy)' }}>
                      <Sparkles size={16} /> Magic Itinerary Importer (Drag &amp; Drop or Paste Text)
                    </strong>
                    <p style={{ fontSize: '0.86rem', color: 'var(--color-muted)', marginTop: '0.2rem' }}>
                      Drag &amp; drop <strong>any document</strong> (<code>.pdf</code>, <code>.docx</code>, <code>.xlsx</code>, <code>.csv</code>, <code>.rtf</code>, <code>.txt</code>, <code>.html</code>, <code>.json</code>), drag text, or paste below.
                    </p>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,.docx,.doc,.xlsx,.xls,.csv,.rtf,.txt,.md,.html,.htm,.json,.text"
                      style={{ display: 'none' }}
                      onChange={(e) => {
                        if (e.target.files?.[0]) handleImportedFile(e.target.files[0]);
                        e.target.value = '';
                      }}
                    />
                    <button
                      type="button"
                      className="btn btn--primary btn--sm"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <UploadCloud size={14} /> Browse File
                    </button>
                    <button
                      type="button"
                      className="btn btn--outline btn--sm"
                      onClick={() => setRawPaste(RAW_SAMPLE_TEMPLATES.kerala)}
                    >
                      Load Kerala Sample
                    </button>
                    <button
                      type="button"
                      className="btn btn--outline btn--sm"
                      onClick={() => setRawPaste(RAW_SAMPLE_TEMPLATES.southKorea)}
                    >
                      Load South Korea Sample
                    </button>
                    <button
                      type="button"
                      className="btn btn--outline btn--sm"
                      onClick={() => setRawPaste(RAW_SAMPLE_TEMPLATES.pattaya)}
                    >
                      Load Pattaya Sample
                    </button>
                  </div>
                </div>

                <div className="admin-drop-hint">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                    <UploadCloud size={16} />
                    {isDropActive
                      ? 'Release to drop & auto-parse itinerary...'
                      : 'Drop your itinerary file or dragged text anywhere inside this box to auto-fill instantly.'}
                  </span>
                </div>

                <textarea
                  rows={7}
                  value={rawPaste}
                  onChange={(e) => setRawPaste(e.target.value)}
                  placeholder="Paste full Word / email / WhatsApp itinerary quotation here..."
                />

                <div style={{ marginTop: '0.85rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                  <button type="button" className="btn btn--navy btn--sm" onClick={handleParseRawText}>
                    Auto-Parse Into Form ↓
                  </button>
                  {rawPaste && (
                    <button
                      type="button"
                      className="btn btn--outline btn--sm"
                      onClick={() => setRawPaste('')}
                    >
                      Clear Paste Box
                    </button>
                  )}
                </div>
              </div>

              {statusMessage && (
                <p style={{ background: '#eaf7f0', color: '#15533f', padding: '0.75rem 1rem', marginBottom: '1.25rem', fontSize: '0.9rem' }}>
                  {statusMessage}
                </p>
              )}
              {errorMessage && (
                <p style={{ background: '#fdeeee', color: '#9f2a2a', padding: '0.75rem 1rem', marginBottom: '1.25rem', fontSize: '0.9rem' }}>
                  {errorMessage}
                </p>
              )}

              {/* Adaptive Section Toggles (auto-expands sections found in uploaded itinerary) */}
              <div className="admin-adaptive-bar">
                <div>
                  <strong style={{ fontSize: '0.84rem', color: 'var(--color-navy)', display: 'block' }}>
                    Adaptive Form Sections
                  </strong>
                  <span style={{ fontSize: '0.78rem', color: 'var(--color-muted)' }}>
                    Sections detected in your document open automatically — click any pill to show or hide blocks.
                  </span>
                </div>
                <div className="admin-adaptive-pills">
                  {[
                    { key: 'guestRooms', label: 'Guests, Rooms & Meals' },
                    { key: 'pricingTiers', label: `Pricing Tiers (${editing.pricingTiers?.length || 0})` },
                    { key: 'hotels', label: `Hotels (${editing.hotels?.length || 0})` },
                    { key: 'flights', label: `Flights & Supplements (${(editing.flights?.length || 0) + (editing.supplements?.length || 0)})` },
                    { key: 'policies', label: 'Payment, Cancellation & Terms' },
                  ].map((sec) => (
                    <button
                      key={sec.key}
                      type="button"
                      className={`admin-section-pill ${openSections[sec.key] ? 'is-open' : ''}`}
                      onClick={() =>
                        setOpenSections((prev) => ({ ...prev, [sec.key]: !prev[sec.key] }))
                      }
                    >
                      {openSections[sec.key] ? '✓ ' : '+ '}
                      {sec.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Structured Fields */}
              <div className="admin-form-grid">
                <div className="admin-field admin-field--full">
                  <label>Package / Quote Title *</label>
                  <input
                    type="text"
                    value={editing.title}
                    onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                    placeholder="e.g., Kerala — 6 Nights / 7 Days Friends Travel"
                  />
                </div>

                <div className="admin-field">
                  <label>Destination Name *</label>
                  <input
                    type="text"
                    value={editing.destinationName}
                    onChange={(e) => {
                      const nextName = e.target.value;
                      const match = findDestinationRecord({
                        destinationName: nextName,
                        destinationSlug: editing.destinationSlug,
                        title: editing.title,
                      });
                      const shouldSwapCover =
                        !editing.coverImage ||
                        editing.coverImage === EMPTY_ITINERARY.coverImage;
                      setEditing({
                        ...editing,
                        destinationName: nextName,
                        ...(match && !editing.destinationSlug ? { destinationSlug: match.slug } : {}),
                        ...(match && shouldSwapCover ? { coverImage: match.heroImage } : {}),
                      });
                    }}
                    placeholder="e.g., Kerala, South Korea, Pattaya"
                  />
                </div>

                <div className="admin-field">
                  <label>URL Slug (auto-generated if blank)</label>
                  <input
                    type="text"
                    value={editing.slug}
                    onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                    placeholder="e.g., kerala-6-nights-friends-travel"
                  />
                </div>

                <div className="admin-field">
                  <label>Category</label>
                  <select
                    value={editing.category}
                    onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                  >
                    <option value="domestic">Domestic India</option>
                    <option value="outbound">International (Outbound)</option>
                    <option value="inbound">Inbound South Asia</option>
                    <option value="mice">Meetings &amp; Incentive (MICE)</option>
                    <option value="weddings">Destination Wedding (Syncs to /destination-weddings/)</option>
                  </select>
                </div>

                <div className="admin-field">
                  <label>Link to Destination Guide (Optional)</label>
                  <select
                    value={editing.destinationSlug}
                    onChange={(e) => {
                      const nextSlug = e.target.value;
                      const picked = allDestinations.find((d) => d.slug === nextSlug);
                      const shouldSwapCover =
                        !editing.coverImage ||
                        editing.coverImage === EMPTY_ITINERARY.coverImage;
                      setEditing({
                        ...editing,
                        destinationSlug: nextSlug,
                        ...(picked && shouldSwapCover ? { coverImage: picked.heroImage } : {}),
                      });
                    }}
                  >
                    <option value="">-- Optional destination page --</option>
                    {allDestinations.map((d) => (
                      <option key={`${d.category}-${d.slug}`} value={d.slug}>
                        {d.name} ({d.category})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="admin-field">
                  <label>Visibility Mode</label>
                  <select
                    value={editing.visibility}
                    onChange={(e) => setEditing({ ...editing, visibility: e.target.value })}
                  >
                    <option value="public">Public Package (Listed on /packages/ &amp; Destination Page)</option>
                    <option value="private">Private Client Quote (Only via /quote/ link)</option>
                  </select>
                </div>

                <div className="admin-field">
                  <label>Price Display Mode</label>
                  <select
                    value={editing.priceMode}
                    onChange={(e) => setEditing({ ...editing, priceMode: e.target.value })}
                  >
                    <option value="exact">Show Exact Package Price</option>
                    <option value="tiers">Show Group Size Tiers Table (e.g. 20 / 25 / 30 PAX)</option>
                    <option value="request">Show &quot;Price on Request&quot;</option>
                  </select>
                </div>

                <div className="admin-field">
                  <label>Headline Price Text</label>
                  <input
                    type="text"
                    value={editing.priceDisplay}
                    onChange={(e) => setEditing({ ...editing, priceDisplay: e.target.value })}
                    placeholder="e.g., INR 56,500 per person"
                  />
                </div>

                <div className="admin-field">
                  <label>Theme / Special Collection</label>
                  <input
                    type="text"
                    list="special-package-themes"
                    value={editing.theme}
                    onChange={(e) => setEditing({ ...editing, theme: e.target.value })}
                    placeholder="e.g., Senior Citizen Packages, Honeymoon, Friends Travel"
                  />
                  <datalist id="special-package-themes">
                    {SPECIAL_PACKAGES.map((sp) => (
                      <option key={sp.id} value={sp.title} />
                    ))}
                    <option value="Group Tour" />
                    <option value="Incentive Travel" />
                    <option value="Bespoke Leisure" />
                  </datalist>
                </div>

                <div className="admin-field admin-field--full">
                  <label>
                    Show Under Special Packages Categories (Auto-Detected — Click to Toggle)
                  </label>
                  <div className="admin-adaptive-pills">
                    {SPECIAL_PACKAGES.map((sp) => {
                      const activeList = Array.isArray(editing.specialCategories)
                        ? editing.specialCategories
                        : [];
                      const isSelected = activeList.includes(sp.id);
                      return (
                        <button
                          key={sp.id}
                          type="button"
                          className={`admin-section-pill ${isSelected ? 'is-open' : ''}`}
                          onClick={() => {
                            const next = isSelected
                              ? activeList.filter((id) => id !== sp.id)
                              : [...activeList, sp.id];
                            setEditing({
                              ...editing,
                              specialCategories: next,
                              specialCategoriesManual: true,
                            });
                          }}
                        >
                          {isSelected ? '✓ ' : '+ '}
                          {sp.title}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="admin-field">
                  <label>Nights</label>
                  <input
                    type="number"
                    min={0}
                    value={editing.nights}
                    onChange={(e) => setEditing({ ...editing, nights: Number(e.target.value) })}
                  />
                </div>

                <div className="admin-field">
                  <label>Days</label>
                  <input
                    type="number"
                    min={1}
                    value={editing.daysCount}
                    onChange={(e) => setEditing({ ...editing, daysCount: Number(e.target.value) })}
                  />
                </div>

                <div className="admin-field">
                  <label>Travel Dates / Season</label>
                  <input
                    type="text"
                    value={editing.travelDates}
                    onChange={(e) => setEditing({ ...editing, travelDates: e.target.value })}
                    placeholder="e.g., 17th May’26 – 23rd May’26 or March ~ April 2026"
                  />
                </div>

                <div className="admin-field">
                  <label>Cover Photo (Local WebP Library)</label>
                  <select
                    value={editing.coverImage}
                    onChange={(e) => setEditing({ ...editing, coverImage: e.target.value })}
                  >
                    {coverImageOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                {openSections.guestRooms && (
                  <>
                    <div className="admin-field">
                      <label>Guests Summary</label>
                      <input
                        type="text"
                        value={editing.guestsSummary}
                        onChange={(e) => setEditing({ ...editing, guestsSummary: e.target.value })}
                        placeholder="e.g., 06 Adults + 06 Children"
                      />
                    </div>

                    <div className="admin-field">
                      <label>Rooms Summary</label>
                      <input
                        type="text"
                        value={editing.roomsSummary}
                        onChange={(e) => setEditing({ ...editing, roomsSummary: e.target.value })}
                        placeholder="e.g., 03 Double rooms + 03 Extra beds"
                      />
                    </div>

                    <div className="admin-field">
                      <label>Meal Plan</label>
                      <input
                        type="text"
                        value={editing.mealPlan}
                        onChange={(e) => setEditing({ ...editing, mealPlan: e.target.value })}
                        placeholder="e.g., Breakfast / Indian Buffet Meals"
                      />
                    </div>

                    <div className="admin-field">
                      <label>Hotel Category</label>
                      <input
                        type="text"
                        value={editing.hotelCategory}
                        onChange={(e) => setEditing({ ...editing, hotelCategory: e.target.value })}
                        placeholder="e.g., 4* / 5*"
                      />
                    </div>
                  </>
                )}

                <div className="admin-field admin-field--full">
                  <label>Summary / Intro</label>
                  <textarea
                    rows={2}
                    value={editing.summary}
                    onChange={(e) => setEditing({ ...editing, summary: e.target.value })}
                  />
                </div>

                {/* Group Pricing Tiers */}
                {openSections.pricingTiers && (
                  <div className="admin-field admin-field--full">
                    <label>Group Pricing Tiers ({editing.pricingTiers?.length || 0})</label>
                    <div className="admin-subbox">
                      {(editing.pricingTiers || []).map((tier, idx) => (
                        <div key={idx} className="admin-item-edit admin-tier-grid">
                          <input
                            type="text"
                            value={tier.period || ''}
                            placeholder="Season / Option"
                            onChange={(e) => {
                              const next = [...editing.pricingTiers];
                              next[idx] = { ...next[idx], period: e.target.value };
                              setEditing({ ...editing, pricingTiers: next });
                            }}
                          />
                          <input
                            type="text"
                            value={tier.label || ''}
                            placeholder="e.g. 20 Guests / Twin Sharing"
                            onChange={(e) => {
                              const next = [...editing.pricingTiers];
                              next[idx] = { ...next[idx], label: e.target.value };
                              setEditing({ ...editing, pricingTiers: next });
                            }}
                          />
                          <input
                            type="text"
                            value={tier.price || ''}
                            placeholder="e.g. INR 1,08,000 per person"
                            onChange={(e) => {
                              const next = [...editing.pricingTiers];
                              next[idx] = { ...next[idx], price: e.target.value };
                              setEditing({ ...editing, pricingTiers: next });
                            }}
                          />
                          <button
                            type="button"
                            className="btn btn--outline btn--sm"
                            onClick={() =>
                              setEditing({
                                ...editing,
                                pricingTiers: editing.pricingTiers.filter((_, i) => i !== idx),
                              })
                            }
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                      <button
                        type="button"
                        className="btn btn--outline btn--sm"
                        onClick={() =>
                          setEditing({
                            ...editing,
                            pricingTiers: [...(editing.pricingTiers || []), { period: '', label: '', price: '' }],
                          })
                        }
                      >
                        <Plus size={14} /> Add Pricing Tier
                      </button>
                    </div>
                  </div>
                )}

                {/* Hotels Editor */}
                {openSections.hotels && (
                  <div className="admin-field admin-field--full">
                    <label>Hotels Breakdown ({editing.hotels?.length || 0})</label>
                    <div className="admin-subbox">
                      {(editing.hotels || []).map((h, idx) => (
                        <div key={idx} className="admin-item-edit admin-hotel-grid">
                          <input
                            type="text"
                            value={h.city || ''}
                            placeholder="City / Destination"
                            onChange={(e) => {
                              const next = [...editing.hotels];
                              next[idx] = { ...next[idx], city: e.target.value };
                              setEditing({ ...editing, hotels: next });
                            }}
                          />
                          <input
                            type="text"
                            value={h.nights || ''}
                            placeholder="Nights / Dates"
                            onChange={(e) => {
                              const next = [...editing.hotels];
                              next[idx] = { ...next[idx], nights: e.target.value };
                              setEditing({ ...editing, hotels: next });
                            }}
                          />
                          <input
                            type="text"
                            value={h.hotelName || ''}
                            placeholder="Hotel Name"
                            onChange={(e) => {
                              const next = [...editing.hotels];
                              next[idx] = { ...next[idx], hotelName: e.target.value };
                              setEditing({ ...editing, hotels: next });
                            }}
                          />
                          <input
                            type="text"
                            value={h.category || ''}
                            placeholder="Star / Cat"
                            onChange={(e) => {
                              const next = [...editing.hotels];
                              next[idx] = { ...next[idx], category: e.target.value };
                              setEditing({ ...editing, hotels: next });
                            }}
                          />
                          <input
                            type="text"
                            value={h.roomCategory || ''}
                            placeholder="Room Type"
                            onChange={(e) => {
                              const next = [...editing.hotels];
                              next[idx] = { ...next[idx], roomCategory: e.target.value };
                              setEditing({ ...editing, hotels: next });
                            }}
                          />
                          <input
                            type="text"
                            value={h.status || ''}
                            placeholder="Status"
                            onChange={(e) => {
                              const next = [...editing.hotels];
                              next[idx] = { ...next[idx], status: e.target.value };
                              setEditing({ ...editing, hotels: next });
                            }}
                          />
                          <button
                            type="button"
                            className="btn btn--outline btn--sm"
                            onClick={() =>
                              setEditing({
                                ...editing,
                                hotels: editing.hotels.filter((_, i) => i !== idx),
                              })
                            }
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                      <button
                        type="button"
                        className="btn btn--outline btn--sm"
                        onClick={() =>
                          setEditing({
                            ...editing,
                            hotels: [...(editing.hotels || []), { city: '', nights: '', hotelName: '', roomCategory: '', category: '', status: '' }],
                          })
                        }
                      >
                        <Plus size={14} /> Add Hotel Row
                      </button>
                    </div>
                  </div>
                )}

                {/* Days Editor (Drag & Drop Reorderable) */}
                <div className="admin-field admin-field--full">
                  <label>
                    Day-by-Day Itinerary ({editing.days?.length || 0} Days) — Drag handle or use arrows to reorder days
                  </label>
                  <div className="admin-subbox">
                    {(editing.days || []).map((day, idx) => (
                      <div
                        key={`${idx}-${day.dayNumber}`}
                        className={`admin-item-edit ${dragDayIdx === idx ? 'is-dragging' : ''} ${
                          dragOverDayIdx === idx && dragDayIdx !== idx ? 'is-drag-target' : ''
                        }`}
                        draggable
                        onDragStart={(e) => {
                          setDragDayIdx(idx);
                          e.dataTransfer.effectAllowed = 'move';
                        }}
                        onDragOver={(e) => {
                          e.preventDefault();
                          if (dragOverDayIdx !== idx) setDragOverDayIdx(idx);
                        }}
                        onDragLeave={() => {
                          if (dragOverDayIdx === idx) setDragOverDayIdx(null);
                        }}
                        onDrop={(e) => {
                          e.preventDefault();
                          reorderDays(dragDayIdx, idx);
                          setDragDayIdx(null);
                          setDragOverDayIdx(null);
                        }}
                        onDragEnd={() => {
                          setDragDayIdx(null);
                          setDragOverDayIdx(null);
                        }}
                      >
                        <div className="admin-day-row-head">
                          <div className="admin-day-row-controls">
                            <span className="admin-drag-handle" title="Drag to reorder day">
                              <GripVertical size={14} /> Drag
                            </span>
                            <button
                              type="button"
                              className="btn btn--outline btn--sm"
                              disabled={idx === 0}
                              onClick={() => reorderDays(idx, idx - 1)}
                              title="Move day up"
                              aria-label="Move day up"
                            >
                              <ArrowUp size={13} />
                            </button>
                            <button
                              type="button"
                              className="btn btn--outline btn--sm"
                              disabled={idx === (editing.days?.length || 1) - 1}
                              onClick={() => reorderDays(idx, idx + 1)}
                              title="Move day down"
                              aria-label="Move day down"
                            >
                              <ArrowDown size={13} />
                            </button>
                            <input
                              type="number"
                              className="admin-day-num"
                              value={day.dayNumber}
                              aria-label="Day number"
                              onChange={(e) => {
                                const next = [...editing.days];
                                next[idx] = { ...next[idx], dayNumber: Number(e.target.value) };
                                setEditing({ ...editing, days: next });
                              }}
                            />
                            <button
                              type="button"
                              className="btn btn--outline btn--sm admin-day-remove-mobile"
                              onClick={() =>
                                setEditing({
                                  ...editing,
                                  days: editing.days.filter((_, i) => i !== idx),
                                })
                              }
                            >
                              Remove
                            </button>
                          </div>

                          <input
                            type="text"
                            className="admin-day-title"
                            value={day.title}
                            placeholder="Day Title"
                            onChange={(e) => {
                              const next = [...editing.days];
                              next[idx] = { ...next[idx], title: e.target.value };
                              setEditing({ ...editing, days: next });
                            }}
                          />
                          <div className="admin-day-meta-inputs">
                            <input
                              type="text"
                              className="admin-day-date"
                              value={day.dateLabel || ''}
                              placeholder="Date (optional)"
                              onChange={(e) => {
                                const next = [...editing.days];
                                next[idx] = { ...next[idx], dateLabel: e.target.value };
                                setEditing({ ...editing, days: next });
                              }}
                            />
                            <input
                              type="text"
                              className="admin-day-meals"
                              value={day.meals || ''}
                              placeholder="Meals (B/L/D)"
                              onChange={(e) => {
                                const next = [...editing.days];
                                next[idx] = { ...next[idx], meals: e.target.value };
                                setEditing({ ...editing, days: next });
                              }}
                            />
                            <button
                              type="button"
                              className="btn btn--outline btn--sm admin-day-remove-desktop"
                              onClick={() =>
                                setEditing({
                                  ...editing,
                                  days: editing.days.filter((_, i) => i !== idx),
                                })
                              }
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                        <textarea
                          rows={2}
                          value={day.summary}
                          placeholder="Full day plan / activities..."
                          onChange={(e) => {
                            const next = [...editing.days];
                            next[idx] = { ...next[idx], summary: e.target.value };
                            setEditing({ ...editing, days: next });
                          }}
                        />
                        {(() => {
                          const pool = getDestinationImagePool(editing);
                          const autoImages = resolveDayImagesForItinerary(editing.days || [], editing);
                          const effectiveImg = autoImages[idx] || editing.coverImage;
                          const selectVal =
                            day.image && autoImages[idx] === day.image && pool.includes(day.image)
                              ? day.image
                              : '';
                          return (
                            <div
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.65rem',
                                marginTop: '0.45rem',
                                flexWrap: 'wrap',
                              }}
                            >
                              <div
                                style={{
                                  width: '62px',
                                  height: '42px',
                                  overflow: 'hidden',
                                  border: '1px solid var(--color-border)',
                                  flexShrink: 0,
                                }}
                              >
                                <SafeImage
                                  src={effectiveImg}
                                  alt={`Day ${day.dayNumber} preview`}
                                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                              </div>
                              <select
                                value={selectVal}
                                aria-label={`Select photo for Day ${day.dayNumber}`}
                                style={{ flex: '1 1 200px', fontSize: '0.82rem' }}
                                onChange={(e) => {
                                  const next = [...editing.days];
                                  next[idx] = { ...next[idx], image: e.target.value };
                                  setEditing({ ...editing, days: next });
                                }}
                              >
                                <option value="">Auto-match day photo (recommended)</option>
                                {pool.map((imgPath) => (
                                  <option key={imgPath} value={imgPath}>
                                    {imgPath.replace('/images/', '').replace(/\.(webp|jpg|jpeg|png)$/i, '')}
                                  </option>
                                ))}
                              </select>
                            </div>
                          );
                        })()}
                      </div>
                    ))}
                    <button
                      type="button"
                      className="btn btn--outline btn--sm"
                      onClick={() =>
                        setEditing({
                          ...editing,
                          days: [
                            ...(editing.days || []),
                            {
                              dayNumber: (editing.days?.length || 0) + 1,
                              dateLabel: '',
                              weekday: '',
                              title: '',
                              summary: '',
                              meals: '',
                              slots: [],
                            },
                          ],
                        })
                      }
                    >
                      <Plus size={14} /> Add Day
                    </button>
                  </div>
                </div>

                <div className="admin-field">
                  <label>Cost Includes (1 point per line)</label>
                  <textarea
                    rows={5}
                    value={arrayToLines(editing.inclusions)}
                    onChange={(e) => setEditing({ ...editing, inclusions: linesToArray(e.target.value) })}
                  />
                </div>

                <div className="admin-field">
                  <label>Cost Excludes (1 point per line)</label>
                  <textarea
                    rows={5}
                    value={arrayToLines(editing.exclusions)}
                    onChange={(e) => setEditing({ ...editing, exclusions: linesToArray(e.target.value) })}
                  />
                </div>

                {openSections.flights && (
                  <>
                    <div className="admin-field">
                      <label>Supplements / Add-Ons (1 per line)</label>
                      <textarea
                        rows={3}
                        value={arrayToLines(editing.supplements)}
                        onChange={(e) => setEditing({ ...editing, supplements: linesToArray(e.target.value) })}
                      />
                    </div>

                    <div className="admin-field">
                      <label>Airfare &amp; Baggage Details (1 line per item)</label>
                      <textarea
                        rows={3}
                        value={arrayToLines(editing.flights)}
                        onChange={(e) => setEditing({ ...editing, flights: linesToArray(e.target.value) })}
                      />
                    </div>
                  </>
                )}

                {openSections.policies && (
                  <>
                    <div className="admin-field">
                      <label>Payment Terms</label>
                      <input
                        type="text"
                        value={editing.paymentTerms || ''}
                        onChange={(e) => setEditing({ ...editing, paymentTerms: e.target.value })}
                        placeholder="e.g., 100% immediate / 50% advance"
                      />
                    </div>

                    <div className="admin-field">
                      <label>Cancellation Policy (1 line per rule)</label>
                      <textarea
                        rows={3}
                        value={arrayToLines(editing.cancellationPolicy)}
                        onChange={(e) =>
                          setEditing({ ...editing, cancellationPolicy: linesToArray(e.target.value) })
                        }
                      />
                    </div>

                    <div className="admin-field admin-field--full">
                      <label>Terms &amp; Notes (1 line per point)</label>
                      <textarea
                        rows={3}
                        value={arrayToLines(editing.termsNotes)}
                        onChange={(e) => setEditing({ ...editing, termsNotes: linesToArray(e.target.value) })}
                      />
                    </div>
                  </>
                )}
              </div>

              <div style={{ marginTop: '1.75rem', display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn btn--primary"
                  disabled={saving}
                  onClick={() => handleSave(true)}
                >
                  {saving ? 'Saving...' : 'Save & Publish Live'}
                </button>
                <button
                  type="button"
                  className="btn btn--outline"
                  disabled={saving}
                  onClick={() => handleSave(false)}
                >
                  Save as Hidden Draft
                </button>
              </div>
            </div>
          ) : (
            <div>
              <div className="admin-topbar">
                <div>
                  <span className="eyebrow">Uploaded Catalog ({items.length})</span>
                  <h2 style={{ fontSize: '1.85rem', marginTop: '0.25rem' }}>
                    Manage Packages &amp; Client Quotes
                  </h2>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                  {authState.mode === 'local' && (
                    <button
                      type="button"
                      className="btn btn--outline"
                      onClick={async () => {
                        if (!window.confirm('Reset browser demo edits back to default seed data?')) {
                          return;
                        }
                        resetDemoData();
                        await loadAdminItems();
                        setErrorMessage('');
                        setStatusMessage('Demo data reset to default seed packages & quotes.');
                      }}
                    >
                      <RotateCcw size={15} /> Reset demo data
                    </button>
                  )}
                  <button
                    type="button"
                    className="btn btn--primary"
                    onClick={() => {
                      setEditing({ ...EMPTY_ITINERARY });
                      setRawPaste('');
                      setOpenSections(deriveAutoSections(null));
                      setStatusMessage('');
                      setErrorMessage('');
                    }}
                  >
                    <Plus size={16} /> Upload New Itinerary
                  </button>
                </div>
              </div>

              {statusMessage && (
                <p style={{ background: '#eaf7f0', color: '#15533f', padding: '0.75rem 1rem', marginBottom: '1rem', fontSize: '0.9rem' }}>
                  {statusMessage}
                </p>
              )}
              {errorMessage && (
                <p style={{ background: '#fdeeee', color: '#9f2a2a', padding: '0.75rem 1rem', marginBottom: '1rem', fontSize: '0.9rem' }}>
                  {errorMessage}
                </p>
              )}

              <div className="pkg-toolbar">
                <div className="filter-bar" style={{ marginBottom: 0 }}>
                  {[
                    { id: 'all', label: 'All' },
                    { id: 'public', label: 'Public Packages' },
                    { id: 'private', label: 'Private Client Quotes' },
                    { id: 'draft', label: 'Hidden Drafts' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      className={`filter-pill ${listFilter === tab.id ? 'is-active' : ''}`}
                      onClick={() => setListFilter(tab.id)}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
                <div className="pkg-search">
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter uploaded itineraries..."
                    style={{ paddingLeft: '1rem' }}
                  />
                </div>
              </div>

              <div className="admin-list-table">
                {filteredItems.map((item) => {
                  const targetPath =
                    item.visibility === 'private'
                      ? `/quote/${item.slug}/`
                      : `/packages/${item.slug}/`;
                  return (
                    <div key={item.id || item.slug} className="admin-row">
                      <div>
                        <strong className="admin-row__title">{item.title}</strong>
                        <div className="admin-row__meta">
                          <span
                            className={`admin-pill ${
                              item.visibility === 'private' ? 'admin-pill--private' : 'admin-pill--public'
                            }`}
                          >
                            {item.visibility === 'private' ? 'Private Quote' : 'Public Package'}
                          </span>
                          <span className="admin-pill">
                            {item.isPublished ? 'Published' : 'Draft'}
                          </span>
                          {(item.specialCategoriesManual
                            ? (Array.isArray(item.specialCategories) ? item.specialCategories : [])
                            : (item.specialCategories?.length
                                ? item.specialCategories
                                : detectSpecialCategoriesFromFields(item))
                          )
                            .map((cid) => {
                              const label = SPECIAL_PACKAGES.find((sp) => sp.id === cid)?.title;
                              return label ? (
                                <span key={cid} className="admin-pill" style={{ background: '#e7f1fa', color: '#1764a5' }}>
                                  {label}
                                </span>
                              ) : null;
                            })}
                          <span>{item.destinationName}</span>
                          <span>· {item.days?.length || item.daysCount} Days</span>
                          {item.priceDisplay && <span>· {item.priceDisplay}</span>}
                        </div>
                      </div>

                      <div className="admin-row__actions">
                        <Link to={targetPath} className="btn btn--outline btn--sm">
                          <ExternalLink size={14} /> View
                        </Link>
                        <button
                          type="button"
                          className="btn btn--outline btn--sm"
                          onClick={() => handleCopyShareUrl(item)}
                        >
                          {copiedId === (item.id || item.slug) ? (
                            <>
                              <Check size={14} /> Copied
                            </>
                          ) : (
                            <>
                              <Copy size={14} /> Copy Link
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          className="btn btn--outline btn--sm"
                          onClick={() => handleToggleVisibility(item)}
                        >
                          <Eye size={14} /> Make {item.visibility === 'public' ? 'Private' : 'Public'}
                        </button>
                        <button
                          type="button"
                          className="btn btn--navy btn--sm"
                          onClick={() => {
                            const resolvedSpecials = item.specialCategoriesManual
                              ? (Array.isArray(item.specialCategories) ? item.specialCategories : [])
                              : (Array.isArray(item.specialCategories) && item.specialCategories.length > 0
                                  ? item.specialCategories
                                  : detectSpecialCategoriesFromFields(item));
                            setEditing({ ...item, specialCategories: resolvedSpecials });
                            setRawPaste(item.rawText || '');
                            setOpenSections(deriveAutoSections(item));
                            setStatusMessage('');
                            setErrorMessage('');
                          }}
                        >
                          <Edit3 size={14} /> Edit
                        </button>
                        <button
                          type="button"
                          className="btn btn--outline btn--sm"
                          onClick={() => handleDelete(item)}
                          aria-label={`Delete ${item.title}`}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
