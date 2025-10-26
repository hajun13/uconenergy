#!/bin/bash
# 모든 SSL 스크립트에 실행 권한 부여

chmod +x deploy-ssl.sh
chmod +x init-ssl.sh
chmod +x ssl-renew.sh
chmod +x enhance-ssl.sh
chmod +x diagnose-mobile-ssl.sh
chmod +x test-ssl.sh 2>/dev/null || true

echo "✅ 모든 스크립트에 실행 권한이 부여되었습니다."
