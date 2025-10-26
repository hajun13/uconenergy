import React, { useState } from 'react';
import ProductCard from './ProductCard';

const ProductGrid = ({ products, language = 'ko' }) => {
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* 검색 및 필터 */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        {/* 검색 박스 */}
        <div className="flex-1">
          <div className="relative">
            <input
              type="text"
              placeholder={language === 'ko' ? '제품 검색...' : 'Search products...'}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <i className="fas fa-search absolute left-3 top-3 text-gray-400"></i>
          </div>
        </div>

        {/* 필터 버튼들 */}
        <div className="flex gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filter === 'all' 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {language === 'ko' ? '전체' : 'All'}
          </button>
          <button
            onClick={() => setFilter('power-quality')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filter === 'power-quality' 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {language === 'ko' ? '전력품질' : 'Power Quality'}
          </button>
        </div>
      </div>

      {/* 제품 그리드 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product, index) => (
          <ProductCard 
            key={product.id || index} 
            product={product} 
            language={language}
          />
        ))}
      </div>

      {/* 검색 결과 없음 */}
      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 text-6xl mb-4">
            <i className="fas fa-search"></i>
          </div>
          <h3 className="text-xl font-semibold text-gray-600 mb-2">
            {language === 'ko' ? '검색 결과가 없습니다' : 'No products found'}
          </h3>
          <p className="text-gray-500">
            {language === 'ko' 
              ? '다른 검색어를 시도해보세요' 
              : 'Try a different search term'
            }
          </p>
        </div>
      )}
    </div>
  );
};

export default ProductGrid;
