import { useEffect } from 'react';

/**
 * 모바일 화면에서 카드 스타일을 일관되게 적용하기 위한 훅
 * 페이지 내의 모든 카드에 동일한 너비와 마진을 적용합니다
 */
const useMobileCardStyle = () => {
  useEffect(() => {
    // 모바일 환경에서만 실행
    const isMobile = window.innerWidth <= 768;
    if (!isMobile) return;

    // 카드 관련 클래스 선택자들
    const selectors = [
      '.mobile-card',
      '.mobile-org-item',
      '.mobile-org-diagram',
      '[class*="card-"]',
      '.business-card',
      '.info-card',
      '.service-card'
    ];

    // 모든 카드에 동일한 스타일 적용
    const applyCardStyles = () => {
      selectors.forEach(selector => {
        const elements = document.querySelectorAll(selector);
        elements.forEach(el => {
          el.style.width = '90%';
          el.style.maxWidth = '500px';
          el.style.marginLeft = 'auto';
          el.style.marginRight = 'auto';
          el.style.boxSizing = 'border-box';
        });
      });
    };

    // 초기 실행
    applyCardStyles();

    // DOM 변경 감지
    const observer = new MutationObserver(applyCardStyles);
    observer.observe(document.body, { 
      childList: true, 
      subtree: true 
    });

    // 정리
    return () => observer.disconnect();
  }, []);
};

export default useMobileCardStyle;