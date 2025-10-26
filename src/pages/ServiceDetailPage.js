import React, { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { t } from '../translations';
import getServicesData from '../data/services';
import SEO, { createServiceSchema } from '../components/SEO';
import '../styles/pages/serviceDetailPage.css';

const ServiceDetailPage = () => {
  const { language } = useLanguage();
  const servicesData = getServicesData(language);
  const { id } = useParams();
  const navigate = useNavigate();
  
  // ID를 숫자로 변환
  const serviceId = parseInt(id, 10);
  
  // 해당 ID로 서비스 데이터 찾기
  const service = servicesData.find(item => item.id === serviceId);
  
  // 스크롤 이벤트 처리
  useEffect(() => {
    if (!service) {
      navigate('/services');
    }
  }, [service, navigate]);
  
  // 데이터가 없으면 로딩 표시
  if (!service) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>{t('common.loading', language)}</p>
      </div>
    );
  }
  // 페이지 변환 애니메이션
  const pageVariants = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 }
  };
  
  // 현재 사업분야를 제외한 다른 사업분야 가져오기
  const relatedServices = servicesData
    .filter(item => item.id !== serviceId)
    .slice(0, 3); // 관련 항목 최대 3개만 표시
  
  return (
    <motion.div 
      className="service-detail-page"
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageVariants}
      transition={{ duration: 0.5 }}
    >
      <SEO
        title={service.title}
        description={service.description}
        canonicalUrl={`https://www.uconenergy.com/services/${service.id}`}
        ogImage={service.image}
        structuredData={createServiceSchema(service)}
      />
      <div className="service-detail-header">
        <div className="container">
          <h1>{service.title}</h1>
          <p className="service-subtitle">{service.subtitle}</p>
        </div>
      </div>
      
      <div className="service-detail-content">
        <div className="container">
          <div className="service-detail-grid">
            <div className="service-detail-image">
              <img src={service.image} alt={service.title} />
              <div className="service-icon">
                <i className={service.icon}></i>
              </div>
            </div>
            
            <div className="service-detail-info">
              <h2>{language === 'ko' ? '사업 개요' : 'Business Overview'}</h2>
              <p className="description">{service.description}</p>
              
              <div className="service-divider"></div>
              
              <h2>{language === 'ko' ? '상세 설명' : 'Detailed Description'}</h2>
              <p className="detailed-description">{service.detailedDescription}</p>
              
              <div className="service-divider"></div>
              
              <h2>{language === 'ko' ? '주요 특징' : 'Key Features'}</h2>
              <ul className="service-features">
                {service.features.map((feature, index) => (
                  <li key={index}>
                    <i className="fas fa-check-circle"></i>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <div className="service-divider"></div>
              
              <h2>{language === 'ko' ? '기대 효과' : 'Expected Benefits'}</h2>
              <ul className="service-benefits">
                {service.benefits.map((benefit, index) => (
                  <li key={index}>
                    <i className="fas fa-star"></i>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
              
              {/* Sub Services Section */}
              {service.subServices && service.subServices.length > 0 && (
                <>
                  <div className="service-divider"></div>
                  <h2>{language === 'ko' ? '세부 솔루션 및 제품' : 'Detailed Solutions & Products'}</h2>
                  <div className="sub-services">
                    {service.subServices.map((subService, index) => (
                      <div key={subService.id} className="sub-service-category">
                        <div className="sub-service-category-header">
                          <h3>{subService.title}</h3>
                          <p className="sub-service-description">{subService.description}</p>
                        </div>
                        
                        <div className="products-grid" data-count={subService.products?.length || 0}>
                          {subService.products && subService.products.map((product, productIndex) => (
                            <div key={productIndex} className="product-card">
                              {/* 제품 이미지 추가 */}
                              {product.image && (
                                <div className="product-image">
                                  <img 
                                    src={product.image} 
                                    alt={product.name}
                                    onError={(e) => {
                                      console.log('이미지 로딩 오류:', product.image);
                                      e.target.style.display = 'none';
                                    }}
                                    onLoad={() => console.log('이미지 로딩 성공:', product.image)}
                                  />
                                </div>
                              )}
                              <div className="product-header">
                                <h4>{product.name}</h4>
                                <p className="product-description">{product.description}</p>
                              </div>
                              <div className="product-features">
                                <ul>
                                  {product.features.map((feature, featureIndex) => (
                                    <li key={featureIndex}>
                                      <i className="fas fa-check-circle"></i>
                                      <span>{feature}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
          
          <div className="service-navigation">
            <button 
              className="btn btn-primary"
              onClick={() => navigate('/services')}
            >
              <i className="fas fa-arrow-left"></i> {language === 'ko' ? '사업분야 목록으로' : 'Back to Services'}
            </button>
          </div>
          
          {/* 관련 사업분야 섹션 */}
          <div className="related-services">
            <h2>{language === 'ko' ? '다른 사업분야' : 'Other Services'}</h2>
            <div className="related-services-grid">
              {relatedServices.map(relatedService => (
                <div className="related-service-card" key={relatedService.id}>
                  <div className="related-service-image">
                    <img src={relatedService.image} alt={relatedService.title} />
                    <div className="overlay">
                      <Link to={`/services/${relatedService.id}`} className="overlay-link">
                        <i className="fas fa-arrow-right"></i>
                      </Link>
                    </div>
                  </div>
                  <div className="related-service-content">
                    <h3>{relatedService.title}</h3>
                    <p>{relatedService.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ServiceDetailPage;