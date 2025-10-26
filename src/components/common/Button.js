import React from 'react';
import { Link } from 'react-router-dom';
import ReactGA from 'react-ga4';
import '../../styles/global.css';

const Button = ({ 
  children, 
  type = 'button', 
  variant = 'primary', 
  to, 
  href, 
  onClick, 
  className = '', 
  eventCategory = 'Button', 
  eventAction = 'click', 
  eventLabel, 
  ...props 
}) => {
  // CSS 클래스 설정
  const buttonClass = `btn btn-${variant} ${className}`;
  
  // GA 이벤트 추적 함수
  const trackButtonClick = (action) => {
    const label = eventLabel || (to || href || children.toString());
    ReactGA.event({
      category: eventCategory,
      action: action || eventAction,
      label: label
    });
  };

  // 원래 onClick 함수와 GA 추적을 결합한 핸들러
  const handleClick = (e) => {
    trackButtonClick();
    if (onClick) onClick(e);
  };

  // to prop이 있으면 React Router의 Link 컴포넌트 반환
  if (to) {
    return (
      <Link 
        to={to} 
        className={buttonClass} 
        onClick={handleClick}
        {...props}
      >
        {children}
      </Link>
    );
  }
  
  // href prop이 있으면 a 태그 반환
  if (href) {
    return (
      <a 
        href={href} 
        className={buttonClass} 
        target="_blank" 
        rel="noopener noreferrer" 
        onClick={handleClick}
        {...props}
      >
        {children}
      </a>
    );
  }
  
  // 그 외에는 button 태그 반환
  return (
    <button
      type={type}
      className={buttonClass}
      onClick={handleClick}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;