#!/bin/bash
# SSL 인증서 자동 갱신 스크립트

set -e

echo "$(date): SSL 인증서 갱신 시작"

# Certbot으로 인증서 갱신 시도
docker exec ucon-energy-certbot certbot renew --quiet --no-self-upgrade

# 갱신이 성공했는지 확인
if [ $? -eq 0 ]; then
    echo "$(date): SSL 인증서 갱신 성공"
    
    # Nginx 설정 테스트
    docker exec ucon-energy-web nginx -t
    
    if [ $? -eq 0 ]; then
        # Nginx 재시작
        docker exec ucon-energy-web nginx -s reload
        echo "$(date): Nginx 재시작 완료"
    else
        echo "$(date): Nginx 설정 오류 - 재시작 건너뜀"
        exit 1
    fi
else
    echo "$(date): SSL 인증서 갱신 실패"
    exit 1
fi

echo "$(date): SSL 갱신 프로세스 완료"
