import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Compass, Globe2, MapPin, HeartHandshake, Briefcase, Lock, Sparkles } from 'lucide-react';
import PageMeta from '../components/common/PageMeta';
import SafeImage from '../components/common/SafeImage';
import Reveal from '../components/common/Reveal';
import CtaBanner from '../components/common/CtaBanner';
import DestinationCard from '../components/common/DestinationCard';
import TestimonialsSection from '../components/common/TestimonialsSection';
import { COMPANY, buildTravelAgencySchema } from '../data/company';
import { DOMESTIC_DESTINATIONS } from '../data/destinationsDomestic';
import { OUTBOUND_DESTINATIONS } from '../data/destinationsOutbound';
import { INBOUND_COUNTRIES } from '../data/destinationsInbound';
import { SPECIAL_PACKAGES } from '../data/specialPackagesData';
import { getDestinationUrl } from '../data/destinationsIndex';
import {
  HERO_MEDIA,
  WHY_MANTRA_PILLARS,
  APPROACH_STAGES,
  WEDDING_COLLECTIONS,
  MICE_CAPABILITIES,
} from '../data/servicesData';
import { useEnquiry } from '../context/EnquiryContext';
import PackageCard from '../components/itineraries/PackageCard';
import { fetchPublicItineraries } from '../services/itinerariesApi';
import { isWeddingItinerary, subscribeItinerarySync } from '../utils/weddingHelpers';
import './ItineraryPages.css';
import './HomePage.css';

const JOURNEY_PRACTICES = [
  {
    num: '01',
    accent: 'domestic',
    title: 'Domestic Travel',
    subtitle: 'Kashmir · Ladakh · Rajasthan · Kerala · Northeast',
    description: 'Thoughtfully paced journeys across India’s mountain valleys, heritage forts, backwaters, and coastal retreats.',
    to: '/domestic/',
    icon: MapPin,
  },
  {
    num: '02',
    accent: 'outbound',
    title: 'Outbound Travel',
    subtitle: 'Europe · Asia · Middle East · Africa · Americas · Polar',
    description: 'Bespoke international itineraries spanning alpine rail routes, island lagoons, safaris, and Arctic & Antarctic voyages.',
    to: '/outbound/',
    icon: Globe2,
  },
  {
    num: '03',
    accent: 'inbound',
    title: 'Inbound Travel',
    subtitle: 'India · Nepal · Sri Lanka · Bhutan · Maldives',
    description: 'Warm, reliable ground-handling and cultural curation for international travellers arriving across the subcontinent.',
    to: '/inbound/',
    icon: Compass,
  },
  {
    num: '04',
    accent: 'wedding',
    title: 'Destination Weddings',
    subtitle: 'Palace · Coastal · Mountain · International Venues',
    description: 'Dedicated guest travel logistics, room-block coordination, and celebration travel planning for milestone weddings.',
    to: '/destination-weddings/',
    icon: HeartHandshake,
  },
  {
    num: '05',
    accent: 'mice',
    title: 'Meetings & Incentive',
    subtitle: 'Corporate Offsites · Reward Travel · Team Programmes',
    description: 'Goal-driven corporate meetings, executive retreats, and employee incentive journeys tailored to your organisation.',
    to: '/meetings-incentive/',
    icon: Briefcase,
  },
  {
    num: '06',
    accent: 'domestic',
    title: 'Special Packages',
    subtitle: 'Senior Citizen · Ladies · Honeymoon · Spiritual · Adventure · Wellness',
    description: '16 curated travel styles tailored around your group, age, comfort pace, and personal interests with live packages.',
    to: '/special-packages/',
    icon: Sparkles,
  },
];

const OUTBOUND_TABS = [
  {
    id: 'europe',
    label: 'Europe & Polar',
    slugs: ['switzerland', 'italy', 'greece', 'iceland'],
  },
  {
    id: 'asia',
    label: 'Asia & Indian Ocean',
    slugs: ['japan', 'maldives', 'bali', 'singapore'],
  },
  {
    id: 'meafrica',
    label: 'Middle East & Africa',
    slugs: ['dubai', 'kenya', 'south-africa', 'mauritius'],
  },
  {
    id: 'americas',
    label: 'Americas & Oceania',
    slugs: ['australia', 'new-zealand', 'canada', 'usa'],
  },
];

