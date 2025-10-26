import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { t } from '../translations';
import LanguageToggle from './LanguageToggle';
import '../styles/components/header.css';

const Header = () => {
  const { language } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navRef = useRef(null);
  const menuButtonRef = useRef(null);

  // 스크롤 감지하여 헤더 스타일 변경
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    
    // 컴포넌트 언마운트 시 이벤트 리스너 제거
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 모바일 메뉴 토글
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    
    // 모바일 메뉴가 열릴 때 스크롤 방지
    if (!isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  };

  // 링크 클릭 시 모바일 메뉴 닫기
  const closeMobileMenu = () => {
    if (isMobileMenuOpen) {
      setIsMobileMenuOpen(false);
      document.body.style.overflow = 'auto';
    }
  };

  // 스크롤 이벤트에서도 모바일 메뉴 닫기
  useEffect(() => {
    const handleScroll = () => {
      if (isMobileMenuOpen) {
        closeMobileMenu();
      }
    };

    window.addEventListener('scroll', handleScroll);
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isMobileMenuOpen]);
  
  // 외부 클릭 시 모바일 메뉴 닫기
  useEffect(() => {
    const handleOutsideClick = (event) => {
      // 모바일 메뉴가 열려있고, 클릭된 요소가 메뉴나 메뉴 버튼 외부인 경우
      if (
        isMobileMenuOpen && 
        navRef.current && 
        menuButtonRef.current && 
        !navRef.current.contains(event.target) && 
        !menuButtonRef.current.contains(event.target)
      ) {
        closeMobileMenu();
      }
    };
    
    // 이벤트 리스너 등록
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('touchstart', handleOutsideClick);
    
    // 컴포넌트 언마운트 시 이벤트 리스너 제거
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('touchstart', handleOutsideClick);
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      {/* 모바일 메뉴가 열려있을 때만 오버레이 표시 */}
      <div 
        className={`nav-overlay ${isMobileMenuOpen ? 'active' : ''}`} 
        onClick={closeMobileMenu}
        aria-hidden="true"
      ></div>
      <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container header-container">
        <Link to="/" className="logo" onClick={closeMobileMenu}>
          <img src="/images/logo-light.svg" alt="UCON ENERGY" className="logo-img" />
          <span className="logo-text">UCON ENERGY</span>
        </Link>

        <div className="header-right">
          <button 
            className={`mobile-menu-btn ${isMobileMenuOpen ? 'active' : ''}`}
            onClick={toggleMobileMenu}
            aria-label={t('common.mobileMenuToggle', language) || '모바일 메뉴 토글'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="main-navigation"
            ref={menuButtonRef}
          >
            <div className="hamburger-lines">
              <span className="line line1"></span>
              <span className="line line2"></span>
              <span className="line line3"></span>
            </div>
          </button>
        </div>

        <nav 
          className={`nav ${isMobileMenuOpen ? 'active' : ''}`} 
          ref={navRef} 
          id="main-navigation"
          aria-label="메인 네비게이션"
        >
          <ul role="menubar">
            <li role="none">
              <NavLink 
                to="/" 
                onClick={closeMobileMenu}
                className={({ isActive }) => isActive ? 'active' : ''}
                end
                role="menuitem"
                tabIndex={0}
              >
                {t('nav.home', language)}
              </NavLink>
            </li>
            <li role="none">
              <NavLink 
                to="/about" 
                onClick={closeMobileMenu}
                className={({ isActive }) => isActive ? 'active' : ''}
                role="menuitem"
                tabIndex={0}
              >
                {t('nav.about', language)}
              </NavLink>
            </li>
            <li role="none">
              <NavLink 
                to="/services" 
                onClick={closeMobileMenu}
                className={({ isActive }) => isActive ? 'active' : ''}
                role="menuitem"
                tabIndex={0}
              >
                {t('nav.services', language)}
              </NavLink>
            </li>
            <li role="none">
              <NavLink 
                to="/organization" 
                onClick={closeMobileMenu}
                className={({ isActive }) => isActive ? 'active' : ''}
                role="menuitem"
                tabIndex={0}
              >
                {t('nav.organization', language)}
              </NavLink>
            </li>
            <li role="none">
              <NavLink 
                to="/contact" 
                onClick={closeMobileMenu}
                className={({ isActive }) => isActive ? 'active' : ''}
                role="menuitem"
                tabIndex={0}
              >
                {t('nav.contact', language)}
              </NavLink>
            </li>
          </ul>
          
          <LanguageToggle />
        </nav>
      </div>
    </header>
    </>
  );
};

export default Header;
