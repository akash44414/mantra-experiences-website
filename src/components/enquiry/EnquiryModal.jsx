import React, { useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { useEnquiry } from '../../context/EnquiryContext';
import MultiStepEnquiry from './MultiStepEnquiry';
import './EnquiryModal.css';

export default function EnquiryModal() {
  const { isOpen, prefill, closeEnquiry } = useEnquiry();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') closeEnquiry();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, closeEnquiry]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="enquiry-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-heading"
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeEnquiry();
          }}
        >
          <motion.div
            className="enquiry-modal-dialog"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="enquiry-modal-header">
              <div>
                <span className="enquiry-modal-header__kicker">Mantra Experiences LLP</span>
                <h2 id="enquiry-modal-heading" className="enquiry-modal-header__title">
                  Plan Your Journey
                </h2>
              </div>
              <button
                type="button"
                className="enquiry-modal-close"
                onClick={closeEnquiry}
                aria-label="Close enquiry modal"
              >
                <X size={22} />
              </button>
            </div>

            <div className="enquiry-modal-body">
              <MultiStepEnquiry
                initialJourneyType={prefill.journeyType}
                initialDestination={prefill.destination}
                compact
                onClose={closeEnquiry}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
