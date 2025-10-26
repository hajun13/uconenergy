import React from 'react';
import { Helmet } from 'react-helmet-async';

// SEO 컴포넌트는 각 페이지에서 메타 데이터와 구조화된 데이터를 관리합니다
const SEO = ({ 
  title, 
  description, 
  canonicalUrl,
  ogImage = '/og-image.jpg', 
  ogType = 'website',
  structuredData = null
}) => {
  // 기본값 설정
  const siteTitle = "UCON ENERGY - 에너지 특화기업";
  const siteDescription = "유콘에너지 - 제어기술, 터보 압축기, 에너지 효율화, 국방 및 구매사업 분야에서 전문적인 기술과 서비스를 제공하는 에너지 특화기업";
  const fullTitle = title ? `${title} | ${siteTitle}` : siteTitle;
  const metaDescription = description || siteDescription;
  const siteUrl = "https://www.uconenergy.com";
  const ogImageUrl = `${siteUrl}${ogImage}`;
  const canonical = canonicalUrl || siteUrl;

  return (
    <Helmet>
      {/* 기본 메타 태그 */}
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      <link rel="canonical" href={canonical} />

      {/* 오픈 그래프 태그 */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={ogImageUrl} />
      <meta property="og:site_name" content={siteTitle} />

      {/* 트위터 카드 */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={ogImageUrl} />

      {/* 구조화된 데이터 (Schema.org) - JSON-LD 형식 */}
      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      )}
    </Helmet>
  );
};

// 회사 정보에 대한 구조화된 데이터
export const companySchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "UCON ENERGY",
  "alternateName": "유콘에너지",
  "url": "https://www.uconenergy.com",
  "logo": "https://www.uconenergy.com/logo512.png",
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+82-02-1234-5678", // 실제 연락처로 변경 필요
    "contactType": "customer service",
    "availableLanguage": ["Korean", "English"]
  },
  "sameAs": [
    // 소셜 미디어 링크가 있다면 추가
  ],
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "서울특별시 강남구", // 실제 주소로 변경 필요
    "addressLocality": "서울",
    "addressRegion": "서울특별시",
    "postalCode": "06000", // 실제 우편번호로 변경 필요
    "addressCountry": "KR"
  },
  "description": "유콘에너지 - 제어기술, 터보 압축기, 에너지 효율화, 국방 및 구매사업 분야에서 전문적인 기술과 서비스를 제공하는 에너지 특화기업"
};

// 서비스 정보에 대한 구조화된 데이터 생성 함수
export const createServiceSchema = (service) => {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": service.name,
    "description": service.description,
    "provider": {
      "@type": "Organization",
      "name": "UCON ENERGY",
      "url": "https://www.uconenergy.com"
    },
    "serviceType": service.category,
    "url": `https://www.uconenergy.com/services/${service.id}`
  };
};

export default SEO;