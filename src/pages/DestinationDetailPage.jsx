import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Calendar, ChevronRight, Clock, MapPin, Check, X } from 'lucide-react';
import PageMeta from '../components/common/PageMeta';
import SafeImage from '../components/common/SafeImage';
import Reveal from '../components/common/Reveal';
import DestinationCard from '../components/common/DestinationCard';
import CtaBanner from '../components/common/CtaBanner';
import PackageCard from '../components/itineraries/PackageCard';
import { fetchPublicItineraries } from '../services/itinerariesApi';
import { resolveDayImagesForItinerary } from '../utils/dayImageMatcher';
import { subscribeItinerarySync } from '../utils/weddingHelpers';
import './ItineraryPages.css';
import {
  getDestinationByCategoryAndSlug,
  getRelatedDestinations,
  getDestinationUrl,
} from '../data/destinationsIndex';
import { INDIA_INBOUND_SUBDESTINATIONS } from '../data/destinationsInbound';
import { buildCanonicalUrl, SITE_URL } from '../config/site';
import { useEnquiry } from '../context/EnquiryContext';
import './DestinationDetailPage.css';

const CATEGORY_META = {
  domestic: { label: 'Domestic Travel', path: '/domestic/' },
  outbound: { label: 'Outbound Travel', path: '/outbound/' },
  inbound: { label: 'Inbound Travel', path: '/inbound/' },
};

/**
 * Generates a unique 140-155 character meta description using complete phrases
 * (avoiding mid-clause truncation).
 */
function buildDestinationDescription(dest) {
  const cleanHighlight = (dest.highlights?.[0] || dest.tagline || '').replace(/\.$/, '');
  const cleanTagline = (dest.tagline || '').replace(/\.$/, '');
  const candidates = [
    `Explore ${dest.name} (${dest.region}) with Mantra Experiences: ${cleanHighlight}. Best time: ${dest.bestTime}.`,
    `Explore ${dest.name} (${dest.region}) with Mantra Experiences: ${cleanTagline}. Best time: ${dest.bestTime}.`,
    `Discover ${dest.name} (${dest.region}) with Mantra Experiences: ${cleanHighlight}. Duration: ${dest.idealDuration}.`,
    `Discover ${dest.name} (${dest.region}) with Mantra Experiences: ${cleanTagline}.`,
    `Plan bespoke ${dest.name} tours in ${dest.region} with Mantra Experiences LLP: ${cleanTagline}.`,
    `Plan bespoke ${dest.name} holidays (${dest.region}) — custom itineraries, vetted stays & end-to-end support by Mantra Experiences LLP.`,
  ];

  const exactFit = candidates.find((c) => c.length >= 140 && c.length <= 155);
  if (exactFit) return exactFit;

  // Pad the longest candidate under 140 chars with complete tail sentences.
  const under140 = candidates.filter((c) => c.length < 140).sort((a, b) => b.length - a.length);
  const tails = [
    ` Ideal duration: ${dest.idealDuration}.`,
    ` Best time: ${dest.bestTime}.`,
    ' Custom itineraries & concierge support.',
    ' Tailored stays & local transfers.',
    ' Tailored travel planning.',
  ];
  for (const base of under140) {
    for (const tail of tails) {
      const joined = `${base}${tail}`;
      if (joined.length >= 140 && joined.length <= 155) return joined;
    }
  }

  // Fallback: take the longest candidate under 155 without mid-word cut.
  const under155 = candidates.filter((c) => c.length <= 155).sort((a, b) => b.length - a.length);
  if (under155[0]) return under155[0];

  return `Discover ${dest.name} with custom itineraries, vetted stays, private transfers, and responsive planning from Mantra Experiences LLP.`.slice(0, 155);
}

