import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { t } from '../translations';
import ServiceCard from './common/ServiceCard';
import Button from './common/Button';
import getServicesData from '../data/services';
import '../styles/components/services.css';

const Services = ({ limit = 3, showMoreButton = true }) => {
  const { language } = useLanguage();
  const servicesData = getServicesData(language);
  
  // 애니메이션 설정
  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.2
      }
    }
  };

  const titleVariants = {
    hidden: { y: -50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  // 표시할 서비스 데이터 제한
  const displayServices = limit ? servicesData.slice(0, limit) : servicesData;

  return (
    <section className="services section">
      <div className="container">
        <motion.div
          className="section-title"
          variants={titleVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <h2>{t('services.title', language)}</h2>
          <p>
            {language === 'ko' ? (
              <>
                유콘에너지는 다양한 산업 분야에서 혁신적인 솔루션을 제공합니다.
                <br className="hidden-mobile" />
                제어기술부터 에너지 효율화, 국방 솔루션까지 전문적인 서비스를 경험하세요.
              </>
            ) : (
              <>
                UCON ENERGY provides innovative solutions in various industrial sectors.
                <br className="hidden-mobile" />
                Experience professional services from control technology to energy efficiency and defense solutions.
              </>
            )}
          </p>
        </motion.div>

        <motion.div
          className="services-grid"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {displayServices.map((service) => (
            <ServiceCard
              key={service.id}
              id={service.id}
              title={service.title}
              subtitle={service.subtitle}
              description={service.description}
              image={service.image}
              icon={service.icon}
            />
          ))}
        </motion.div>

        {showMoreButton && limit < servicesData.length && (
          <div className="text-center mt-4">
            <Button
              to="/services"
              variant="primary"
            >
              {language === 'ko' ? '모든 사업분야 보기' : 'View All Services'}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Services;