import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { t } from '../translations';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import Organization from '../components/Organization';
import Contact from '../components/Contact';
import SEO, { companySchema } from '../components/SEO';

const Home = () => {
  const { language } = useLanguage();
  
  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.div 
      className="home-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <SEO 
        title={language === 'ko' ? '에너지 특화기업' : 'Energy Specialized Company'}
        description={language === 'ko' ? 
          '유콘에너지 - 제어기술, 터보 압축기, 에너지 효율화, 국방 및 구매사업 분야에서 전문적인 기술과 서비스를 제공하는 에너지 특화기업' : 
          'UCON ENERGY - An energy specialized company providing professional technology and services in control technology, turbo compressors, energy efficiency, defense and procurement business sectors'
        }
        structuredData={companySchema}
      />
      <Hero />
      
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
      >
        <About isHomePage={true} />
      </motion.section>
      
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
      >
        <Services limit={3} showMoreButton={true} />
      </motion.section>
      
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
      >
        <Organization isHomePage={true} />
      </motion.section>
      
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
      >
        <Contact isHomePage={true} />
      </motion.section>
    </motion.div>
  );
};

export default Home;