# 빌드 단계
FROM node:18-alpine as build

# 작업 디렉토리 설정
WORKDIR /app

# package.json과 package-lock.json 복사
COPY package*.json ./

# 의존성 설치 (캐시 최적화)
RUN npm ci --only=production --silent

# 소스 코드 복사
COPY . .

# React 애플리케이션 빌드
RUN npm run build

# 최종 배포 단계
FROM nginx:stable-alpine

# nginx 배포를 위한 환경 변수 설정
ENV TZ=Asia/Seoul

# SSL 및 모바일 호환성을 위한 패키지 설치
RUN apk add --no-cache \
    tzdata \
    curl \
    openssl \
    ca-certificates && \
    cp /usr/share/zoneinfo/$TZ /etc/localtime && \
    echo $TZ > /etc/timezone && \
    update-ca-certificates

# nginx 기본 설정 제거
RUN rm /etc/nginx/conf.d/default.conf && \
    rm -rf /usr/share/nginx/html/*

# Nginx 캐시 디렉토리 권한 설정
RUN mkdir -p /var/cache/nginx/ && \
    chown -R nginx:nginx /var/cache/nginx/ && \
    mkdir -p /var/cache/nginx/client_temp /var/cache/nginx/proxy_temp /var/cache/nginx/fastcgi_temp /var/cache/nginx/uwsgi_temp /var/cache/nginx/scgi_temp && \
    chown -R nginx:nginx /var/cache/nginx/client_temp /var/cache/nginx/proxy_temp /var/cache/nginx/fastcgi_temp /var/cache/nginx/uwsgi_temp /var/cache/nginx/scgi_temp && \
    chmod 755 /var/cache/nginx -R

# 모바일 SSL 호환성을 위한 nginx 설정 최적화
RUN echo "load_module modules/ngx_http_gzip_static_module.so;" > /etc/nginx/modules.conf

# 빌드 단계에서 생성된 파일 복사
COPY --from=build /app/build/ /usr/share/nginx/html/

# nginx 설정 파일 복사
COPY nginx.conf /etc/nginx/conf.d/default.conf

# 정적 파일 권한 설정
RUN chown -R nginx:nginx /usr/share/nginx/html && \
    chmod -R 755 /usr/share/nginx/html

# 헬스체크 추가 (SSL 포함)
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
    CMD curl -f http://localhost/health || exit 1

# 포트 설정 (HTTP와 HTTPS)
EXPOSE 80 443

# nginx 실행
CMD ["nginx", "-g", "daemon off;"]
