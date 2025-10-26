# 빌드 단계
FROM node:18-alpine as build

# 빌드 속도 향상을 위한 설정
ENV NODE_ENV=production
ENV GENERATE_SOURCEMAP=false

# 작업 디렉토리 설정
WORKDIR /app

# 의존성 파일 복사 - 캐싱 활용
COPY package.json package-lock.json ./

# 의존성 설치 (중요 보안 업데이트를 포함한 npm 스크립트 실행)
RUN npm ci --only=production --silent && npm cache clean --force

# 소스 코드 복사
COPY . .

# 앱 빌드 및 정적 파일 압축 최적화
RUN npm run build

# 중간 단계 - 정적 파일 최적화
FROM node:18-alpine as optimizer
WORKDIR /app

# 빌드 결과물 복사
COPY --from=build /app/build ./build

# 최종 배포 단계
FROM nginx:stable-alpine

# nginx 배포를 위한 안정적인 환경 변수 설정
ENV TZ=Asia/Seoul

# 배포를 위한 필요한 운영 패키지 설치
RUN apk add --no-cache tzdata && \
    cp /usr/share/zoneinfo/$TZ /etc/localtime && \
    echo $TZ > /etc/timezone

# nginx 보안 강화
RUN rm /etc/nginx/conf.d/default.conf && \
    rm -rf /usr/share/nginx/html/*

# 최적화된 빌드 파일 복사
COPY --from=optimizer /app/build /usr/share/nginx/html

# nginx 설정 파일 복사
COPY nginx.conf /etc/nginx/conf.d/default.conf

# 포트 설정
EXPOSE 80 443

# 실행 사용자 지정
USER nginx

# nginx 실행
CMD ["nginx", "-g", "daemon off;"]