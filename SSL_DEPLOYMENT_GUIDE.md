# 🔒 SSL 자동 갱신 및 모바일 호환성 배포 가이드

## 📋 사전 준비사항

1. **도메인 설정**: DNS A 레코드가 서버 IP로 설정되어 있어야 합니다
2. **포트 개방**: 서버에서 80, 443 포트가 열려있어야 합니다
3. **도커 및 도커 컴포즈 설치**

## 🚀 초기 SSL 인증서 발급

### 1단계: 설정 파일 수정

먼저 다음 파일들에서 도메인과 이메일을 실제 값으로 변경하세요:

```bash
# init-ssl.sh 파일 수정
DOMAIN="your-actual-domain.com"
EMAIL="your-email@example.com"

# nginx-ssl.conf 파일에서도 yourdomain.com을 실제 도메인으로 변경
```

### 2단계: 실행 권한 부여

```bash
chmod +x init-ssl.sh
chmod +x ssl-renew.sh
```

### 3단계: 초기 SSL 인증서 발급

```bash
./init-ssl.sh
```

이 스크립트는 다음 작업을 수행합니다:
- 임시 HTTP 서버 시작
- Let's Encrypt에서 SSL 인증서 발급
- nginx-ssl.conf에 실제 도메인 적용

## 🔄 SSL 자동 갱신으로 서비스 시작

```bash
# SSL 자동 갱신 포함 서비스 시작
docker-compose -f docker-compose.ssl.yml up -d

# 로그 확인
docker-compose -f docker-compose.ssl.yml logs -f
```

## 📱 모바일 SSL 호환성 특징

새로운 설정의 모바일 호환성 개선사항:

### 1. 강화된 SSL/TLS 설정
- **TLS 1.2 및 1.3 지원**: 모든 모바일 브라우저 호환
- **모던 암호화 스위트**: ChaCha20-Poly1305, AES-GCM 지원
- **OCSP Stapling**: 모바일에서 인증서 검증 속도 향상

### 2. 모바일 성능 최적화
- **Gzip 압축**: 모바일 데이터 사용량 절약
- **HTTP/2 지원**: 빠른 로딩 속도
- **정적 파일 캐싱**: 1년 캐시로 반복 로딩 최적화

### 3. 보안 헤더 최적화
- **HSTS**: 강제 HTTPS 연결
- **CSP**: XSS 공격 방지
- **모바일 브라우저 호환성 고려한 헤더 설정**

## 🛠️ 자동 갱신 시스템

### SSL 인증서 자동 갱신
- **주기**: 매주 일요일 오전 2시
- **방식**: Let's Encrypt를 통한 자동 갱신
- **모니터링**: 갱신 실패 시 로그 기록

### 갱신 프로세스
1. Certbot이 인증서 만료일 확인
2. 필요시 자동으로 새 인증서 발급
3. Nginx 설정 검증 후 재시작
4. 모든 과정이 로그에 기록

## 📊 모니터링 및 문제 해결

### 로그 확인
```bash
# 전체 서비스 로그
docker-compose -f docker-compose.ssl.yml logs -f

# SSL 갱신 로그
docker logs ucon-energy-ssl-renewer

# Nginx 로그
docker logs ucon-energy-web
tail -f ./logs/access.log
tail -f ./logs/error.log
```

### SSL 인증서 상태 확인
```bash
# 인증서 만료일 확인
docker exec ucon-energy-certbot certbot certificates

# SSL 설정 테스트
docker exec ucon-energy-web nginx -t

# 인증서 수동 갱신 테스트
docker exec ucon-energy-certbot certbot renew --dry-run
```

### 모바일 SSL 테스트
다음 도구들로 모바일 호환성을 확인하세요:

1. **SSL Labs Test**: https://www.ssllabs.com/ssltest/
   - A+ 등급을 목표로 합니다
   
2. **Mobile-Friendly Test**: https://search.google.com/test/mobile-friendly
   - 모바일 최적화 확인

3. **Real Device Testing**: 실제 모바일 기기에서 테스트

## 🔧 문제 해결

### 일반적인 SSL 오류

1. **인증서 경로 오류**
   ```bash
   # SSL 파일 권한 확인
   ls -la ./ssl/live/yourdomain.com/
   ```

2. **포트 접근 불가**
   ```bash
   # 포트 확인
   netstat -tlnp | grep :443
   netstat -tlnp | grep :80
   ```

3. **DNS 문제**
   ```bash
   # DNS 확인
   nslookup yourdomain.com
   ```

### 모바일 특정 오류

1. **Mixed Content 오류**
   - 모든 리소스가 HTTPS로 로드되는지 확인
   - CSP 헤더가 올바르게 설정되었는지 확인

2. **구형 모바일 브라우저**
   - TLS 1.2 이상 지원 여부 확인
   - 지원되는 암호화 스위트 확인

## 📋 유지보수 체크리스트

### 매주
- [ ] SSL 인증서 갱신 로그 확인
- [ ] 서비스 헬스체크 상태 확인

### 매월
- [ ] SSL Labs 테스트 실행
- [ ] 모바일 기기에서 접속 테스트
- [ ] 로그 파일 크기 확인 및 정리

### 분기별
- [ ] 보안 업데이트 적용
- [ ] 성능 최적화 검토
- [ ] 백업 및 복구 테스트

## 🆘 응급 상황 대응

### SSL 인증서 만료시
```bash
# 긴급 수동 갱신
docker exec ucon-energy-certbot certbot renew --force-renewal

# 서비스 재시작
docker-compose -f docker-compose.ssl.yml restart web
```

### 서비스 다운시
```bash
# 상태 확인
docker-compose -f docker-compose.ssl.yml ps

# 재시작
docker-compose -f docker-compose.ssl.yml down
docker-compose -f docker-compose.ssl.yml up -d
```

이 설정으로 모바일에서의 SSL 오류를 최소화하고 자동 갱신을 통해 안정적인 HTTPS 서비스를 제공할 수 있습니다.
