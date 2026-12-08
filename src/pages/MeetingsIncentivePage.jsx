import React from 'react';
import { ArrowRight, Award, Briefcase, Compass, Globe2, Users, Sparkles } from 'lucide-react';
import PageMeta from '../components/common/PageMeta';
import PageHero from '../components/common/PageHero';
import Reveal from '../components/common/Reveal';
import SafeImage from '../components/common/SafeImage';
import MultiStepEnquiry from '../components/enquiry/MultiStepEnquiry';
import { MICE_CAPABILITIES } from '../data/servicesData';
import { OUTBOUND_DESTINATIONS } from '../data/destinationsOutbound';
import { useEnquiry } from '../context/EnquiryContext';
import './SpecialtyPages.css';

const MICE_ICONS = [Briefcase, Award, Sparkles, Globe2, Users, Compass];

const CORPORATE_DESTINATIONS = [
  { name: 'Dubai, UAE', note: 'Desert gala evenings, private marina yachts & world-class beachfront resorts' },
  { name: 'Singapore', note: 'Seamless air connectivity, architectural hotels & Sentosa executive retreats' },
  { name: 'Thailand', note: 'Bangkok & Phuket/Krabi coastal resorts ideal for dealer & employee incentives' },
  { name: 'Goa & Jaipur, India', note: 'Accessible luxury resorts and royal heritage retreats for leadership offsites' },
  { name: 'Switzerland & Europe', note: 'Milestone alpine incentive journeys and scenic rail executive rewards' },
  { name: 'Uttarakhand & Himachal', note: 'Restorative Himalayan wellness and strategy retreats within easy reach of Delhi NCR' },
];

export default function MeetingsIncentivePage() {
  const { openEnquiry } = useEnquiry();
  const dubaiHero = OUTBOUND_DESTINATIONS.find((d) => d.slug === 'dubai');
  const singaporeImg = OUTBOUND_DESTINATIONS.find((d) => d.slug === 'singapore');

  return (
    <>
      <PageMeta
        title="Meetings & Incentive Travel"
        description="Corporate meetings, executive offsites, employee reward travel, and bespoke incentive journeys coordinated end to end across India and worldwide."
        path="/meetings-incentive/"
        ogSlug="meetings-incentive"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Meetings & Incentive', path: '/meetings-incentive/' },
        ]}
      />

      <PageHero
        eyebrow="Meetings & Incentive · Corporate Travel"
        title="Purposeful corporate journeys & incentive programmes."
        subtitle="We design executive meetings, employee reward travel, corporate group departures, and curated team experiences that strengthen alignment and celebrate performance."
        image={dubaiHero.heroImage}
        imageAlt={dubaiHero.heroAlt}
      >
        <a href="#corporate-enquiry" className="btn btn--primary">
          Request Corporate Proposal <ArrowRight size={16} />
        </a>
      </PageHero>

      <section className="section section--ivory">
        <div className="container split-editorial">
          <Reveal className="split-editorial__copy">
            <span className="eyebrow">Corporate Hospitality</span>
            <h2 className="section-title">Structured execution, memorable settings.</h2>
            <p className="lead-copy">
              Corporate travel succeeds when logistics disappear into the background. From group airfares and multi-room hotel blocks to private dining, excursion coordination, and on-ground programme hosts, Mantra Experiences delivers reliable corporate meetings and incentive programmes tailored to your company culture.
            </p>
            <div style={{ marginTop: '1.65rem' }}>
              <button
                type="button"
                className="btn btn--navy"
                onClick={() => openEnquiry({ journeyType: 'Meetings & Incentive' })}
              >
                Plan an Incentive Programme
              </button>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="split-editorial__media media-frame">
            <SafeImage src={singaporeImg.heroImage} alt={singaporeImg.heroAlt} />
          </Reveal>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <Reveal className="section-header-split">
            <div>
              <span className="eyebrow">Core Corporate Services</span>
              <h2 className="section-title">Built for meetings, rewards &amp; team cohesion.</h2>
            </div>
            <p className="lead-copy">
              Focused exclusively on corporate meetings, incentive journeys, employee reward travel, corporate group movement, and destination-based team programmes.
            </p>
          </Reveal>

          <div className="mice-grid-3">
            {MICE_CAPABILITIES.map((cap, idx) => {
              const Icon = MICE_ICONS[idx % MICE_ICONS.length];
              return (
                <Reveal key={cap.title} delay={idx * 0.05} className="mice-card">
                  <span className="mice-card__icon">
                    <Icon size={20} />
                  </span>
                  <h3>{cap.title}</h3>
                  <p>{cap.detail}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section--navy">
        <div className="container">
          <Reveal className="section-header-split">
            <div>
              <span className="eyebrow">Destination-Based Programmes</span>
              <h2 className="section-title">Popular corporate destinations.</h2>
            </div>
            <p className="lead-copy">
              Carefully selected cities and resorts offering reliable flight access, refined meeting spaces, and standout reward experiences.
            </p>
          </Reveal>

          <div className="home-mice__items">
            {CORPORATE_DESTINATIONS.map((dest, idx) => (
              <Reveal key={dest.name} delay={idx * 0.05} className="mice-strip">
                <h3>{dest.name}</h3>
                <p>{dest.note}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="corporate-enquiry" className="section section--ivory">
        <div className="container container--narrow">
          <Reveal style={{ marginBottom: '2rem' }}>
            <span className="eyebrow">Corporate Brief</span>
            <h2 className="section-title" style={{ marginTop: '0.65rem' }}>
              Request a Meetings &amp; Incentive proposal.
            </h2>
            <p className="lead-copy" style={{ marginTop: '0.65rem' }}>
              Include your organisation name, programme type, estimated participant count, and preferred travel window.
            </p>
          </Reveal>

          <MultiStepEnquiry initialJourneyType="Meetings & Incentive" />
        </div>
      </section>
    </>
  );
}
