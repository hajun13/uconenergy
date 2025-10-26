import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import '../../styles/components/languageToggle.css';

const LanguageToggle = () => {
  const { language, toggleLanguage } = useLanguage();
  
  return (
    <button 
      className="language-toggle"
      onClick={toggleLanguage}
      aria-label={`Switch to ${language === 'ko' ? 'English' : '한국어'}`}
      title={`Switch to ${language === 'ko' ? 'English' : '한국어'}`}
    >
      <span className={`lang-option ${language === 'ko' ? 'active' : ''}`}>
        KO
      </span>
      <span className="lang-divider">|</span>
      <span className={`lang-option ${language === 'en' ? 'active' : ''}`}>
        EN
      </span>
    </button>
  );
};

export default LanguageToggle;
