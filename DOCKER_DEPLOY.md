# UCON Energy Website - Docker 배포 가이드

UCON Energy 웹사이트의 Docker 기반 배포 가이드입니다.

## 🐳 Docker 배포

### 사전 요구사항

- Docker 설치 (version 20.0+)
- Docker Compose 설치 (version 2.0+)

### 📦 배포 방법

#### 1. 간단한 배포 (권장)

```bash
# 배포 스크립트 실행
npm run deploy

# 또는 직접 실행
chmod +x deploy.sh
./deploy.sh
```

#### 2. Docker Compose 사용

```bash
# 개발/테스트 환경
npm run docker:compose

# 프로덕션 환경
npm run docker:compose:prod

# 컨테이너 중지
npm run docker:compose:down
```

#### 3. 수동 Docker 명령어

```bash
# 이미지 빌드
npm run docker:build

# 컨테이너 실행
npm run docker:run

# 컨테이너 중지
npm run docker:stop
```

### 🌐 접속 정보

배포 완료 후 다음 URL로 접속 가능합니다:

- **로컬**: http://localhost:3000
- **개발서버**: http://your-server-ip:3000

### 📊 컨테이너 관리

#### 상태 확인
```bash
# 컨테이너 상태 확인
docker ps | grep ucon-energy

# 로그 확인
docker logs ucon-energy-web

# 실시간 로그 확인
docker logs -f ucon-energy-web
```

#### 배포 스크립트 명령어
```bash
# 전체 배포
./deploy.sh deploy

# 이미지만 빌드
./deploy.sh build

# 컨테이너 시작
./deploy.sh start

# 컨테이너 중지
./deploy.sh stop

# 컨테이너 재시작
./deploy.sh restart

# 로그 확인
./deploy.sh logs

# 서비스 상태 확인
./deploy.sh status

# 도움말
./deploy.sh help
```

### ⚙️ 환경 설정

#### 포트 변경
`docker-compose.yml` 파일에서 포트를 변경할 수 있습니다:

```yaml
ports:
  - "8080:80"  # 8080 포트로 변경
```

#### 환경 변수
`.env` 파일을 생성하여 환경 변수를 설정할 수 있습니다:

```env
# .env
DOCKER_REGISTRY=your-registry
TAG=latest
DOMAIN=yourdomain.com
```

#### SSL/HTTPS 설정 (프로덕션)
1. SSL 인증서를 `ssl/` 디렉토리에 배치
2. `docker-compose.prod.yml` 사용
3. 도메인 설정 확인

### 🚀 프로덕션 배포

#### 1. 서버 준비
```bash
# 서버에 소스 코드 업로드
scp -r . user@server:/path/to/ucon-energy/

# 서버 접속
ssh user@server
cd /path/to/ucon-energy/
```

#### 2. 프로덕션 배포
```bash
# 프로덕션 환경 변수 설정
export DOCKER_REGISTRY=your-registry
export TAG=v1.0.0
export DOMAIN=yourdomain.com

# 프로덕션 배포
docker-compose -f docker-compose.prod.yml up -d
```

#### 3. 로그 모니터링
```bash
# Nginx 로그 확인
tail -f logs/access.log
tail -f logs/error.log

# 컨테이너 로그 확인
docker logs -f ucon-energy-web-prod
```

### 🔧 문제 해결

#### 일반적인 문제들

1. **포트 충돌**
   ```bash
   # 포트 사용 중인 프로세스 확인
   lsof -i :3000
   
   # 다른 포트 사용
   docker run -p 8080:80 ucon-energy:latest
   ```

2. **메모리 부족**
   ```bash
   # Docker 메모리 사용량 확인
   docker stats
   
   # 불필요한 이미지 정리
   docker system prune -a
   ```

3. **빌드 실패**
   ```bash
   # 캐시 없이 빌드
   docker build --no-cache -t ucon-energy:latest .
   
   # 로그 상세 확인
   docker build --progress=plain -t ucon-energy:latest .
   ```

#### 컨테이너 디버깅
```bash
# 컨테이너 내부 접속
docker exec -it ucon-energy-web sh

# 컨테이너 내 파일 확인
docker exec ucon-energy-web ls -la /usr/share/nginx/html/

# Nginx 설정 확인
docker exec ucon-energy-web nginx -t
```

### 📈 성능 최적화

#### Nginx 설정
- Gzip 압축 활성화
- 정적 파일 캐싱
- 보안 헤더 추가

#### Docker 최적화
- 멀티스테이지 빌드 사용
- 작은 베이스 이미지 (Alpine Linux)
- .dockerignore로 불필요한 파일 제외

### 🔒 보안 설정

#### 권장 사항
- 최신 베이스 이미지 사용
- 보안 헤더 설정
- 불필요한 포트 노출 방지
- 정기적인 보안 업데이트

### 📝 로그 관리

로그는 `logs/` 디렉토리에 저장됩니다:
- `access.log`: 접속 로그
- `error.log`: 에러 로그

로그 로테이션을 설정하여 디스크 공간을 관리하세요.

---

## 다국어 기능

이 웹사이트는 한국어/영어 다국어를 지원합니다:
- 헤더 우측의 KO|EN 버튼으로 언어 전환
- 모든 페이지와 컴포넌트가 번역됨
- 주소와 연락처 정보도 언어별로 번역됨

자세한 내용은 [LANGUAGE_FEATURE.md](LANGUAGE_FEATURE.md)를 참고하세요.
