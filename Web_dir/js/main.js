// 설정
const totalSamples = 50;

// 모델 정보
const models = [
    { folder: '1.GT', name: 'Ground Truth', prefix: 'gt_', numDigits: 2 },
    { folder: '2.VISinger2_Base', name: 'VISinger2', prefix: 'dual_flow_mas_sample_', numDigits: 3 },
    { folder: '3.VISinger2_NF', name: 'VISinger2_NF', prefix: 'dual_flow_mas_sample_', numDigits: 3 },
    { folder: '4.VISinger2_CFM', name: 'VISinger2_CFM', prefix: 'fm_dual_flow_mas_sample_', numDigits: 3 }
];

// 페이지 로드 시 초기화
document.addEventListener('DOMContentLoaded', function() {
    console.log('=== 페이지 로드 시작 ===');
    console.log('총 샘플 수:', totalSamples);
    console.log('모델 정보:', models);
    
    generateSamplesTable();
    document.getElementById('totalSamples').textContent = totalSamples;
    
    console.log('=== 테이블 생성 완료 ===');
});

// 샘플 테이블 생성
function generateSamplesTable() {
    const tbody = document.getElementById('samplesTableBody');
    
    for (let i = 1; i <= totalSamples; i++) {
        const row = createSampleRow(i);
        tbody.appendChild(row);
    }
}

// 샘플 행 생성
function createSampleRow(sampleNumber) {
    const tr = document.createElement('tr');
    
    // 샘플 번호 셀
    const tdNumber = document.createElement('td');
    tdNumber.className = 'sample-number';
    tdNumber.textContent = `Sample ${sampleNumber}`;
    tr.appendChild(tdNumber);
    
    // 디버깅: 첫 번째 샘플의 경로 출력
    if (sampleNumber === 1) {
        console.log('=== Sample 1 경로 생성 ===');
    }
    
    // 각 모델의 오디오 플레이어 셀
    models.forEach(model => {
        const td = document.createElement('td');
        td.className = 'audio-cell';
        
        const audio = document.createElement('audio');
        audio.controls = true;
        audio.preload = 'none'; // 성능 최적화
        
        // 모델별 파일명 패턴에 맞게 번호 포맷팅
        const paddedNum = String(sampleNumber).padStart(model.numDigits, '0');
        
        const source = document.createElement('source');
        // 웹 서버를 /data/Demo에서 실행할 경우
        source.src = `/Wav_dir/${model.folder}/${model.prefix}${paddedNum}.wav`;
        source.type = 'audio/wav';
        
        // 디버깅: 첫 번째 샘플의 경로 출력
        if (sampleNumber === 1) {
            console.log(`${model.name}: ${source.src}`);
        }
        
        audio.appendChild(source);
        
        // 오디오 로드 에러 처리
        audio.addEventListener('error', function() {
            console.error(`❌ 로드 실패: ${source.src}`);
            td.innerHTML = '<span style="color: #999; font-size: 0.9em;">파일 없음</span>';
        });
        
        // 오디오 로드 성공 시
        audio.addEventListener('loadedmetadata', function() {
            if (sampleNumber === 1) {
                console.log(`✅ 로드 성공: ${source.src}`);
            }
        });
        
        td.appendChild(audio);
        tr.appendChild(td);
    });
    
    return tr;
}

// 전체 오디오 일시 정지 (선택사항)
document.addEventListener('play', function(e) {
    const audios = document.getElementsByTagName('audio');
    for (let audio of audios) {
        if (audio !== e.target) {
            audio.pause();
        }
    }
}, true);