export default function DestinationDetailPage() {
  const { category, slug } = useParams();
  const { openEnquiry } = useEnquiry();
  const [lightboxImg, setLightboxImg] = useState(null);
  const [livePackages, setLivePackages] = useState([]);

  const destination = getDestinationByCategoryAndSlug(category, slug);

  useEffect(() => {
    if (!destination?.slug) return;
    let active = true;
    const loadDestPkgs = () => {
      fetchPublicItineraries({ destinationSlug: destination.slug })
        .then(({ items }) => {
          if (active) setLivePackages(items || []);
        })
        .catch(() => {});
    };
    loadDestPkgs();
    const unsubscribe = subscribeItinerarySync(loadDestPkgs);
    return () => {
      active = false;
      unsubscribe();
    };
  }, [destination?.slug]);

  if (!destination) {
    return (
      <>
        <PageMeta title="Destination Not Found" noIndex />
        <section className="contact-hero-plain">
          <div className="container">
            <span className="eyebrow">Destination Not Found</span>
            <h1 className="display-title">We couldn’t find that destination guide.</h1>
            <p className="lead-copy">
              Explore our full Domestic, Outbound, or Inbound collections, or start a custom travel enquiry for any destination worldwide.
            </p>
          </div>
        </section>
        <section className="section section--ivory">
          <div className="container">
            <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
              <Link to="/domestic/" className="btn btn--navy">Domestic India</Link>
              <Link to="/outbound/" className="btn btn--navy">Outbound World</Link>
              <Link to="/inbound/" className="btn btn--outline">Inbound Travel</Link>
            </div>
          </div>
        </section>
      </>
    );
  }

  const catMeta = CATEGORY_META[destination.category] || CATEGORY_META.outbound;
  const related = getRelatedDestinations(destination);
  const subDestinations =
    destination.slug === 'india' && destination.category === 'inbound'
      ? INDIA_INBOUND_SUBDESTINATIONS
      : [];

  const canonicalPath = getDestinationUrl(destination);
  const ogSlug = `dest-${destination.category}-${destination.slug}`;
  const metaDescription = buildDestinationDescription(destination);

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: catMeta.label, path: catMeta.path },
    ...(destination.parentSlug
      ? [
          {
            name: destination.parentName,
            path: `/destinations/inbound/${destination.parentSlug}/`,
          },
        ]
      : []),
    { name: destination.name, path: canonicalPath },
  ];

  const touristDestinationSchema = {
    '@context': 'https://schema.org',
    '@type': 'TouristDestination',
    name: destination.name,
    description: metaDescription,
    url: buildCanonicalUrl(canonicalPath),
    image: `${SITE_URL}${destination.heroImage}`,
    touristType: destination.journeyType,
  };

  const faqSchema =
    Array.isArray(destination.faqs) && destination.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: destination.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <>
      <PageMeta
        title={`${destination.name} — ${catMeta.label}`}
        description={metaDescription}
        path={canonicalPath}
        ogSlug={ogSlug}
        breadcrumbs={breadcrumbs}
        structuredData={[touristDestinationSchema, faqSchema].filter(Boolean)}
      />

      {/* 1. CINEMATIC HERO + BREADCRUMB */}
      <section className="dest-hero">
        <div className="dest-hero__media">
          <SafeImage src={destination.heroImage} alt={destination.heroAlt} eager />
        </div>
        <div className="dest-hero__scrim" aria-hidden="true" />

        <div className="container dest-hero__inner">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} />
            <Link to={catMeta.path}>{catMeta.label}</Link>
            <ChevronRight size={14} />
            {destination.parentSlug ? (
              <>
                <Link to={`/destinations/inbound/${destination.parentSlug}/`}>
                  {destination.parentName}
                </Link>
                <ChevronRight size={14} />
              </>
            ) : (
              <>
                <span>{destination.region}</span>
                <ChevronRight size={14} />
              </>
            )}
            <span aria-current="page" className="breadcrumb__current">
              {destination.name}
            </span>
          </nav>

          <h1 className="display-title dest-hero__title">{destination.name}</h1>
          <p className="dest-hero__tagline">{destination.tagline}</p>

          <div className="dest-hero__actions">
            <button
              type="button"
              className="btn btn--primary"
              onClick={() =>
                openEnquiry({
                  journeyType: destination.journeyType,
                  destination: destination.name,
                })
              }
            >
              Plan Your {destination.name} Journey <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* Key Facts Strip */}
      <div className="dest-facts-bar">
        <div className="container dest-facts-grid">
          <div className="dest-fact">
            <MapPin size={17} />
            <div>
              <span>Region / Category</span>
              <strong>{destination.region}</strong>
            </div>
          </div>
          <div className="dest-fact">
            <Calendar size={17} />
            <div>
              <span>Recommended Season</span>
              <strong>{destination.bestTime}</strong>
            </div>
          </div>
          <div className="dest-fact">
            <Clock size={17} />
            <div>
              <span>Suggested Duration</span>
              <strong>{destination.idealDuration}</strong>
            </div>
          </div>
        </div>
      </div>

      {/* 2. EDITORIAL INTRODUCTION + HIGHLIGHTS */}
      <section className="section section--ivory">
        <div className="container dest-overview-grid">
          <Reveal className="dest-overview__intro">
            <span className="eyebrow">Editorial Overview</span>
            <h2 className="section-title">Discovering {destination.name} with Mantra</h2>
            <p className="lead-copy">{destination.editorialIntro}</p>

            <div className="dest-overview__cta">
              <button
                type="button"
                className="btn btn--navy"
                onClick={() =>
                  openEnquiry({
                    journeyType: destination.journeyType,
                    destination: destination.name,
                  })
                }
              >
                Request Custom {destination.name} Proposal
              </button>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="dest-highlights-box">
            <span className="eyebrow">Destination Highlights</span>
            <h3>What defines the journey</h3>
            <ul>
              {destination.highlights.map((h) => (
                <li key={h}>
                  <Check size={16} />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* 3. EXPERIENCES & ATTRACTIONS */}
      {destination.experiences?.length > 0 && (
        <section className="section section--white">
          <div className="container">
            <Reveal className="section-header-split">
              <div>
                <span className="eyebrow">Curated Experiences</span>
                <h2 className="section-title">Signature moments &amp; attractions.</h2>
              </div>
              <p className="lead-copy">
                Every experience is paced to your preferences, pairing iconic landmarks with quiet regional depth.
              </p>
            </Reveal>

            <div className="dest-exp-grid">
              {destination.experiences.map((exp, idx) => (
                <Reveal key={exp.title} delay={idx * 0.06} className="dest-exp-card">
                  <span className="dest-exp-card__num">0{idx + 1}</span>
                  <h3>{exp.title}</h3>
                  <p>{exp.detail}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Optional: Best Time Detail (rendered only when populated) */}
      {destination.bestTimeDetail && Object.keys(destination.bestTimeDetail).length > 0 && (
        <section className="section section--ivory">
          <div className="container">
            <Reveal className="section-header-split">
              <div>
                <span className="eyebrow">Seasonal Planning</span>
                <h2 className="section-title">When to visit {destination.name}.</h2>
              </div>
            </Reveal>
            <div className="dest-season-grid">
              {Object.entries(destination.bestTimeDetail).map(([season, note]) => (
                <div key={season} className="dest-season-card">
                  <h3>{season}</h3>
                  <p>{note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Optional: How To Reach (rendered only when populated) */}
      {Array.isArray(destination.howToReach) && destination.howToReach.length > 0 && (
        <section className="section section--white">
          <div className="container">
            <Reveal className="section-header-split">
              <div>
                <span className="eyebrow">Getting There</span>
                <h2 className="section-title">How to reach {destination.name}.</h2>
              </div>
            </Reveal>
            <div className="dest-exp-grid">
              {destination.howToReach.map((item) => (
                <div key={item.mode} className="dest-exp-card">
                  <h3>{item.mode}</h3>
                  <p>{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Optional: Sample Itinerary (rendered only when populated) */}
      {Array.isArray(destination.sampleItinerary) && destination.sampleItinerary.length > 0 && (
        <section className="section section--ivory">
          <div className="container">
            <Reveal className="section-header-split">
              <div>
                <span className="eyebrow">Indicative Route</span>
                <h2 className="section-title">Sample day-by-day flow.</h2>
              </div>
            </Reveal>
            <div className="dest-itinerary-list">
              {(() => {
                const sampleImages = resolveDayImagesForItinerary(destination.sampleItinerary, {
                  destinationName: destination.name,
                  destinationSlug: destination.slug,
                  category: destination.category,
                  coverImage: destination.heroImage,
                });
                return destination.sampleItinerary.map((item, idx) => (
                  <div key={item.day} className="dest-itinerary-row">
                    <span className="dest-itinerary-day">Day {String(item.day).padStart(2, '0')}</span>
                    <div className="dest-itinerary-media media-frame">
                      <SafeImage
                        src={item.image || sampleImages[idx] || destination.heroImage}
                        alt={`Day ${item.day}: ${item.title} — ${destination.name}`}
                      />
                    </div>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.summary}</p>
                    </div>
                  </div>
                ));
              })()}
            </div>
          </div>
        </section>
      )}

      {/* Optional: Inclusions (rendered only when populated) */}
      {Array.isArray(destination.inclusions) && destination.inclusions.length > 0 && (
        <section className="section section--white">
          <div className="container">
            <Reveal className="section-header-split">
              <div>
                <span className="eyebrow">Journey Inclusions</span>
                <h2 className="section-title">What is typically arranged.</h2>
              </div>
            </Reveal>
            <div className="dest-highlights-box">
              <ul>
                {destination.inclusions.map((inc) => (
                  <li key={inc}>
                    <Check size={16} />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* India Inbound Sub-Destinations (when viewing /destinations/inbound/india/) */}
      {subDestinations.length > 0 && (
        <section className="section section--ivory">
          <div className="container">
            <Reveal className="section-header-split">
              <div>
                <span className="eyebrow">Inbound India Circuits</span>
                <h2 className="section-title">Explore India by region.</h2>
              </div>
              <p className="lead-copy">
                Dedicated regional itineraries tailored for international visitors arriving across India.
              </p>
            </Reveal>
            <div className="dest-grid">
              {subDestinations.map((sub) => (
                <DestinationCard key={sub.slug} destination={sub} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. IMAGE GALLERY */}
      {destination.gallery?.length > 0 && (
        <section className="section section--navy dest-gallery-section">
          <div className="container">
            <Reveal className="section-header-split">
              <div>
                <span className="eyebrow">Visual Journal</span>
                <h2 className="section-title">Scenes from {destination.name}.</h2>
              </div>
              <p className="lead-copy">Select any photograph to view in full detail.</p>
            </Reveal>

            <div className="dest-gallery-grid">
              {destination.gallery.map((img, i) => (
                <button
                  key={img.src}
                  type="button"
                  className="dest-gallery-item media-frame"
                  onClick={() => setLightboxImg(img)}
                  aria-label={`View larger image ${i + 1}: ${img.alt}`}
                >
                  <SafeImage src={img.src} alt={img.alt} />
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Optional: FAQs (rendered only when populated; paired with FAQPage JSON-LD) */}
      {Array.isArray(destination.faqs) && destination.faqs.length > 0 && (
        <section className="section section--white">
          <div className="container container--narrow">
            <Reveal style={{ marginBottom: '2rem' }}>
              <span className="eyebrow">Traveller Questions</span>
              <h2 className="section-title" style={{ marginTop: '0.65rem' }}>
                Frequently asked questions about {destination.name}.
              </h2>
            </Reveal>
            <div className="dest-faq-list">
              {destination.faqs.map((faq) => (
                <details key={faq.question} className="dest-faq-item">
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Live Uploaded Packages matching this destination */}
      {livePackages.length > 0 && (
        <section className="section section--white">
          <div className="container">
            <Reveal className="section-header-split">
              <div>
                <span className="eyebrow">Ready-to-Book Itineraries</span>
                <h2 className="section-title">Curated {destination.name} packages.</h2>
              </div>
              <Link to="/packages/" className="editorial-link">
                View All Tour Packages
              </Link>
            </Reveal>
            <div className="pkg-grid">
              {livePackages.map((pkg) => (
                <PackageCard key={pkg.id || pkg.slug} itinerary={pkg} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. RELATED DESTINATIONS */}
      {related.length > 0 && (
        <section className="section section--ivory">
          <div className="container">
            <Reveal className="section-header-split">
              <div>
                <span className="eyebrow">Continue Exploring</span>
                <h2 className="section-title">Related destinations.</h2>
              </div>
              <Link to={catMeta.path} className="editorial-link">
                Back to {catMeta.label}
              </Link>
            </Reveal>

            <div className="dest-grid">
              {related.map((rel) => (
                <DestinationCard key={`${rel.category}-${rel.slug}`} destination={rel} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. PREFILLED ENQUIRY CTA */}
      <CtaBanner
        eyebrow={`${destination.name} Travel Desk`}
        title={`Ready to plan your ${destination.name} journey?`}
        subtitle={`Our enquiry brief will be prefilled for ${destination.name} (${destination.journeyType}) so you can refine dates, party size, and send directly.`}
        journeyType={destination.journeyType}
        destination={destination.name}
      />

      {/* Lightbox Modal */}
      {lightboxImg && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxImg(null)}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setLightboxImg(null)}
            aria-label="Close image preview"
          >
            <X size={24} />
          </button>
          <div className="lightbox-frame" onClick={(e) => e.stopPropagation()}>
            <SafeImage src={lightboxImg.src} alt={lightboxImg.alt} />
            <p>{lightboxImg.alt}</p>
          </div>
        </div>
      )}
    </>
  );
}
