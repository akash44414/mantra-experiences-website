import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  ShieldCheck,
  Headphones,
  MapPinned,
  Phone,
  Mail,
  MapPin,
  Globe2,
  Map,
  Sparkles,
  HeartHandshake,
} from 'lucide-react';
import PageMeta from '../components/common/PageMeta';
import PageHero from '../components/common/PageHero';
import SafeImage from '../components/common/SafeImage';
import Reveal from '../components/common/Reveal';
import TestimonialsSection from '../components/common/TestimonialsSection';
import founderPortrait from '../assets/founder-portrait.jpg';
import { COMPANY } from '../data/company';
import { HERO_MEDIA } from '../data/servicesData';
import './SpecialtyPages.css';

const WHAT_WE_DO = [
  {
    title: 'Domestic Travel Discoveries',
    accent: 'domestic',
    icon: Map,
    to: '/domestic/',
    description:
      'Thoughtfully paced journeys across India — from Kashmir, Ladakh, Himachal, and Sikkim to Rajasthan palaces, Kerala backwaters, Goa beaches, and Northeast canyons.',
  },
  {
    title: 'Outbound Travel Adventures',
    accent: 'outbound',
    icon: Globe2,
    to: '/outbound/',
    description:
      'Bespoke international holidays spanning Europe, Southeast & East Asia, the Middle East, Indian Ocean lagoons, Africa, the Americas, Oceania, plus Arctic & Antarctica voyages.',
  },
  {
    title: 'Sacred Soul Journeys',
    accent: 'inbound',
    icon: Compass,
    to: '/destinations/inbound/india-varanasi/',
    description:
      'Meaningful spiritual and cultural trails across Varanasi’s sacred ghats, Rishikesh foothills, Himalayan monasteries in Bhutan, Nepal, and Sikkim, and heritage temples across India.',
  },
  {
    title: 'Unique Travel Experiences',
    accent: 'wedding',
    icon: HeartHandshake,
    to: '/destination-weddings/',
    description:
      'Tailored milestone celebrations including palace, coastal, and international destination weddings alongside corporate meetings, executive offsites, and employee incentive programmes.',
  },
];

