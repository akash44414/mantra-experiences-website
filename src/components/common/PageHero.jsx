import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import SafeImage from './SafeImage';
import './PageHero.css';

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt,
  children,
  align = 'left',
  compact = false,
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className={`page-hero ${compact ? 'page-hero--compact' : ''} page-hero--${align}`}>
      <div className="page-hero__media">
        <motion.div
          style={{ width: '100%', height: '100%' }}
          initial={shouldReduceMotion ? false : { scale: 1.05, opacity: 0.85 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <SafeImage src={image} alt={imageAlt} eager />
        </motion.div>
      </div>
      <div className="page-hero__scrim" aria-hidden="true" />

      <div className="container page-hero__content">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="page-hero__inner"
        >
          {eyebrow && <span className="page-hero__eyebrow">{eyebrow}</span>}
          <h1 className="page-hero__title">{title}</h1>
          {subtitle && <p className="page-hero__subtitle">{subtitle}</p>}
          {children && <div className="page-hero__extra">{children}</div>}
        </motion.div>
      </div>
    </section>
  );
}
