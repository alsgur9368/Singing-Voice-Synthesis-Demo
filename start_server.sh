#!/bin/bash

# 가창 음성 합성 데모 페이지 웹 서버 시작 스크립트

echo "======================================"
echo "🎵 Singing Voice Synthesis Demo"
echo "======================================"
echo ""
echo "웹 서버를 시작합니다..."
echo ""

# Demo 디렉토리로 이동
cd /data/Demo

# Python3 확인
if command -v python3 &> /dev/null
then
    echo "✅ Python3를 사용하여 웹 서버를 시작합니다."
    echo ""
    echo "📱 브라우저에서 다음 주소로 접속하세요:"
    echo "   http://localhost:8000/Web_dir/"
    echo ""
    echo "🛑 서버를 종료하려면 Ctrl+C를 누르세요."
    echo "======================================"
    echo ""
    python3 -m http.server 8000
else
    echo "❌ 오류: Python3가 설치되어 있지 않습니다."
    echo ""
    echo "다음 명령어를 직접 실행해주세요:"
    echo "  cd /data/Demo"
    echo "  python -m http.server 8000"
fi