export default function HomePage() {
  const { openEnquiry } = useEnquiry();
  const shouldReduceMotion = useReducedMotion();
  const [outboundTab, setOutboundTab] = useState('europe');
  const [weddingPackages, setWeddingPackages] = useState([]);

  useEffect(() => {
    let active = true;
    const loadWeddingPackages = () => {
      fetchPublicItineraries()
        .then(({ items }) => {
          if (!active) return;
          setWeddingPackages((items || []).filter(isWeddingItinerary).slice(0, 3));
        })
        .catch(() => {});
    };
    loadWeddingPackages();
    const unsubscribe = subscribeItinerarySync(loadWeddingPackages);
    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const domesticShow = DOMESTIC_DESTINATIONS.slice(0, 3); // Kashmir, Ladakh, Rajasthan
  const activeTabGroup = OUTBOUND_TABS.find((t) => t.id === outboundTab) || OUTBOUND_TABS[0];
  const outboundShow = activeTabGroup.slugs
    .map((slug) => OUTBOUND_DESTINATIONS.find((d) => d.slug === slug))
    .filter(Boolean);

  const featuredMixed = [
    DOMESTIC_DESTINATIONS.find((d) => d.slug === 'kashmir'),
    OUTBOUND_DESTINATIONS.find((d) => d.slug === 'switzerland'),
    OUTBOUND_DESTINATIONS.find((d) => d.slug === 'maldives'),
    DOMESTIC_DESTINATIONS.find((d) => d.slug === 'kerala'),
    INBOUND_COUNTRIES.find((d) => d.slug === 'bhutan'),
    OUTBOUND_DESTINATIONS.find((d) => d.slug === 'japan'),
  ].filter(Boolean);

  const inboundMosaic = [
    ...INBOUND_COUNTRIES,
    OUTBOUND_DESTINATIONS.find((d) => d.slug === 'maldives'),
  ].filter(Boolean);

  const orgSchema = buildTravelAgencySchema('/');

  return (
    <>
      <PageMeta
        title="Mantra Experiences LLP | Domestic, International & Inbound Tours, Destination Weddings, MICE"
        description="Curated domestic, international & inbound tours, destination weddings, and corporate MICE travel planned from Faridabad & Delhi NCR across India."
        path="/"
        ogSlug="home"
        structuredData={orgSchema}
      />

      {/* 1. CINEMATIC HERO */}
      <section className="home-hero">
        <motion.div
          className="home-hero__bg"
          initial={shouldReduceMotion ? false : { scale: 1.07, opacity: 0.85 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <SafeImage src={HERO_MEDIA.homeHero} alt={HERO_MEDIA.homeHeroAlt} eager />
        </motion.div>
        <div className="home-hero__overlay" aria-hidden="true" />

        <div className="container home-hero__content">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="home-hero__inner"
          >
            <span className="home-hero__tagline">Mantra Experiences LLP · Travel New Path.</span>
            <h1 className="display-title home-hero__title">
              THE WORLD IS WAITING.
              <br />
              FIND YOUR WAY.
            </h1>
            <p className="home-hero__sub">
              From journeys across India to extraordinary experiences around the world, we bring thoughtfully curated travel experiences to life.
            </p>
            <div className="home-hero__actions">
              <a href="#explore-journeys" className="btn btn--primary">
                Explore Our Journeys <ArrowRight size={16} />
              </a>
              <Link to="/special-packages/" className="btn btn--outline-light">
                Special Packages
              </Link>
              <button
                type="button"
                className="btn btn--outline-light"
                onClick={() => openEnquiry()}
              >
                Plan Your Journey
              </button>
            </div>
          </motion.div>
        </div>

        <div className="home-hero__meta container">
          <div className="home-hero__practices" aria-hidden="true">
            <span>Domestic India</span>
            <span>International Outbound</span>
            <span>Inbound Subcontinent</span>
            <span>Destination Weddings</span>
            <span>Meetings &amp; Incentive</span>
          </div>
          <Link to="/admin/" className="hero-admin-pill">
            <Lock size={13} /> Admin Portal
          </Link>
        </div>
      </section>

      {/* 2. INTRODUCTION TO MANTRA EXPERIENCES */}
      <section className="section section--ivory home-intro">
        <div className="container home-intro__grid">
          <Reveal className="home-intro__copy">
            <span className="eyebrow">Travel New Path</span>
            <h2 className="section-title">
              Journeys composed with <em>precision</em>, warmth, and deep regional insight.
            </h2>
            <p className="lead-copy">
              Mantra Experiences LLP is an Indian travel house built for travellers and organisations who value thoughtful pacing over hurried checklists. Whether designing a private family circuit in Kashmir, welcoming international visitors into Rajasthan and Bhutan, or managing travel logistics for a hundred-room celebration, we plan every mile personally.
            </p>
            <div className="home-intro__links">
              <Link to="/about/" className="editorial-link">
                Discover Our Philosophy <ArrowUpRight size={15} />
              </Link>
              <button
                type="button"
                className="btn btn--navy"
                onClick={() => openEnquiry()}
              >
                Speak With a Specialist
              </button>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="home-intro__visual">
            <div className="home-intro__frame media-frame">
              <SafeImage src={HERO_MEDIA.introEditorial} alt={HERO_MEDIA.introEditorialAlt} />
            </div>
            <div className="home-intro__caption">
              <span>Tailored Itineraries · Personalised Care</span>
              <strong>Domestic, Outbound, Inbound, Weddings &amp; Corporate Incentives</strong>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. EXPLORE OUR JOURNEYS (Architectural Index) */}
      <section id="explore-journeys" className="section section--white home-practices">
        <div className="container">
          <Reveal className="section-header-split">
            <div>
              <span className="eyebrow">Explore Our Journeys</span>
              <h2 className="section-title">Six dedicated travel practices.</h2>
            </div>
            <p className="lead-copy">
              Every service line is handled with dedicated route knowledge, curated property partnerships, and responsive end-to-end support.
            </p>
          </Reveal>

          <div className="practices-list">
            {JOURNEY_PRACTICES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.num} delay={idx * 0.05}>
                  <Link
                    to={item.to}
                    className={`practice-row practice-row--${item.accent} icon-pop-trigger`}
                  >
                    <span className="practice-row__num">{item.num}</span>
                    <div className="practice-row__title">
                      <span className="practice-row__icon">
                        <Icon size={19} className="icon-pop-target" />
                      </span>
                      <div>
                        <h3>{item.title}</h3>
                        <span className="practice-row__sub">{item.subtitle}</span>
                      </div>
                    </div>
                    <p className="practice-row__desc">{item.description}</p>
                    <span className="practice-row__arrow">
                      Explore <ArrowUpRight size={16} />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. DOMESTIC TRAVEL SHOWCASE */}
      <section className="section section--ivory home-domestic">
        <div className="container">
          <div className="home-domestic__layout">
            <Reveal className="home-domestic__lead">
              <span className="eyebrow">Domestic Travel</span>
              <h2 className="section-title">Across the breadth of India.</h2>
              <p className="lead-copy">
                From Himalayan passes in Kashmir, Ladakh, Himachal, and Sikkim to desert palaces in Rajasthan, serene Kerala backwaters, and Northeast canyons — browse India by region or experience.
              </p>

              <div className="region-pill-cloud">
                {[
                  { label: 'North India', tone: 'blue' },
                  { label: 'South India', tone: 'teal' },
                  { label: 'East India', tone: 'orange' },
                  { label: 'West India', tone: 'rose' },
                  { label: 'Northeast India', tone: 'green' },
                  { label: 'Himalayan Destinations', tone: 'indigo' },
                  { label: 'Beaches', tone: 'teal' },
                  { label: 'Heritage', tone: 'orange' },
                  { label: 'Wildlife & Nature', tone: 'green' },
                ].map((tag) => (
                  <Link key={tag.label} to="/domestic/" className={`region-tag region-tag--${tag.tone}`}>
                    {tag.label}
                  </Link>
                ))}
              </div>

              <div className="home-domestic__cta">
                <Link to="/domestic/" className="btn btn--navy">
                  Browse All Domestic Destinations <ArrowRight size={16} />
                </Link>
              </div>
            </Reveal>

            <div className="home-domestic__cards">
              {domesticShow.map((dest, idx) => (
                <Reveal key={dest.slug} delay={idx * 0.08}>
                  <DestinationCard destination={dest} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. INTERNATIONAL (OUTBOUND) TRAVEL SHOWCASE */}
      <section className="section section--navy home-outbound">
        <div className="container">
          <Reveal className="home-outbound__top">
            <div>
              <span className="eyebrow">Outbound Travel</span>
              <h2 className="section-title">Worldwide horizons, including the Polar regions.</h2>
            </div>
            <Link to="/outbound/" className="editorial-link">
              View All International Destinations <ArrowUpRight size={15} />
            </Link>
          </Reveal>

          <div className="outbound-tabs" role="tablist" aria-label="International regions">
            {OUTBOUND_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={outboundTab === tab.id}
                className={`outbound-tab ${outboundTab === tab.id ? 'is-active' : ''}`}
                onClick={() => setOutboundTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="outbound-showcase-grid">
            {outboundShow.map((dest) => (
              <Link
                key={dest.slug}
                to={`/destinations/outbound/${dest.slug}/`}
                className="outbound-tile"
              >
                <div className="outbound-tile__media media-frame">
                  <SafeImage src={dest.cardImage || dest.heroImage} alt={dest.heroAlt} />
                </div>
                <div className="outbound-tile__info">
                  <span className="outbound-tile__region">{dest.region}</span>
                  <h3>{dest.name}</h3>
                  <p>{dest.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. INBOUND TRAVEL SHOWCASE */}
      <section className="section section--white home-inbound">
        <div className="container">
          <Reveal className="section-header-split">
            <div>
              <span className="eyebrow">Inbound Travel</span>
              <h2 className="section-title">Welcoming the world to South Asia.</h2>
            </div>
            <Link to="/inbound/" className="editorial-link">
              Explore Inbound Programmes <ArrowUpRight size={15} />
            </Link>
          </Reveal>

          <div className="inbound-mosaic">
            {inboundMosaic.map((country, idx) => (
              <Reveal
                key={`${country.category}-${country.slug}`}
                delay={idx * 0.06}
                className={`inbound-mosaic__item ${idx === 0 ? 'inbound-mosaic__item--feature' : ''}`}
              >
                <Link to={getDestinationUrl(country)} className="inbound-card media-frame">
                  <SafeImage src={country.cardImage || country.heroImage} alt={country.heroAlt} />
                  <div className="inbound-card__overlay" />
                  <div className="inbound-card__content">
                    <span>{country.region}</span>
                    <h3>{country.name}</h3>
                    <p>{country.tagline}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. DESTINATION WEDDINGS */}
      <section className="section section--ivory home-weddings">
        <div className="container home-weddings__grid">
          <Reveal className="home-weddings__gallery">
            <div className="home-weddings__img-lg media-frame">
              <SafeImage
                src={WEDDING_COLLECTIONS[0].image}
                alt={WEDDING_COLLECTIONS[0].alt}
              />
            </div>
            <div className="home-weddings__img-sm media-frame">
              <SafeImage
                src={WEDDING_COLLECTIONS[1].image}
                alt={WEDDING_COLLECTIONS[1].alt}
              />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="home-weddings__copy">
            <span className="eyebrow">Destination Weddings</span>
            <h2 className="section-title">
              Celebrations anchored in <em>graceful</em> hospitality.
            </h2>
            <p className="lead-copy">
              Whether hosting royal palace vows in Udaipur, a sunlit coastal gathering in Goa, a Himalayan sanctuary ceremony, or an international celebration abroad, we handle guest airfares, room blocks, airport welcomes, and hospitality desks seamlessly.
            </p>
            <ul className="home-weddings__list">
              {WEDDING_COLLECTIONS.map((w) => (
                <li key={w.id}>
                  <strong>{w.title}</strong>
                  <span>{w.regions}</span>
                </li>
              ))}
            </ul>
            <div className="home-weddings__actions">
              <Link to="/destination-weddings/" className="btn btn--navy">
                Explore Wedding Capabilities
              </Link>
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => openEnquiry({ journeyType: 'Destination Wedding' })}
              >
                Enquire for a Wedding
              </button>
            </div>
          </Reveal>
        </div>

        {weddingPackages.length > 0 && (
          <div className="container home-weddings-live">
            <div className="home-weddings-live__head">
              <div>
                <span className="eyebrow">Live Wedding Buyout Plans</span>
                <h3>Curated celebration packages ready to customise.</h3>
              </div>
              <Link to="/destination-weddings/#live-wedding-packages" className="editorial-link editorial-link--dark">
                View All Wedding Packages <ArrowUpRight size={15} />
              </Link>
            </div>
            <div className="pkg-grid">
              {weddingPackages.map((item) => (
                <PackageCard key={item.id || item.slug} itinerary={item} />
              ))}
            </div>
          </div>
        )}
      </section>

      {/* 8. MEETINGS & INCENTIVE */}
      <section className="section section--navy home-mice">
        <div className="container home-mice__grid">
          <Reveal className="home-mice__copy">
            <span className="eyebrow">Meetings &amp; Incentive</span>
            <h2 className="section-title">Corporate journeys designed around purpose.</h2>
            <p className="lead-copy">
              We partner with leadership teams and human-resource leaders to deliver high-trust corporate meetings, incentive journeys, employee reward travel, and team experiences across India and abroad.
            </p>
            <div className="home-mice__actions">
              <Link to="/meetings-incentive/" className="btn btn--primary">
                Corporate Programmes <ArrowRight size={16} />
              </Link>
              <button
                type="button"
                className="btn btn--outline-light"
                onClick={() => openEnquiry({ journeyType: 'Meetings & Incentive' })}
              >
                Request Group Proposal
              </button>
            </div>
          </Reveal>

          <div className="home-mice__items">
            {MICE_CAPABILITIES.map((cap, idx) => (
              <Reveal key={cap.title} delay={idx * 0.05} className="mice-strip">
                <h3>{cap.title}</h3>
                <p>{cap.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FEATURED DESTINATIONS */}
      <section className="section section--white home-featured">
        <div className="container">
          <Reveal className="section-header-split">
            <div>
              <span className="eyebrow">Curated Highlights</span>
              <h2 className="section-title">Destinations travellers ask us for most.</h2>
            </div>
            <p className="lead-copy">
              Explore dedicated destination guides with seasonal guidance, signature experiences, and instant prefilled enquiry briefs.
            </p>
          </Reveal>

          <div className="featured-grid">
            {featuredMixed.map((dest, idx) => (
              <Reveal key={`${dest.category}-${dest.slug}`} delay={idx * 0.05}>
                <DestinationCard destination={dest} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9B. SPECIAL PACKAGES / CURATED COLLECTIONS */}
      <section className="section section--navy home-special">
        <div className="container">
          <Reveal className="home-outbound__top">
            <div>
              <span className="eyebrow">Special Packages · Curated By Lifestyle</span>
              <h2 className="section-title">Holidays designed around who you travel with.</h2>
            </div>
            <Link to="/special-packages/" className="editorial-link">
              Explore All 16 Special Packages <ArrowUpRight size={15} />
            </Link>
          </Reveal>

          <div className="home-special-grid">
            {SPECIAL_PACKAGES.slice(0, 6).map((col) => (
              <Link
                key={col.id}
                to={`/special-packages/?collection=${col.slug}`}
                className="home-special-tile"
              >
                <div className="home-special-tile__media media-frame">
                  <SafeImage src={col.image} alt={col.alt} />
                </div>
                <div className="home-special-tile__info">
                  <span>{col.idealDuration} · {col.pace}</span>
                  <h3>{col.title}</h3>
                  <p>{col.tagline}</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="home-special-all-pills">
            {SPECIAL_PACKAGES.map((col) => (
              <Link
                key={col.id}
                to={`/special-packages/?collection=${col.slug}`}
                className="home-special-chip"
              >
                {col.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10. WHY CHOOSE MANTRA EXPERIENCES */}
      <section className="section section--ivory home-why">
        <div className="container">
          <Reveal className="home-why__head">
            <span className="eyebrow">Why Mantra Experiences</span>
            <h2 className="section-title">Built on discipline, curiosity, and personal care.</h2>
          </Reveal>

          <div className="why-grid">
            {WHY_MANTRA_PILLARS.map((p, idx) => (
              <Reveal key={p.num} delay={idx * 0.06} className="why-card">
                <span className="why-card__num">{p.num}</span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 11. OUR APPROACH TO PERSONALISED TRAVEL */}
      <section className="section section--white home-approach">
        <div className="container">
          <Reveal className="section-header-split">
            <div>
              <span className="eyebrow">Our Approach</span>
              <h2 className="section-title">How every itinerary takes shape.</h2>
            </div>
            <Link to="/contact/" className="editorial-link">
              Meet Our Travel Desk <ArrowUpRight size={15} />
            </Link>
          </Reveal>

          <div className="approach-grid">
            {APPROACH_STAGES.map((stage, idx) => (
              <Reveal key={stage.step} delay={idx * 0.07} className="approach-step">
                <span className="approach-step__roman">{stage.step}</span>
                <h3>{stage.title}</h3>
                <p>{stage.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 12. TESTIMONIALS (Modular component reading src/data/testimonials.js; hides grid if empty) */}
      <TestimonialsSection surface="ivory" />

      {/* 13. PREMIUM ENQUIRY CTA */}
      <CtaBanner />
    </>
  );
}
