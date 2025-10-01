#!/bin/bash

echo "======================================"
echo "🔄 GitHub 업데이트"
echo "======================================"
echo ""

cd /data/Demo

echo "📝 변경사항 확인 중..."
git status

echo ""
echo "📦 변경사항 추가 중..."
git add .

echo ""
echo "💾 커밋 중..."
git commit -m "Fix: Change absolute paths to relative paths for GitHub Pages compatibility"

echo ""
echo "📤 GitHub에 업로드 중..."
git push

if [ $? -eq 0 ]; then
    echo ""
    echo "======================================"
    echo "✅ 업데이트 완료!"
    echo "======================================"
    echo ""
    echo "⏱️  1-2분 후 다음 URL에서 확인하세요:"
    echo "   https://alsgur9368.github.io/Singing-Voice-Synthesis-Demo/Web_dir/"
    echo ""
else
    echo ""
    echo "❌ 업로드 실패"
    echo "git push를 다시 시도하세요."
fi

