import React, { useEffect, useState } from 'react';
import imageManifest from '../../data/image-manifest.json';

const FALLBACK_SVG =
  'data:image/svg+xml;charset=UTF-8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
      <rect width="800" height="500" fill="#142B3A"/>
      <path d="M0 360 Q220 260 440 340 T800 300 L800 500 L0 500 Z" fill="#1B384B"/>
      <circle cx="640" cy="120" r="38" fill="#F28B18" opacity="0.75"/>
      <text x="50%" y="48%" dominant-baseline="middle" text-anchor="middle" fill="#F8F6F0" font-family="Georgia, serif" font-size="28" letter-spacing="4">MANTRA EXPERIENCES</text>
      <text x="50%" y="56%" dominant-baseline="middle" text-anchor="middle" fill="#F28B18" font-family="sans-serif" font-size="13" letter-spacing="4">TRAVEL NEW PATH.</text>
    </svg>`
  );

export default function SafeImage({
  src,
  alt,
  className = '',
  eager = false,
  width,
  height,
  fallbackSrc = FALLBACK_SVG,
  style,
}) {
  const [currentSrc, setCurrentSrc] = useState(src || fallbackSrc);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const next = src || fallbackSrc;
    setCurrentSrc((prev) => {
      if (prev === next) return prev;
      setLoaded(false);
      return next;
    });
  }, [src, fallbackSrc]);

  const dims =
    (src && imageManifest?.pathDimensions?.[src]) ||
    (currentSrc && imageManifest?.pathDimensions?.[currentSrc]);

  const resolvedWidth = width || dims?.width || 1200;
  const resolvedHeight = height || dims?.height || 800;

  return (
    <img
      src={currentSrc}
      alt={alt}
      width={resolvedWidth}
      height={resolvedHeight}
      className={className}
      loading={eager ? 'eager' : 'lazy'}
      decoding={eager ? 'sync' : 'async'}
      style={{
        ...style,
        opacity: loaded || currentSrc === fallbackSrc ? 1 : 0.92,
        transition: 'opacity 0.4s ease',
      }}
      onLoad={() => setLoaded(true)}
      onError={() => {
        if (currentSrc !== fallbackSrc) {
          setCurrentSrc(fallbackSrc);
        }
      }}
    />
  );
}
