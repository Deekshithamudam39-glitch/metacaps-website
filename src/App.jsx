import { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import QuickEnquiryDrawer from './components/QuickEnquiryDrawer';
import { PageFade, ScrollProgress } from './components/Motion';
import SiteAnimations from './components/SiteAnimations';
import ChatBot from './components/ChatBot';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import CareersPage from './pages/CareersPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  const [drawerState, setDrawerState] = useState({
    isOpen: false,
    tab: 'whatsapp'
  });

  const openDrawer = (tab = 'whatsapp') => {
    setDrawerState({ isOpen: true, tab });
  };

  const closeDrawer = () => {
    setDrawerState((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <ScrollProgress />
        <SiteAnimations />

        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Header onOpenDrawer={openDrawer} />

        <main id="main-content">
          <PageFade>
          <Routes>
            <Route path="/" element={<HomePage onOpenDrawer={openDrawer} />} />
            <Route path="/about" element={<AboutPage onOpenDrawer={openDrawer} />} />
            <Route path="/services" element={<ServicesPage onOpenDrawer={openDrawer} />} />
            <Route path="/careers" element={<CareersPage onOpenDrawer={openDrawer} />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
          </PageFade>
        </main>

        <Footer onOpenDrawer={openDrawer} />

        <ChatBot />

        <QuickEnquiryDrawer
          isOpen={drawerState.isOpen}
          initialTab={drawerState.tab}
          onClose={closeDrawer}
        />
      </BrowserRouter>
    </MotionConfig>
  );
}
