#!/bin/bash
# 모바일 SSL 문제 진단 스크립트

set -e

DOMAIN=""
MOBILE_USER_AGENTS=(
    "Mozilla/5.0 (iPhone; CPU iPhone OS 15_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.0 Mobile/15E148 Safari/604.1"
    "Mozilla/5.0 (Linux; Android 11; SM-G991B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/94.0.4606.61 Mobile Safari/537.36"
    "Mozilla/5.0 (Linux; Android 11; Pixel 5) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/94.0.4606.61 Mobile Safari/537.36"
    "Mozilla/5.0 (iPad; CPU OS 15_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.0 Mobile/15E148 Safari/604.1"
)

echo "📱 모바일 SSL 진단 도구"
echo "====================="

if [ -z "$1" ]; then
    echo "사용법: $0 <도메인>"
    echo "예: $0 uconenergy.com"
    exit 1
fi

DOMAIN=$1

echo "🔍 진단 대상: $DOMAIN"
echo "시작 시간: $(date)"
echo "===================="

# 1. 기본 연결 테스트
echo "1. 🌐 기본 연결 테스트"
echo "HTTP 연결..."
if curl -I -s --connect-timeout 10 http://$DOMAIN 2>/dev/null | head -n 1 | grep -E "(301|302|200)"; then
    echo "✅ HTTP 연결 성공"
else
    echo "❌ HTTP 연결 실패"
fi

echo "HTTPS 연결..."
if curl -I -s --connect-timeout 10 https://$DOMAIN 2>/dev/null | head -n 1 | grep "200"; then
    echo "✅ HTTPS 연결 성공"
else
    echo "❌ HTTPS 연결 실패"
fi
echo ""

# 2. SSL 인증서 검증
echo "2. 🔐 SSL 인증서 검증"
CERT_INFO=$(echo | openssl s_client -connect $DOMAIN:443 -servername $DOMAIN 2>/dev/null)

if echo "$CERT_INFO" | grep -q "Verify return code: 0"; then
    echo "✅ SSL 인증서 유효"
    
    # 만료일 확인
    EXPIRY=$(echo "$CERT_INFO" | openssl x509 -noout -dates | grep "notAfter" | cut -d= -f2)
    echo "📅 만료일: $EXPIRY"
    
    # 발급자 확인
    ISSUER=$(echo "$CERT_INFO" | openssl x509 -noout -issuer | cut -d= -f2-)
    echo "🏢 발급자: $ISSUER"
else
    echo "❌ SSL 인증서 문제 발견"
    echo "$CERT_INFO" | grep "Verify return code"
fi
echo ""

# 3. TLS/SSL 프로토콜 지원 테스트
echo "3. 🔒 TLS/SSL 프로토콜 지원"
for protocol in ssl3 tls1 tls1_1 tls1_2 tls1_3; do
    if echo | openssl s_client -connect $DOMAIN:443 -$protocol 2>/dev/null | grep -q "Verify return code: 0"; then
        echo "✅ $protocol 지원"
    else
        echo "❌ $protocol 미지원 (권장사항)"
    fi
done
echo ""

