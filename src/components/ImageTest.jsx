import React from 'react';

const ImageTest = () => {
  const images = [
    '/images/products/svc.png',
    '/images/products/passive-harmonic-filter.png',
    '/images/products/zero-sequence-harmonic-filter.png'
  ];

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">이미지 테스트</h2>
      <div className="grid grid-cols-3 gap-4">
        {images.map((src, index) => (
          <div key={index} className="border p-4">
            <h3 className="mb-2">{src}</h3>
            <img 
              src={src} 
              alt={`Test ${index}`}
              className="w-full h-32 object-cover border"
              onLoad={() => console.log(`✅ 로드 성공: ${src}`)}
              onError={(e) => {
                console.log(`❌ 로드 실패: ${src}`);
                e.target.style.background = 'red';
                e.target.textContent = '이미지 로드 실패';
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ImageTest;
