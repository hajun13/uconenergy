import React from 'react';
import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaGlobe } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';
import { t } from '../translations';
import getContactData from '../data/contact';
import '../styles/components/footer.css';

const Footer = () => {
  const { language } = useLanguage();
  const contactData = getContactData(language);
  // 현재 연도 가져오기
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-col">
            <h3>{language === 'ko' ? 'About Us' : 'About Us'}</h3>
            <p>
              {language === 'ko' ? 
                '유콘에너지는 제어기술, 터보 압축기, 에너지 효율화, 국방 및 구매사업 분야에서 전문적인 기술과 서비스를 제공하는 에너지 특화기업입니다.' :
                'UCON ENERGY is an energy specialized company providing professional technology and services in control technology, turbo compressors, energy efficiency, defense and procurement business sectors.'
              }
            </p>
          </div>

          <div className="footer-col">
            <h3>{language === 'ko' ? 'Quick Links' : 'Quick Links'}</h3>
            <ul className="footer-links">
              <li>
                <Link to="/">{t('nav.home', language)}</Link>
              </li>
              <li>
                <Link to="/about">{t('nav.about', language)}</Link>
              </li>
              <li>
                <Link to="/services">{t('nav.services', language)}</Link>
              </li>
              <li>
                <Link to="/organization">{t('nav.organization', language)}</Link>
              </li>
              <li>
                <Link to="/contact">{t('nav.contact', language)}</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>{language === 'ko' ? 'Contact' : 'Contact'}</h3>
            <ul className="footer-contacts">
              <li>
                <FaMapMarkerAlt />
                <span dangerouslySetInnerHTML={{ __html: contactData.company.headquarters.address }}></span>
              </li>
              <li>
                <FaPhone />
                <span>{contactData.company.headquarters.phone}</span>
              </li>
              <li>
                <FaEnvelope />
                <span>{contactData.company.email}</span>
              </li>
              <li>
                <FaGlobe />
                <span>{contactData.company.website}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright">
            &copy; {currentYear} UCON ENERGY. All Rights Reserved. 
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;