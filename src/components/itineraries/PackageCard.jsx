import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Calendar, Clock, Utensils, Building2 } from 'lucide-react';
import SafeImage from '../common/SafeImage';
import { useEnquiry } from '../../context/EnquiryContext';
import { resolveCoverImage } from '../../utils/dayImageMatcher';

const CATEGORY_LABELS = {
  domestic: 'Domestic India',
  outbound: 'International',
  inbound: 'Inbound South Asia',
  weddings: 'Destination Wedding',
  mice: 'Meetings & Incentive',
};

const JOURNEY_TYPE_MAP = {
  domestic: 'Domestic',
  outbound: 'Outbound',
  inbound: 'Inbound',
  weddings: 'Destination Wedding',
  mice: 'Meetings & Incentive',
};

export default function PackageCard({ itinerary, isAdminPreview = false }) {
  const { openEnquiry } = useEnquiry();
  const detailUrl =
    itinerary.visibility === 'private'
      ? `/quote/${itinerary.slug}/`
      : `/packages/${itinerary.slug}/`;

  const nightsText =
    itinerary.nights > 0
      ? `${itinerary.nights} Nights / ${itinerary.daysCount || itinerary.nights + 1} Days`
      : `${itinerary.daysCount || 1} Days`;

  const priceBadge =
    itinerary.priceMode === 'request' || !itinerary.priceDisplay
      ? 'Price on Request'
      : itinerary.priceMode === 'tiers'
        ? `From ${itinerary.priceDisplay}`
        : itinerary.priceDisplay;

  return (
    <article className="pkg-card">
      <Link to={detailUrl} className="pkg-card__media media-frame">
        <SafeImage
          src={resolveCoverImage(itinerary)}
          alt={`${itinerary.destinationName} travel itinerary`}
        />
        <span className={`pkg-card__cat pkg-card__cat--${itinerary.category}`}>
          {CATEGORY_LABELS[itinerary.category] || 'Curated Package'}
        </span>
        {itinerary.visibility === 'private' && isAdminPreview && (
          <span className="pkg-card__private">Private Quote</span>
        )}
      </Link>

      <div className="pkg-card__body">
        <div className="pkg-card__meta">
          <span>
            <Clock size={14} /> {nightsText}
          </span>
          {itinerary.theme && <span>{itinerary.theme}</span>}
        </div>

        <Link to={detailUrl} className="pkg-card__title-link">
          <h3>{itinerary.title}</h3>
        </Link>

        {itinerary.summary && <p className="pkg-card__summary">{itinerary.summary}</p>}

        <div className="pkg-card__facts">
          {itinerary.hotelCategory && (
            <span>
              <Building2 size={14} /> {itinerary.hotelCategory} Hotels
            </span>
          )}
          {itinerary.mealPlan && (
            <span>
              <Utensils size={14} /> {itinerary.mealPlan}
            </span>
          )}
          {itinerary.travelDates && (
            <span>
              <Calendar size={14} /> {itinerary.travelDates}
            </span>
          )}
        </div>

        <div className="pkg-card__footer">
          <div className="pkg-card__price">
            <small>{itinerary.priceMode === 'tiers' ? 'Group Tariff' : 'Package Estimate'}</small>
            <strong>{priceBadge}</strong>
          </div>

          <div className="pkg-card__actions">
            <button
              type="button"
              className="dest-card__enquire"
              onClick={() =>
                openEnquiry({
                  journeyType: JOURNEY_TYPE_MAP[itinerary.category] || 'Domestic',
                  destination: `${itinerary.destinationName} (${itinerary.title})`,
                })
              }
            >
              Enquire
            </button>
            <Link to={detailUrl} className="pkg-card__view icon-pop-trigger">
              View Plan <ArrowUpRight size={15} className="icon-pop-target" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
