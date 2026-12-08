import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageMeta from '../components/common/PageMeta';
import PageHero from '../components/common/PageHero';
import DestinationCard from '../components/common/DestinationCard';
import SafeImage from '../components/common/SafeImage';
import Reveal from '../components/common/Reveal';
import CtaBanner from '../components/common/CtaBanner';
import { INBOUND_COUNTRIES, INDIA_INBOUND_SUBDESTINATIONS } from '../data/destinationsInbound';
import { OUTBOUND_DESTINATIONS } from '../data/destinationsOutbound';
import { useEnquiry } from '../context/EnquiryContext';
import './ListingPages.css';

export default function InboundPage() {
  const { openEnquiry } = useEnquiry();
  const maldivesOutbound = OUTBOUND_DESTINATIONS.find((d) => d.slug === 'maldives');
  const inboundShowcaseCountries = [...INBOUND_COUNTRIES, maldivesOutbound].filter(Boolean);

  return (
    <>
      <PageMeta
        title="Inbound Travel — India, Nepal, Sri Lanka, Bhutan & Maldives"
        description="Dedicated inbound ground handling and bespoke South Asia tours across India, Nepal, Sri Lanka, Bhutan, and Maldives crafted for global guests."
        path="/inbound/"
        ogSlug="inbound"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Inbound Travel', path: '/inbound/' },
        ]}
      />

      <PageHero
        eyebrow="Inbound Travel · South Asia"
        title="Welcoming global travellers to India & its neighbours."
        subtitle="Seamless regional hosting, vetted heritage properties, multilingual private guides, and curated subcontinent routes across India, Nepal, Sri Lanka, Bhutan, and Maldives."
        image={INBOUND_COUNTRIES[0].heroImage}
        imageAlt={INBOUND_COUNTRIES[0].heroAlt}
      >
        <button
          type="button"
          className="btn btn--primary"
          onClick={() => openEnquiry({ journeyType: 'Inbound' })}
        >
          Plan an Inbound Journey <ArrowRight size={16} />
        </button>
      </PageHero>

      <section className="section section--ivory">
        <div className="container">
          <Reveal className="section-header-split">
            <div>
              <span className="eyebrow">Confirmed Inbound Countries</span>
              <h2 className="section-title">Five extraordinary destinations.</h2>
            </div>
            <p className="lead-copy">
              Explore individual country programmes or combine India with Himalayan Bhutan and Nepal, or the beaches of Sri Lanka and the Maldives.
            </p>
          </Reveal>

          <div className="dest-grid">
            {inboundShowcaseCountries.map((country) => (
              <DestinationCard key={`${country.category}-${country.slug}`} destination={country} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <Reveal className="section-header-split">
            <div>
              <span className="eyebrow">Inbound India · Regional Guides</span>
              <h2 className="section-title">Signature circuits across India.</h2>
            </div>
            <p className="lead-copy">
              Dedicated sub-destination itineraries designed specifically for international visitors arriving in India.
            </p>
          </Reveal>

          <div className="inbound-sub-grid">
            {INDIA_INBOUND_SUBDESTINATIONS.map((sub) => (
              <Link
                key={sub.slug}
                to={`/destinations/inbound/${sub.slug}/`}
                className="inbound-sub-card"
              >
                <div className="inbound-sub-card__img media-frame">
                  <SafeImage src={sub.cardImage || sub.heroImage} alt={sub.heroAlt} />
                </div>
                <div className="inbound-sub-card__body">
                  <span>{sub.region}</span>
                  <h3>{sub.name}</h3>
                  <p>{sub.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="Inbound Hospitality Desk"
        title="Hosting international guests or planning a multi-country Asia circuit?"
        subtitle="Our inbound team coordinates private cars, domestic flights, permits, and boutique stays across South Asia."
        journeyType="Inbound"
      />
    </>
  );
}
