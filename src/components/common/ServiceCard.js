import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '../../context/LanguageContext';
import { t } from '../../translations';

const ServiceCard = ({ id, title, subtitle, description, image, icon }) => {
  const { language } = useLanguage();
  const [isLoaded, setIsLoaded] = useState(false);
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });
  // 애니메이션 설정
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.5,
        ease: 'easeOut'
      } 
    },
    hover: {
      y: -5,
      transition: {
        duration: 0.3,
        ease: 'easeOut'
      }
    }
  };

  const imageVariants = {
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.5,
        ease: 'easeOut'
      }
    }
  };

  // 이미지 로드 핸들러
  const handleImageLoad = () => {
    setIsLoaded(true);
  };

  return (
    <motion.div
      className="service-card"
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      whileHover="hover"
      viewport={{ once: true, amount: 0.2 }}
      ref={ref}
    >
      <div className={`service-img ${isLoaded ? 'loaded' : 'loading'}`}>
        {inView && (
          <>
            <div className="placeholder-overlay" style={{ opacity: isLoaded ? 0 : 1 }}>
              <i className="fas fa-spinner fa-spin"></i>
            </div>
            <motion.img
              src={image || `/images/services/placeholder.jpg`}
              alt={language === 'ko' ? `${title} 사업분야 이미지` : `${title} business area image`}
              variants={imageVariants}
              loading="lazy"
              onLoad={handleImageLoad}
              style={{ opacity: isLoaded ? 1 : 0 }}
            />
          </>
        )}
      </div>
      
      <div className="service-content">
        <div className="service-icon">
          <i className={icon}></i>
        </div>
        
        <h3 title={title}>{title}</h3>
        
        {subtitle && (
          <p className="service-subtitle" title={subtitle}>{subtitle}</p>
        )}
        
        <p title={description}>{description}</p>
        
        <Link
          to={`/services/${id}`}
          className="btn btn-outline"
        >
          {t('common.learnMore', language)}
        </Link>
      </div>
    </motion.div>
  );
};

export default ServiceCard;