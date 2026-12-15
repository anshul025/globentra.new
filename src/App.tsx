/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { RequirementModal } from './components/RequirementModal';
import { AppProvider } from './context/AppContext';
import { AboutPage } from './pages/AboutPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { PrivacyPolicyPage, TermsPage } from './pages/LegalPages';
import { MetalRatesPage } from './pages/MetalRatesPage';
import { NetworkPage } from './pages/NetworkPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { SectorDetailPage } from './pages/SectorDetailPage';
import { SectorsOverviewPage } from './pages/SectorsOverviewPage';
import { ServicesPage } from './pages/ServicesPage';
import { TradePartnerPage } from './pages/TradePartnerPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <BrowserRouter>
          <ScrollToTop />
          <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/sectors" element={<SectorsOverviewPage />} />
                <Route path="/sectors/:slug" element={<SectorDetailPage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/network" element={<NetworkPage />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/metal-rates" element={<MetalRatesPage />} />
                <Route path="/trade-partner" element={<TradePartnerPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/admin" element={<AdminDashboardPage />} />
                <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                <Route path="/terms" element={<TermsPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
            <Footer />
            <RequirementModal />
          </div>
        </BrowserRouter>
      </AppProvider>
    </ErrorBoundary>
  );
}
