#!/bin/bash
# 서버 배포용 통합 스크립트

set -e

echo "🚀 UCON Energy 서버 배포 스크립트"
echo "================================"

# 색상 정의
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

# 사전 확인
echo -e "${BLUE}📋 사전 확인 사항${NC}"
echo "1. 도메인이 이 서버 IP로 설정되어 있나요?"
echo "2. 포트 80, 443이 열려있나요?"
echo "3. Docker와 Docker Compose가 설치되어 있나요?"
echo ""

read -p "모든 사전 확인이 완료되었습니까? (y/N): " -n 1 -r
echo
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo -e "${RED}❌ 사전 확인을 완료한 후 다시 실행해주세요.${NC}"
    exit 1
fi

# Docker 설치 확인
if ! command -v docker &> /dev/null; then
    echo -e "${YELLOW}⚠️ Docker가 설치되지 않았습니다. 설치하시겠습니까? (y/N)${NC}"
    read -p "" -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        echo -e "${BLUE}🔧 Docker 설치 중...${NC}"
        curl -fsSL https://get.docker.com -o get-docker.sh
        sudo sh get-docker.sh
        sudo usermod -aG docker $USER
        echo -e "${GREEN}✅ Docker 설치 완료${NC}"
        echo -e "${YELLOW}⚠️ 로그아웃 후 다시 로그인해주세요.${NC}"
        exit 0
    else
        echo -e "${RED}❌ Docker가 필요합니다.${NC}"
        exit 1
    fi
fi

# Docker Compose 설치 확인
if ! command -v docker-compose &> /dev/null; then
    echo -e "${BLUE}🔧 Docker Compose 설치 중...${NC}"
    sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
    sudo chmod +x /usr/local/bin/docker-compose
    echo -e "${GREEN}✅ Docker Compose 설치 완료${NC}"
fi

# 현재 디렉토리 확인
if [ ! -f "package.json" ]; then
    echo -e "${RED}❌ React 프로젝트 디렉토리에서 실행해주세요.${NC}"
    exit 1
fi

# 기존 서비스 정리
echo -e "${BLUE}🧹 기존 서비스 정리${NC}"
docker-compose down 2>/dev/null || true
docker-compose -f docker-compose.prod.yml down 2>/dev/null || true
docker-compose -f docker-compose.ssl.yml down 2>/dev/null || true

# 사용자 입력
echo -e "${BLUE}📝 배포 정보 입력${NC}"
read -p "도메인을 입력하세요 (예: uconenergy.com): " DOMAIN
read -p "이메일을 입력하세요 (SSL 인증서용): " EMAIL
read -p "서버 환경을 선택하세요 (production/staging): " ENVIRONMENT

if [ -z "$DOMAIN" ] || [ -z "$EMAIL" ]; then
    echo -e "${RED}❌ 도메인과 이메일을 모두 입력해야 합니다.${NC}"
    exit 1
fi

# 환경별 설정
case $ENVIRONMENT in
    production|prod)
        ENVIRONMENT="production"
        ;;
    staging|stage)
        ENVIRONMENT="staging"
        ;;
    *)
        ENVIRONMENT="production"
        echo -e "${YELLOW}⚠️ 기본값 'production'으로 설정됩니다.${NC}"
        ;;
esac

echo -e "${GREEN}✅ 설정 정보:${NC}"
echo "  도메인: $DOMAIN"
echo "  이메일: $EMAIL"
echo "  환경: $ENVIRONMENT"

# 확인
echo -e "${YELLOW}위 정보로 배포하시겠습니까? (y/N)${NC}"
read -p "" -n 1 -r
echo
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo -e "${RED}❌ 배포가 취소되었습니다.${NC}"
    exit 1
fi

# 필요한 디렉토리 생성
echo -e "${BLUE}📁 디렉토리 설정${NC}"
mkdir -p ssl logs certbot-logs

# 방화벽 확인 및 설정
echo -e "${BLUE}🔥 방화벽 설정 확인${NC}"
if command -v ufw &> /dev/null; then
    echo "UFW 방화벽 감지됨"
    sudo ufw allow 80/tcp
    sudo ufw allow 443/tcp
    echo "✅ 포트 80, 443 열림"
elif command -v firewall-cmd &> /dev/null; then
    echo "Firewalld 감지됨"
    sudo firewall-cmd --permanent --add-port=80/tcp
    sudo firewall-cmd --permanent --add-port=443/tcp
    sudo firewall-cmd --reload
    echo "✅ 포트 80, 443 열림"
else
    echo -e "${YELLOW}⚠️ 방화벽 도구를 찾을 수 없습니다. 수동으로 포트를 열어주세요.${NC}"
fi

# nginx-ssl.conf에 실제 도메인 적용
echo -e "${BLUE}⚙️ Nginx 설정 업데이트${NC}"
if [ -f "nginx-ssl.conf.backup" ]; then
    cp nginx-ssl.conf.backup nginx-ssl.conf
else
    cp nginx-ssl.conf nginx-ssl.conf.backup
fi

sed -i.tmp "s/yourdomain\.com/$DOMAIN/g" nginx-ssl.conf
rm -f nginx-ssl.conf.tmp

# 환경 변수 파일 생성
echo -e "${BLUE}📄 환경 변수 설정${NC}"
cat > .env.deploy << EOF
DOMAIN=$DOMAIN
EMAIL=$EMAIL
ENVIRONMENT=$ENVIRONMENT
TZ=Asia/Seoul
COMPOSE_PROJECT_NAME=ucon-energy
EOF

