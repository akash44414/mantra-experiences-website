import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Calendar,
  Check,
  ChevronDown,
  Clock,
  Lock,
  MessageCircle,
  Plane,
  Printer,
  Users,
  Utensils,
  X,
} from 'lucide-react';
import PageMeta from '../components/common/PageMeta';
import SafeImage from '../components/common/SafeImage';
import Reveal from '../components/common/Reveal';
import CtaBanner from '../components/common/CtaBanner';
import { fetchItineraryBySlug } from '../services/itinerariesApi';
import { resolveCoverImage, resolveDayImagesForItinerary } from '../utils/dayImageMatcher';
import { COMPANY } from '../data/company';
import { useEnquiry } from '../context/EnquiryContext';
import './DestinationDetailPage.css';
import './ItineraryPages.css';

const JOURNEY_TYPE_MAP = {
  domestic: 'Domestic',
  outbound: 'Outbound',
  inbound: 'Inbound',
  weddings: 'Destination Wedding',
  mice: 'Meetings & Incentive',
};

function formatMealsBadge(mealsCode) {
  const code = String(mealsCode || '').trim().toUpperCase();
  if (!code) return '';
  if (code === 'B') return 'Breakfast';
  if (code === 'L') return 'Lunch';
  if (code === 'D') return 'Dinner';
  if (code === 'L/D') return 'Lunch & Dinner';
  if (code === 'B/L/D') return 'Breakfast · Lunch · Dinner';
  if (code === 'B/D') return 'Breakfast & Dinner';
  return mealsCode;
}

