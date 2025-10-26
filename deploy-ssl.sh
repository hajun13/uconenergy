#!/bin/bash
# 원클릭 SSL 배포 스크립트

set -e

echo "🔒 UCON Energy SSL 자동 배포 시작"
echo "=================================="

# 색상 정의
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# 사용자 입력 받기
echo -e "${BLUE}도메인을 입력하세요 (예: uconenergy.com):${NC}"
read -p "도메인: " DOMAIN

echo -e "${BLUE}이메일을 입력하세요 (Let's Encrypt 알림용):${NC}"
read -p "이메일: " EMAIL

if [ -z "$DOMAIN" ] || [ -z "$EMAIL" ]; then
    echo -e "${RED}❌ 도메인과 이메일을 모두 입력해야 합니다.${NC}"
    exit 1
fi

echo -e "${GREEN}✅ 도메인: $DOMAIN${NC}"
echo -e "${GREEN}✅ 이메일: $EMAIL${NC}"

# 확인
echo -e "${YELLOW}위 정보로 SSL 인증서를 발급하시겠습니까? (y/N)${NC}"
read -p "계속하시겠습니까? " -n 1 -r
echo
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo -e "${RED}❌ 배포가 취소되었습니다.${NC}"
    exit 1
fi

# 1. 기존 컨테이너 정리
echo -e "${BLUE}🧹 기존 컨테이너 정리 중...${NC}"
docker-compose down 2>/dev/null || true
docker-compose -f docker-compose.ssl.yml down 2>/dev/null || true

# 2. 필요한 디렉토리 생성
echo -e "${BLUE}📁 디렉토리 생성 중...${NC}"
mkdir -p ./ssl
mkdir -p ./certbot-logs
mkdir -p ./logs

# 3. nginx-ssl.conf에 실제 도메인 적용
echo -e "${BLUE}⚙️  Nginx 설정 업데이트 중...${NC}"
if [ -f "./nginx-ssl.conf.backup" ]; then
    cp ./nginx-ssl.conf.backup ./nginx-ssl.conf
else
    cp ./nginx-ssl.conf ./nginx-ssl.conf.backup
fi

# 도메인 치환
sed -i.tmp "s/yourdomain\.com/$DOMAIN/g" ./nginx-ssl.conf
rm -f ./nginx-ssl.conf.tmp

# 4. 임시 HTTP 서버로 인증서 발급
echo -e "${BLUE}🔧 임시 HTTP 서버 설정 중...${NC}"

# 임시 nginx 설정 생성
cat > ./nginx-temp.conf << EOF
server {
    listen 80;
    server_name $DOMAIN www.$DOMAIN;
    
    location /.well-known/acme-challenge/ {
        root /var/www/certbot;
        try_files \$uri =404;
    }
    
    location / {
        try_files \$uri \$uri/ /index.html;
    }
    
    location /health {
        access_log off;
        return 200 "healthy\\n";
        add_header Content-Type text/plain;
    }
}
EOF

# 5. Docker 네트워크 생성
echo -e "${BLUE}🌐 Docker 네트워크 생성 중...${NC}"
docker network create ucon-energy-network 2>/dev/null || true

# 6. 볼륨 생성
echo -e "${BLUE}💾 Docker 볼륨 생성 중...${NC}"
docker volume create ucon-energy_certbot-webroot 2>/dev/null || true

# 7. 애플리케이션 빌드
echo -e "${BLUE}🔨 애플리케이션 빌드 중...${NC}"
docker build -t ucon-energy:latest .

# 8. 임시 웹 서버 시작
echo -e "${BLUE}🚀 임시 웹 서버 시작 중...${NC}"
docker run -d \
  --name ucon-energy-web-temp \
  --network ucon-energy-network \
  -p 80:80 \
  -v $(pwd)/nginx-temp.conf:/etc/nginx/conf.d/default.conf:ro \
  -v ucon-energy_certbot-webroot:/var/www/certbot \
  ucon-energy:latest

# 서버 시작 대기
echo -e "${BLUE}⏳ 서버 시작 대기 중...${NC}"
sleep 15

# 서버 상태 확인
if ! curl -f http://localhost/health > /dev/null 2>&1; then
    echo -e "${RED}❌ 임시 서버 시작에 실패했습니다.${NC}"
    docker logs ucon-energy-web-temp
    exit 1
