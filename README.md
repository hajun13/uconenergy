# 🏢 UCON ENERGY 웹사이트

> 유콘에너지의 공식 기업 웹사이트 - React 기반 반응형 웹 애플리케이션

[![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=flat-square&logo=react&logoColor=white)](https://reactjs.org/)
[![Docker](https://img.shields.io/badge/Docker-Enabled-2496ED?style=flat-square&logo=docker&logoColor=white)](https://www.docker.com/)
[![Nginx](https://img.shields.io/badge/Nginx-Latest-009639?style=flat-square&logo=nginx&logoColor=white)](https://nginx.org/)
[![License](https://img.shields.io/badge/License-Proprietary-red?style=flat-square)](LICENSE)

**🔗 배포 URL**: [https://www.uconenergy.com](https://www.uconenergy.com)

---

## 📋 목차

- [프로젝트 개요](#-프로젝트-개요)
- [주요 기능](#-주요-기능)
- [기술 스택](#-기술-스택)
- [프로젝트 구조](#-프로젝트-구조)
- [설치 및 실행](#-설치-및-실행)
- [배포](#-배포)
- [성능 최적화](#-성능-최적화)
- [스크린샷](#-스크린샷)
- [개발 과정](#-개발-과정)

---

## 🎯 프로젝트 개요

유콘에너지 웹사이트는 에너지 솔루션 기업의 브랜드 이미지와 사업 영역을 효과적으로 전달하기 위해 개발된 기업형 웹 애플리케이션입니다. 전문적인 UI/UX와 최신 웹 기술을 활용하여 사용자 경험을 극대화했습니다.

### 개발 기간
- **2025년 5월 - 2025년 6월** (약 2개월)

### 담당 역할
- **프론트엔드 개발**: 100% 단독 개발
- **UI/UX 디자인**: 레이아웃 및 컴포넌트 설계
- **DevOps**: Docker 컨테이너화, 가비아 호스팅 배포, SSL/TLS 설정
- **SEO 최적화**: 메타 태그, 사이트맵, robots.txt 설정

---

## ✨ 주요 기능

### 🌐 다국어 지원 (한국어/영어)
- Context API 기반 언어 상태 관리
- LocalStorage를 활용한 언어 설정 유지
- 실시간 언어 전환 (새로고침 불필요)
- SEO 최적화된 다국어 메타 태그

### 📱 완벽한 반응형 디자인
- **모바일**: 360px ~ 767px
- **태블릿**: 768px ~ 1023px
- **데스크톱**: 1024px 이상
- 터치 이벤트 최적화
- 모바일 네비게이션 햄버거 메뉴

### 🎨 사용자 경험 최적화
- Framer Motion을 활용한 부드러운 페이지 전환 애니메이션
- Intersection Observer API 기반 스크롤 애니메이션
- Lazy Loading을 통한 이미지 최적화
- 직관적인 UI/UX 설계

### 📄 주요 페이지
1. **홈페이지**: 회사 소개, 주요 사업 영역, 연락처 정보
2. **회사소개**: 비전, 미션, 핵심 가치
3. **사업분야**: 제어시스템, 에너지 솔루션, 국방 사업 등
4. **조직도**: 회사 조직 구조 및 부서 소개
5. **문의하기**: 연락처 정보 및 오시는 길

### 🔍 SEO 최적화
- React Helmet Async를 활용한 동적 메타 태그 관리
- 구조화된 데이터 (JSON-LD)
- XML 사이트맵
- robots.txt 설정
- Open Graph 메타 태그
- Google Analytics 4 (GA4) 연동

---

## 🛠 기술 스택

### Frontend
- **React** 18.2.0 - 컴포넌트 기반 UI 라이브러리
- **React Router DOM** 6.11.2 - SPA 라우팅
- **Framer Motion** 10.12.16 - 애니메이션 라이브러리
- **React Icons** 4.9.0 - 아이콘 라이브러리
- **React Intersection Observer** 9.4.3 - 스크롤 애니메이션

### SEO & Analytics
- **React Helmet Async** 1.3.0 - SEO 메타 태그 관리
- **React GA4** 2.1.0 - Google Analytics 4 연동

### DevOps & Deployment
- **Docker** - 컨테이너화
- **Nginx** - 웹 서버 (Alpine Linux)
- **가비아 호스팅** - 상용 배포
- **SSL/TLS** - HTTPS 암호화 통신

### Development Tools
- **Create React App** - React 개발 환경
- **CSS Modules** - 스타일 캡슐화
- **Git** - 버전 관리

---

## 📂 프로젝트 구조

```
ucon-energy/
│
├── public/                          # 정적 파일
│   ├── images/                      # 이미지 리소스
│   ├── index.html                   # HTML 템플릿
│   ├── sitemap.xml                  # 사이트맵
│   ├── robots.txt                   # 검색엔진 크롤링 설정
│   └── manifest.json                # PWA 매니페스트
│
├── src/
│   ├── components/                  # React 컴포넌트
│   │   ├── Header.js               # 헤더 (네비게이션)
│   │   ├── Footer.js               # 푸터
│   │   ├── Hero.js                 # 메인 히어로 섹션
│   │   ├── About.js                # 회사 소개 섹션
│   │   ├── Services.js             # 서비스 섹션
│   │   ├── Organization.js         # 조직도 섹션
│   │   ├── Contact.js              # 연락처 섹션
│   │   ├── LanguageToggle.js       # 언어 전환 버튼
│   │   ├── SEO.js                  # SEO 컴포넌트
│   │   └── common/                 # 공통 컴포넌트
│   │       ├── Button.js
│   │       └── ServiceCard.js
│   │
│   ├── pages/                       # 페이지 컴포넌트
│   │   ├── Home.js                 # 홈페이지
│   │   ├── AboutPage.js            # 회사소개 페이지
│   │   ├── ServicesPage.js         # 사업분야 페이지
│   │   ├── ServiceDetailPage.js    # 사업분야 상세 페이지
│   │   ├── OrganizationPage.js     # 조직도 페이지
│   │   └── ContactPage.js          # 문의하기 페이지
│   │
│   ├── context/                     # Context API
│   │   └── LanguageContext.js      # 다국어 상태 관리
│   │
│   ├── translations/                # 번역 데이터
│   │   └── index.js                # 한국어/영어 번역
│   │
│   ├── data/                        # 데이터 파일
│   │   ├── services.js             # 서비스 데이터
│   │   ├── organization.js         # 조직 데이터
│   │   └── contact.js              # 연락처 데이터
│   │
│   ├── styles/                      # CSS 스타일
│   │   ├── global.css              # 전역 스타일
│   │   ├── variables.css           # CSS 변수
│   │   └── components/             # 컴포넌트별 스타일
│   │
│   ├── App.js                       # 메인 App 컴포넌트
│   ├── index.js                     # 진입점
│   └── routes.js                    # 라우팅 설정
│
├── Dockerfile                       # Docker 이미지 빌드 설정
├── docker-compose.yml               # Docker Compose 설정
├── docker-compose.prod.yml          # 프로덕션 Docker Compose
├── docker-compose.ssl.yml           # SSL Docker Compose
├── nginx.conf                       # Nginx 설정 (HTTP)
├── nginx-ssl.conf                   # Nginx 설정 (HTTPS)
├── package.json                     # 프로젝트 의존성
└── README.md                        # 프로젝트 문서
```

---

## 🚀 설치 및 실행

### 사전 요구사항
- Node.js 18.x 이상
- npm 9.x 이상
- Docker (선택사항)

### 개발 환경 설정

```bash
# 1. 저장소 클론
git clone https://github.com/yourusername/ucon-energy.git
cd ucon-energy

# 2. 의존성 설치
npm install

# 3. 개발 서버 실행
npm start
```

개발 서버는 `http://localhost:3000`에서 실행됩니다.

### 프로덕션 빌드

```bash
# 프로덕션 빌드 생성
npm run build

# 빌드 결과물은 build/ 디렉토리에 생성됩니다
```

---

## 🌐 배포

### Docker를 이용한 로컬 테스트

```bash
# Docker 이미지 빌드
npm run docker:build

# Docker 컨테이너 실행
npm run docker:run

# 컨테이너 중지
npm run docker:stop
```

### Docker Compose를 이용한 배포

```bash
# 개발 환경 실행
npm run docker:compose

# 프로덕션 환경 실행
npm run docker:compose:prod

# 컨테이너 중지
npm run docker:compose:down
```

### 가비아 호스팅 배포

이 프로젝트는 **가비아 클라우드 호스팅**을 통해 배포되었습니다.

#### 배포 과정

1. **Docker 이미지 생성**
   ```bash
   docker build -t ucon-energy:latest .
   ```

2. **서버 접속 및 배포**
   ```bash
   # SSH로 서버 접속
   ssh user@server-ip
   
   # Docker 이미지 전송
   docker save ucon-energy:latest | ssh user@server-ip docker load
   ```

3. **SSL/TLS 인증서 설정**
   - Let's Encrypt 무료 SSL 인증서 사용
   - 자동 갱신 스크립트 구성

4. **Nginx 설정**
   - HTTP → HTTPS 리다이렉트
   - Gzip 압축 활성화
   - 브라우저 캐싱 최적화
   - 보안 헤더 설정

5. **배포 자동화**
   ```bash
   # 배포 스크립트 실행
   ./deploy.sh
   ```

#### 배포 환경
- **호스팅**: 가비아 클라우드
- **운영체제**: Ubuntu 22.04 LTS
- **웹 서버**: Nginx (Alpine Linux)
- **컨테이너**: Docker
- **도메인**: www.uconenergy.com
- **SSL**: Let's Encrypt

---

## ⚡ 성능 최적화

### 이미지 최적화
- WebP 포맷 사용
- Lazy Loading 적용
- 반응형 이미지 (srcset)
- 이미지 압축 (80% 품질)

### 번들 최적화
- Code Splitting (React.lazy)
- Tree Shaking
- Minification
- Gzip/Brotli 압축

### 렌더링 최적화
- React.memo를 활용한 불필요한 리렌더링 방지
- useMemo, useCallback 훅 활용
- Virtual Scrolling (필요시)

### 네트워크 최적화
- CDN 사용 고려
- HTTP/2 활성화
- 브라우저 캐싱 (1년)
- Static Asset 캐싱

### 성능 지표
- **Lighthouse Score**: 90+ (Performance)
- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3.0s
- **Largest Contentful Paint**: < 2.5s

---

## 📸 스크린샷

### 데스크톱
![Desktop Screenshot](./docs/screenshots/desktop-home.png)

### 모바일
![Mobile Screenshot](./docs/screenshots/mobile-home.png)

### 다국어 지원
![Language Toggle](./docs/screenshots/language-toggle.png)

---

## 💡 개발 과정

### 1단계: 기획 및 설계 (1주)
- 요구사항 분석 및 기능 명세서 작성
- 와이어프레임 및 UI/UX 설계
- 기술 스택 선정
- 프로젝트 구조 설계

### 2단계: 개발 (5주)
- **1주차**: 프로젝트 초기 설정, 라우팅, 헤더/푸터 개발
- **2주차**: 메인 페이지 개발, 반응형 디자인 구현
- **3주차**: 서브 페이지 개발, 컴포넌트 모듈화
- **4주차**: 다국어 기능 구현, 애니메이션 적용
- **5주차**: SEO 최적화, 성능 개선

### 3단계: 배포 및 운영 (2주)
- Docker 컨테이너화
- 가비아 호스팅 설정
- SSL/TLS 인증서 적용
- 모니터링 및 로깅 설정

### 주요 챌린지

#### 1. 다국어 구현의 복잡성
**문제**: 페이지별, 컴포넌트별로 다양한 텍스트를 관리해야 함
**해결**: Context API와 번역 함수(t)를 활용하여 중앙 집중식 번역 관리 시스템 구축

#### 2. 모바일 반응형 최적화
**문제**: 다양한 디바이스 크기에서 일관된 UX 제공
**해결**: CSS Grid, Flexbox, Media Query를 조합하여 유연한 레이아웃 설계

#### 3. SEO 최적화
**문제**: SPA 특성상 검색 엔진 크롤링이 어려움
**해결**: React Helmet으로 동적 메타 태그 관리, 사이트맵 생성, SSR 고려

#### 4. 배포 자동화
**문제**: 수동 배포 시 오류 가능성과 시간 소요
**해결**: Docker와 배포 스크립트를 활용한 자동화 파이프라인 구축

### 배운 점
- **Context API를 활용한 전역 상태 관리**: 다국어 기능 구현을 통해 Context API의 효율성 체감
- **Docker 컨테이너화의 중요성**: 개발 환경과 프로덕션 환경의 일관성 유지
- **SEO 최적화 전략**: SPA에서의 SEO 최적화 방법론 학습
- **반응형 디자인 원칙**: 모바일 퍼스트 접근 방식의 중요성

---

## 🔧 향후 개선 계획

- [ ] Next.js로 마이그레이션 (SSR/SSG 지원)
- [ ] TypeScript 도입
- [ ] 성능 모니터링 도구 추가 (Google Analytics, Sentry)
- [ ] PWA 기능 추가 (오프라인 지원)
- [ ] A/B 테스트 기능
- [ ] CMS 연동 (컨텐츠 관리 간소화)
- [ ] 다크 모드 지원

---

## 📞 문의

**웹사이트**: [https://www.uconenergy.com](https://www.uconenergy.com)

**이메일**: info@uconenergy.com

---

## 📄 라이센스

© 2025 UCON ENERGY. All Rights Reserved.

이 프로젝트는 유콘에너지의 지적 재산입니다. 무단 복제 및 배포를 금지합니다.

---

## 🙏 감사의 말

이 프로젝트는 유콘에너지의 브랜드 가치를 디지털 공간에서 효과적으로 전달하기 위해 개발되었습니다. 
최신 웹 기술과 사용자 중심의 디자인을 통해 전문적이고 신뢰할 수 있는 웹사이트를 구축할 수 있었습니다.

---

**개발자**: JeongHaJun
**개발 기간**: 2025.05 - 2025.06
**배포일**: 2025.06
