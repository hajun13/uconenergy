#!/bin/bash
# Power Quality Solutions 이미지 생성 스크립트

cd /Users/hajun/Projects/ucon-energy/public/images/services

# energy-solutions.jpg를 복사해서 power-quality-solutions.jpg 생성
if [ -f "energy-solutions.jpg" ]; then
    cp energy-solutions.jpg power-quality-solutions.jpg
    echo "✅ power-quality-solutions.jpg 이미지가 생성되었습니다."
else
    # placeholder.jpg를 사용
    cp placeholder.jpg power-quality-solutions.jpg
    echo "✅ placeholder를 사용하여 power-quality-solutions.jpg 이미지가 생성되었습니다."
fi

echo "🎉 Power Quality Solutions 구현이 완료되었습니다!"
echo ""
echo "다음 명령어로 웹사이트를 실행하세요:"
echo "cd /Users/hajun/Projects/ucon-energy"
echo "npm start"
echo ""
echo "그리고 http://localhost:3000/services/4 에서 새로운 페이지를 확인하세요."
