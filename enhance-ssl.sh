#!/bin/bash
# SSL 보안 강화를 위한 추가 설정 스크립트

set -e

echo "🔐 SSL 보안 강화 설정 시작"
echo "========================="

# DH 파라미터 생성 (2048비트 - 모바일 호환성 고려)
if [ ! -f "./ssl/dhparam.pem" ]; then
    echo "🔧 DH 파라미터 생성 중... (5-10분 소요)"
    openssl dhparam -out ./ssl/dhparam.pem 2048
    echo "✅ DH 파라미터 생성 완료"
else
    echo "✅ DH 파라미터가 이미 존재합니다"
fi

# SSL 설정 테스트 스크립트 생성
cat > ./test-ssl.sh << 'EOF'
#!/bin/bash
# SSL 설정 테스트 스크립트

if [ -z "$1" ]; then
    echo "사용법: $0 <도메인>"
    exit 1
fi

DOMAIN=$1

echo "🔍 SSL 설정 테스트: $DOMAIN"
echo "================================"

# 1. 기본 SSL 연결 테스트
echo "1. 기본 SSL 연결 테스트..."
if curl -I -s https://$DOMAIN | head -n 1 | grep -q "200"; then
    echo "✅ SSL 연결 성공"
else
    echo "❌ SSL 연결 실패"
fi

# 2. SSL 인증서 정보
echo "2. SSL 인증서 정보..."
echo | openssl s_client -connect $DOMAIN:443 -servername $DOMAIN 2>/dev/null | openssl x509 -noout -dates

# 3. TLS 버전 테스트
echo "3. TLS 버전 테스트..."
for version in tls1_2 tls1_3; do
    if echo | openssl s_client -connect $DOMAIN:443 -$version 2>/dev/null | grep -q "Verify return code: 0"; then
        echo "✅ $version 지원"
    else
        echo "❌ $version 미지원"
    fi
done

# 4. 모바일 브라우저 시뮬레이션
echo "4. 모바일 브라우저 테스트..."
curl -I -s -H "User-Agent: Mozilla/5.0 (iPhone; CPU iPhone OS 14_7_1 like Mac OS X) AppleWebKit/605.1.15" https://$DOMAIN | head -n 1

# 5. HSTS 헤더 확인
echo "5. HSTS 헤더 확인..."
if curl -I -s https://$DOMAIN | grep -q "Strict-Transport-Security"; then
    echo "✅ HSTS 헤더 설정됨"
else
    echo "❌ HSTS 헤더 없음"
fi

echo "테스트 완료!"
EOF

chmod +x ./test-ssl.sh

echo "✅ SSL 보안 강화 설정 완료"
echo "📋 추가 기능:"
echo "  - DH 파라미터: ./ssl/dhparam.pem"
echo "  - SSL 테스트: ./test-ssl.sh <도메인>"
