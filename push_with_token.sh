#!/bin/bash

echo "======================================"
echo "🔑 GitHub Token을 사용한 Push"
echo "======================================"
echo ""

cd /data/Demo

echo "Personal Access Token을 입력하세요:"
echo "(ghp_로 시작하는 긴 문자열)"
echo ""
read -sp "Token: " GITHUB_TOKEN
echo ""
echo ""

if [ -z "$GITHUB_TOKEN" ]; then
    echo "❌ 토큰이 입력되지 않았습니다."
    exit 1
fi

echo "📝 Remote 저장소 재설정 중..."

# 기존 remote 제거
git remote remove origin 2>/dev/null

# 토큰을 포함한 URL로 다시 추가
git remote add origin https://${GITHUB_TOKEN}@github.com/alsgur9368/Singing-Voice-Synthesis-Demo.git

echo "✅ Remote 설정 완료"
echo ""
echo "📤 GitHub에 업로드 중..."

# Push
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "======================================"
    echo "✅ 업로드 성공!"
    echo "======================================"
    echo ""
    echo "다음 단계:"
    echo "1. https://github.com/alsgur9368/Singing-Voice-Synthesis-Demo/settings/pages 접속"
    echo "2. Source: 'Deploy from a branch' 선택"
    echo "3. Branch: 'main' 선택, Folder: '/ (root)' 선택"
    echo "4. 'Save' 클릭"
    echo ""
    echo "🌐 배포 완료 후 접속 URL:"
    echo "   https://alsgur9368.github.io/Singing-Voice-Synthesis-Demo/Web_dir/"
    echo ""
else
    echo ""
    echo "❌ 업로드 실패"
    echo "토큰이 올바른지 확인하고 다시 시도하세요."
fi