# Docker 네트워크 생성
echo -e "${BLUE}🌐 Docker 네트워크 생성${NC}"
docker network create ucon-energy-network 2>/dev/null || echo "네트워크가 이미 존재합니다"

# 애플리케이션 빌드
echo -e "${BLUE}🔨 애플리케이션 빌드${NC}"
docker build -t ucon-energy:latest .

# 임시 HTTP 서버로 SSL 인증서 발급
echo -e "${BLUE}🔐 SSL 인증서 발급${NC}"

# 임시 nginx 설정
cat > nginx-temp.conf << EOF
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

# 임시 서버 시작
echo -e "${BLUE}🚀 임시 서버 시작${NC}"
docker run -d \
  --name ucon-energy-temp \
  --network ucon-energy-network \
  -p 80:80 \
  -v $(pwd)/nginx-temp.conf:/etc/nginx/conf.d/default.conf:ro \
  -v certbot-webroot:/var/www/certbot \
  ucon-energy:latest

sleep 10

# SSL 인증서 발급
echo -e "${BLUE}📜 Let's Encrypt 인증서 발급 중...${NC}"
docker run --rm \
  --network ucon-energy-network \
  -v $(pwd)/ssl:/etc/letsencrypt \
  -v certbot-webroot:/var/www/certbot \
  -v $(pwd)/certbot-logs:/var/log/letsencrypt \
  certbot/certbot:latest \
  certonly \
  --webroot \
  --webroot-path=/var/www/certbot \
  --email $EMAIL \
  --agree-tos \
  --no-eff-email \
  --force-renewal \
  -d $DOMAIN \
  -d www.$DOMAIN

# 인증서 발급 확인
if [ ! -f "ssl/live/$DOMAIN/fullchain.pem" ]; then
    echo -e "${RED}❌ SSL 인증서 발급 실패${NC}"
    docker logs ucon-energy-temp
    exit 1
fi

echo -e "${GREEN}✅ SSL 인증서 발급 성공${NC}"

# 임시 서버 정리
docker stop ucon-energy-temp
docker rm ucon-energy-temp
rm -f nginx-temp.conf

# SSL 서비스 시작
echo -e "${BLUE}🚀 SSL 서비스 시작${NC}"
docker-compose -f docker-compose.ssl.yml up -d

# 서비스 상태 확인
echo -e "${BLUE}⏳ 서비스 시작 대기${NC}"
sleep 20

# 연결 테스트
echo -e "${BLUE}🔍 연결 테스트${NC}"
if curl -f -k https://$DOMAIN/health > /dev/null 2>&1; then
    echo -e "${GREEN}✅ HTTPS 연결 성공!${NC}"
else
    echo -e "${YELLOW}⚠️ HTTPS 연결 테스트 실패. DNS 전파를 기다려주세요.${NC}"
fi

# 자동 시작 설정
echo -e "${BLUE}🔄 시스템 재시작시 자동 시작 설정${NC}"
cat > ucon-energy.service << EOF
[Unit]
Description=UCON Energy Docker Service
Requires=docker.service
After=docker.service

[Service]
Type=oneshot
RemainAfterExit=yes
WorkingDirectory=$(pwd)
ExecStart=/usr/local/bin/docker-compose -f docker-compose.ssl.yml up -d
ExecStop=/usr/local/bin/docker-compose -f docker-compose.ssl.yml down
TimeoutStartSec=0

[Install]
WantedBy=multi-user.target
EOF

if command -v systemctl &> /dev/null; then
    sudo mv ucon-energy.service /etc/systemd/system/
    sudo systemctl daemon-reload
    sudo systemctl enable ucon-energy.service
    echo -e "${GREEN}✅ 자동 시작 설정 완료${NC}"
fi

# 최종 정보 출력
echo ""
echo -e "${GREEN}🎉 배포 완료!${NC}"
echo "=================================="
echo -e "${BLUE}🌐 웹사이트:${NC} https://$DOMAIN"
echo -e "${BLUE}📊 SSL 테스트:${NC} https://www.ssllabs.com/ssltest/analyze.html?d=$DOMAIN"
echo ""
echo -e "${YELLOW}📋 관리 명령어:${NC}"
echo "  상태 확인: docker-compose -f docker-compose.ssl.yml ps"
echo "  로그 확인: docker-compose -f docker-compose.ssl.yml logs -f"
echo "  재시작: docker-compose -f docker-compose.ssl.yml restart"
echo "  중지: docker-compose -f docker-compose.ssl.yml down"
echo "  SSL 진단: ./diagnose-mobile-ssl.sh $DOMAIN"
echo ""
echo -e "${GREEN}✅ SSL 자동 갱신이 설정되었습니다.${NC}"
echo -e "${GREEN}✅ 시스템 재시작시 자동으로 서비스가 시작됩니다.${NC}"
echo ""

# 모니터링 안내
echo -e "${BLUE}📊 모니터링 정보:${NC}"
echo "  실시간 로그: tail -f logs/access.log"
echo "  에러 로그: tail -f logs/error.log"
echo "  SSL 갱신 로그: docker logs ucon-energy-ssl-renewer"
echo ""

echo -e "${YELLOW}📱 모바일 테스트를 위해 실제 기기에서 접속해보세요!${NC}"