const WHY_CHOOSE_US = [
  {
    title: 'Personalized itineraries',
    icon: Compass,
    detail:
      'Every route, stay, and pace is shaped around your travel style, preferences, and dates — never pulled from one-size-fits-all templates.',
  },
  {
    title: 'Transparent pricing and clear communication',
    icon: ShieldCheck,
    detail:
      'Straightforward proposals with honest property advice, clear inclusions, and responsive updates from first call to departure.',
  },
  {
    title: 'Support during the trip',
    icon: Headphones,
    detail:
      'Travel with peace of mind knowing our team stays accessible by phone and WhatsApp for transfers, schedule adjustments, and on-ground assistance.',
  },
  {
    title: 'Local knowledge and trusted partners',
    icon: MapPinned,
    detail:
      'Vetted boutique hotels, experienced drivers, and dependable regional specialists across India, South Asia, and international destinations.',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageMeta
        title="About Us"
        description="Learn about Mantra Experiences LLP, led by Founder Nitin Rastogi across Delhi NCR and Meerut, crafting bespoke Indian and international journeys."
        path="/about/"
        ogSlug="about"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about/' },
        ]}
      />

      {/* 1. HERO */}
      <PageHero
        eyebrow="Travel New Paths"
        title="About Mantra Experiences"
        subtitle="Thoughtfully curated domestic, international, sacred, and celebration journeys — designed so you focus on experiencing the world, not planning logistics."
        image={HERO_MEDIA.aboutHero}
        imageAlt={HERO_MEDIA.aboutHeroAlt}
        compact
      />

      {/* 2. OUR STORY */}
      <section className="section section--ivory">
        <div className="container split-editorial">
          <Reveal className="split-editorial__copy">
            <span className="eyebrow">Our Story · Travel New Paths</span>
            <h2 className="section-title">Travel is not just visiting places — it is feeling them.</h2>
            <p className="lead-copy">
              Started from Delhi-NCR and Meerut, Mantra Experiences LLP was built on the belief that memorable travel comes from presence, not checklists. Whether waking to mist over Dal Lake, standing at dawn along the ghats of Varanasi, or navigating alpine passes abroad, every destination deserves the space to be felt deeply.
            </p>
            <p className="lead-copy" style={{ marginTop: '1rem' }}>
              Every trip we design is customized to each traveller’s taste, budget, and time. From handpicking stays and transfers to coordinating flights and local hosts, we carry the planning weight so you can focus completely on enjoying the journey.
            </p>
            <div style={{ marginTop: '1.65rem', display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
              <Link to="/contact/" className="btn btn--navy">
                Plan With Our Team
              </Link>
              <Link to="/domestic/" className="editorial-link" style={{ alignSelf: 'center' }}>
                Explore Destinations <ArrowUpRight size={15} />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="split-editorial__media media-frame">
            <SafeImage src={HERO_MEDIA.introEditorial} alt={HERO_MEDIA.introEditorialAlt} />
          </Reveal>
        </div>
      </section>

      {/* 3. WHAT WE DO (4 Cards) */}
      <section className="section section--white">
        <div className="container">
          <Reveal className="section-header-split">
            <div>
              <span className="eyebrow">What We Do</span>
              <h2 className="section-title">Four pillars of curated exploration.</h2>
            </div>
            <p className="lead-copy">
              From weekend Himalayan escapes and global holidays to spiritual circuits and milestone celebrations.
            </p>
          </Reveal>

          <div className="about-services-grid">
            {WHAT_WE_DO.map((card, idx) => {
              const Icon = card.icon;
              return (
                <Reveal key={card.title} delay={idx * 0.06} className={`about-service-card about-service-card--${card.accent}`}>
                  <div className="about-service-card__icon">
                    <Icon size={21} className="icon-pop-target" />
                  </div>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                  <Link to={card.to} className="editorial-link about-service-card__link icon-pop-trigger">
                    Explore <ArrowUpRight size={15} className="icon-pop-target" />
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US (4 Points with Icons) */}
      <section className="section section--navy">
        <div className="container">
          <Reveal className="section-header-split">
            <div>
              <span className="eyebrow">Why Choose Us</span>
              <h2 className="section-title">Built around clarity, care, and regional depth.</h2>
            </div>
            <p className="lead-copy">
              Practical expertise and attentive service at every stage of your trip.
            </p>
          </Reveal>

          <div className="about-why-grid">
            {WHY_CHOOSE_US.map((point, idx) => {
              const Icon = point.icon;
              return (
                <Reveal key={point.title} delay={idx * 0.06} className="about-why-card icon-pop-trigger">
                  <span className="about-why-card__icon">
                    <Icon size={20} className="icon-pop-target" />
                  </span>
                  <h3>{point.title}</h3>
                  <p>{point.detail}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. MEET THE FOUNDER / TEAM */}
      <section className="section section--ivory">
        <div className="container">
          <Reveal className="founder-panel">
            <div className="founder-panel__portrait-col">
              <div className="founder-panel__media">
                <img
                  src={founderPortrait}
                  alt={`Nitin Rastogi, Founder of ${COMPANY.name}`}
                  width={987}
                  height={1024}
                  loading="lazy"
                  decoding="async"
                  className="founder-panel__img"
                />
              </div>
            </div>

            <div className="founder-panel__body">
              <span className="eyebrow">
                <Sparkles size={13} /> Meet the Founder
              </span>

              <div className="founder-panel__header">
                <h2 className="founder-panel__name">{COMPANY.founder.name}</h2>
                <div className="founder-panel__titles">
                  <span className="founder-panel__role">{COMPANY.founder.designation}</span>
                  <span className="founder-panel__descriptor">{COMPANY.founder.descriptor}</span>
                </div>
              </div>

              <div className="founder-panel__bio-group">
                {COMPANY.founder.bioParagraphs.map((paragraph, idx) => (
                  <p key={idx} className="founder-panel__bio">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="founder-panel__meta">
                <div className="founder-meta-block">
                  <h4>Offices</h4>
                  <p>
                    <MapPin size={15} />
                    <span>501, T-39, B.P.T.P. Park II, Sec-76, Delhi-NCR 121004</span>
                  </p>
                  <p>
                    <MapPin size={15} />
                    <span>1623 Hiralal, Mawana, Meerut, UP 250401</span>
                  </p>
                </div>

                <div className="founder-meta-block">
                  <h4>Direct Connect</h4>
                  <p>
                    <Mail size={15} />
                    <span>
                      <a href={`mailto:${COMPANY.emails.primary}`}>{COMPANY.emails.primary}</a>
                      {' · '}
                      <a href={`mailto:${COMPANY.emails.alternate}`}>{COMPANY.emails.alternate}</a>
                    </span>
                  </p>
                  <p>
                    <Phone size={15} />
                    <span>
                      <a href={`tel:+${COMPANY.phones.alternateRaw}`}>{COMPANY.phones.alternate}</a>
                      {' · '}
                      <a href={`tel:+${COMPANY.phones.primaryRaw}`}>{COMPANY.phones.primary}</a>
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* TESTIMONIALS / SHARE EXPERIENCE */}
      <TestimonialsSection surface="white" />

      {/* 6. CTA BANNER */}
      <section className="cta-banner section section--navy">
        <div className="container cta-banner__inner">
          <div className="cta-banner__copy">
            <span className="eyebrow">Begin Your Journey</span>
            <h2 className="section-title">Your next story starts with our planning</h2>
            <p className="lead-copy">
              Tell us where you dream of going, and our Delhi-NCR and Meerut travel desks will build an itinerary shaped around your taste, budget, and schedule.
            </p>
          </div>

          <div className="cta-banner__actions">
            <Link to="/contact/" className="btn btn--primary">
              Plan My Trip <ArrowRight size={16} />
            </Link>
            <a href="tel:+919999646644" className="btn btn--outline-light">
              <Phone size={16} /> Call Now (+91 99996 46644)
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