export default function ItineraryDetailPage({ isQuote = false }) {
  const { slug } = useParams();
  const { openEnquiry } = useEnquiry();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [openDays, setOpenDays] = useState({});
  const [selectedTierIdx, setSelectedTierIdx] = useState(0);
  const [activeTab, setActiveTab] = useState('inclusions');

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchItineraryBySlug(slug)
      .then(({ item: fetched }) => {
        if (!active) return;
        setItem(fetched);
        if (fetched?.days?.length) {
          // Open all days by default for effortless brochure-style reading
          const allOpen = {};
          fetched.days.forEach((d) => {
            allOpen[d.dayNumber] = true;
          });
          setOpenDays(allOpen);
        }
        if (fetched?.inclusions?.length) setActiveTab('inclusions');
        else if (fetched?.exclusions?.length) setActiveTab('exclusions');
        else if (fetched?.flights?.length) setActiveTab('flights');
        else setActiveTab('terms');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <section className="contact-hero-plain">
        <div className="container">
          <span className="eyebrow">Loading Itinerary</span>
          <h1 className="display-title">Preparing your interactive travel plan...</h1>
        </div>
      </section>
    );
  }

  if (!item || (!isQuote && item.visibility === 'private')) {
    return (
      <>
        <PageMeta title="Itinerary Not Found" noIndex />
        <section className="contact-hero-plain">
          <div className="container">
            <span className="eyebrow">404 — Itinerary Unavailable</span>
            <h1 className="display-title">This itinerary or quotation could not be found.</h1>
            <p className="lead-copy">
              The proposal may have expired or been moved. Browse our curated tour packages or request a custom route.
            </p>
            <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
              <Link to="/packages/" className="btn btn--primary">
                Browse Tour Packages
              </Link>
              <Link to="/contact/" className="btn btn--outline">
                Contact Us
              </Link>
            </div>
          </div>
        </section>
      </>
    );
  }

  const privateMode = isQuote || item.visibility === 'private';
  const durationLabel =
    item.nights > 0
      ? `${item.nights} Nights / ${item.daysCount || item.nights + 1} Days`
      : `${item.daysCount || 1} Days`;

  const displayPrice =
    item.priceMode === 'tiers' && item.pricingTiers?.[selectedTierIdx]
      ? item.pricingTiers[selectedTierIdx].price
      : item.priceMode === 'request' || !item.priceDisplay
        ? 'Price on Request'
        : item.priceDisplay;

  const toggleAllDays = (expand) => {
    const next = {};
    (item.days || []).forEach((d) => {
      next[d.dayNumber] = expand;
    });
    setOpenDays(next);
  };

  const whatsappText = encodeURIComponent(
    `Hello ${COMPANY.name}, I would like to discuss / customise the itinerary "${item.title}" (${item.destinationName}${item.travelDates ? `, ${item.travelDates}` : ''}).`
  );

  return (
    <>
      <PageMeta
        title={`${item.title}`}
        description={
          item.summary ||
          `${item.destinationName} ${durationLabel} itinerary curated by Mantra Experiences LLP with stays, transfers, and day-by-day planning.`
        }
        path={privateMode ? `/quote/${item.slug}/` : `/packages/${item.slug}/`}
        noIndex={privateMode}
      />

      {/* Split Showcase Hero: Crisp Text Left + Unobstructed High-Clarity Photo Right */}
      <section className="itin-hero">
        <div className="container itin-hero__grid">
          <div className="itin-hero__inner">
            {privateMode && (
              <div
                style={{
                  display: 'inline-flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: '0.55rem',
                  marginBottom: '0.85rem',
                  padding: '0.42rem 0.85rem',
                  background: 'rgba(242, 139, 24, 0.16)',
                  border: '1px solid rgba(242, 139, 24, 0.45)',
                  fontSize: '0.8rem',
                  color: '#ffd69e',
                }}
              >
                <span className="itin-quote-pill">
                  <Lock size={11} /> Prepared Client Quotation
                </span>
                <span>
                  Custom proposal for <strong>{item.guestsSummary || item.destinationName}</strong>
                  {item.travelDates ? ` (${item.travelDates})` : ''}
                </span>
              </div>
            )}

            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <Link to="/packages/">Packages</Link>
              <span>/</span>
              <span className="breadcrumb__current">{item.destinationName}</span>
            </nav>

            <h1 className="display-title itin-hero__title">{item.title}</h1>
            {item.summary && <p className="itin-hero__tagline">{item.summary}</p>}

            <div className="itin-hero__actions">
              <button
                type="button"
                className="btn btn--primary"
                onClick={() =>
                  openEnquiry({
                    journeyType: JOURNEY_TYPE_MAP[item.category] || 'Domestic',
                    destination: `${item.destinationName} — ${item.title}`,
                  })
                }
              >
                Customise &amp; Book This Plan <ArrowRight size={16} />
              </button>
              <a
                href={`${COMPANY.whatsapp.url}?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline-light"
              >
                <MessageCircle size={16} /> Discuss on WhatsApp
              </a>
            </div>
          </div>

          <div className="itin-hero__showcase">
            <div className="itin-hero__frame media-frame">
              <SafeImage
                src={resolveCoverImage(item)}
                alt={item.destinationName}
                eager
              />
            </div>
            <div className="itin-hero__caption">
              <span>{item.destinationName}</span>
              <strong>{item.theme || durationLabel}</strong>
            </div>
          </div>
        </div>
      </section>

      {/* Key Facts Bar */}
      <div className="dest-facts-bar">
        <div className="container itin-facts-strip">
          <div className="dest-fact">
            <Clock size={17} />
            <div>
              <span>Duration</span>
              <strong>{durationLabel}</strong>
            </div>
          </div>
          {item.travelDates && (
            <div className="dest-fact">
              <Calendar size={17} />
              <div>
                <span>Dates / Season</span>
                <strong>{item.travelDates}</strong>
              </div>
            </div>
          )}
          {item.guestsSummary && (
            <div className="dest-fact">
              <Users size={17} />
              <div>
                <span>Guests &amp; Rooms</span>
                <strong>
                  {item.guestsSummary}
                  {item.roomsSummary ? ` · ${item.roomsSummary}` : ''}
                </strong>
              </div>
            </div>
          )}
          {item.mealPlan && (
            <div className="dest-fact">
              <Utensils size={17} />
              <div>
                <span>Meal Plan</span>
                <strong>{item.mealPlan}</strong>
              </div>
            </div>
          )}
          <div className="dest-fact">
            <div>
              <span>Package Estimate</span>
              <strong>{displayPrice}</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing Tiers & Optional Supplements */}
      {(item.pricingTiers?.length > 0 || item.supplements?.length > 0) && (
        <section className="section section--white">
          <div className="container">
            <Reveal className="section-header-split">
              <div>
                <span className="eyebrow">Interactive Tariff Selector</span>
                <h2 className="section-title">Select group size or occupancy tier.</h2>
              </div>
              <p className="lead-copy">
                Click any tier below to highlight applicable per-person pricing and update the trip summary.
              </p>
            </Reveal>

            {item.pricingTiers?.length > 0 && (
              <div className="itin-pricing-grid">
                {item.pricingTiers.map((tier, idx) => (
                  <button
                    key={`${tier.label}-${idx}`}
                    type="button"
                    className={`itin-tier-card ${selectedTierIdx === idx ? 'is-selected' : ''}`}
                    onClick={() => setSelectedTierIdx(idx)}
                  >
                    {tier.period && (
                      <span className="itin-tier-card__period">{tier.period}</span>
                    )}
                    <strong className="itin-tier-card__label">{tier.label}</strong>
                    <span className="itin-tier-card__price">{tier.price}</span>
                  </button>
                ))}
              </div>
            )}

            {item.supplements?.length > 0 && (
              <div className="dest-highlights-box" style={{ marginTop: '1.5rem' }}>
                <span className="eyebrow">Optional Add-Ons &amp; Supplements</span>
                <ul style={{ marginTop: '0.75rem' }}>
                  {item.supplements.map((sup, idx) => (
                    <li key={idx}>
                      <Check size={16} />
                      <span>{sup}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Brochure 2-Column Body: Timeline (Left) + Sticky Summary Card (Right) */}
      {item.days?.length > 0 && (
        <section className="section section--ivory">
          <div className="container">
            <div className="section-header-split">
              <div>
                <span className="eyebrow">Curated Day-by-Day Flow</span>
                <h2 className="section-title">Your {durationLabel} itinerary.</h2>
              </div>
              <div className="itin-day-controls">
                <button
                  type="button"
                  className="btn btn--outline btn--sm"
                  onClick={() => toggleAllDays(true)}
                >
                  Expand All
                </button>
                <button
                  type="button"
                  className="btn btn--outline btn--sm"
                  onClick={() => toggleAllDays(false)}
                >
                  Collapse All
                </button>
              </div>
            </div>

            <div className="itin-brochure-grid">
              <div className="itin-timeline">
                {(() => {
                  const resolvedDayImages = resolveDayImagesForItinerary(item.days, item);
                  return item.days.map((day, dIdx) => {
                    const isOpen = !!openDays[day.dayNumber];
                    const mealText = formatMealsBadge(day.meals);
                    const dayImg = resolvedDayImages[dIdx];
                    return (
                      <article key={day.dayNumber} className="itin-day-card">
                        <button
                          type="button"
                          className="itin-day-card__trigger"
                          aria-expanded={isOpen}
                          onClick={() =>
                            setOpenDays((prev) => ({
                              ...prev,
                              [day.dayNumber]: !prev[day.dayNumber],
                            }))
                          }
                        >
                          <span className="itin-day-card__num">
                            Day {String(day.dayNumber).padStart(2, '0')}
                          </span>
                          <div className="itin-day-card__head">
                            <h3>{day.title}</h3>
                            {(day.dateLabel || day.weekday || mealText) && (
                              <div className="itin-day-card__sub">
                                {(day.dateLabel || day.weekday) && (
                                  <span>
                                    {[day.dateLabel, day.weekday].filter(Boolean).join(' · ')}
                                  </span>
                                )}
                                {mealText && (
                                  <span className="itin-meals-badge">
                                    <Utensils size={12} /> {mealText}
                                  </span>
                                )}
                              </div>
                            )}
                          </div>
                          <ChevronDown
                            size={18}
                            style={{
                              transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                              transition: 'transform 0.2s ease',
                            }}
                          />
                        </button>

                        {isOpen && (
                          <div className="itin-day-card__body">
                            <div className="itin-day-layout">
                              {dayImg && (
                                <figure className="itin-day-media media-frame">
                                  <SafeImage
                                    src={dayImg}
                                    alt={`Day ${day.dayNumber}: ${day.title} — ${item.destinationName}`}
                                  />
                                  <figcaption className="itin-day-media__cap">
                                    Day {String(day.dayNumber).padStart(2, '0')}
                                  </figcaption>
                                </figure>
                              )}
                              <div className="itin-day-copy">
                                {day.slots?.length > 0 ? (
                                  <div className="itin-slots-list">
                                    {day.slots.map((slot, sIdx) => (
                                      <div key={sIdx} className="itin-slot-row">
                                        <strong>{slot.time || 'Schedule'}</strong>
                                        <span>{slot.activity}</span>
                                      </div>
                                    ))}
                                  </div>
                                ) : (
                                  <p>{day.summary}</p>
                                )}
                              </div>
                            </div>
                          </div>
                        )}
                      </article>
                    );
                  });
                })()}
              </div>

              <aside className="itin-sidebar">
                <div className="itin-summary-card">
                  <div className="itin-summary-card__price">
                    <small>
                      {item.priceMode === 'tiers' && item.pricingTiers?.[selectedTierIdx]
                        ? `Selected Tier · ${item.pricingTiers[selectedTierIdx].label}`
                        : 'Package Estimate'}
                    </small>
                    <strong>{displayPrice}</strong>
                  </div>

                  <div className="itin-summary-list">
                    <div className="itin-summary-row">
                      <span>Destination</span>
                      <strong>{item.destinationName}</strong>
                    </div>
                    <div className="itin-summary-row">
                      <span>Duration</span>
                      <strong>{durationLabel}</strong>
                    </div>
                    {item.theme && (
                      <div className="itin-summary-row">
                        <span>Journey Style</span>
                        <strong>{item.theme}</strong>
                      </div>
                    )}
                    {item.travelDates && (
                      <div className="itin-summary-row">
                        <span>Travel Window</span>
                        <strong>{item.travelDates}</strong>
                      </div>
                    )}
                    {item.mealPlan && (
                      <div className="itin-summary-row">
                        <span>Meal Plan</span>
                        <strong>{item.mealPlan}</strong>
                      </div>
                    )}
                    {item.hotelCategory && (
                      <div className="itin-summary-row">
                        <span>Hotel Standard</span>
                        <strong>{item.hotelCategory}</strong>
                      </div>
                    )}
                  </div>

                  <div className="itin-summary-actions">
                    <button
                      type="button"
                      className="btn btn--primary"
                      onClick={() =>
                        openEnquiry({
                          journeyType: JOURNEY_TYPE_MAP[item.category] || 'Domestic',
                          destination: `${item.destinationName} — ${item.title}`,
                        })
                      }
                    >
                      Request Custom Proposal <ArrowRight size={15} />
                    </button>
                    <a
                      href={`${COMPANY.whatsapp.url}?text=${whatsappText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--navy"
                    >
                      <MessageCircle size={15} /> WhatsApp Travel Desk
                    </a>
                    <button
                      type="button"
                      className="btn btn--outline btn--sm"
                      onClick={() => window.print()}
                    >
                      <Printer size={14} /> Print / Save as PDF
                    </button>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>
      )}

      {/* Hotels Cards */}
      {item.hotels?.length > 0 && (
        <section className="section section--white">
          <div className="container">
            <Reveal className="section-header-split">
              <div>
                <span className="eyebrow">Accommodation Overview</span>
                <h2 className="section-title">Envisaged hotels &amp; stays.</h2>
              </div>
              {item.roomsSummary && (
                <p className="lead-copy">Room Configuration: {item.roomsSummary}</p>
              )}
            </Reveal>

            <div className="itin-hotels-grid">
              {item.hotels.map((h, idx) => (
                <article key={idx} className="itin-hotel-card">
                  <div className="itin-hotel-card__top">
                    <span>
                      <Building2 size={13} style={{ display: 'inline', marginRight: '0.3rem' }} />
                      {h.city || item.destinationName}
                    </span>
                    <span>{h.nights || `${item.nights || ''} Nights`}</span>
                  </div>
                  <h3>{h.hotelName}</h3>
                  {(h.roomCategory || h.category) && (
                    <p className="itin-hotel-card__room">
                      {[h.roomCategory, h.category].filter(Boolean).join(' · ')}
                    </p>
                  )}
                  <span className="itin-hotel-card__status">
                    {h.status || 'Subject to Availability'}
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Interactive Tabs: Inclusions / Exclusions / Flights / Terms */}
      <section className="section section--ivory">
        <div className="container container--narrow">
          <div className="itin-tabs-bar" role="tablist" aria-label="Itinerary Terms & Details">
            {item.inclusions?.length > 0 && (
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'inclusions'}
                className={`itin-tab-btn ${activeTab === 'inclusions' ? 'is-active' : ''}`}
                onClick={() => setActiveTab('inclusions')}
              >
                Cost Includes ({item.inclusions.length})
              </button>
            )}
            {item.exclusions?.length > 0 && (
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'exclusions'}
                className={`itin-tab-btn ${activeTab === 'exclusions' ? 'is-active' : ''}`}
                onClick={() => setActiveTab('exclusions')}
              >
                Exclusions ({item.exclusions.length})
              </button>
            )}
            {item.flights?.length > 0 && (
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'flights'}
                className={`itin-tab-btn ${activeTab === 'flights' ? 'is-active' : ''}`}
                onClick={() => setActiveTab('flights')}
              >
                Airfare &amp; Baggage
              </button>
            )}
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'terms'}
              className={`itin-tab-btn ${activeTab === 'terms' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('terms')}
            >
              Payment, Cancellation &amp; Notes
            </button>
          </div>

          <div className="dest-highlights-box">
            {activeTab === 'inclusions' && (
              <ul className="itin-bullet-list">
                {(item.inclusions || []).map((inc, idx) => (
                  <li key={idx}>
                    <Check size={16} />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            )}

            {activeTab === 'exclusions' && (
              <ul className="itin-bullet-list">
                {(item.exclusions || []).map((exc, idx) => (
                  <li key={idx}>
                    <X size={16} style={{ color: '#b43d3d' }} />
                    <span>{exc}</span>
                  </li>
                ))}
              </ul>
            )}

            {activeTab === 'flights' && (
              <ul className="itin-bullet-list">
                {(item.flights || []).map((fl, idx) => (
                  <li key={idx}>
                    <Plane size={16} />
                    <span>{fl}</span>
                  </li>
                ))}
              </ul>
            )}

            {activeTab === 'terms' && (
              <div style={{ display: 'grid', gap: '1rem' }}>
                {item.paymentTerms && (
                  <div>
                    <span className="eyebrow">Payment Terms</span>
                    <p style={{ marginTop: '0.35rem', fontWeight: 600 }}>{item.paymentTerms}</p>
                  </div>
                )}
                {item.cancellationPolicy?.length > 0 && (
                  <div>
                    <span className="eyebrow">Cancellation Schedule</span>
                    <ul className="itin-bullet-list" style={{ marginTop: '0.5rem' }}>
                      {item.cancellationPolicy.map((c, idx) => (
                        <li key={idx}>
                          <span>•</span>
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {item.termsNotes?.length > 0 && (
                  <div>
                    <span className="eyebrow">Important Booking Notes</span>
                    <ul className="itin-bullet-list" style={{ marginTop: '0.5rem' }}>
                      {item.termsNotes.map((t, idx) => (
                        <li key={idx}>
                          <span>•</span>
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {!item.paymentTerms &&
                  !item.cancellationPolicy?.length &&
                  !item.termsNotes?.length && (
                    <p>Standard hotel and airline check-in/cancellation policies apply at booking time.</p>
                  )}
              </div>
            )}
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow={`${item.destinationName} Planning Desk`}
        title={`Like this ${item.destinationName} flow? Let’s tailor it for your dates.`}
        subtitle="Modify hotels, room configurations, flights, or sightseeing pace directly with our specialists."
        journeyType={JOURNEY_TYPE_MAP[item.category] || 'Domestic'}
        destination={item.destinationName}
      />
    </>
  );
}
