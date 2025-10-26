import React from 'react';
import { motion } from 'framer-motion';
import { FaLightbulb, FaHandshake, FaShieldAlt } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';
import { t } from '../translations';
import Button from './common/Button';
import '../styles/components/about.css';

const About = ({ isHomePage = true }) => {
  const { language } = useLanguage();
  
  // 애니메이션 설정
  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { x: -50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const imageVariants = {
    hidden: { x: 50, opacity: (isHomePage ? 0 : 1) },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const valueVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: item => ({
      y: 0,
      opacity: 1,
      transition: { 
        duration: 0.7, 
        ease: "easeOut",
        delay: item * 0.2
      }
    })
  };

  return (
    <section className={`about section ${isHomePage ? '' : 'about-page'}`}>
      <div className="container">
        {!isHomePage && (
          <motion.div
            className="section-title"
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <h2>{t('about.title', language)}</h2>
          </motion.div>
        )}

        <motion.div
          className="about-content"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div className="about-text" variants={itemVariants}>
            {isHomePage && <h2>{language === 'ko' ? 'About UCON ENERGY' : 'About UCON ENERGY'}</h2>}
            <h3>{language === 'ko' ? '에너지 특화기업으로서의 혁신과 전문성' : 'Innovation and Expertise as an Energy Specialized Company'}</h3>
            <p>
              {language === 'ko' ? 
                '유콘에너지는 제어기술, 터보 압축기, 에너지 효율화, 국방 및 구매사업 분야에서 전문적인 기술과 서비스를 제공하는 에너지 특화기업입니다.' :
                'UCON ENERGY is an energy specialized company providing professional technology and services in control technology, turbo compressors, energy efficiency, defense and procurement business sectors.'
              }
            </p>
            <p>
              {language === 'ko' ? 
                '산업용 설비 제어판넬 설계 및 제작, 터보 압축기 설계, 에너지 절감 솔루션, 방산 및 해양 기술 개발 등 다양한 분야에서 혁신적인 기술력을 바탕으로 고객의 요구를 충족시키는 최적의 솔루션을 제공합니다.' :
                'We provide optimal solutions that meet customer needs based on innovative technology in various fields including industrial facility control panel design and manufacturing, turbo compressor design, energy saving solutions, and defense and marine technology development.'
              }
            </p>
            
            {!isHomePage ? (
              <p>
                {language === 'ko' ? 
                  '끊임없는 연구개발과 기술 혁신을 통해 에너지 산업의 미래를 선도하며, 국내외 다양한 프로젝트에서 높은 신뢰성과 기술력을 인정받고 있습니다.' :
                  'We lead the future of the energy industry through continuous research and development and technological innovation, and are recognized for high reliability and technical capabilities in various domestic and international projects.'
                }
              </p>
            ) : (
              <Button to="/about" variant="primary" className="mt-3">
                {t('common.learnMore', language)}
              </Button>
            )}
          </motion.div>

          <motion.div className="about-img" variants={imageVariants}>
            <img src="/images/about/company-profile.jpg" alt="UCON ENERGY" />
          </motion.div>
        </motion.div>

        {!isHomePage && (
          <motion.div 
            className="core-values-section"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="section-title">
              <h2>{language === 'ko' ? '핵심 가치' : 'Core Values'}</h2>
              <p>{language === 'ko' ? '유콘에너지가 추구하는 기업의 핵심 가치입니다' : 'Core values that UCON ENERGY pursues as a company'}</p>
            </div>
            
            <div className="core-values-container">
              <motion.div 
                className="core-value-item"
                custom={0}
                variants={valueVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <div className="value-number">01</div>
                <div className="value-icon">
                  <FaLightbulb />
                </div>
                <div className="value-content">
                  <h3>{language === 'ko' ? '혁신' : 'Innovation'}</h3>
                  <p>{language === 'ko' ? 
                    '지속적인 기술 혁신과 창의적인 솔루션 개발을 통해 에너지 산업의 미래를 선도합니다.' :
                    'We lead the future of the energy industry through continuous technological innovation and creative solution development.'
                  }</p>
                </div>
              </motion.div>
              
              <motion.div 
                className="core-value-item"
                custom={1}
                variants={valueVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <div className="value-number">02</div>
                <div className="value-icon">
                  <FaHandshake />
                </div>
                <div className="value-content">
                  <h3>{language === 'ko' ? '신뢰' : 'Trust'}</h3>
                  <p>{language === 'ko' ? 
                    '고객과의 약속을 철저히 지키며 상호 신뢰 관계를 구축하고 유지합니다.' :
                    'We thoroughly keep our promises to customers and build and maintain mutual trust relationships.'
                  }</p>
                </div>
              </motion.div>
              
              <motion.div 
                className="core-value-item"
                custom={2}
                variants={valueVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <div className="value-number">03</div>
                <div className="value-icon">
                  <FaShieldAlt />
                </div>
                <div className="value-content">
                  <h3>{language === 'ko' ? '전문성' : 'Expertise'}</h3>
                  <p>{language === 'ko' ? 
                    '각 분야 전문가들의 깊이 있는 기술력으로 최상의 결과물을 제공합니다.' :
                    'We provide the best results with the deep technical capabilities of experts in each field.'
                  }</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}

        {!isHomePage && (
          <motion.div 
            className="about-history"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
            <h3>{language === 'ko' ? '회사 연혁' : 'Company History'}</h3>
            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-marker"></div>
                <div className="timeline-content">
                  <h4>2023</h4>
                  <p>{language === 'ko' ? '에너지 특화기업으로 사업 확장 및 본사 이전' : 'Business expansion as energy specialized company and headquarters relocation'}</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-marker"></div>
                <div className="timeline-content">
                  <h4>2022</h4>
                  <p>{language === 'ko' ? '국방 사업부 설립 및 해양 기술 개발 시작' : 'Establishment of defense division and start of marine technology development'}</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-marker"></div>
                <div className="timeline-content">
                  <h4>2021</h4>
                  <p>{language === 'ko' ? '터보 압축기 설계 연구소 설립' : 'Establishment of turbo compressor design research institute'}</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-marker"></div>
                <div className="timeline-content">
                  <h4>2020</h4>
                  <p>{language === 'ko' ? '유콘에너지 설립' : 'UCON ENERGY established'}</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default About;