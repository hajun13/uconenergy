import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { t } from '../translations';
import Button from './common/Button';
import getContactData from '../data/contact';
import '../styles/components/contact.css';

const Contact = ({ isHomePage = true }) => {
  const { language } = useLanguage();
  const contactData = getContactData(language);
  
  // 애니메이션 설정
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };
  
  return (
    <section className={`contact section ${isHomePage ? '' : 'contact-page'}`}>
      <div className="container">
        <motion.div
          className="section-title"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2>{t('contact.title', language)}</h2>
          <p>{language === 'ko' ? '문의사항이 있으시면 언제든지 연락주세요.' : 'Please contact us anytime if you have any inquiries.'}</p>
        </motion.div>

        <motion.div
          className="contact-info"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <motion.div className="contact-item" variants={itemVariants}>
            <div className="contact-icon">
              <i className="fas fa-map-marker-alt"></i>
            </div>
            <h3>{language === 'ko' ? '본사' : 'Headquarters'}</h3>
            <p dangerouslySetInnerHTML={{ __html: contactData.company.headquarters.address }}></p>
            <p><i className="fas fa-phone"></i> {contactData.company.headquarters.phone}</p>
            <p><i className="fas fa-fax"></i> {contactData.company.headquarters.fax}</p>
          </motion.div>

          <motion.div className="contact-item" variants={itemVariants}>
            <div className="contact-icon">
              <i className="fas fa-flask"></i>
            </div>
            <h3>{language === 'ko' ? '연구소' : 'Research Center'}</h3>
            <p>{contactData.company.researchCenter.address}</p>
            <p><i className="fas fa-phone"></i> {contactData.company.researchCenter.phone}</p>
            <p><i className="fas fa-fax"></i> {contactData.company.researchCenter.fax}</p>
          </motion.div>

          <motion.div className="contact-item" variants={itemVariants}>
            <div className="contact-icon">
              <i className="fas fa-envelope"></i>
            </div>
            <h3>{language === 'ko' ? '문의 이메일' : 'Contact Email'}</h3>
            <p className="contact-email">{contactData.company.email}</p>
            <p><i className="fas fa-globe"></i> {contactData.company.website}</p>
          </motion.div>
        </motion.div>

        {!isHomePage && (
          <motion.div
            className="contact-message-container"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <div className="contact-message">
              <div className="message-icon">
                <i className="fas fa-info-circle"></i>
              </div>
              <p>{language === 'ko' ? 
                '구체적인 사업 문의나 협력 제안은 위 연락처로 연락해 주시고, 전화 연결이 어려운 경우 이메일로 문의해 주시기 바랍니다.' :
                'For specific business inquiries or partnership proposals, please contact us using the above contact information. If phone connection is difficult, please contact us via email.'
              }</p>
            </div>
          </motion.div>
        )}

        {isHomePage && (
          <div className="text-center mt-4">
            <Button to="/contact" variant="primary">
              {t('contact.title', language)}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Contact;