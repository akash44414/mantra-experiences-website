import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Calendar,
  ChevronDown,
  Lock,
  MessageCircle,
  Plane,
  Sparkles,
  Users,
} from 'lucide-react';
import PageMeta from '../components/common/PageMeta';
import PageHero from '../components/common/PageHero';
import SafeImage from '../components/common/SafeImage';
import Reveal from '../components/common/Reveal';
import PackageCard from '../components/itineraries/PackageCard';
import MultiStepEnquiry from '../components/enquiry/MultiStepEnquiry';
import {
  WEDDING_COLLECTIONS,
  WEDDING_FAQS,
  WEDDING_LOGISTICS,
  WEDDING_TIMELINE_STEPS,
} from '../data/servicesData';
import { fetchPublicItineraries } from '../services/itinerariesApi';
import { isWeddingItinerary, subscribeItinerarySync } from '../utils/weddingHelpers';
import { COMPANY } from '../data/company';
import { useEnquiry } from '../context/EnquiryContext';
import './ItineraryPages.css';
import './SpecialtyPages.css';

const SETTING_FILTERS = [
  { id: 'all', label: 'All Settings' },
  { id: 'palace', label: 'Royal Palaces' },
  { id: 'beach', label: 'Coastal & Beachfront' },
  { id: 'mountain', label: 'Mountain Estates' },
  { id: 'international', label: 'International' },
];

const GUEST_TIERS = [60, 100, 150, 220, 300, 400];
const NIGHT_TIERS = [2, 3, 4];

