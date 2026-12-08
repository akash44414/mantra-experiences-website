import React from 'react';
import mantraLogoFull from '../../assets/mantra-logo-full.png';
import mantraMark from '../../assets/mantra-mark.png';
import './BrandLogo.css';

/**
 * BrandLogo renders the official Mantra Experiences LLP logo lockup.
 * On dark backgrounds (`variant="light"`), wraps the official horizontal lockup
 * in a clean translucent ivory/white badge so dark wordmark strokes remain crisp.
 */
export default function BrandLogo({
  variant = 'dark',
  compact = false,
  markOnly = false,
}) {
  const src = markOnly ? mantraMark : mantraLogoFull;
  const imgWidth = markOnly ? 500 : 820;
  const imgHeight = markOnly ? 500 : 312;

  return (
    <span
      className={`brand-logo brand-logo--${variant} ${compact ? 'brand-logo--compact' : ''} ${
        markOnly ? 'brand-logo--mark' : ''
      }`}
    >
      <img
        src={src}
        alt="Mantra Experiences LLP — Travel New Path"
        width={imgWidth}
        height={imgHeight}
        loading="lazy"
        decoding="async"
        className="brand-logo__img"
      />
    </span>
  );
}