# 4. 모바일 사용자 에이전트별 테스트
echo "4. 📱 모바일 브라우저별 테스트"
for i in "${!MOBILE_USER_AGENTS[@]}"; do
    UA="${MOBILE_USER_AGENTS[$i]}"
    DEVICE_NAME=""
    
    case $i in
        0) DEVICE_NAME="iPhone Safari" ;;
        1) DEVICE_NAME="Samsung Galaxy Chrome" ;;
        2) DEVICE_NAME="Google Pixel Chrome" ;;
        3) DEVICE_NAME="iPad Safari" ;;
    esac
    
    echo "테스트 중: $DEVICE_NAME"
    
    RESPONSE=$(curl -I -s --connect-timeout 10 -H "User-Agent: $UA" https://$DOMAIN 2>/dev/null)
    if echo "$RESPONSE" | head -n 1 | grep -q "200"; then
        echo "✅ $DEVICE_NAME 호환"
        
        # HSTS 헤더 확인
        if echo "$RESPONSE" | grep -qi "strict-transport-security"; then
            echo "  📌 HSTS 활성화됨"
        fi
        
        # CSP 헤더 확인
        if echo "$RESPONSE" | grep -qi "content-security-policy"; then
            echo "  🛡️ CSP 활성화됨"
        fi
    else
        echo "❌ $DEVICE_NAME 호환 문제"
    fi
done
echo ""

# 5. 성능 테스트
echo "5. ⚡ 성능 테스트"
RESPONSE_TIME=$(curl -w "%{time_total}" -o /dev/null -s https://$DOMAIN)
echo "📊 응답 시간: ${RESPONSE_TIME}초"

# SSL 핸드셰이크 시간
SSL_TIME=$(curl -w "%{time_appconnect}" -o /dev/null -s https://$DOMAIN)
echo "🤝 SSL 핸드셰이크: ${SSL_TIME}초"

if (( $(echo "$SSL_TIME > 2.0" | bc -l) )); then
    echo "⚠️ SSL 핸드셰이크가 느립니다 (2초 초과)"
fi
echo ""

# 6. 보안 헤더 검사
echo "6. 🛡️ 보안 헤더 검사"
HEADERS=$(curl -I -s https://$DOMAIN 2>/dev/null)

declare -A SECURITY_HEADERS=(
    ["Strict-Transport-Security"]="HSTS"
    ["X-Frame-Options"]="Clickjacking 방지"
    ["X-Content-Type-Options"]="MIME 스니핑 방지"
    ["X-XSS-Protection"]="XSS 방지"
    ["Content-Security-Policy"]="CSP"
    ["Referrer-Policy"]="Referrer 정책"
)

for header in "${!SECURITY_HEADERS[@]}"; do
    if echo "$HEADERS" | grep -qi "^$header"; then
        echo "✅ $header (${SECURITY_HEADERS[$header]})"
    else
        echo "❌ $header 누락 (${SECURITY_HEADERS[$header]})"
    fi
done
echo ""

# 7. 외부 SSL 검증 도구 링크
echo "7. 🔗 추가 검증 도구"
echo "SSL Labs: https://www.ssllabs.com/ssltest/analyze.html?d=$DOMAIN"
echo "Mozilla Observatory: https://observatory.mozilla.org/analyze/$DOMAIN"
echo "Security Headers: https://securityheaders.com/?q=$DOMAIN"
echo ""

# 8. 문제 해결 제안
echo "8. 💡 문제 해결 제안"

# SSL 등급 예측
if echo "$CERT_INFO" | grep -q "TLSv1.3"; then
    echo "✅ TLS 1.3 지원 - 최신 보안"
elif echo "$CERT_INFO" | grep -q "TLSv1.2"; then
    echo "✅ TLS 1.2 지원 - 양호한 보안"
else
    echo "⚠️ 구형 TLS 버전 사용 - 업그레이드 권장"
fi

# 모바일 최적화 제안
if (( $(echo "$RESPONSE_TIME > 3.0" | bc -l) )); then
    echo "📱 모바일 최적화 제안:"
    echo "  - Gzip 압축 활성화"
    echo "  - 이미지 최적화"
    echo "  - CDN 사용 고려"
fi

# SSL 인증서 만료 경고
DAYS_UNTIL_EXPIRY=$(echo | openssl s_client -connect $DOMAIN:443 -servername $DOMAIN 2>/dev/null | openssl x509 -noout -dates | grep "notAfter" | cut -d= -f2 | xargs -I {} date -d "{}" +%s)
CURRENT_DATE=$(date +%s)
DAYS_LEFT=$(( (DAYS_UNTIL_EXPIRY - CURRENT_DATE) / 86400 ))

if [ $DAYS_LEFT -lt 30 ]; then
    echo "⚠️ SSL 인증서가 ${DAYS_LEFT}일 후 만료됩니다"
    echo "   자동 갱신 확인: docker exec ucon-energy-certbot certbot certificates"
fi

echo ""
echo "🏁 진단 완료: $(date)"
echo "문제가 지속되면 SSL_DEPLOYMENT_GUIDE.md를 참조하세요."
