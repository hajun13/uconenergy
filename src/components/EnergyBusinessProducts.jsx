// 기존 서비스 페이지에서 제품들을 표시하는 예시

import React from 'react';
import { ProductGrid } from '../components/products';
import getServicesData from '../data/services';

const EnergyBusinessProducts = ({ language = 'ko' }) => {
  const servicesData = getServicesData(language);
  const energyBusiness = servicesData.find(service => service.id === 3);
  const powerQualitySolutions = energyBusiness.subServices.find(sub => sub.id === 'power-quality-solutions');
  
  return (
    <div className="container mx-auto px-4 py-8">
      {/* 섹션 헤더 */}
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          {powerQualitySolutions.title}
        </h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          {powerQualitySolutions.description}
        </p>
      </div>

      {/* 제품 그리드 */}
      <ProductGrid 
        products={powerQualitySolutions.products} 
        language={language}
      />
    </div>
  );
};

export default EnergyBusinessProducts;
