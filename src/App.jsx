import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { MotionConfig } from 'framer-motion';
import { EnquiryProvider } from './context/EnquiryContext';
import SiteLayout from './components/layout/SiteLayout';
import HomePage from './pages/HomePage';
import DomesticPage from './pages/DomesticPage';
import OutboundPage from './pages/OutboundPage';
import InboundPage from './pages/InboundPage';
import DestinationWeddingsPage from './pages/DestinationWeddingsPage';
import MeetingsIncentivePage from './pages/MeetingsIncentivePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import DestinationDetailPage from './pages/DestinationDetailPage';
import PackagesPage from './pages/PackagesPage';
import SpecialPackagesPage from './pages/SpecialPackagesPage';
import ItineraryDetailPage from './pages/ItineraryDetailPage';
import AdminPage from './pages/AdminPage';
import ImageCreditsPage from './pages/ImageCreditsPage';
import NotFoundPage from './pages/NotFoundPage';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '4rem 1.5rem', textAlign: 'center', fontFamily: 'sans-serif' }}>
          <h1 style={{ color: '#142B3A' }}>Mantra Experiences LLP</h1>
          <p style={{ color: '#737B80', marginTop: '0.75rem' }}>
            Something unexpected occurred while rendering this page. Please refresh to continue.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            style={{
              marginTop: '1.25rem',
              padding: '0.75rem 1.5rem',
              backgroundColor: '#F28B18',
              color: '#FFFFFF',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            Reload Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

const routerBase =
  import.meta.env.BASE_URL === '/'
    ? '/'
    : import.meta.env.BASE_URL.replace(/\/+$/, '');

export function AppContent() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <EnquiryProvider>
          <SiteLayout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/domestic" element={<DomesticPage />} />
              <Route path="/outbound" element={<OutboundPage />} />
              <Route path="/inbound" element={<InboundPage />} />
              <Route path="/destination-weddings" element={<DestinationWeddingsPage />} />
              <Route path="/meetings-incentive" element={<MeetingsIncentivePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/packages" element={<PackagesPage />} />
              <Route path="/special-packages" element={<SpecialPackagesPage />} />
              <Route path="/packages/:slug" element={<ItineraryDetailPage />} />
              <Route path="/quote/:slug" element={<ItineraryDetailPage isQuote />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="/image-credits" element={<ImageCreditsPage />} />
              <Route path="/destinations/:category/:slug" element={<DestinationDetailPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </SiteLayout>
        </EnquiryProvider>
      </MotionConfig>
    </ErrorBoundary>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter basename={routerBase}>
        <AppContent />
      </BrowserRouter>
    </HelmetProvider>
  );
}
