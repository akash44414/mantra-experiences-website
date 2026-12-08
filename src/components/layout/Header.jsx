import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
  Phone,
  Mail,
  Instagram,
  Facebook,
  Linkedin,
} from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import { MEGA_MENU_GROUPS } from '../../data/destinationsIndex';
import { COMPANY } from '../../data/company';
import { useEnquiry } from '../../context/EnquiryContext';
import './Header.css';

const SERVICES_NAV = [
  { label: 'Domestic Travel', desc: 'Journeys across India', to: '/domestic/', accent: 'domestic' },
  { label: 'Outbound Travel', desc: 'Europe, Asia, Americas & Polar', to: '/outbound/', accent: 'outbound' },
  { label: 'Inbound Travel', desc: 'India, Nepal, Sri Lanka & Bhutan', to: '/inbound/', accent: 'inbound' },
  { label: 'Destination Weddings', desc: 'Palace, coastal & international celebrations', to: '/destination-weddings/', accent: 'wedding' },
  { label: 'Meetings & Incentive', desc: 'Corporate meetings & reward travel', to: '/meetings-incentive/', accent: 'mice' },
  { label: 'Special Packages', desc: 'Senior Citizen, Ladies, Honeymoon, Spiritual & more', to: '/special-packages/', accent: 'domestic' },
];

