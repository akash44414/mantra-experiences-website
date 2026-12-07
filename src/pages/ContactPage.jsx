import React from 'react';
import {
  Phone,
  Mail,
  MessageCircle,
  Clock,
  MapPin,
  Instagram,
  Facebook,
  Linkedin,
  ExternalLink,
} from 'lucide-react';
import PageMeta from '../components/common/PageMeta';
import Reveal from '../components/common/Reveal';
import MultiStepEnquiry from '../components/enquiry/MultiStepEnquiry';
import { COMPANY } from '../data/company';
import { buildCanonicalUrl } from '../config/site';
import './SpecialtyPages.css';

export default function ContactPage() {
  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'TravelAgency',
    name: COMPANY.name,
    telephone: COMPANY.phones.primary,
    email: COMPANY.emails.primary,
    url: buildCanonicalUrl('/contact'),
    department: COMPANY.offices.map((o) => ({
      '@type': 'LocalBusiness',
      name: `${COMPANY.name} — ${o.label}`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: o.fullAddress,
        addressCountry: 'IN',
      },
    })),
  };

  return (
    <>
      <PageMeta
        title="Contact Us"
        description="Connect with Mantra Experiences LLP via our multi-step travel enquiry system, WhatsApp (+91 70423 79789), email (connect@mantraxp.com), or visit our Faridabad and Mawana offices."
        path="/contact"
        structuredData={localBusinessSchema}
      />

      <section className="contact-hero-plain">
        <div className="container">
          <span className="eyebrow">Get In Touch · {COMPANY.name}</span>
          <h1 className="display-title">Let’s plan your next path.</h1>
          <p className="lead-copy">
            Share your journey brief below to generate a structured WhatsApp message or email draft, or reach our Faridabad and Mawana travel desks directly.
          </p>
        </div>
      </section>

      <section className="section section--ivory">
        <div className="container contact-main-grid">
          <div>
            <MultiStepEnquiry />
          </div>

          <aside className="contact-sidebar" aria-label="Direct company contact information">
            <Reveal className="contact-box">
              <h3>Direct Travel Desk</h3>
              <div className="contact-line">
                <Phone size={17} />
                <div>
                  <span>Primary Phone &amp; WhatsApp</span>
                  <a href={`tel:+${COMPANY.phones.primaryRaw}`}>{COMPANY.phones.primary}</a>
                </div>
              </div>
              <div className="contact-line">
                <Phone size={17} />
                <div>
                  <span>Alternate Phone</span>
                  <a href={`tel:+${COMPANY.phones.alternateRaw}`}>{COMPANY.phones.alternate}</a>
                </div>
              </div>
              <div className="contact-line">
                <Mail size={17} />
                <div>
                  <span>Primary Email</span>
                  <a href={`mailto:${COMPANY.emails.primary}`}>{COMPANY.emails.primary}</a>
                </div>
              </div>
              <div className="contact-line">
                <Mail size={17} />
                <div>
                  <span>Alternate Email</span>
                  <a href={`mailto:${COMPANY.emails.alternate}`}>{COMPANY.emails.alternate}</a>
                </div>
              </div>
              <div className="contact-line">
                <MessageCircle size={17} />
                <div>
                  <span>WhatsApp Chat</span>
                  <a href={COMPANY.whatsapp.url} target="_blank" rel="noopener noreferrer">
                    Message on WhatsApp →
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="contact-box">
              <h3>Business Hours</h3>
              {COMPANY.hours.map((h) => (
                <div key={h.days} className="contact-line">
                  <Clock size={16} />
                  <div>
                    <span>{h.days}</span>
                    <strong>{h.time}</strong>
                  </div>
                </div>
              ))}
            </Reveal>

            <Reveal delay={0.12} className="contact-box">
              <h3>Follow Mantra Experiences</h3>
              <div className="footer-social" style={{ marginTop: '0.5rem' }}>
                <a
                  href={COMPANY.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  style={{ color: 'var(--color-navy)', borderColor: 'var(--color-border-strong)' }}
                >
                  <Instagram size={18} />
                </a>
                <a
                  href={COMPANY.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  style={{ color: 'var(--color-navy)', borderColor: 'var(--color-border-strong)' }}
                >
                  <Facebook size={18} />
                </a>
                <a
                  href={COMPANY.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  style={{ color: 'var(--color-navy)', borderColor: 'var(--color-border-strong)' }}
                >
                  <Linkedin size={18} />
                </a>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      {/* Confirmed Office Locations & Embedded Maps */}
      <section className="section section--white">
        <div className="container">
          <Reveal className="section-header-split">
            <div>
              <span className="eyebrow">Confirmed Offices</span>
              <h2 className="section-title">Visit us in Faridabad or Mawana.</h2>
            </div>
            <p className="lead-copy">
              Our two official Mantra Experiences LLP offices serve clients across Delhi NCR, Western Uttar Pradesh, and worldwide.
            </p>
          </Reveal>

          <div className="offices-grid">
            {COMPANY.offices.map((office) => (
              <div key={office.id} className="office-panel">
                <iframe
                  title={`${office.label} Google Map`}
                  src={office.mapEmbedUrl}
                  className="office-panel__map"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="office-panel__body">
                  <span className="eyebrow">
                    <MapPin size={13} /> Official Office
                  </span>
                  <h3 style={{ marginTop: '0.45rem' }}>{office.label}</h3>
                  <p>
                    {office.addressLines.map((line, i) => (
                      <React.Fragment key={i}>
                        {line}
                        {i < office.addressLines.length - 1 && <br />}
                      </React.Fragment>
                    ))}
                  </p>
                  <a
                    href={office.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--outline btn--sm"
                  >
                    Open in Google Maps <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--color-border)' }}>
            <span className="eyebrow">Regional Service Coverage</span>
            <h3 className="section-title" style={{ fontSize: '1.65rem', marginTop: '0.5rem' }}>
              Communities &amp; cities we actively serve
            </h3>
            <p className="lead-copy" style={{ marginTop: '0.45rem', fontSize: '0.95rem' }}>
              In addition to travellers across India and abroad, our team provides dedicated consultation and itinerary support to families and corporates across these regional markets:
            </p>
            <div className="market-regions-list">
              {COMPANY.serviceRegions.map((city) => (
                <span key={city} className="market-region-chip">
                  {city}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