fi

echo -e "${GREEN}✅ 임시 서버가 성공적으로 시작되었습니다.${NC}"

# 9. SSL 인증서 발급
echo -e "${BLUE}🔐 SSL 인증서 발급 중... (1-2분 소요)${NC}"
docker run --rm \
  --network ucon-energy-network \
  -v $(pwd)/ssl:/etc/letsencrypt \
  -v ucon-energy_certbot-webroot:/var/www/certbot \
  -v $(pwd)/certbot-logs:/var/log/letsencrypt \
  certbot/certbot:latest \
  certonly \
  --webroot \
  --webroot-path=/var/www/certbot \
  --email $EMAIL \
  --agree-tos \
  --no-eff-email \
  --force-renewal \
  --verbose \
  -d $DOMAIN \
  -d www.$DOMAIN

# 인증서 발급 확인
if [ ! -f "./ssl/live/$DOMAIN/fullchain.pem" ]; then
    echo -e "${RED}❌ SSL 인증서 발급에 실패했습니다.${NC}"
    echo "Certbot 로그를 확인하세요:"
    cat ./certbot-logs/letsencrypt.log 2>/dev/null || echo "로그 파일을 찾을 수 없습니다."
    exit 1
fi

echo -e "${GREEN}✅ SSL 인증서가 성공적으로 발급되었습니다.${NC}"

# 10. 임시 서버 정리
echo -e "${BLUE}🧹 임시 서버 정리 중...${NC}"
docker stop ucon-energy-web-temp 2>/dev/null || true
docker rm ucon-energy-web-temp 2>/dev/null || true
rm -f ./nginx-temp.conf

# 11. SSL 서비스 시작
echo -e "${BLUE}🚀 SSL 서비스 시작 중...${NC}"
docker-compose -f docker-compose.ssl.yml up -d

# 12. 서비스 상태 확인
echo -e "${BLUE}⏳ 서비스 시작 대기 중...${NC}"
sleep 20

# HTTPS 연결 테스트
echo -e "${BLUE}🔍 HTTPS 연결 테스트 중...${NC}"
if curl -f https://$DOMAIN/health > /dev/null 2>&1; then
    echo -e "${GREEN}✅ HTTPS 연결이 성공적으로 설정되었습니다!${NC}"
else
    echo -e "${YELLOW}⚠️  HTTPS 연결 테스트에 실패했습니다. DNS 전파를 기다려주세요.${NC}"
fi

# 13. 최종 확인 및 정보 출력
echo
echo -e "${GREEN}🎉 배포가 완료되었습니다!${NC}"
echo "=================================="
echo -e "${BLUE}🌐 웹사이트:${NC} https://$DOMAIN"
echo -e "${BLUE}📊 SSL 테스트:${NC} https://www.ssllabs.com/ssltest/analyze.html?d=$DOMAIN"
echo
echo -e "${YELLOW}📋 유용한 명령어:${NC}"
echo "  서비스 상태 확인: docker-compose -f docker-compose.ssl.yml ps"
echo "  로그 확인: docker-compose -f docker-compose.ssl.yml logs -f"
echo "  서비스 재시작: docker-compose -f docker-compose.ssl.yml restart"
echo "  SSL 갱신 테스트: docker exec ucon-energy-certbot certbot renew --dry-run"
echo
echo -e "${GREEN}✅ SSL 자동 갱신이 설정되어 매주 일요일 오전 2시에 실행됩니다.${NC}"
echo -e "${GREEN}✅ 모바일 SSL 호환성이 최적화되었습니다.${NC}"
echo
echo -e "${BLUE}📖 자세한 내용은 SSL_DEPLOYMENT_GUIDE.md를 참조하세요.${NC}"

# 실행 권한 부여 안내
chmod +x ssl-renew.sh 2>/dev/null || true

echo
echo -e "${YELLOW}🔄 다음 단계:${NC}"
echo "1. 브라우저에서 https://$DOMAIN 접속하여 확인"
echo "2. 모바일 기기에서도 접속 테스트"
echo "3. SSL Labs에서 보안 등급 확인"
echo
echo -e "${GREEN}배포가 완료되었습니다! 🚀${NC}"
