# 가창 음성 합성 데모 페이지

VISinger2 계열 모델의 생성 음성을 Ground Truth와 비교하여 청취할 수 있는 데모 페이지입니다.

## 📁 디렉토리 구조

```
/data/Demo/
├── Wav_dir/                    # 음성 파일 디렉토리
│   ├── 1.GT/                   # Ground Truth (원본 음성)
│   ├── 2.VISinger2_Base/       # VISinger2 기본 모델
│   ├── 3.VISinger2_NF/         # VISinger2 NF 모델
│   └── 4.VISinger2_CFM/        # VISinger2 CFM 모델
└── Web_dir/                    # 웹 페이지 디렉토리
    ├── index.html              # 메인 페이지
    ├── css/
    │   └── style.css           # 스타일 시트
    ├── js/
    │   └── main.js             # JavaScript
    ├── README.md               # 이 파일
    └── start_server.sh         # 웹 서버 시작 스크립트
```

## 🚀 실행 방법

### 방법 1: 간편 스크립트 (추천)

```bash
cd /data/Demo
./start_server.sh
```

### 방법 2: Python 웹 서버 (직접 실행)

```bash
cd /data/Demo
python3 -m http.server 8000
```

### 방법 3: Node.js

```bash
cd /data/Demo
npx http-server -p 8000
```

**중요**: 웹 서버는 반드시 `/data/Demo` 디렉토리에서 실행해야 합니다!

실행 후 브라우저에서 **http://localhost:8000/Web_dir/** 접속

## ✨ 주요 기능

### 테이블 형식 음성 비교
- 50개 샘플을 테이블 형태로 깔끔하게 정리
- 각 행에 Ground Truth와 3가지 모델의 생성 음성 배치
- 한눈에 모든 모델의 결과를 비교 가능

### 음성 플레이어
- HTML5 오디오 플레이어로 브라우저에서 바로 재생
- 하나의 음성 재생 시 다른 음성 자동 정지
- 고품질 WAV 파일 지원

### 반응형 디자인
- 다양한 화면 크기에 최적화
- 모바일, 태블릿, 데스크톱 모두 지원
- 가로 스크롤로 테이블 전체 확인 가능

## 📊 평가 방법

이 데모 페이지는 음성을 듣기 위한 용도로만 사용됩니다.
평가는 다음과 같이 진행하세요:

1. 웹 페이지에서 각 샘플의 음성을 듣습니다
2. 별도로 준비된 엑셀 파일에 평가 점수를 기록합니다
3. Ground Truth와 각 모델의 음성을 비교하여 평가합니다

## 🎯 모델 설명

- **Ground Truth**: 원본 녹음 음성
- **VISinger2**: VISinger2 기본 모델
- **VISinger2 NF**: VISinger2 Normalizing Flow 버전
- **VISinger2 CFM**: VISinger2 Conditional Flow Matching 버전

## 🛑 서버 종료

터미널에서 **Ctrl + C** 입력

## 📝 참고

- 총 50개의 샘플 제공
- 각 샘플은 gt_01.wav ~ gt_50.wav 형식으로 저장
- 헤드폰이나 고품질 스피커 사용 권장
