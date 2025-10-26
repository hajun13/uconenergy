#!/bin/bash

# UCON Energy 웹사이트 배포 스크립트

set -e

# 색상 정의
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# 로그 함수
log_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

log_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

log_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# 설정
IMAGE_NAME="ucon-energy"
CONTAINER_NAME="ucon-energy-web"
PORT="3000"

# 함수들
build_image() {
    log_info "Docker 이미지 빌드 중..."
    docker build -t $IMAGE_NAME:latest .
    log_success "Docker 이미지 빌드 완료"
}

stop_container() {
    if [ "$(docker ps -q -f name=$CONTAINER_NAME)" ]; then
        log_info "기존 컨테이너 중지 중..."
        docker stop $CONTAINER_NAME
        docker rm $CONTAINER_NAME
        log_success "기존 컨테이너 중지 완료"
    fi
}

start_container() {
    log_info "새 컨테이너 시작 중..."
    docker run -d \
        --name $CONTAINER_NAME \
        --restart unless-stopped \
        -p $PORT:80 \
        -v $(pwd)/logs:/var/log/nginx \
        $IMAGE_NAME:latest
    log_success "새 컨테이너 시작 완료"
}

cleanup() {
    log_info "사용하지 않는 Docker 이미지 정리 중..."
    docker image prune -f
    log_success "정리 완료"
}

health_check() {
    log_info "서비스 상태 확인 중..."
    sleep 5
    
    if curl -f http://localhost:$PORT/ > /dev/null 2>&1; then
        log_success "서비스가 정상적으로 실행되고 있습니다!"
        log_info "웹사이트 URL: http://localhost:$PORT"
    else
        log_error "서비스 실행에 문제가 있습니다."
        docker logs $CONTAINER_NAME --tail 20
        exit 1
    fi
}

# 메인 배포 프로세스
main() {
    log_info "UCON Energy 웹사이트 배포를 시작합니다..."
    
    # 현재 디렉토리 확인
    if [ ! -f "package.json" ]; then
        log_error "package.json 파일을 찾을 수 없습니다. 프로젝트 루트 디렉토리에서 실행해주세요."
        exit 1
    fi
    
    # Docker 설치 확인
    if ! command -v docker &> /dev/null; then
        log_error "Docker가 설치되어 있지 않습니다."
        exit 1
    fi
    
    # 로그 디렉토리 생성
    mkdir -p logs
    
    # 배포 실행
    build_image
    stop_container
    start_container
    cleanup
    health_check
    
    log_success "배포가 완료되었습니다! 🎉"
    log_info "컨테이너 상태 확인: docker ps | grep $CONTAINER_NAME"
    log_info "로그 확인: docker logs $CONTAINER_NAME"
    log_info "서비스 중지: docker stop $CONTAINER_NAME"
}

# 도움말
show_help() {
    echo "UCON Energy 웹사이트 배포 스크립트"
    echo ""
    echo "사용법:"
    echo "  $0 [OPTION]"
    echo ""
    echo "옵션:"
    echo "  deploy    전체 배포 실행 (기본값)"
    echo "  build     Docker 이미지만 빌드"
    echo "  start     컨테이너 시작"
    echo "  stop      컨테이너 중지"
    echo "  restart   컨테이너 재시작"
    echo "  logs      컨테이너 로그 확인"
    echo "  status    서비스 상태 확인"
    echo "  help      도움말 표시"
    echo ""
}

# 명령어 처리
case "${1:-deploy}" in
    "deploy")
        main
        ;;
    "build")
        build_image
        ;;
    "start")
        start_container
        health_check
        ;;
    "stop")
        stop_container
        ;;
    "restart")
        stop_container
        start_container
        health_check
        ;;
    "logs")
        docker logs $CONTAINER_NAME --follow
        ;;
    "status")
        health_check
        ;;
    "help"|"-h"|"--help")
        show_help
        ;;
    *)
        log_error "알 수 없는 명령어: $1"
        show_help
        exit 1
        ;;
esac
