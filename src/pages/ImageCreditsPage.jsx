import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import PageMeta from '../components/common/PageMeta';
import SafeImage from '../components/common/SafeImage';
import credits from '../data/image-credits.json';
import './SpecialtyPages.css';

export default function ImageCreditsPage() {
  const attributed = credits.filter((item) => item.attributionRequired !== false);

  return (
    <>
      <PageMeta
        title="Image Credits & Licensing"
        description="Photographic attributions, photographer names, and open-license credits for local destination imagery used across the Mantra Experiences LLP site."
        path="/image-credits/"
        ogSlug="image-credits"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Image Credits', path: '/image-credits/' },
        ]}
      />

      <section className="contact-hero-plain">
        <div className="container">
          <span className="eyebrow">Attribution &amp; Licensing</span>
          <h1 className="display-title">Image Credits</h1>
          <p className="lead-copy">
            Destination and regional photographs displayed across Mantra Experiences LLP are credited below to their respective photographers and open-license repositories.
          </p>
        </div>
      </section>

      <section className="section section--ivory">
        <div className="container">
          <div style={{ marginBottom: '1.75rem' }}>
            <Link to="/" className="editorial-link">
              ← Return to Home
            </Link>
          </div>

          <div className="credits-grid">
            {attributed.map((item) => (
              <article key={item.localPath} className="credit-card">
                <div className="credit-card__thumb media-frame">
                  <SafeImage
                    src={item.cardPath || item.localPath}
                    alt={item.alt || 'Destination travel photograph'}
                  />
                </div>
                <div className="credit-card__body">
                  <h3>{item.alt || item.localPath}</h3>
                  <dl className="credit-card__meta">
                    <div>
                      <dt>Author</dt>
                      <dd>{item.author}</dd>
                    </div>
                    <div>
                      <dt>License</dt>
                      <dd>
                        {item.licenseUrl ? (
                          <a href={item.licenseUrl} target="_blank" rel="noopener noreferrer">
                            {item.license} <ExternalLink size={12} />
                          </a>
                        ) : (
                          item.license
                        )}
                      </dd>
                    </div>
                    <div>
                      <dt>Source</dt>
                      <dd>
                        <a href={item.sourcePage} target="_blank" rel="noopener noreferrer">
                          {item.source} <ExternalLink size={12} />
                        </a>
                      </dd>
                    </div>
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