export default function DestinationWeddingsPage() {
  const { openEnquiry } = useEnquiry();
  const [settingFilter, setSettingFilter] = useState('all');
  const [estSetting, setEstSetting] = useState('palace');
  const [estGuests, setEstGuests] = useState(150);
  const [estNights, setEstNights] = useState(3);
  const [livePackages, setLivePackages] = useState([]);
  const [loadingPkgs, setLoadingPkgs] = useState(true);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    let active = true;
    const loadWeddingPackages = () => {
      fetchPublicItineraries()
        .then(({ items }) => {
          if (!active) return;
          setLivePackages((items || []).filter(isWeddingItinerary));
        })
        .catch(() => {})
        .finally(() => {
          if (active) setLoadingPkgs(false);
        });
    };
    loadWeddingPackages();
    const unsubscribe = subscribeItinerarySync(loadWeddingPackages);
    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const visibleCollections = useMemo(() => {
    if (settingFilter === 'all') return WEDDING_COLLECTIONS;
    return WEDDING_COLLECTIONS.filter((item) => item.id === settingFilter);
  }, [settingFilter]);

  const selectedSettingObj =
    WEDDING_COLLECTIONS.find((c) => c.id === estSetting) || WEDDING_COLLECTIONS[0];

  const estRooms = Math.ceil(estGuests / 2);
  const estSuites = Math.max(4, Math.ceil(estRooms * 0.12));
  const estSedans = Math.max(4, Math.ceil(estGuests / 22));
  const estCoaches = Math.max(2, Math.ceil(estGuests / 35));
  const estDeskTeam = estGuests >= 200 ? '4 – 6 On-Site Coordinators' : '2 – 3 On-Site Coordinators';

  const estimatorWaText = encodeURIComponent(
    `Hello Mantra Experiences LLP, we are planning a ${selectedSettingObj.title} destination wedding for ~${estGuests} guests (${estNights} nights · approx. ${estRooms} rooms + ${estSuites} suites). Please share shortlisted venues and room-block proposals.`
  );

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: WEDDING_FAQS.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };

  return (
    <>
      <PageMeta
        title="Destination Weddings — Palace Buyouts, Guest Flights & Hospitality Desks"
        description="Seamless guest airfares, hotel room blocks, airport fleet logistics, and 24x7 hospitality desks for royal palace, coastal, mountain, and international destination weddings."
        path="/destination-weddings/"
        ogSlug="destination-weddings"
        structuredData={faqSchema}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Destination Weddings', path: '/destination-weddings/' },
        ]}
      />

      <PageHero
        eyebrow="Destination Weddings · Mantra Experiences"
        title="Seamless travel &amp; hospitality for unforgettable celebrations."
        subtitle="Your wedding planner designs the celebration; our dedicated aviation, room-block, and airport hospitality teams orchestrate every guest’s arrival, stay, shuttle, and honeymoon extension."
        image={WEDDING_COLLECTIONS[0].image}
        imageAlt={WEDDING_COLLECTIONS[0].alt}
      >
        <div className="wedding-hero-actions">
          <a href="#wedding-enquiry" className="btn btn--primary">
            Start Wedding Travel Brief <ArrowRight size={16} />
          </a>
          <a href="#live-wedding-packages" className="btn btn--outline-light">
            Wedding Packages{livePackages.length > 0 ? ` (${livePackages.length})` : ''}
          </a>
          <a href="#wedding-estimator" className="btn btn--outline-light">
            Room &amp; Fleet Estimator
          </a>
          <a
            href={`${COMPANY.whatsapp.url}?text=${estimatorWaText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--outline-light"
          >
            <MessageCircle size={15} /> Wedding WhatsApp Desk
          </a>
        </div>
      </PageHero>

      {/* 1. Live Admin-Synced Wedding Buyout Packages (Mode A) */}
      <section id="live-wedding-packages" className="section section--ivory">
        <div className="container">
          <Reveal className="section-header-split">
            <div>
              <span className="eyebrow">Synced Live From Admin Portal</span>
              <h2 className="section-title">Featured wedding buyouts &amp; sample plans.</h2>
            </div>
            <Link to="/admin/" className="admin-portal-btn">
              <Lock size={14} /> Manage in Admin Portal
            </Link>
          </Reveal>

          {loadingPkgs ? (
            <p className="lead-copy">Loading curated wedding programmes...</p>
          ) : livePackages.length === 0 ? (
            <div className="worldwide-banner">
              <div>
                <h3>Custom Palace, Coastal &amp; International Buyouts Crafted on Brief.</h3>
                <p>
                  Our travel desk designs tailored venue room-block quotes via the Admin Portal — or explore romantic post-wedding journeys in our Honeymoon collection.
                </p>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <Link to="/special-packages/?collection=honeymoon-packages" className="btn btn--navy">
                  <Sparkles size={15} /> Explore Honeymoon Packages
                </Link>
                <a href="#wedding-enquiry" className="btn btn--primary">
                  Request Custom Wedding Quote
                </a>
              </div>
            </div>
          ) : (
            <div className="pkg-grid">
              {livePackages.map((item) => (
                <PackageCard key={item.id || item.slug} itinerary={item} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 2. Curated Wedding Settings with Capacity, Season & Airport Specs */}
      <section className="section section--white">
        <div className="container">
          <Reveal className="section-header-split">
            <div>
              <span className="eyebrow">Signature Settings &amp; Venues</span>
              <h2 className="section-title">Venues matched to guest scale &amp; comfort.</h2>
            </div>
            <p className="lead-copy">
              Shortlist celebrations by terrain, ideal guest count, peak season window, and nearest airport access — before locking your property blocks.
            </p>
          </Reveal>

          <div className="filter-bar" role="tablist" aria-label="Filter wedding venue settings">
            {SETTING_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={settingFilter === f.id}
                className={`filter-pill ${settingFilter === f.id ? 'is-active' : ''}`}
                onClick={() => setSettingFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="wedding-grid">
            {visibleCollections.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.05} className="wedding-card">
                <div className="wedding-card__media media-frame">
                  <SafeImage src={item.image} alt={item.alt} />
                </div>
                <div className="wedding-card__body">
                  <span className="wedding-card__regions">{item.regions}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>

                  <div className="wedding-card__specs">
                    <span>
                      <Users size={13} /> {item.guestCapacity}
                    </span>
                    <span>
                      <Calendar size={13} /> {item.bestMonths}
                    </span>
                    <span>
                      <Plane size={13} /> {item.airportAccess}
                    </span>
                  </div>

                  <button
                    type="button"
                    className="btn btn--outline btn--sm wedding-card__cta"
                    onClick={() =>
                      openEnquiry({
                        journeyType: 'Destination Wedding',
                        destination: item.regions.split('·')[0].trim(),
                      })
                    }
                  >
                    Enquire for {item.title}
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Interactive Wedding Room-Block & Fleet Estimator */}
      <section id="wedding-estimator" className="section section--navy wedding-estimator-sec">
        <div className="container">
          <div className="wedding-estimator-grid">
            <Reveal className="wedding-estimator-controls">
              <span className="eyebrow">Instant Logistics Blueprint</span>
              <h2 className="section-title">Estimate rooms, suites &amp; airport fleet in seconds.</h2>
              <p className="lead-copy">
                Select your preferred celebration setting, expected guest count, and stay duration to see the room-block and hospitality desk scale required.
              </p>

              <div className="wedding-est-field">
                <label>1. Celebration Setting</label>
                <div className="wedding-est-pills">
                  {WEDDING_COLLECTIONS.map((col) => (
                    <button
                      key={col.id}
                      type="button"
                      className={`wedding-est-pill ${estSetting === col.id ? 'is-active' : ''}`}
                      onClick={() => setEstSetting(col.id)}
                    >
                      {col.title.replace(' Celebrations', '').replace(' Destination Weddings', '')}
                    </button>
                  ))}
                </div>
              </div>

              <div className="wedding-est-field">
                <label>2. Estimated Guests</label>
                <div className="wedding-est-pills">
                  {GUEST_TIERS.map((g) => (
                    <button
                      key={g}
                      type="button"
                      className={`wedding-est-pill ${estGuests === g ? 'is-active' : ''}`}
                      onClick={() => setEstGuests(g)}
                    >
                      {g} Guests
                    </button>
                  ))}
                </div>
              </div>

              <div className="wedding-est-field">
                <label>3. Celebration Stay Length</label>
                <div className="wedding-est-pills">
                  {NIGHT_TIERS.map((n) => (
                    <button
                      key={n}
                      type="button"
                      className={`wedding-est-pill ${estNights === n ? 'is-active' : ''}`}
                      onClick={() => setEstNights(n)}
                    >
                      {n} Nights / {n + 1} Days
                    </button>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="wedding-estimator-output">
              <span className="eyebrow">Estimated Travel Footprint · {selectedSettingObj.title}</span>
              <h3>
                {estGuests} Guests · {estNights} Nights Blueprint
              </h3>
              <p className="wedding-est-sub">
                Recommended strategy: <strong>{selectedSettingObj.buyoutStyle}</strong>
              </p>

              <div className="wedding-est-metrics">
                <div>
                  <Building2 size={18} />
                  <div>
                    <small>Room Block Required</small>
                    <strong>
                      ~{estRooms} Rooms + {estSuites} VIP Suites
                    </strong>
                  </div>
                </div>
                <div>
                  <Plane size={18} />
                  <div>
                    <small>Airport &amp; Venue Fleet</small>
                    <strong>
                      {estSedans} Sedans/SUVs + {estCoaches} Coaches/Urbanias
                    </strong>
                  </div>
                </div>
                <div>
                  <Users size={18} />
                  <div>
                    <small>Dedicated Hospitality Desk</small>
                    <strong>{estDeskTeam}</strong>
                  </div>
                </div>
              </div>

              <div className="wedding-est-actions">
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={() =>
                    openEnquiry({
                      journeyType: 'Destination Wedding',
                      destination: `${selectedSettingObj.title} (~${estGuests} Guests · ${estNights} Nights · ~${estRooms} Rooms)`,
                    })
                  }
                >
                  Send Brief With This Estimate <ArrowRight size={15} />
                </button>
                <a
                  href={`${COMPANY.whatsapp.url}?text=${estimatorWaText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--outline-light"
                >
                  <MessageCircle size={15} /> Share on WhatsApp
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Planner Coordination + 4-Phase Celebration Blueprint + Core Logistics */}
      <section className="section section--ivory">
        <div className="container">
          <Reveal className="section-header-split">
            <div>
              <span className="eyebrow">Execution Playbook</span>
              <h2 className="section-title">Seamless partner to your wedding planner.</h2>
            </div>
            <p className="lead-copy">
              Your decor &amp; event planner brings rituals and staging to life while Mantra manages 100% of aviation, hotel room manifests, overflow wings, and airport transfers.
            </p>
          </Reveal>

          <div className="wedding-timeline-grid">
            {WEDDING_TIMELINE_STEPS.map((step) => (
              <div key={step.phase} className="wedding-timeline-card">
                {step.image && (
                  <div className="wedding-timeline-card__media media-frame">
                    <SafeImage src={step.image} alt={step.alt || step.title} />
                  </div>
                )}
                <div className="wedding-timeline-card__body">
                  <span className="eyebrow">{step.phase}</span>
                  <h3>{step.title}</h3>
                  <p>{step.detail}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="logistics-grid" style={{ marginTop: '2rem' }}>
            {WEDDING_LOGISTICS.map((log, idx) => (
              <Reveal key={log.title} delay={idx * 0.05} className="logistics-item wedding-logistics-white">
                <h3>{log.title}</h3>
                <p>{log.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Wedding Hospitality FAQs (SEO Schema Backed) */}
      <section className="section section--white">
        <div className="container container--narrow">
          <Reveal style={{ marginBottom: '2rem' }}>
            <span className="eyebrow">Frequently Asked Questions</span>
            <h2 className="section-title" style={{ marginTop: '0.5rem' }}>
              Clarity before you book your celebration venues.
            </h2>
          </Reveal>

          <div className="wedding-faq-list">
            {WEDDING_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className={`wedding-faq-item ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="wedding-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      size={18}
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease',
                        flexShrink: 0,
                      }}
                    />
                  </button>
                  {isOpen && <p className="wedding-faq-body">{faq.answer}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Specialised Wedding Enquiry Form */}
      <section id="wedding-enquiry" className="section section--ivory">
        <div className="container container--narrow">
          <Reveal style={{ marginBottom: '2rem' }}>
            <span className="eyebrow">Specialised Wedding Enquiry</span>
            <h2 className="section-title" style={{ marginTop: '0.65rem' }}>
              Share your celebration dates &amp; guest requirements.
            </h2>
            <p className="lead-copy" style={{ marginTop: '0.65rem' }}>
              Prefilled for Destination Weddings with dedicated wedding date, guest count, and room-block fields.
            </p>
          </Reveal>

          <MultiStepEnquiry initialJourneyType="Destination Wedding" />
        </div>
      </section>
    </>
  );
}
