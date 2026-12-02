import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import PageMeta from '../components/common/PageMeta';
import PageHero from '../components/common/PageHero';
import SafeImage from '../components/common/SafeImage';
import Reveal from '../components/common/Reveal';
import CtaBanner from '../components/common/CtaBanner';
import { COMPANY } from '../data/company';
import { APPROACH_STAGES, HERO_MEDIA, WHY_MANTRA_PILLARS } from '../data/servicesData';
import './SpecialtyPages.css';

export default function AboutPage() {
  return (
    <>
      <PageMeta
        title="About Us"
        description="Learn about Mantra Experiences LLP — our Travel New Path philosophy, personalised itinerary approach, and five core travel practices."
        path="/about"
        image={HERO_MEDIA.aboutHero}
      />

      <PageHero
        eyebrow="About Mantra Experiences LLP"
        title="Travel New Path."
        subtitle="A dedicated travel house designing thoughtful domestic, inbound, and international journeys alongside destination wedding travel and corporate incentive programmes."
        image={HERO_MEDIA.aboutHero}
        imageAlt={HERO_MEDIA.aboutHeroAlt}
        compact
      />

      {/* Brand Philosophy & Intro */}
      <section className="section section--ivory">
        <div className="container split-editorial">
          <Reveal className="split-editorial__copy">
            <span className="eyebrow">Brand Philosophy</span>
            <h2 className="section-title">Curated journeys built on attention, not templates.</h2>
            <p className="lead-copy">
              Mantra Experiences LLP was founded around a clear belief: great travel should feel unhurried, deeply considered, and reassuring from the first conversation until your return home. Whether planning a multi-generational Indian holiday, hosting international visitors across the subcontinent, or organising group logistics for a milestone wedding or corporate reward trip, we prioritise accuracy, transparency, and personal care.
            </p>
            <div style={{ marginTop: '1.65rem', display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
              <Link to="/contact" className="btn btn--navy">
                Connect With Our Team
              </Link>
              <Link to="/domestic" className="editorial-link" style={{ alignSelf: 'center' }}>
                Explore Destinations <ArrowUpRight size={15} />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="split-editorial__media media-frame">
            <SafeImage src={HERO_MEDIA.introEditorial} alt={HERO_MEDIA.introEditorialAlt} />
          </Reveal>
        </div>
      </section>

      {/* Personalised Travel Approach */}
      <section className="section section--white">
        <div className="container">
          <Reveal className="section-header-split">
            <div>
              <span className="eyebrow">Personalised Travel Approach</span>
              <h2 className="section-title">How we shape every itinerary.</h2>
            </div>
            <p className="lead-copy">
              Four structured stages ensure clarity, realistic pacing, and personal responsiveness.
            </p>
          </Reveal>

          <div className="approach-grid">
            {APPROACH_STAGES.map((stage, idx) => (
              <Reveal key={stage.step} delay={idx * 0.06} className="approach-step">
                <span className="approach-step__roman">{stage.step}</span>
                <h3>{stage.title}</h3>
                <p>{stage.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Core Capabilities Summary */}
      <section className="section section--navy">
        <div className="container">
          <Reveal className="section-header-split">
            <div>
              <span className="eyebrow">Five Core Capabilities</span>
              <h2 className="section-title">Comprehensive travel services under one roof.</h2>
            </div>
            <p className="lead-copy">
              Integrated expertise across leisure, inbound hospitality, wedding travel logistics, and corporate programmes.
            </p>
          </Reveal>

          <div className="home-mice__items">
            <div className="mice-strip">
              <h3>Domestic Travel</h3>
              <p>
                Custom itineraries covering Kashmir, Ladakh, Rajasthan, Kerala, Goa, Himachal Pradesh, Uttarakhand, Sikkim, Meghalaya, Assam, Gujarat, Odisha, and every corner of India.
              </p>
            </div>
            <div className="mice-strip">
              <h3>Outbound International Travel</h3>
              <p>
                Worldwide itineraries spanning Europe, Southeast &amp; East Asia, the Middle East, Indian Ocean islands, Africa, the Americas, Australia &amp; Oceania, plus Arctic and Antarctica voyages.
              </p>
            </div>
            <div className="mice-strip">
              <h3>Inbound Subcontinent Travel</h3>
              <p>
                Warm, dependable ground handling for international travellers visiting India, Nepal, Sri Lanka, Bhutan, and the Maldives.
              </p>
            </div>
            <div className="mice-strip">
              <h3>Destination Weddings &amp; Corporate M&amp;I</h3>
              <p>
                Dedicated guest flight &amp; room-block coordination for palace, beach, and international weddings, plus corporate meetings, incentive journeys, and team reward travel.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Standards + Configurable Leadership */}
      <section className="section section--ivory">
        <div className="container">
          <Reveal className="home-why__head">
            <span className="eyebrow">Our Commitments</span>
            <h2 className="section-title">What you can expect when travelling with us.</h2>
          </Reveal>

          <div className="why-grid" style={{ marginBottom: '3rem' }}>
            {WHY_MANTRA_PILLARS.map((p) => (
              <div key={p.num} className="why-card">
                <span className="why-card__num">{p.num}</span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            ))}
          </div>

          {/* Leadership Section (Configurable from company.js once verified details are confirmed) */}
          {COMPANY.leadership.length > 0 ? (
            <div className="why-grid">
              {COMPANY.leadership.map((leader) => (
                <div key={leader.name} className="why-card">
                  <h3>{leader.name}</h3>
                  <p>{leader.role}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="leadership-placeholder">
              <div>
                <span className="eyebrow">Leadership &amp; Advisory Desk</span>
                <h3>Mantra Experiences LLP</h3>
                <p>
                  Operating from our offices in Faridabad (Haryana) and Mawana (Meerut, Uttar Pradesh), our advisory team welcomes direct consultations by phone, WhatsApp, email, or in-person appointment.
                </p>
              </div>
              <Link to="/contact" className="btn btn--outline">
                View Offices &amp; Hours
              </Link>
            </div>
          )}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
