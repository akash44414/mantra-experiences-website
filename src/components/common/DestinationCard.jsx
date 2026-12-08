import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SafeImage from './SafeImage';
import { getDestinationUrl } from '../../data/destinationsIndex';
import { useEnquiry } from '../../context/EnquiryContext';
import './DestinationCard.css';

export default function DestinationCard({ destination, variant = 'standard' }) {
  const { openEnquiry } = useEnquiry();
  const detailUrl = getDestinationUrl(destination);

  return (
    <article className={`dest-card dest-card--${variant} dest-card--cat-${destination.category}`}>
      <Link to={detailUrl} className="dest-card__media media-frame">
        <SafeImage src={destination.cardImage || destination.heroImage} alt={destination.heroAlt} />
        <span className="dest-card__region">{destination.region}</span>
      </Link>

      <div className="dest-card__body">
        <div className="dest-card__head">
          <Link to={detailUrl} className="dest-card__title-link">
            <h3>{destination.name}</h3>
          </Link>
          <span className="dest-card__duration">{destination.idealDuration}</span>
        </div>

        <p className="dest-card__tagline">{destination.tagline}</p>

        <div className="dest-card__actions">
          <Link to={detailUrl} className="dest-card__explore icon-pop-trigger">
            Explore Destination <ArrowUpRight size={15} className="icon-pop-target" />
          </Link>
          <button
            type="button"
            className="dest-card__enquire"
            onClick={() =>
              openEnquiry({
                journeyType: destination.journeyType,
                destination: destination.name,
              })
            }
          >
            Enquire
          </button>
        </div>
      </div>
    </article>
  );
}
