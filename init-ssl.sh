#!/bin/bash
# 초기 SSL 인증서 발급 스크립트

set -e

# 도메인 설정 (실제 도메인으로 변경하세요)
DOMAIN="yourdomain.com"
EMAIL="your-email@example.com"

echo "도메인: $DOMAIN"
echo "이메일: $EMAIL"

# SSL 디렉토리 생성
mkdir -p ./ssl
mkdir -p ./certbot-logs

# 임시 Nginx 설정으로 시작 (HTTP만)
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

echo "임시 Nginx 설정으로 컨테이너 시작..."

# 임시 설정으로 컨테이너 시작
docker-compose -f docker-compose.ssl.yml down
docker volume create ucon-energy_certbot-webroot || true

# 임시 설정으로 웹 서버만 시작
docker run -d \
  --name ucon-energy-web-temp \
  --network ucon-energy-network \
  -p 80:80 \
  -v $(pwd)/nginx-temp.conf:/etc/nginx/conf.d/default.conf:ro \
  -v ucon-energy_certbot-webroot:/var/www/certbot \
  $(docker build -q .)

# 잠시 대기
sleep 10

echo "SSL 인증서 발급 중..."

# SSL 인증서 발급
docker run --rm \
  --network ucon-energy-network \
  -v $(pwd)/ssl:/etc/letsencrypt \
  -v ucon-energy_certbot-webroot:/var/www/certbot \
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

# 임시 컨테이너 정리
docker stop ucon-energy-web-temp
docker rm ucon-energy-web-temp

# 실제 도메인을 nginx-ssl.conf에 적용
sed -i.bak "s/yourdomain.com/$DOMAIN/g" ./nginx-ssl.conf

echo "SSL 인증서 발급 완료!"
echo "이제 docker-compose -f docker-compose.ssl.yml up -d 명령으로 서비스를 시작하세요."

# 정리
rm -f ./nginx-temp.conf
