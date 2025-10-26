#!/bin/bash
# 서버 관리용 헬퍼 스크립트

# 색상 정의
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

show_help() {
    echo -e "${BLUE}🛠️ UCON Energy 서버 관리 도구${NC}"
    echo "사용법: $0 [명령어]"
    echo ""
    echo "명령어:"
    echo "  status    - 서비스 상태 확인"
    echo "  logs      - 실시간 로그 보기"
    echo "  restart   - 서비스 재시작"
    echo "  stop      - 서비스 중지"
    echo "  start     - 서비스 시작"
    echo "  update    - 코드 업데이트 및 재배포"
    echo "  ssl       - SSL 인증서 관리"
    echo "  backup    - 데이터 백업"
    echo "  monitor   - 리소스 모니터링"
    echo "  clean     - 불필요한 Docker 리소스 정리"
    echo "  help      - 이 도움말 표시"
    echo ""
}

check_status() {
    echo -e "${BLUE}📊 서비스 상태${NC}"
    echo "========================"
    
    echo "Docker 컨테이너:"
    docker-compose -f docker-compose.ssl.yml ps
    
    echo ""
    echo "시스템 리소스:"
    echo "CPU: $(top -bn1 | grep "Cpu(s)" | awk '{print $2}' | cut -d'%' -f1)%"
    echo "메모리: $(free -h | awk '/^Mem:/ {print $3 "/" $2}')"
    echo "디스크: $(df -h / | awk 'NR==2 {print $3 "/" $2 " (" $5 ")"}')"
    
    echo ""
    echo "포트 상태:"
    netstat -tlnp | grep -E ":80|:443" || echo "포트 정보 없음"
    
    echo ""
    echo "SSL 인증서:"
    if [ -f "ssl/live/*/cert.pem" ]; then
        CERT_FILE=$(ls ssl/live/*/cert.pem | head -1)
        EXPIRY=$(openssl x509 -in "$CERT_FILE" -noout -dates | grep "notAfter" | cut -d= -f2)
        echo "만료일: $EXPIRY"
    else
        echo "SSL 인증서 없음"
    fi
}

show_logs() {
    echo -e "${BLUE}📋 실시간 로그${NC}"
    echo "Ctrl+C로 종료"
    echo "========================"
    docker-compose -f docker-compose.ssl.yml logs -f
}

restart_service() {
    echo -e "${BLUE}🔄 서비스 재시작${NC}"
    docker-compose -f docker-compose.ssl.yml restart
    echo -e "${GREEN}✅ 재시작 완료${NC}"
}

stop_service() {
    echo -e "${BLUE}⏹️ 서비스 중지${NC}"
    docker-compose -f docker-compose.ssl.yml down
    echo -e "${GREEN}✅ 중지 완료${NC}"
}

start_service() {
    echo -e "${BLUE}▶️ 서비스 시작${NC}"
    docker-compose -f docker-compose.ssl.yml up -d
    echo -e "${GREEN}✅ 시작 완료${NC}"
}

update_service() {
    echo -e "${BLUE}🔄 코드 업데이트 및 재배포${NC}"
    
    echo "Git에서 최신 코드 가져오기..."
    git pull origin main || echo "Git pull 실패 (수동으로 코드를 업데이트하세요)"
    
    echo "애플리케이션 빌드..."
    docker build -t ucon-energy:latest .
    
    echo "서비스 재시작..."
    docker-compose -f docker-compose.ssl.yml down
    docker-compose -f docker-compose.ssl.yml up -d
    
    echo -e "${GREEN}✅ 업데이트 완료${NC}"
}

manage_ssl() {
    echo -e "${BLUE}🔐 SSL 인증서 관리${NC}"
    echo "1. 인증서 상태 확인"
    echo "2. 수동 갱신"
    echo "3. 갱신 테스트"
    echo "4. 갱신 로그 확인"
    
    read -p "선택하세요 (1-4): " choice
    
    case $choice in
        1)
            docker exec ucon-energy-certbot certbot certificates
            ;;
        2)
            docker exec ucon-energy-certbot certbot renew --force-renewal
            docker-compose -f docker-compose.ssl.yml restart web
            ;;
        3)
            docker exec ucon-energy-certbot certbot renew --dry-run
            ;;
        4)
            docker logs ucon-energy-ssl-renewer | tail -50
            ;;
        *)
            echo "잘못된 선택"
            ;;
    esac
}

backup_data() {
    echo -e "${BLUE}💾 데이터 백업${NC}"
    
    timestamp=$(date +"%Y%m%d_%H%M%S")
    backup_dir="backup_$timestamp"
    mkdir -p "$backup_dir"
    
    # SSL 인증서 백업
    if [ -d "ssl" ]; then
        cp -r ssl "$backup_dir/"
        echo "✅ SSL 인증서 백업 완료"
    fi
    
    # 로그 백업
    if [ -d "logs" ]; then
        cp -r logs "$backup_dir/"
        echo "✅ 로그 백업 완료"
    fi
    
    # 설정 파일 백업
    cp *.conf "$backup_dir/" 2>/dev/null || true
    cp *.yml "$backup_dir/" 2>/dev/null || true
    cp .env* "$backup_dir/" 2>/dev/null || true
    
    # 압축
    tar -czf "${backup_dir}.tar.gz" "$backup_dir"
    rm -rf "$backup_dir"
    
    echo -e "${GREEN}✅ 백업 완료: ${backup_dir}.tar.gz${NC}"
}

monitor_resources() {
    echo -e "${BLUE}📊 리소스 모니터링${NC}"
    echo "Ctrl+C로 종료"
    echo "========================"
    
    while true; do
        clear
        echo -e "${BLUE}$(date)${NC}"
        echo "========================"
        
        echo "CPU 사용률:"
        top -bn1 | grep "Cpu(s)" | awk '{print $2 " " $4}' | awk '{print "User: " $1 ", System: " $2}'
        
        echo ""
        echo "메모리 사용률:"
        free -h
        
        echo ""
        echo "디스크 사용률:"
        df -h /
        
        echo ""
        echo "Docker 컨테이너:"
        docker stats --no-stream --format "table {{.Name}}\t{{.CPUPerc}}\t{{.MemUsage}}\t{{.MemPerc}}\t{{.NetIO}}"
        
        echo ""
        echo "네트워크 연결:"
        netstat -an | grep -E ":80|:443" | wc -l | awk '{print "HTTP/HTTPS 연결: " $1 "개"}'
        
        sleep 5
    done
}

clean_docker() {
    echo -e "${BLUE}🧹 Docker 정리${NC}"
    
    echo "사용하지 않는 이미지 정리..."
    docker image prune -f
    
    echo "사용하지 않는 볼륨 정리..."
    docker volume prune -f
    
    echo "사용하지 않는 네트워크 정리..."
    docker network prune -f
    
    echo "빌드 캐시 정리..."
    docker builder prune -f
    
    echo ""
    echo "정리 후 디스크 사용량:"
    docker system df
    
    echo -e "${GREEN}✅ 정리 완료${NC}"
}

# 메인 로직
case "${1:-help}" in
    status)
        check_status
        ;;
    logs)
        show_logs
        ;;
    restart)
        restart_service
        ;;
    stop)
        stop_service
        ;;
    start)
        start_service
        ;;
    update)
        update_service
        ;;
    ssl)
        manage_ssl
        ;;
    backup)
        backup_data
        ;;
    monitor)
        monitor_resources
        ;;
    clean)
        clean_docker
        ;;
    help)
        show_help
        ;;
    *)
        echo -e "${RED}❌ 알 수 없는 명령어: $1${NC}"
        show_help
        exit 1
        ;;
esac
