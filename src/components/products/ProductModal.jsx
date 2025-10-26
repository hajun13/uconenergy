import React from 'react';

const ProductModal = ({ product, language = 'ko', onClose }) => {
  if (!product) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* 헤더 */}
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900">{product.name}</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            <i className="fas fa-times"></i>
          </button>
        </div>

        {/* 내용 */}
        <div className="p-6">
          {/* 제품 이미지와 기본 정보 */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* 이미지 */}
            <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg h-64 flex items-center justify-center">
              {product.image ? (
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover rounded-lg"
                />
              ) : (
                <div className="text-blue-600 text-8xl">
                  <i className="fas fa-microchip"></i>
                </div>
              )}
            </div>

            {/* 기본 정보 */}
            <div>
              <h3 className="text-lg font-semibold mb-3">
                {language === 'ko' ? '제품 개요' : 'Product Overview'}
              </h3>
              <p className="text-gray-700 mb-4">
                {product.detailedDescription || product.description}
              </p>

              {/* 사양 정보 */}
              {product.specifications && (
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">
                    {language === 'ko' ? '주요 사양' : 'Key Specifications'}
                  </h4>
                  <div className="space-y-2 text-sm">
                    {Object.entries(product.specifications).map(([key, value]) => (
                      <div key={key} className="flex justify-between">
                        <span className="text-gray-600 capitalize">{key}:</span>
                        <span className="font-medium">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 상세 정보 섹션들 */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* 주요 특징 */}
            <div className="bg-blue-50 p-6 rounded-lg">
              <h4 className="text-lg font-semibold mb-4 text-blue-900">
                <i className="fas fa-star mr-2"></i>
                {language === 'ko' ? '주요 특징' : 'Key Features'}
              </h4>
              <ul className="space-y-2">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <i className="fas fa-check text-blue-600 mr-3 mt-1"></i>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 주요 효과 */}
            {product.benefits && (
              <div className="bg-green-50 p-6 rounded-lg">
                <h4 className="text-lg font-semibold mb-4 text-green-900">
                  <i className="fas fa-thumbs-up mr-2"></i>
                  {language === 'ko' ? '주요 효과' : 'Key Benefits'}
                </h4>
                <ul className="space-y-2">
                  {product.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start">
                      <i className="fas fa-arrow-right text-green-600 mr-3 mt-1"></i>
                      <span className="text-gray-700">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* 액션 버튼들 */}
          <div className="mt-8 flex flex-wrap gap-4 justify-center">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
              <i className="fas fa-download mr-2"></i>
              {language === 'ko' ? '기술 자료 다운로드' : 'Download Technical Data'}
            </button>
            <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors">
              <i className="fas fa-envelope mr-2"></i>
              {language === 'ko' ? '문의하기' : 'Contact Us'}
            </button>
            <button className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors">
              <i className="fas fa-share mr-2"></i>
              {language === 'ko' ? '공유하기' : 'Share'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