export default function Header({ hasDarkHero = true }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const headerRef = useRef(null);
  const hoverStampRef = useRef(0);
  const location = useLocation();
  const { openEnquiry } = useEnquiry();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      const y =
        window.scrollY ||
        window.pageYOffset ||
        document.documentElement.scrollTop ||
        document.body.scrollTop ||
        0;
      setScrolled(y > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('scroll', onScroll, { passive: true, capture: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('scroll', onScroll, { capture: true });
    };
  }, []);

  useEffect(() => {
    setActiveMenu(null);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onDocClick = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setActiveMenu(null);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const isSolid = scrolled || !hasDarkHero || activeMenu !== null || mobileOpen;

  return (
    <header
      ref={headerRef}
      className={`site-header ${isSolid ? 'is-solid' : 'is-transparent'}`}
      onMouseLeave={() => setActiveMenu(null)}
    >
      <div className="container site-header__inner">
        {/* Official Logo + Social Cluster */}
        <div className="site-header__brand-group">
          <Link to="/" className="site-header__logo" aria-label="Mantra Experiences LLP Home">
            <BrandLogo variant={isSolid ? 'dark' : 'light'} />
          </Link>

          <span className="header-brand-divider" aria-hidden="true" />

          <div className="header-social-cluster" aria-label="Official Social Channels">
            <a
              href={COMPANY.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="header-icon-pill header-icon-pill--ig icon-pop-trigger"
              aria-label="Follow Mantra Experiences on Instagram"
              title="Instagram (@mantraexperiences)"
            >
              <Instagram size={15} className="icon-pop-target" />
            </a>
            <a
              href={COMPANY.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="header-icon-pill header-icon-pill--fb icon-pop-trigger"
              aria-label="Follow Mantra Experiences on Facebook"
              title="Facebook"
            >
              <Facebook size={15} className="icon-pop-target" />
            </a>
            <a
              href={COMPANY.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="header-icon-pill header-icon-pill--li icon-pop-trigger"
              aria-label="Connect with Mantra Experiences on LinkedIn"
              title="LinkedIn"
            >
              <Linkedin size={15} className="icon-pop-target" />
            </a>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="desktop-nav" aria-label="Primary navigation">
          <div
            className="desktop-nav__item"
            onMouseEnter={() => {
              hoverStampRef.current = Date.now();
              setActiveMenu('services');
            }}
            onFocus={() => setActiveMenu('services')}
          >
            <button
              type="button"
              className={`desktop-nav__trigger ${activeMenu === 'services' ? 'is-open' : ''}`}
              aria-expanded={activeMenu === 'services'}
              aria-controls="header-services-menu"
              onClick={() => {
                if (activeMenu === 'services' && Date.now() - hoverStampRef.current < 600) return;
                setActiveMenu((m) => (m === 'services' ? null : 'services'));
              }}
            >
              Services <ChevronDown size={14} className="desktop-nav__chev" />
            </button>
          </div>

          <div
            className="desktop-nav__item"
            onMouseEnter={() => {
              hoverStampRef.current = Date.now();
              setActiveMenu('destinations');
            }}
            onFocus={() => setActiveMenu('destinations')}
          >
            <button
              type="button"
              className={`desktop-nav__trigger ${activeMenu === 'destinations' ? 'is-open' : ''}`}
              aria-expanded={activeMenu === 'destinations'}
              aria-controls="header-destinations-menu"
              onClick={() => {
                if (activeMenu === 'destinations' && Date.now() - hoverStampRef.current < 600) return;
                setActiveMenu((m) => (m === 'destinations' ? null : 'destinations'));
              }}
            >
              Destinations <ChevronDown size={14} className="desktop-nav__chev" />
            </button>
          </div>

          <NavLink to="/packages/" className="desktop-nav__link">
            Packages
          </NavLink>
          <NavLink to="/special-packages/" className="desktop-nav__link">
            Special Packages
          </NavLink>
          <NavLink to="/destination-weddings/" className="desktop-nav__link">
            Weddings
          </NavLink>
          <NavLink to="/meetings-incentive/" className="desktop-nav__link">
            Meetings &amp; Incentive
          </NavLink>
          <NavLink to="/about/" className="desktop-nav__link">
            About Us
          </NavLink>
          <NavLink to="/contact/" className="desktop-nav__link">
            Contact Us
          </NavLink>
        </nav>

        {/* Quick Call / Email Icons + CTA + Mobile Hamburger */}
        <div className="site-header__actions">
          <a
            href={`tel:+${COMPANY.phones.primaryRaw}`}
            className="header-icon-pill header-icon-pill--call icon-pop-trigger"
            aria-label={`Call ${COMPANY.phones.primary}`}
            title={`Call ${COMPANY.phones.primary}`}
          >
            <Phone size={15} className="icon-pop-target" />
          </a>

          <a
            href={`mailto:${COMPANY.emails.primary}`}
            className="header-icon-pill header-icon-pill--mail icon-pop-trigger"
            aria-label={`Email ${COMPANY.emails.primary}`}
            title={`Email ${COMPANY.emails.primary}`}
          >
            <Mail size={15} className="icon-pop-target" />
          </a>

          <button
            type="button"
            className="btn btn--primary btn--sm header-cta-btn"
            onClick={() => openEnquiry()}
          >
            Plan Your Journey
          </button>

          <button
            type="button"
            className="mobile-menu-toggle icon-pop-trigger"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? (
              <X size={24} className="icon-pop-target" />
            ) : (
              <Menu size={24} className="icon-pop-target" />
            )}
          </button>
        </div>
      </div>

      {/* Desktop Services Dropdown (always present in DOM for prerendering & keyboard focus) */}
      <div
        id="header-services-menu"
        className={`header-dropdown header-dropdown--services ${
          activeMenu === 'services' ? 'is-open' : ''
        }`}
        aria-hidden={activeMenu !== 'services'}
        onFocus={() => setActiveMenu('services')}
      >
        <div className="container header-services-grid">
          <div className="header-services-intro">
            <span className="eyebrow">Five Core Practices</span>
            <h3>Thoughtfully structured around how you travel.</h3>
            <p>
              Dedicated planning specialists across leisure, inbound hospitality, milestone celebrations, and corporate incentive programmes.
            </p>
          </div>
          <div className="header-services-links">
            {SERVICES_NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                tabIndex={activeMenu === 'services' ? 0 : -1}
                className={`header-service-card header-service-card--${item.accent} icon-pop-trigger`}
                onClick={() => setActiveMenu(null)}
              >
                <div>
                  <strong>{item.label}</strong>
                  <span>{item.desc}</span>
                </div>
                <ArrowUpRight size={17} className="icon-pop-target" />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Desktop Destination Mega Menu (always present in DOM for prerendering & keyboard focus) */}
      <div
        id="header-destinations-menu"
        className={`header-dropdown header-dropdown--mega ${
          activeMenu === 'destinations' ? 'is-open' : ''
        }`}
        aria-hidden={activeMenu !== 'destinations'}
        onFocus={() => setActiveMenu('destinations')}
      >
        <div className="container">
          <div className="mega-grid">
            {MEGA_MENU_GROUPS.map((group) => (
              <div key={group.title} className="mega-col">
                <Link
                  to={group.basePath}
                  tabIndex={activeMenu === 'destinations' ? 0 : -1}
                  className="mega-col__title"
                  onClick={() => setActiveMenu(null)}
                >
                  {group.title}
                  <ArrowUpRight size={14} />
                </Link>
                <ul className="mega-col__list">
                  {group.items.map((dest) => (
                    <li key={`${dest.category}-${dest.slug}`}>
                      <Link
                        to={`/destinations/${dest.category}/${dest.slug}/`}
                        tabIndex={activeMenu === 'destinations' ? 0 : -1}
                        onClick={() => setActiveMenu(null)}
                      >
                        {dest.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mega-footer">
            <span>Looking for a bespoke multi-country itinerary or polar voyage?</span>
            <button
              type="button"
              tabIndex={activeMenu === 'destinations' ? 0 : -1}
              className="editorial-link"
              onClick={() => {
                setActiveMenu(null);
                openEnquiry();
              }}
            >
              Start a Custom Travel Brief
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-drawer"
            initial={shouldReduceMotion ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mobile-drawer__inner container">
              <nav aria-label="Mobile navigation" className="mobile-nav">
                <Link to="/" className="mobile-nav__item" onClick={() => setMobileOpen(false)}>
                  Home
                </Link>

                <div className="mobile-accordion">
                  <button
                    type="button"
                    className="mobile-accordion__trigger"
                    aria-expanded={mobileExpanded === 'services'}
                    onClick={() =>
                      setMobileExpanded((cur) => (cur === 'services' ? null : 'services'))
                    }
                  >
                    <span>Services</span>
                    <ChevronDown
                      size={18}
                      className={mobileExpanded === 'services' ? 'is-rotated' : ''}
                    />
                  </button>
                  {mobileExpanded === 'services' && (
                    <div className="mobile-accordion__body">
                      {SERVICES_NAV.map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          onClick={() => setMobileOpen(false)}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mobile-accordion">
                  <button
                    type="button"
                    className="mobile-accordion__trigger"
                    aria-expanded={mobileExpanded === 'destinations'}
                    onClick={() =>
                      setMobileExpanded((cur) =>
                        cur === 'destinations' ? null : 'destinations'
                      )
                    }
                  >
                    <span>Destinations</span>
                    <ChevronDown
                      size={18}
                      className={mobileExpanded === 'destinations' ? 'is-rotated' : ''}
                    />
                  </button>
                  {mobileExpanded === 'destinations' && (
                    <div className="mobile-accordion__body mobile-accordion__body--groups">
                      {MEGA_MENU_GROUPS.map((group) => (
                        <div key={group.title} className="mobile-dest-group">
                          <Link
                            to={group.basePath}
                            className="mobile-dest-group__title"
                            onClick={() => setMobileOpen(false)}
                          >
                            {group.title}
                          </Link>
                          <div className="mobile-dest-group__links">
                            {group.items.map((dest) => (
                              <Link
                                key={`${dest.category}-${dest.slug}`}
                                to={`/destinations/${dest.category}/${dest.slug}/`}
                                onClick={() => setMobileOpen(false)}
                              >
                                {dest.label}
                              </Link>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <Link
                  to="/packages/"
                  className="mobile-nav__item"
                  onClick={() => setMobileOpen(false)}
                >
                  Tour Packages
                </Link>
                <Link
                  to="/special-packages/"
                  className="mobile-nav__item"
                  onClick={() => setMobileOpen(false)}
                >
                  Special Packages
                </Link>
                <Link
                  to="/destination-weddings/"
                  className="mobile-nav__item"
                  onClick={() => setMobileOpen(false)}
                >
                  Destination Weddings
                </Link>
                <Link
                  to="/meetings-incentive/"
                  className="mobile-nav__item"
                  onClick={() => setMobileOpen(false)}
                >
                  Meetings &amp; Incentive
                </Link>
                <Link
                  to="/about/"
                  className="mobile-nav__item"
                  onClick={() => setMobileOpen(false)}
                >
                  About Us
                </Link>
                <Link
                  to="/contact/"
                  className="mobile-nav__item"
                  onClick={() => setMobileOpen(false)}
                >
                  Contact Us
                </Link>
              </nav>

              <div className="mobile-drawer__footer">
                <button
                  type="button"
                  className="btn btn--primary mobile-drawer__cta"
                  onClick={() => {
                    setMobileOpen(false);
                    openEnquiry();
                  }}
                >
                  Plan Your Journey
                </button>

                <div className="mobile-drawer__quick-links">
                  <a href={`tel:+${COMPANY.phones.primaryRaw}`} className="mobile-drawer__chip">
                    <Phone size={15} /> {COMPANY.phones.primary}
                  </a>
                  <a href={`mailto:${COMPANY.emails.primary}`} className="mobile-drawer__chip">
                    <Mail size={15} /> {COMPANY.emails.primary}
                  </a>
                </div>

                <div className="mobile-drawer__social">
                  <a
                    href={COMPANY.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                  >
                    <Instagram size={17} /> Instagram
                  </a>
                  <a
                    href={COMPANY.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                  >
                    <Facebook size={17} /> Facebook
                  </a>
                  <a
                    href={COMPANY.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                  >
                    <Linkedin size={17} /> LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
