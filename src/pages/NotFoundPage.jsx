import React from 'react';
import { Link } from 'react-router-dom';
import PageMeta from '../components/common/PageMeta';

export default function NotFoundPage() {
  return (
    <>
      <PageMeta title="Page Not Found" path="/404" />
      <section className="contact-hero-plain">
        <div className="container">
          <span className="eyebrow">404 — Route Not Found</span>
          <h1 className="display-title">Let’s guide you back to a new path.</h1>
          <p className="lead-copy">
            The page you requested has moved or doesn’t exist. Explore our journeys below or return to the homepage.
          </p>
        </div>
      </section>
      <section className="section section--ivory">
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
            <Link to="/" className="btn btn--primary">Return Home</Link>
            <Link to="/domestic" className="btn btn--navy">Domestic Travel</Link>
            <Link to="/outbound" className="btn btn--navy">Outbound Travel</Link>
            <Link to="/inbound" className="btn btn--navy">Inbound Travel</Link>
            <Link to="/contact" className="btn btn--outline">Contact Us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
