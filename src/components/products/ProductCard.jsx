import React, { useState } from 'react';
import ProductModal from './ProductModal';

const ProductCard = ({ product, language = 'ko' }) => {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
        {/* 제품 이미지 */}
        <div className="h-48 bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
          {product.image ? (
            <img 
              src={product.image} 
              alt={product.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                console.log('Image loading error:', product.image);
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'block';
              }}
              onLoad={() => console.log('Image loaded successfully:', product.image)}
            />
          ) : null}
          <div 
            className="text-blue-600 text-6xl"
            style={{ display: product.image ? 'none' : 'block' }}
          >
            <i className="fas fa-microchip"></i>
          </div>
        </div>

        {/* 제품 정보 */}
        <div className="p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            {product.name}
          </h3>
          
          <p className="text-gray-600 mb-4 line-clamp-3">
            {product.description}
          </p>

          {/* 주요 특징 */}
          <div className="mb-4">
            <h4 className="font-semibold text-gray-900 mb-2">
              {language === 'ko' ? '주요 특징' : 'Key Features'}
            </h4>
            <ul className="text-sm text-gray-600 space-y-1">
              {product.features.slice(0, 3).map((feature, index) => (
                <li key={index} className="flex items-center">
                  <i className="fas fa-check text-green-500 mr-2 text-xs"></i>
                  {feature}
                </li>
              ))}
              {product.features.length > 3 && (
                <li className="text-blue-600 font-medium">
                  +{product.features.length - 3} {language === 'ko' ? '개 더보기' : 'more features'}
                </li>
              )}
            </ul>
          </div>

          {/* 버튼 */}
          <button
            onClick={() => setShowModal(true)}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors duration-200"
          >
            {language === 'ko' ? '상세 정보' : 'View Details'}
          </button>
        </div>
      </div>

      {/* 상세 정보 모달 */}
      {showModal && (
        <ProductModal 
          product={product} 
          language={language}
          onClose={() => setShowModal(false)} 
        />
      )}
    </>
  );
};

export default ProductCard;
