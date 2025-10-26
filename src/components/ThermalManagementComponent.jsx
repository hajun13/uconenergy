import React, { useState } from 'react';
import ProductModal from './products/ProductModal';
import getServicesData from '../data/services';

const ThermalManagementComponent = ({ language = 'ko' }) => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  const servicesData = getServicesData(language);
  const energyBusiness = servicesData.find(service => service.id === 3);
  const thermalManagement = energyBusiness.subServices.find(sub => sub.id === 'thermal-management');
  
  const heatExchanger = thermalManagement.products[0];

  return (
    <div className="py-12 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* 폐수열 회수기 - 개선된 좌우 레이아웃 */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          <div className="flex flex-col lg:flex-row">
            {/* 왼쪽: 메인 제품 이미지 */}
            <div className="lg:w-1/2 p-8 bg-gradient-to-br from-gray-50 to-gray-100">
              <div className="relative h-80 lg:h-96">
                <img 
                  src="/images/products/heat-exchanger-system.png"
                  alt="폐수열 회수 시스템"
                  className="w-full h-full object-contain rounded-xl shadow-lg"
                  onError={(e) => {
                    e.target.outerHTML = `
                      <div class="w-full h-full bg-gradient-to-br from-blue-100 to-indigo-200 rounded-xl flex items-center justify-center shadow-lg">
                        <div class="text-center text-blue-700">
                          <i class="fas fa-industry text-5xl mb-4"></i>
                          <p class="text-lg font-semibold">폐수열 회수 시스템</p>
                        </div>
                      </div>
                    `;
                  }}
                />
                
                {/* 기존 제품 이미지를 작은 썸네일로 추가 */}
                <div className="absolute bottom-4 right-4">
                  <img 
                    src={heatExchanger.image} 
                    alt={heatExchanger.name}
                    className="w-20 h-20 object-cover rounded-lg shadow-md border-2 border-white opacity-80 hover:opacity-100 transition-opacity"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                </div>
              </div>
            </div>
            
            {/* 오른쪽: 내용 */}
            <div className="lg:w-1/2 p-8 flex flex-col justify-center">
              {/* 카테고리 배지 */}
              <div className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full mb-4 w-fit">
                <i className="fas fa-recycle mr-1"></i>
                {language === 'ko' ? '열관리 시스템' : 'Thermal Management'}
              </div>
              
              <h3 className="text-3xl font-bold text-gray-900 mb-4 leading-tight">
                {heatExchanger.name}
              </h3>
              
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                {heatExchanger.description}
              </p>
              
              {/* 주요 특징 */}
              <div className="space-y-3 mb-8">
                <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-3">
                  {language === 'ko' ? '주요 특징' : 'Key Features'}
                </h4>
                {heatExchanger.features.slice(0, 4).map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mt-0.5">
                      <i className="fas fa-check text-green-600 text-xs"></i>
                    </div>
                    <span className="text-gray-700 leading-relaxed">{feature}</span>
                  </div>
                ))}
              </div>
              
              {/* 액션 버튼 */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button 
                  onClick={() => setSelectedProduct(heatExchanger)}
                  className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-xl font-medium hover:from-blue-700 hover:to-blue-800 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  <i className="fas fa-info-circle mr-2"></i>
                  {language === 'ko' ? '자세히 보기' : 'Learn More'}
                </button>
                <button className="border-2 border-blue-600 text-blue-600 px-6 py-3 rounded-xl font-medium hover:bg-blue-600 hover:text-white transition-all duration-200 transform hover:scale-105">
                  <i className="fas fa-envelope mr-2"></i>
                  {language === 'ko' ? '문의하기' : 'Contact'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 제품 상세 모달 */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          language={language}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
};

export default ThermalManagementComponent;