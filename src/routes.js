import React, { lazy, Suspense } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

// Lazy loading
const Home = lazy(() => import('./pages/Home'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const ServiceDetailPage = lazy(() => import('./pages/ServiceDetailPage'));
const OrganizationPage = lazy(() => import('./pages/OrganizationPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

// 로딩 화면
const LoadingFallback = () => (
  <div className="page-loading-fallback">
    <div className="loading-spinner"></div>
    <p>로딩 중...</p>
  </div>
);

// 페이지 전환 애니메이션 래퍼
const PageWrapper = ({ children }) => {
  // 페이지 전환 애니메이션
  const pageVariants = {
    initial: {
      opacity: 0,
      y: 20
    },
    in: {
      opacity: 1,
      y: 0
    },
    exit: {
      opacity: 0,
      y: -20
    }
  };

  const pageTransition = {
    type: 'tween',
    ease: 'easeInOut',
    duration: 0.5
  };

  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="exit"
      variants={pageVariants}
      transition={pageTransition}
    >
      {children}
    </motion.div>
  );
};

const AppRoutes = () => {
  const location = useLocation();

  return (
    <Suspense fallback={<LoadingFallback />}>
      <Routes location={location} key={location.pathname}>
        <Route 
          path="/" 
          element={
            <PageWrapper>
              <Home />
            </PageWrapper>
          } 
        />
      <Route 
        path="/about" 
        element={
          <PageWrapper>
            <AboutPage />
          </PageWrapper>
        } 
      />
      <Route 
        path="/services" 
        element={
          <PageWrapper>
            <ServicesPage />
          </PageWrapper>
        } 
      />
      <Route 
        path="/services/:id" 
        element={
          <PageWrapper>
            <ServiceDetailPage />
          </PageWrapper>
        } 
      />
      <Route 
        path="/organization" 
        element={
          <PageWrapper>
            <OrganizationPage />
          </PageWrapper>
        } 
      />
      <Route 
        path="/contact" 
        element={
          <PageWrapper>
            <ContactPage />
          </PageWrapper>
        } 
      />
    </Routes>
    </Suspense>
  );
};

export default AppRoutes;