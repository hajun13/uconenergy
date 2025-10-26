import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { t } from '../translations';
import Organization from '../components/Organization';
import SEO from '../components/SEO';

const OrganizationPage = () => {
  const { language } = useLanguage();
  
  return (
    <motion.div 
      className="organization-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <SEO 
        title={t('organization.title', language)}
        description={language === 'ko' ? 
          '유콘에너지 조직도 - 전문성을 갖춘 조직 구조와 각 부서의 역할을 소개합니다.' :
          'UCON ENERGY Organization - Introducing our professional organizational structure and the roles of each department.'
        }
      />
      <Organization isHomePage={false} />
    </motion.div>
  );
};

export default OrganizationPage;