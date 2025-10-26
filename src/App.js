import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, useLocation } from 'react-router-dom';
import { FaArrowUp } from 'react-icons/fa';
import { HelmetProvider } from 'react-helmet-async';
import ReactGA from 'react-ga4';
import { LanguageProvider } from './context/LanguageContext';
import Header from './components/Header';
import Footer from './components/Footer';
import AppRoutes from './routes';
import './styles/global.css';
import './styles/pageTransition.css';

// Google Analytics 초기화
ReactGA.initialize('G-XXXXXXXXXX'); // GA4 측정 ID (GA4 콘솔에서 확인 가능)

// 페이지 변경 시 스크롤 맨 위로 이동하고 GA 페이지뷰 추적하는 컴포넌트
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // 페이지뷰 추적
    ReactGA.send({ hitType: "pageview", page: pathname });
  }, [pathname]);

  return null;
};

// 스크롤 버튼 컴포넌트
const ScrollToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  // 스크롤 이벤트 리스너
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  // 클릭 핸들러
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div 
      className={`scroll-to-top-btn ${isVisible ? 'visible' : ''}`}
      onClick={scrollToTop}
      aria-label="맨 위로 스크롤"
    >
      <FaArrowUp />
    </div>
  );
};

// 페이지 전환과 스크롤 관리를 위한 컴포넌트
const PageManager = () => {
  return (
    <>
      <ScrollToTop />
      <AppRoutes />
    </>
  );
};

function App() {
  return (
    <HelmetProvider>
      <LanguageProvider>
        <Router>
          <div className="app">
            <Header />
            <main className="main-content">
              <PageManager />
            </main>
            <Footer />
            <ScrollToTopButton />
          </div>
        </Router>
      </LanguageProvider>
    </HelmetProvider>
  );
}

export default App;