import React from 'react';
import { ArrowRight } from 'lucide-react';
import PageMeta from '../components/common/PageMeta';
import PageHero from '../components/common/PageHero';
import SafeImage from '../components/common/SafeImage';
import Reveal from '../components/common/Reveal';
import MultiStepEnquiry from '../components/enquiry/MultiStepEnquiry';
import { WEDDING_COLLECTIONS, WEDDING_LOGISTICS } from '../data/servicesData';
import { useEnquiry } from '../context/EnquiryContext';
import './SpecialtyPages.css';

export default function DestinationWeddingsPage() {
  const { openEnquiry } = useEnquiry();

  return (
    <>
      <PageMeta
        title="Destination Weddings"
        description="Royal palace weddings, beachfront resort celebrations, mountain retreats, international wedding destinations, guest travel arrangements, and group accommodation coordination."
        path="/destination-weddings"
        image={WEDDING_COLLECTIONS[0].image}
      />

      <PageHero
        eyebrow="Destination Weddings · Mantra Experiences"
        title="Seamless travel & hospitality for unforgettable celebrations."
        subtitle="From lakeside palaces in Rajasthan and coastal resorts in Goa to mountain estates and international celebrations, we orchestrate guest travel, room blocks, and hospitality desks with quiet precision."
        image={WEDDING_COLLECTIONS[0].image}
        imageAlt={WEDDING_COLLECTIONS[0].alt}
      >
        <a href="#wedding-enquiry" className="btn btn--primary">
          Start Wedding Travel Brief <ArrowRight size={16} />
        </a>
      </PageHero>

      {/* Wedding Settings */}
      <section className="section section--ivory">
        <div className="container">
          <Reveal className="section-header-split">
            <div>
              <span className="eyebrow">Signature Settings</span>
              <h2 className="section-title">Venues matched to your celebration.</h2>
            </div>
            <p className="lead-copy">
              Whether hosting an intimate 80-guest resort buyout or a multi-day palace celebration with international arrivals, we align property selection with guest comfort.
            </p>
          </Reveal>

          <div className="wedding-grid">
            {WEDDING_COLLECTIONS.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.06} className="wedding-card">
                <div className="wedding-card__media media-frame">
                  <SafeImage src={item.image} alt={item.alt} />
                </div>
                <div className="wedding-card__body">
                  <span className="wedding-card__regions">{item.regions}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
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

      {/* Wedding Travel Planning & Logistics */}
      <section className="section section--white">
        <div className="container">
          <Reveal className="section-header-split">
            <div>
              <span className="eyebrow">Wedding Travel Planning</span>
              <h2 className="section-title">Every guest journey managed end to end.</h2>
            </div>
            <p className="lead-copy">
              Families stay present in the celebration while our travel team manages multi-city arrivals, rooming manifests, and dedicated fleet logistics.
            </p>
          </Reveal>

          <div className="logistics-grid">
            {WEDDING_LOGISTICS.map((log, idx) => (
              <Reveal key={log.title} delay={idx * 0.06} className="logistics-item">
                <h3>{log.title}</h3>
                <p>{log.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Specialised Wedding Enquiry Form */}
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
