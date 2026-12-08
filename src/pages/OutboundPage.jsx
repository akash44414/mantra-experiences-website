import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import PageMeta from '../components/common/PageMeta';
import PageHero from '../components/common/PageHero';
import DestinationCard from '../components/common/DestinationCard';
import Reveal from '../components/common/Reveal';
import CtaBanner from '../components/common/CtaBanner';
import { OUTBOUND_DESTINATIONS, OUTBOUND_REGIONS } from '../data/destinationsOutbound';
import { useEnquiry } from '../context/EnquiryContext';
import './ListingPages.css';

export default function OutboundPage() {
  const [activeRegion, setActiveRegion] = useState('All Regions');
  const { openEnquiry } = useEnquiry();

  const filtered = useMemo(() => {
    if (activeRegion === 'All Regions') return OUTBOUND_DESTINATIONS;
    return OUTBOUND_DESTINATIONS.filter((d) => d.region === activeRegion);
  }, [activeRegion]);

  const swissHero = OUTBOUND_DESTINATIONS.find((d) => d.slug === 'switzerland');

  return (
    <>
      <PageMeta
        title="Outbound International Travel"
        description="Tailored international holidays spanning Europe, Southeast Asia, Japan, Dubai, Africa safaris, the Americas, Oceania, and Polar expedition cruises."
        path="/outbound/"
        ogSlug="outbound"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Outbound Travel', path: '/outbound/' },
        ]}
      />

      <PageHero
        eyebrow="Outbound Travel · Worldwide"
        title="Extraordinary international journeys across every continent."
        subtitle="From Swiss panoramic rail and Japanese autumn temples to African safaris, Indian Ocean villas, and small-ship voyages to the Arctic and Antarctica."
        image={swissHero.heroImage}
        imageAlt={swissHero.heroAlt}
      >
        <button
          type="button"
          className="btn btn--primary"
          onClick={() => openEnquiry({ journeyType: 'Outbound' })}
        >
          Plan an International Trip <ArrowRight size={16} />
        </button>
      </PageHero>

      <section className="section section--ivory">
        <div className="container">
          <Reveal className="section-header-split">
            <div>
              <span className="eyebrow">Browse By World Region</span>
              <h2 className="section-title">Worldwide destinations, curated personally.</h2>
            </div>
            <p className="lead-copy">
              Select a region to explore dedicated destination guides — or reach out for any country or multi-country route worldwide.
            </p>
          </Reveal>

          <div className="filter-bar" role="tablist" aria-label="Outbound world regions">
            {OUTBOUND_REGIONS.map((reg) => (
              <button
                key={reg}
                type="button"
                role="tab"
                aria-selected={activeRegion === reg}
                className={`filter-pill ${activeRegion === reg ? 'is-active' : ''}`}
                onClick={() => setActiveRegion(reg)}
              >
                {reg}
              </button>
            ))}
          </div>

          <div className="dest-grid">
            {filtered.map((dest) => (
              <DestinationCard key={dest.slug} destination={dest} />
            ))}
          </div>

          <div className="worldwide-banner">
            <div>
              <h3>Destination not listed here? We plan across the globe.</h3>
              <p>
                Whether you are dreaming of Peru, Morocco, Egypt, Scotland, Croatia, Fiji, or a multi-country European rail tour, our outbound team builds custom itineraries worldwide.
              </p>
            </div>
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => openEnquiry({ journeyType: 'Outbound' })}
            >
              Enquire for Any Destination
            </button>
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="Global Travel Specialists"
        title="Flights, visas, hotels, and private transfers — orchestrated as one."
        subtitle="Share your preferred dates and destinations, and receive a thoughtful international travel proposal."
        journeyType="Outbound"
      />
    </>
  );
}
