import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { useEnquiry } from '../../context/EnquiryContext';
import { COMPANY } from '../../data/company';
import './CtaBanner.css';

export default function CtaBanner({
  eyebrow = 'Bespoke Travel Desk',
  title = 'Ready to chart your next journey?',
  subtitle = 'Share your preferred destination, timing, and travel style. Our specialists will prepare a tailored itinerary with clear options and transparent guidance.',
  journeyType = '',
  destination = '',
}) {
  const { openEnquiry } = useEnquiry();

  return (
    <section className="cta-banner section section--navy">
      <div className="container cta-banner__inner">
        <div className="cta-banner__copy">
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="section-title">{title}</h2>
          <p className="lead-copy">{subtitle}</p>
        </div>

        <div className="cta-banner__actions">
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => openEnquiry({ journeyType, destination })}
          >
            Plan Your Journey <ArrowRight size={16} />
          </button>
          <a
            href={COMPANY.whatsapp.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--outline-light"
          >
            <MessageCircle size={16} /> WhatsApp Desk
          </a>
          <Link to="/contact/" className="editorial-link cta-banner__contact">
            Or visit our Contact Page
          </Link>
        </div>
      </div>
    </section>
  );
}
