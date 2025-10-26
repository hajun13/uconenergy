import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { t } from '../translations';
import About from '../components/About';
import SEO from '../components/SEO';

const AboutPage = () => {
  const { language } = useLanguage();
  
  return (
    <motion.div 
      className="about-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <SEO 
        title={t('about.title', language)}
        description={language === 'ko' ? 
          '유콘에너지 회사소개 - 에너지 특화기업으로서의 혁신과 전문성, 핵심 가치와 회사 연혁을 소개합니다.' :
          'About UCON ENERGY - Introducing innovation and expertise as an energy specialized company, core values and company history.'
        }
      />
      <About isHomePage={false} />
    </motion.div>
  );
};

export default AboutPage;