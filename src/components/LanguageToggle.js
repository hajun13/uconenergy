import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import '../styles/components/languageToggle.css';

const LanguageToggle = () => {
  const { language, changeLanguage } = useLanguage();

  const handleLanguageChange = (newLanguage) => {
    if (newLanguage !== language) {
      changeLanguage(newLanguage);
    }
  };

  return (
    <div className="language-toggle">
      <button 
        className={`language-option ${language === 'ko' ? 'active' : ''}`}
        onClick={() => handleLanguageChange('ko')}
        aria-label="한국어로 변경"
      >
        KO
      </button>
      <div className="language-divider"></div>
      <button 
        className={`language-option ${language === 'en' ? 'active' : ''}`}
        onClick={() => handleLanguageChange('en')}
        aria-label="Switch to English"
      >
        EN
      </button>
    </div>
  );
};

export default LanguageToggle;
