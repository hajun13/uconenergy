import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { t } from '../translations';
import Contact from '../components/Contact';
import SEO from '../components/SEO';

const ContactPage = () => {
  const { language } = useLanguage();
  
  return (
    <motion.div 
      className="contact-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <SEO 
        title={t('contact.title', language)}
        description={language === 'ko' ? 
          '유콘에너지 문의하기 - 에너지 전문 서비스에 대한 문의나 상담이 필요하시면 언제든지 연락주세요.' :
          'Contact UCON ENERGY - Please contact us anytime if you have any inquiries or need consultation about our professional energy services.'
        }
      />
      <Contact isHomePage={false} />
    </motion.div>
  );
};

export default ContactPage;