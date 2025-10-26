import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { t } from '../translations';
import Services from '../components/Services';
import SEO from '../components/SEO';
import '../styles/pages/servicesPage.css';

const ServicesPage = () => {
  const { language } = useLanguage();
  
  return (
    <motion.div 
      className="services-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <SEO 
        title={t('services.title', language)}
        description={language === 'ko' ? 
          '유콘에너지 사업분야 - 제어기술, 터보 압축기, 에너지 효율화, 국방 및 구매사업 등 다양한 전문 서비스를 제공합니다.' :
          'UCON ENERGY Services - We provide various professional services including control technology, turbo compressors, energy efficiency, defense and procurement business.'
        }
      />
      <Services limit={null} showMoreButton={false} />
    </motion.div>
  );
};

export default ServicesPage;