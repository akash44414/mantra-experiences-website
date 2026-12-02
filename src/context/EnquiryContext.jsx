import React, { createContext, useCallback, useContext, useState } from 'react';

const EnquiryContext = createContext(null);

export const JOURNEY_TYPES = [
  'Domestic',
  'Outbound',
  'Inbound',
  'Destination Wedding',
  'Meetings & Incentive',
];

export function EnquiryProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [prefill, setPrefill] = useState({
    journeyType: '',
    destination: '',
  });

  const openEnquiry = useCallback((options = {}) => {
    setPrefill({
      journeyType: options.journeyType || '',
      destination: options.destination || '',
    });
    setIsOpen(true);
  }, []);

  const closeEnquiry = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <EnquiryContext.Provider
      value={{
        isOpen,
        prefill,
        openEnquiry,
        closeEnquiry,
      }}
    >
      {children}
    </EnquiryContext.Provider>
  );
}

export function useEnquiry() {
  const ctx = useContext(EnquiryContext);
  if (!ctx) {
    throw new Error('useEnquiry must be used within an EnquiryProvider');
  }
  return ctx;
}
