import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { t } from '../translations';
import '../styles/components/hero.css';

const Hero = () => {
  const { language } = useLanguage();
  
  // 모바일에서 vh 단위 문제를 해결하기 위한 함수
  useEffect(() => {
    const setVhProperty = () => {
      if (window.innerWidth <= 768) {
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
      }
    };
    
    setVhProperty();
    window.addEventListener('resize', setVhProperty);
    return () => window.removeEventListener('resize', setVhProperty);
  }, []);

  // 배경 파티클 애니메이션
  useEffect(() => {
    // 모바일 디바이스 감지
    const isMobile = window.innerWidth <= 768;
    
    const createParticle = () => {
      const hero = document.querySelector('.hero');
      if (!hero) return;
      
      const particle = document.createElement('div');
      particle.classList.add('hero-particle');
      
      // 모바일에서는 더 작은 파티클 사용
      const size = isMobile ? (Math.random() * 10 + 3) : (Math.random() * 15 + 5);
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      
      // 랜덤 위치
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      particle.style.left = `${x}%`;
      particle.style.top = `${y}%`;
      
      // 모바일에서는 더 낮은 투명도 사용
      const opacity = isMobile ? (Math.random() * 0.15 + 0.05) : (Math.random() * 0.3 + 0.1);
      particle.style.opacity = opacity;
      
      // 애니메이션 지속 시간
      const duration = Math.random() * 20 + 10;
      
      // Y축 이동 애니메이션
      particle.style.animation = `floatParticle ${duration}s linear infinite`;
      particle.style.animationDelay = `${Math.random() * 5}s`;
      
      // 키프레임 추가
      const keyframes = `
        @keyframes floatParticle {
          0% {
            transform: translateY(0) translateX(0);
          }
          25% {
            transform: translateY(-${Math.random() * 100}px) translateX(${Math.random() * 50}px);
          }
          50% {
            transform: translateY(-${Math.random() * 200}px) translateX(${Math.random() * 100 - 50}px);
          }
          75% {
            transform: translateY(-${Math.random() * 100}px) translateX(${Math.random() * 50}px);
          }
          100% {
            transform: translateY(0) translateX(0);
          }
        }
      `;
      
      const styleSheet = document.createElement('style');
      styleSheet.innerHTML = keyframes;
      document.head.appendChild(styleSheet);
      
      hero.appendChild(particle);
      
      // 일정 시간 후 파티클 제거
      setTimeout(() => {
        if (particle.parentNode === hero) {
          hero.removeChild(particle);
        }
        document.head.removeChild(styleSheet);
      }, duration * 1000);
    };
    
    // 초기 파티클 생성 - 모바일에서는 더 적은 수의 파티클 생성
    const initialParticles = isMobile ? 5 : 15;
    for (let i = 0; i < initialParticles; i++) {
      createParticle();
    }
    
    // 주기적으로 새 파티클 생성 - 모바일에서는 더 긴 간격으로 생성
    const interval = setInterval(createParticle, isMobile ? 6000 : 3000);
    
    // 화면 크기 변경 시 이벤트 처리를 위한 핸들러
    const handleResize = () => {
      // 리사이즈 시 새로운 파티클 생성 방지
      clearInterval(interval);
    };
    
    window.addEventListener('resize', handleResize);
    
    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // 스크롤 인디케이터 클릭 핸들러
  const handleScrollIndicatorClick = () => {
    // 첫 번째 섹션으로 스크롤
    const firstSection = document.querySelector('.section');
    if (firstSection) {
      window.scrollTo({
        top: firstSection.offsetTop,
        behavior: 'smooth'
      });
    }
  };

  // 애니메이션 변수
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delay: 0.2,
        duration: 0.8,
        when: "beforeChildren",
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section 
      className="hero" 
      style={{
        backgroundImage: `linear-gradient(135deg, rgba(10, 38, 71, 0.8) 0%, rgba(22, 66, 121, 0.7) 100%), url('/images/hero-bg.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="hero-overlay"></div>
      <motion.div
        className="container hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1 variants={itemVariants}>
          {language === 'ko' ? (
            <>
              <span className="company-type">에너지 특화기업</span> <span>유콘에너지</span>
            </>
          ) : (
            <>
              <span className="company-type">Energy Specialized Company</span> <span>UCON ENERGY</span>
            </>
          )}
        </motion.h1>
        
        <p className="business-text">
          {language === 'ko' ? (
            <>
              <span className="business-areas">제어사업부, 터보 압축기 설계, 에너지 사업, 국방사업, 구매사업</span>
              <br />
              <span className="company-description">분야에서 혁신적인 솔루션을 제공하는 글로벌 에너지 특화기업</span>
            </>
          ) : (
            <>
              <span className="business-areas">Control Division, Turbo Compressor Design, Energy Business, <br/> Defense Business, Procurement Business</span>
              <br />
              <span className="company-description">Global energy specialized company providing innovative solutions</span>
            </>
          )}
        </p>
        
        <motion.div className="hero-buttons" variants={itemVariants}>
          <Link to="/about" className="btn btn-secondary">
            {t('nav.about', language)}
          </Link>
          <Link to="/services" className="btn btn-outline-light">
            {t('nav.services', language)}
          </Link>
        </motion.div>
      </motion.div>
      
      <div 
        className="hero-scroll-indicator" 
        onClick={handleScrollIndicatorClick}
        aria-label="Scroll down"
      >
        <span></span>
        <span></span>
        <span></span>
      </div>
    </section>
  );
};

export default Hero;