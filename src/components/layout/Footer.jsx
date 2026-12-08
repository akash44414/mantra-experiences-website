import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Linkedin, Phone, Mail, MapPin, Clock, MessageCircle, Lock } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import { COMPANY } from '../../data/company';
import { useEnquiry } from '../../context/EnquiryContext';
import './Footer.css';

export default function Footer() {
  const { openEnquiry } = useEnquiry();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Link to="/" aria-label="Mantra Experiences LLP Home">
              <BrandLogo variant="light" showTagline />
            </Link>
            <p className="footer-brand__desc">
              {COMPANY.name} curates domestic Indian discoveries, outbound international holidays, inbound subcontinent journeys, destination weddings, and corporate meetings &amp; incentive programmes.
            </p>
            <div className="footer-social">
              <a
                href={COMPANY.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mantra Experiences on Instagram"
                className="icon-pop-trigger footer-social--ig"
              >
                <Instagram size={18} className="icon-pop-target" />
              </a>
              <a
                href={COMPANY.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mantra Experiences on Facebook"
                className="icon-pop-trigger footer-social--fb"
              >
                <Facebook size={18} className="icon-pop-target" />
              </a>
              <a
                href={COMPANY.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mantra Experiences on LinkedIn"
                className="icon-pop-trigger footer-social--li"
              >
                <Linkedin size={18} className="icon-pop-target" />
              </a>
              <a
                href={COMPANY.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Mantra Experiences"
                className="icon-pop-trigger footer-social--wa"
              >
                <MessageCircle size={18} className="icon-pop-target" />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              <li><Link to="/domestic/">Domestic Travel</Link></li>
              <li><Link to="/outbound/">Outbound Travel</Link></li>
              <li><Link to="/inbound/">Inbound Travel</Link></li>
              <li><Link to="/destination-weddings/">Destination Weddings</Link></li>
              <li><Link to="/meetings-incentive/">Meetings &amp; Incentive</Link></li>
              <li><Link to="/packages/">Tour Packages</Link></li>
              <li><Link to="/special-packages/">Special Packages</Link></li>
              <li><Link to="/about/">About Us</Link></li>
              <li><Link to="/contact/">Contact Us</Link></li>
              <li><Link to="/image-credits/">Image Credits</Link></li>
              <li>
                <Link to="/admin/" className="footer-admin-pill">
                  <Lock size={12} /> Admin Portal
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Signature Destinations</h4>
            <ul>
              <li>
                <Link to="/destinations/domestic/kashmir/">Kashmir</Link>
                {' & '}
                <Link to="/destinations/domestic/ladakh/">Ladakh</Link>
              </li>
              <li><Link to="/destinations/domestic/rajasthan/">Rajasthan</Link></li>
              <li><Link to="/destinations/domestic/kerala/">Kerala Backwaters</Link></li>
              <li><Link to="/destinations/outbound/switzerland/">Switzerland</Link></li>
              <li><Link to="/destinations/outbound/maldives/">Maldives</Link></li>
              <li><Link to="/destinations/outbound/japan/">Japan</Link></li>
              <li>
                <Link to="/destinations/inbound/bhutan/">Bhutan</Link>
                {' & '}
                <Link to="/destinations/inbound/nepal/">Nepal</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Direct Contact &amp; Offices</h4>
            <div className="footer-contact-list">
              <div className="footer-contact-item">
                <Phone size={15} />
                <div>
                  <a href={`tel:+${COMPANY.phones.primaryRaw}`}>{COMPANY.phones.primary}</a>
                  <a href={`tel:+${COMPANY.phones.alternateRaw}`}>{COMPANY.phones.alternate}</a>
                </div>
              </div>
              <div className="footer-contact-item">
                <Mail size={15} />
                <div>
                  <a href={`mailto:${COMPANY.emails.primary}`}>{COMPANY.emails.primary}</a>
                  <a href={`mailto:${COMPANY.emails.alternate}`}>{COMPANY.emails.alternate}</a>
                </div>
              </div>
              <div className="footer-contact-item">
                <Clock size={15} />
                <div>
                  <span>Mon – Fri: 10:00 AM – 6:00 PM</span>
                  <span>Sat: 8:00 AM – 12:00 PM · Sun: Closed</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              className="btn btn--primary btn--sm footer-plan-btn"
              onClick={() => openEnquiry()}
            >
              Plan Your Journey
            </button>
          </div>
        </div>

        <div className="footer-offices">
          {COMPANY.offices.map((office) => (
            <div key={office.id} className="footer-office-card">
              <div className="footer-office-card__head">
                <MapPin size={15} />
                <strong>{office.label}</strong>
              </div>
              <p>{office.fullAddress}</p>
              <a href={office.directionsUrl} target="_blank" rel="noopener noreferrer">
                Get Directions →
              </a>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <p>
            © {currentYear} {COMPANY.name}. All rights reserved.
          </p>
          <p className="footer-regions">{COMPANY.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
