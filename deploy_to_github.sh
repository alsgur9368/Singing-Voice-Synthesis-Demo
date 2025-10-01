#!/bin/bash

echo "======================================"
echo "🚀 GitHub Pages 배포 스크립트"
echo "======================================"
echo ""

# 사용자 정보 입력
read -p "GitHub 사용자명을 입력하세요: " GITHUB_USERNAME
read -p "저장소 이름을 입력하세요 (예: singing-voice-demo): " REPO_NAME

echo ""
echo "저장소 URL: https://github.com/$GITHUB_USERNAME/$REPO_NAME"
echo ""
read -p "위 정보가 맞습니까? (y/n): " CONFIRM

if [ "$CONFIRM" != "y" ]; then
    echo "취소되었습니다."
    exit 1
fi

# Demo 디렉토리로 이동
cd /data/Demo

echo ""
echo "📝 Git 저장소 초기화 중..."

# Git 저장소 초기화
git init

# .gitignore 생성
cat > .gitignore << EOF
__pycache__/
*.pyc
*.pyo
.DS_Store
Thumbs.db
*.swp
*.swo
*~
EOF

echo "✅ .gitignore 파일 생성 완료"

# Git 사용자 정보 설정 (필요한 경우)
echo ""
read -p "Git 사용자 이름을 입력하세요: " GIT_NAME
read -p "Git 이메일을 입력하세요: " GIT_EMAIL

git config user.name "$GIT_NAME"
git config user.email "$GIT_EMAIL"

echo ""
echo "📦 파일 추가 중..."

# 모든 파일 추가
git add .

# 커밋
git commit -m "Initial commit: Add singing voice synthesis demo page"

echo "✅ 커밋 완료"

# 브랜치 이름을 main으로 변경
git branch -M main

# 원격 저장소 추가
git remote add origin "https://github.com/$GITHUB_USERNAME/$REPO_NAME.git"

echo ""
echo "📤 GitHub에 업로드 중..."
echo ""
echo "⚠️  GitHub 로그인 정보를 입력해야 할 수 있습니다."
echo ""

# Push
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "======================================"
    echo "✅ 업로드 완료!"
    echo "======================================"
    echo ""
    echo "다음 단계:"
    echo "1. https://github.com/$GITHUB_USERNAME/$REPO_NAME/settings/pages 접속"
    echo "2. 'Source' 섹션에서 'Deploy from a branch' 선택"
    echo "3. 'Branch' 드롭다운에서 'main' 선택"
    echo "4. 폴더는 '/ (root)' 선택"
    echo "5. 'Save' 버튼 클릭"
    echo ""
    echo "🌐 배포 완료 후 접속 URL:"
    echo "   https://$GITHUB_USERNAME.github.io/$REPO_NAME/Web_dir/"
    echo ""
    echo "⏱️  배포에는 1-2분 정도 소요됩니다."
    echo "======================================"
else
    echo ""
    echo "❌ 업로드 중 오류가 발생했습니다."
    echo ""
    echo "가능한 원인:"
    echo "1. GitHub 인증 실패 - Personal Access Token 필요"
    echo "2. 저장소가 존재하지 않음"
    echo "3. 네트워크 연결 문제"
    echo ""
    echo "해결 방법은 아래 '문제 해결' 섹션을 참고하세요."
fi

