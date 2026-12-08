import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import PageMeta from '../components/common/PageMeta';
import PageHero from '../components/common/PageHero';
import DestinationCard from '../components/common/DestinationCard';
import Reveal from '../components/common/Reveal';
import CtaBanner from '../components/common/CtaBanner';
import { DOMESTIC_CATEGORIES, DOMESTIC_DESTINATIONS } from '../data/destinationsDomestic';
import { useEnquiry } from '../context/EnquiryContext';
import './ListingPages.css';

export default function DomesticPage() {
  const [activeCategory, setActiveCategory] = useState('All Destinations');
  const { openEnquiry } = useEnquiry();

  const filtered = useMemo(() => {
    if (activeCategory === 'All Destinations') return DOMESTIC_DESTINATIONS;
    return DOMESTIC_DESTINATIONS.filter(
      (d) => d.region === activeCategory || d.tags.includes(activeCategory)
    );
  }, [activeCategory]);

  return (
    <>
      <PageMeta
        title="Domestic Travel Across India"
        description="Explore bespoke India tours across Kashmir, Ladakh, Rajasthan, Kerala, Goa, Himachal, Uttarakhand, and the Northeast with Mantra Experiences LLP."
        path="/domestic/"
        ogSlug="domestic"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Domestic Travel', path: '/domestic/' },
        ]}
      />

      <PageHero
        eyebrow="Domestic Travel · India"
        title="India, curated across every terrain and season."
        subtitle="From Himalayan lakes and misty Northeast valleys to desert citadels and palm-shaded backwaters, discover tailored journeys built around your travel pace."
        image={DOMESTIC_DESTINATIONS[0].heroImage}
        imageAlt={DOMESTIC_DESTINATIONS[0].heroAlt}
      >
        <button
          type="button"
          className="btn btn--primary"
          onClick={() => openEnquiry({ journeyType: 'Domestic' })}
        >
          Plan a Domestic Journey <ArrowRight size={16} />
        </button>
      </PageHero>

      <section className="section section--ivory">
        <div className="container">
          <Reveal className="section-header-split">
            <div>
              <span className="eyebrow">Browse By Region &amp; Theme</span>
              <h2 className="section-title">Explore India your way.</h2>
            </div>
            <p className="lead-copy">
              Filter by geography or travel interest — every destination page includes highlights, recommended stays, and direct enquiry prefill.
            </p>
          </Reveal>

          <div className="filter-bar" role="tablist" aria-label="Domestic India destination filters">
            {DOMESTIC_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                className={`filter-pill ${activeCategory === cat ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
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
              <h3>Planning another Indian circuit — Andaman, Coorg, Hampi, or Varanasi?</h3>
              <p>
                Our domestic desk designs private journeys across every state and union territory in India. Tell us where you wish to go and we will prepare a custom route.
              </p>
            </div>
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => openEnquiry({ journeyType: 'Domestic' })}
            >
              Request Custom India Itinerary
            </button>
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="Domestic Travel Desk"
        title="Need help pairing two Indian regions in one trip?"
        subtitle="Combine Rajasthan heritage with Kerala calm, or pair Kashmir and Ladakh in a single seamless itinerary."
        journeyType="Domestic"
      />
    </>
  );
}
