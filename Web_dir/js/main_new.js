// 설정
const totalSamples = 30;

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
    console.log('모델 개수:', models.length);
    
    try {
        generateSamplesTable();
        document.getElementById('totalSamples').textContent = totalSamples;
        console.log('=== 테이블 생성 완료 ===');
    } catch (error) {
        console.error('❌ 테이블 생성 중 오류:', error);
    }
});

// 샘플 테이블 생성
function generateSamplesTable() {
    const tbody = document.getElementById('samplesTableBody');
    
    if (!tbody) {
        console.error('❌ tbody 요소를 찾을 수 없습니다!');
        return;
    }
    
    console.log('tbody 요소 발견, 행 생성 시작...');
    
    for (let i = 1; i <= totalSamples; i++) {
        try {
            const row = createSampleRow(i);
            tbody.appendChild(row);
            
            if (i === 1) {
                console.log(`첫 번째 행의 셀 개수: ${row.children.length}`);
            }
        } catch (error) {
            console.error(`❌ Sample ${i} 생성 중 오류:`, error);
        }
    }
    
    console.log(`총 ${tbody.children.length}개 행 생성 완료`);
}

// 샘플 행 생성
function createSampleRow(sampleNumber) {
    const tr = document.createElement('tr');
    
    // 1. 샘플 번호 셀
    const tdNumber = document.createElement('td');
    tdNumber.className = 'sample-number';
    tdNumber.textContent = `Sample ${sampleNumber}`;
    tr.appendChild(tdNumber);
    
    if (sampleNumber === 1) {
        console.log('=== Sample 1 생성 과정 ===');
        console.log('1. 샘플 번호 셀 추가됨, 현재 셀 개수:', tr.children.length);
    }
    
    // 2. Ground Truth
    const td1 = createAudioCell(models[0], sampleNumber);
    tr.appendChild(td1);
    if (sampleNumber === 1) console.log('2. GT 셀 추가됨, 현재 셀 개수:', tr.children.length);
    
    // 3. VISinger2
    const td2 = createAudioCell(models[1], sampleNumber);
    tr.appendChild(td2);
    if (sampleNumber === 1) console.log('3. VISinger2 셀 추가됨, 현재 셀 개수:', tr.children.length);
    
    // 4. VISinger2 NF
    const td3 = createAudioCell(models[2], sampleNumber);
    tr.appendChild(td3);
    if (sampleNumber === 1) console.log('4. VISinger2_NF 셀 추가됨, 현재 셀 개수:', tr.children.length);
    
    // 5. VISinger2 CFM
    const td4 = createAudioCell(models[3], sampleNumber);
    tr.appendChild(td4);
    if (sampleNumber === 1) console.log('5. VISinger2_CFM 셀 추가됨, 현재 셀 개수:', tr.children.length);
    
    return tr;
}

// 오디오 셀 생성
function createAudioCell(model, sampleNumber) {
    const td = document.createElement('td');
    td.className = 'audio-cell';
    
    const audio = document.createElement('audio');
    audio.controls = true;
    audio.preload = 'none';
    
    // 번호 포맷팅
    const paddedNum = String(sampleNumber).padStart(model.numDigits, '0');
    
    // 소스 생성
    const source = document.createElement('source');
    source.src = `../Wav_dir/${model.folder}/${model.prefix}${paddedNum}.wav`;
    source.type = 'audio/wav';
    
    if (sampleNumber === 1) {
        console.log(`   ${model.name}: ${source.src}`);
    }
    
    audio.appendChild(source);
    
    // 에러 처리
    audio.addEventListener('error', function() {
        if (sampleNumber <= 3) {
            console.error(`❌ 로드 실패 [Sample ${sampleNumber}]: ${source.src}`);
        }
        td.innerHTML = '<span style="color: #999; font-size: 0.9em;">파일 없음</span>';
    });
    
    // 성공 처리
    audio.addEventListener('loadedmetadata', function() {
        if (sampleNumber === 1) {
            console.log(`✅ 로드 성공: ${model.name}`);
        }
    });
    
    td.appendChild(audio);
    return td;
}

// 전체 오디오 일시 정지
document.addEventListener('play', function(e) {
    const audios = document.getElementsByTagName('audio');
    for (let audio of audios) {
        if (audio !== e.target) {
            audio.pause();
        }
    }
}, true);

