#!/bin/bash
# 서버 배포 전 기존 서비스 확인 및 정리 스크립트

echo "🔍 기존 도커 서비스 확인"
echo "========================"

# 1. 현재 실행 중인 컨테이너 확인
echo "현재 실행 중인 컨테이너:"
docker ps

echo ""
echo "모든 컨테이너 (중지된 것 포함):"
docker ps -a

echo ""
echo "현재 도커 이미지:"
docker images

echo ""
echo "현재 도커 네트워크:"
docker network ls

echo ""
echo "현재 도커 볼륨:"
docker volume ls

echo ""
echo "디스크 사용량:"
docker system df

echo ""
echo "🛠️ 기존 서비스 정리 옵션:"
echo "1. 안전한 업데이트 (기존 데이터 보존)"
echo "2. 완전 정리 후 새로 설치"
echo "3. 백업 후 업데이트"

read -p "선택하세요 (1/2/3): " choice

case $choice in
    1)
        echo "🔄 안전한 업데이트 시작..."
        # 기존 컨테이너만 중지
        docker-compose down 2>/dev/null || true
        docker-compose -f docker-compose.prod.yml down 2>/dev/null || true
        echo "✅ 기존 컨테이너 중지 완료"
        ;;
    2)
        echo "⚠️  완전 정리 - 모든 데이터가 삭제됩니다!"
        read -p "정말 계속하시겠습니까? (yes/no): " confirm
        if [ "$confirm" = "yes" ]; then
            # 모든 컨테이너 중지 및 삭제
            docker stop $(docker ps -aq) 2>/dev/null || true
            docker rm $(docker ps -aq) 2>/dev/null || true
            # 사용하지 않는 이미지 삭제
            docker image prune -f
            # 사용하지 않는 네트워크 삭제
            docker network prune -f
            echo "✅ 완전 정리 완료"
        else
            echo "❌ 취소됨"
            exit 1
        fi
        ;;
    3)
        echo "💾 백업 생성 중..."
        # 데이터 백업
        timestamp=$(date +"%Y%m%d_%H%M%S")
        mkdir -p backup_$timestamp
        
        # 로그 백업
        if [ -d "logs" ]; then
            cp -r logs backup_$timestamp/
            echo "✅ 로그 백업 완료"
        fi
        
        # SSL 인증서 백업
        if [ -d "ssl" ]; then
            cp -r ssl backup_$timestamp/
            echo "✅ SSL 인증서 백업 완료"
        fi
        
        # 설정 파일 백업
        cp *.conf backup_$timestamp/ 2>/dev/null || true
        cp *.yml backup_$timestamp/ 2>/dev/null || true
        
        echo "✅ 백업 완료: backup_$timestamp/"
        
        # 기존 컨테이너 중지
        docker-compose down 2>/dev/null || true
        docker-compose -f docker-compose.prod.yml down 2>/dev/null || true
        ;;
    *)
        echo "❌ 잘못된 선택"
        exit 1
        ;;
esac

echo ""
echo "✅ 기존 서비스 정리 완료"
echo "이제 새로운 SSL 서비스를 배포할 수 있습니다."
