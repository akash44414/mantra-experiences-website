import React from 'react';
import { Star, MessageCircle, Mail, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../../data/testimonials';
import { COMPANY } from '../../data/company';
import SafeImage from './SafeImage';
import Reveal from './Reveal';
import './TestimonialsSection.css';

export default function TestimonialsSection({ surface = 'ivory' }) {
  const feedbackSubject = encodeURIComponent('My Travel Experience with Mantra Experiences LLP');
  const feedbackBody = encodeURIComponent(
    'Hello Mantra Experiences Team,\n\nI would like to share feedback about my recent journey:\n\nName:\nDestination / Trip:\nRating (1-5):\nMy Review:\n'
  );
  const feedbackMailto = `mailto:${COMPANY.emails.primary}?subject=${feedbackSubject}&body=${feedbackBody}`;
  const feedbackWhatsapp = `${COMPANY.whatsapp.url}?text=${encodeURIComponent(
    'Hello Mantra Experiences, I would like to share feedback about my recent trip with you!'
  )}`;

  // When no real testimonials have been added yet, hide the testimonial cards grid
  // automatically and show only a subtle feedback invitation strip.
  if (TESTIMONIALS.length === 0) {
    return (
      <section className={`section section--compact section--${surface} feedback-invite-section`}>
        <div className="container">
          <div className="feedback-invite-bar">
            <div>
              <span className="eyebrow">Traveller Stories</span>
              <h2 className="feedback-invite-bar__title">Travelled with Mantra Experiences recently?</h2>
              <p className="feedback-invite-bar__sub">
                We feature only genuine reviews from verified travellers. Share a note about your journey with our team.
              </p>
            </div>
            <div className="feedback-invite-bar__actions">
              <a
                href={feedbackWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary btn--sm icon-pop-trigger"
              >
                <MessageCircle size={16} className="icon-pop-target" />
                Share Your Experience
              </a>
              <a href={feedbackMailto} className="btn btn--outline btn--sm icon-pop-trigger">
                <Mail size={16} className="icon-pop-target" />
                Email Feedback
              </a>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={`section section--${surface} testimonials-section`}>
      <div className="container">
        <Reveal className="section-header-split">
          <div>
            <span className="eyebrow">Client Voices</span>
            <h2 className="section-title">Words from our travellers.</h2>
          </div>
          <a
            href={feedbackWhatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--outline btn--sm icon-pop-trigger"
          >
            <MessageCircle size={16} className="icon-pop-target" />
            Share Your Experience
          </a>
        </Reveal>

        <div className="testimonials-grid">
          {TESTIMONIALS.map((item, idx) => {
            const stars = Math.min(5, Math.max(1, Number(item.rating) || 5));
            return (
              <Reveal key={`${item.name}-${idx}`} delay={idx * 0.06} className="testimonial-card">
                <div className="testimonial-card__top">
                  <Quote size={20} className="testimonial-card__quote-icon" aria-hidden="true" />
                  <div className="testimonial-card__stars" aria-label={`Rated ${stars} out of 5`}>
                    {Array.from({ length: stars }).map((_, sIdx) => (
                      <Star key={sIdx} size={14} fill="currentColor" />
                    ))}
                  </div>
                </div>

                <blockquote className="testimonial-card__body">“{item.review}”</blockquote>

                <div className="testimonial-card__author">
                  {item.photo && (
                    <SafeImage
                      src={item.photo}
                      alt={`${item.name} — Mantra Experiences traveller`}
                      className="testimonial-card__avatar"
                    />
                  )}
                  <div>
                    <strong>{item.name}</strong>
                    {item.trip && <span>{item.trip}</span>}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
