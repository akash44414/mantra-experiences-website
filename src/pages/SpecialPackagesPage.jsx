import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  Check,
  Clock,
  Compass,
  MapPin,
  MessageCircle,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import PageMeta from '../components/common/PageMeta';
import PageHero from '../components/common/PageHero';
import Reveal from '../components/common/Reveal';
import SafeImage from '../components/common/SafeImage';
import CtaBanner from '../components/common/CtaBanner';
import PackageCard from '../components/itineraries/PackageCard';
import {
  SPECIAL_PACKAGES,
  SPECIAL_PACKAGE_GROUPS,
  doesItineraryBelongToCollection,
} from '../data/specialPackagesData';
import { fetchPublicItineraries } from '../services/itinerariesApi';
import { subscribeItinerarySync } from '../utils/weddingHelpers';
import { COMPANY } from '../data/company';
import { useEnquiry } from '../context/EnquiryContext';
import './ItineraryPages.css';
import './SpecialPackagesPage.css';

export default function SpecialPackagesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [groupFilter, setGroupFilter] = useState('all');
  const [liveCatFilter, setLiveCatFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [publicItineraries, setPublicItineraries] = useState([]);
  const [activeCollection, setActiveCollection] = useState(null);
  const { openEnquiry } = useEnquiry();

  useEffect(() => {
    let mounted = true;
    const loadItineraries = () => {
      fetchPublicItineraries()
        .then(({ items }) => {
          if (mounted && Array.isArray(items)) {
            setPublicItineraries(items);
          }
        })
        .catch(() => {});
    };
    loadItineraries();
    const unsubscribe = subscribeItinerarySync(loadItineraries);
    return () => {
      mounted = false;
      unsubscribe();
    };
  }, []);

  // Support deep link ?collection=<slug> from HomePage or Footer
  useEffect(() => {
    const slug = searchParams.get('collection');
    if (slug) {
      const found = SPECIAL_PACKAGES.find((item) => item.slug === slug || item.id === slug);
      if (found) {
        setActiveCollection(found);
        setLiveCatFilter(found.id);
      }
    }
  }, [searchParams]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && activeCollection) {
        closeSpotlight();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeCollection]);

  const openSpotlight = (col) => {
    setActiveCollection(col);
    setSearchParams({ collection: col.slug }, { replace: true });
  };

  const closeSpotlight = () => {
    setActiveCollection(null);
    if (searchParams.get('collection')) {
      setSearchParams({}, { replace: true });
    }
  };

  const getMatchingItineraries = (col) => {
    if (!publicItineraries.length) return [];
    return publicItineraries.filter((it) => doesItineraryBelongToCollection(it, col));
  };

  const liveByCategory = useMemo(() => {
    return SPECIAL_PACKAGES.map((col) => ({
      col,
      items: publicItineraries.filter((it) => doesItineraryBelongToCollection(it, col)),
    }));
  }, [publicItineraries]);

  const activeLiveGroups = useMemo(() => {
    if (liveCatFilter !== 'all') {
      return liveByCategory.filter((g) => g.col.id === liveCatFilter);
    }
    return liveByCategory.filter((g) => g.items.length > 0);
  }, [liveByCategory, liveCatFilter]);

  const jumpToLiveCategory = (colId) => {
    setLiveCatFilter(colId);
    const target = document.getElementById('live-special-catalog');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SPECIAL_PACKAGES.filter((item) => {
      if (groupFilter !== 'all' && item.group !== groupFilter) return false;
      if (!q) return true;
      return `${item.title} ${item.badge} ${item.tagline} ${item.destinations.join(' ')}`
        .toLowerCase()
        .includes(q);
    });
  }, [groupFilter, query]);

  const activeMatches = activeCollection ? getMatchingItineraries(activeCollection) : [];

  return (
    <>
      <PageMeta
        title="Special Packages — Senior Citizen, Ladies Special, Honeymoon, Spiritual & Thematic Tours"
        description="Explore 16 thoughtfully crafted Special Packages by Mantra Experiences LLP: Senior Citizen Tours, Ladies Special Trips, Honeymoon, Family, Friends Group, Solo, Spiritual, Adventure, Luxury, Weekend, Student & Wellness Retreats."
        path="/special-packages/"
        ogSlug="packages"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Special Packages', path: '/special-packages/' },
        ]}
      />

      <PageHero
        eyebrow="Curated Thematic Holidays · 16 Special Collections"
        title="Holidays tailored to every age, milestone &amp; passion."
        subtitle="From relaxed Golden Age Senior Citizen tours and vibrant Ladies Special departures to Sacred Pilgrimages, Honeymoon villas, 4×4 Expeditions &amp; Wellness retreats."
        image="/images/domestic-rajasthan.webp"
        imageAlt="Royal palace courtyard representing Mantra Experiences special interest collections"
        compact
      >
        <Link to="/packages/" className="btn btn--outline-light">
          View All Live Tour Packages <ArrowRight size={16} />
        </Link>
      </PageHero>

      <section className="section section--ivory">
        <div className="container">
          <Reveal className="section-header-split">
            <div>
              <span className="eyebrow">Browse by Travel Style</span>
              <h2 className="section-title">Choose a collection crafted around your group.</h2>
            </div>
            <p className="lead-copy">
              Click any card below to inspect included Mantra care promises, top recommended destinations, and matching uploaded tour itineraries.
            </p>
          </Reveal>

          <div className="special-toolbar">
            <div className="filter-bar" role="tablist" aria-label="Special package groups" style={{ marginBottom: 0 }}>
              {SPECIAL_PACKAGE_GROUPS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  role="tab"
                  aria-selected={groupFilter === g.id}
                  className={`filter-pill ${groupFilter === g.id ? 'is-active' : ''}`}
                  onClick={() => setGroupFilter(g.id)}
                >
                  {g.label}
                </button>
              ))}
            </div>

            <div className="pkg-search">
              <Search size={16} />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Senior, Ladies, Honeymoon, Spiritual..."
                aria-label="Search special travel collections"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="worldwide-banner">
              <div>
                <h3>No collections match &ldquo;{query}&rdquo;.</h3>
                <p>Reset filters to explore all 16 Mantra special interest collections.</p>
              </div>
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => {
                  setGroupFilter('all');
                  setQuery('');
                }}
              >
                Show All 16 Collections
              </button>
            </div>
          ) : (
            <div className="special-grid">
              {filtered.map((col, idx) => {
                const liveMatches = getMatchingItineraries(col);
                return (
                  <Reveal key={col.id} delay={Math.min(idx * 0.03, 0.24)}>
                    <article className="special-card">
                      <button
                        type="button"
                        className="special-card__media media-frame"
                        onClick={() => openSpotlight(col)}
                        aria-label={`Explore ${col.title}`}
                      >
                        <SafeImage src={col.image} alt={col.alt} />
                        <span className="special-card__badge">{col.badge}</span>
                        {liveMatches.length > 0 && (
                          <span className="special-card__live-tag">
                            {liveMatches.length} Live {liveMatches.length === 1 ? 'Tour' : 'Tours'}
                          </span>
                        )}
                      </button>

                      <div className="special-card__body">
                        <div className="special-card__meta">
                          <span>
                            <Clock size={13} /> {col.idealDuration}
                          </span>
                          <span>
                            <Compass size={13} /> {col.pace}
                          </span>
                        </div>

                        <h3>{col.title}</h3>
                        <p className="special-card__tagline">{col.tagline}</p>

                        <div className="special-card__dests">
                          {col.destinations.slice(0, 4).map((d) => (
                            <span key={d}>{d}</span>
                          ))}
                        </div>

                        <div className="special-card__footer">
                          {liveMatches.length > 0 ? (
                            <button
                              type="button"
                              className="btn btn--primary btn--sm"
                              onClick={() => jumpToLiveCategory(col.id)}
                            >
                              Live Packages ({liveMatches.length})
                            </button>
                          ) : (
                            <button
                              type="button"
                              className="btn btn--navy btn--sm"
                              onClick={() => openSpotlight(col)}
                            >
                              What’s Included <ArrowRight size={14} />
                            </button>
                          )}
                          <button
                            type="button"
                            className="btn btn--outline btn--sm"
                            onClick={() => openSpotlight(col)}
                          >
                            {liveMatches.length > 0 ? 'Care & Highlights' : 'Details'}
                          </button>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Live Published Packages Grouped by Special Category */}
      <section id="live-special-catalog" className="section section--white">
        <div className="container">
          <Reveal className="section-header-split">
            <div>
              <span className="eyebrow">Synced Live From Admin Portal</span>
              <h2 className="section-title">Category-wise live tour packages.</h2>
            </div>
            <Link to="/admin/" className="admin-portal-btn">
              Upload in Admin Portal <ArrowRight size={14} />
            </Link>
          </Reveal>

          <div className="filter-bar special-live-pills" role="tablist" aria-label="Filter live packages by special category">
            <button
              type="button"
              role="tab"
              aria-selected={liveCatFilter === 'all'}
              className={`filter-pill ${liveCatFilter === 'all' ? 'is-active' : ''}`}
              onClick={() => setLiveCatFilter('all')}
            >
              All Active Categories
            </button>
            {liveByCategory.map(({ col, items }) => (
              <button
                key={col.id}
                type="button"
                role="tab"
                aria-selected={liveCatFilter === col.id}
                className={`filter-pill ${liveCatFilter === col.id ? 'is-active' : ''}`}
                onClick={() => setLiveCatFilter(col.id)}
              >
                {col.title} {items.length > 0 ? `(${items.length})` : ''}
              </button>
            ))}
          </div>

          {activeLiveGroups.length === 0 ? (
            <div className="worldwide-banner">
              <div>
                <h3>No live public packages published in this special category yet.</h3>
                <p>
                  Upload an itinerary in the Admin Portal and tag its category, or ask us to tailor a custom journey for you.
                </p>
              </div>
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => openEnquiry({ journeyType: 'Domestic', destination: 'Custom Special Package' })}
              >
                Request Custom Plan <ArrowRight size={16} />
              </button>
            </div>
          ) : (
            <div className="special-live-sections">
              {activeLiveGroups.map(({ col, items }) => (
                <div key={col.id} className="special-live-group">
                  <div className="special-live-group__head">
                    <div>
                      <span className="eyebrow">{col.badge}</span>
                      <h3>
                        {col.title} ({items.length})
                      </h3>
                    </div>
                    <button
                      type="button"
                      className="btn btn--outline btn--sm"
                      onClick={() => openSpotlight(col)}
                    >
                      Care &amp; Highlights
                    </button>
                  </div>

                  {items.length === 0 ? (
                    <div className="worldwide-banner" style={{ marginTop: '0.75rem' }}>
                      <div>
                        <h3>Custom departures available for {col.title}.</h3>
                        <p>{col.tagline}</p>
                      </div>
                      <button
                        type="button"
                        className="btn btn--primary"
                        onClick={() =>
                          openEnquiry({
                            journeyType: 'Domestic',
                            destination: col.title,
                          })
                        }
                      >
                        Enquire for {col.title}
                      </button>
                    </div>
                  ) : (
                    <div className="pkg-grid" style={{ marginTop: '1rem' }}>
                      {items.map((item) => (
                        <PackageCard key={item.id || item.slug} itinerary={item} />
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Spotlight Detail Modal */}
      {activeCollection && (
        <div
          className="special-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="special-modal-title"
          onClick={closeSpotlight}
        >
          <div className="special-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="special-modal__close"
              onClick={closeSpotlight}
              aria-label="Close collection details"
            >
              <X size={20} />
            </button>

            <div className="special-modal__hero">
              <SafeImage src={activeCollection.image} alt={activeCollection.alt} eager />
              <div className="special-modal__hero-scrim" />
              <div className="special-modal__hero-copy">
                <span className="special-card__badge">{activeCollection.badge}</span>
                <h2 id="special-modal-title">{activeCollection.title}</h2>
                <p>{activeCollection.description}</p>
              </div>
            </div>

            <div className="special-modal__content">
              <div className="special-modal__facts">
                <div>
                  <Clock size={16} />
                  <div>
                    <small>Ideal Duration</small>
                    <strong>{activeCollection.idealDuration}</strong>
                  </div>
                </div>
                <div>
                  <Calendar size={16} />
                  <div>
                    <small>Recommended Season</small>
                    <strong>{activeCollection.bestMonths}</strong>
                  </div>
                </div>
                <div>
                  <Compass size={16} />
                  <div>
                    <small>Journey Pacing</small>
                    <strong>{activeCollection.pace}</strong>
                  </div>
                </div>
              </div>

              <div className="special-modal__columns">
                <div>
                  <span className="eyebrow">
                    <Sparkles size={13} style={{ display: 'inline', marginRight: '0.3rem' }} />
                    Included Care &amp; Curation
                  </span>
                  <ul className="special-modal__list">
                    {activeCollection.highlights.map((item) => (
                      <li key={item}>
                        <Check size={16} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <span className="eyebrow">
                    <MapPin size={13} style={{ display: 'inline', marginRight: '0.3rem' }} />
                    Top Recommended Circuits
                  </span>
                  <div className="special-modal__dest-chips">
                    {activeCollection.destinations.map((dest) => (
                      <span key={dest}>{dest}</span>
                    ))}
                  </div>

                  {activeMatches.length > 0 && (
                    <div className="special-modal__live-list">
                      <span className="eyebrow">Matching Live Itineraries</span>
                      {activeMatches.map((it) => (
                        <Link
                          key={it.id || it.slug}
                          to={`/packages/${it.slug}/`}
                          className="special-modal__live-item"
                          onClick={closeSpotlight}
                        >
                          <div>
                            <strong>{it.title}</strong>
                            <span>
                              {it.destinationName} · {it.nights}N/{it.daysCount}D
                            </span>
                          </div>
                          <ArrowRight size={15} />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="special-modal__actions">
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={() => {
                    const colTitle = activeCollection.title;
                    closeSpotlight();
                    openEnquiry({
                      journeyType: 'Domestic',
                      destination: `${colTitle} (${activeCollection.destinations.slice(0, 3).join(', ')})`,
                    });
                  }}
                >
                  Customise {activeCollection.title} <ArrowRight size={16} />
                </button>
                <a
                  href={`${COMPANY.whatsapp.url}?text=${encodeURIComponent(
                    `Hello Mantra Experiences LLP, I am interested in your "${activeCollection.title}". Please share tailored options and departure details.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--navy"
                >
                  <MessageCircle size={16} /> Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <CtaBanner />
    </>
  );
}
