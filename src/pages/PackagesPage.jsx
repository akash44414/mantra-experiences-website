import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, Lock } from 'lucide-react';
import PageMeta from '../components/common/PageMeta';
import PageHero from '../components/common/PageHero';
import Reveal from '../components/common/Reveal';
import CtaBanner from '../components/common/CtaBanner';
import PackageCard from '../components/itineraries/PackageCard';
import { fetchPublicItineraries } from '../services/itinerariesApi';
import { isWeddingItinerary, subscribeItinerarySync } from '../utils/weddingHelpers';
import { HERO_MEDIA } from '../data/servicesData';
import './ItineraryPages.css';

const PACKAGE_FILTERS = [
  { id: 'all', label: 'All Packages' },
  { id: 'domestic', label: 'Domestic India' },
  { id: 'outbound', label: 'International' },
  { id: 'inbound', label: 'Inbound South Asia' },
  { id: 'weddings', label: 'Destination Weddings' },
  { id: 'mice', label: 'MICE & Incentive' },
];

export default function PackagesPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [backendMode, setBackendMode] = useState('php');

  useEffect(() => {
    let active = true;
    const loadAllPackages = () => {
      fetchPublicItineraries()
        .then(({ items: fetched, mode }) => {
          if (!active) return;
          setItems(fetched || []);
          setBackendMode(mode);
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    };
    loadAllPackages();
    const unsubscribe = subscribeItinerarySync(loadAllPackages);
    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const catOk =
        category === 'all' ||
        item.category === category ||
        (category === 'weddings' && isWeddingItinerary(item)) ||
        (category === 'mice' && /incentive|mice|corporate/i.test(item.theme || ''));
      if (!catOk) return false;
      if (!q) return true;
      return `${item.title} ${item.destinationName} ${item.theme} ${item.summary}`
        .toLowerCase()
        .includes(q);
    });
  }, [items, category, query]);

  return (
    <>
      <PageMeta
        title="Curated Tour Packages & Itineraries"
        description="Browse Mantra Experiences LLP uploaded tour packages across Domestic India, International Outbound, South Asia Inbound, and Corporate MICE programmes."
        path="/packages/"
        ogSlug="packages"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Tour Packages', path: '/packages/' },
        ]}
      />

      <PageHero
        eyebrow="Live Tour Catalogue · Mantra Experiences"
        title="Curated Tour Packages &amp; Day-by-Day Itineraries."
        subtitle="Explore interactive day-by-day schedules, hotel selections, group pricing tiers, and inclusions updated directly by our travel planning desk."
        image={HERO_MEDIA.introEditorial}
        imageAlt={HERO_MEDIA.introEditorialAlt}
        compact
      >
        <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
          <Link to="/contact/" className="btn btn--primary">
            Request Custom Itinerary <ArrowRight size={16} />
          </Link>
          <Link to="/special-packages/" className="btn btn--outline-light">
            Explore Special Packages (16 Themes)
          </Link>
        </div>
      </PageHero>

      <section className="section section--ivory">
        <div className="container">
          <Reveal className="section-header-split">
            <div>
              <span className="eyebrow">Ready-to-Explore Routes</span>
              <h2 className="section-title">Select a package to explore full itinerary details.</h2>
            </div>
            <Link to="/admin/" className="admin-portal-btn">
              <Lock size={14} /> Admin Portal
            </Link>
          </Reveal>

          <div className="pkg-toolbar">
            <div className="filter-bar" role="tablist" aria-label="Package category filters" style={{ marginBottom: 0 }}>
              {PACKAGE_FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={category === f.id}
                  className={`filter-pill ${category === f.id ? 'is-active' : ''}`}
                  onClick={() => setCategory(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="pkg-search">
              <Search size={16} />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search destination, theme, nights..."
                aria-label="Search tour packages"
              />
            </div>
          </div>

          {loading ? (
            <p className="lead-copy">Loading curated itineraries...</p>
          ) : filtered.length === 0 ? (
            <div className="worldwide-banner">
              <div>
                <h3>No published packages match that filter right now.</h3>
                <p>
                  Try clearing your search or category filter, or reach out for a bespoke route designed around your travel dates.
                </p>
              </div>
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => {
                  setCategory('all');
                  setQuery('');
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="pkg-grid">
              {filtered.map((item) => (
                <PackageCard key={item.id || item.slug} itinerary={item} />
              ))}
            </div>
          )}

          {backendMode === 'local' && (
            <p style={{ marginTop: '1.5rem', fontSize: '0.82rem', color: 'var(--color-muted)' }}>
              Previewing sample itineraries from browser storage (on live cPanel hosting, this list loads directly from MySQL via <code>/api/itineraries.php</code>).
            </p>
          )}
        </div>
      </section>

      <CtaBanner
        eyebrow="Custom Proposals"
        title="Need a private departure tailored to your group size or dates?"
        subtitle="Any uploaded itinerary can be adapted with preferred hotel categories, flights, and private transfers."
      />
    </>
  );
}
