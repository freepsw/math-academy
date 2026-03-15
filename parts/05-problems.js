// ============================================================
// 05-problems.js  --  Problems, Notes, Resources, Settings
// ============================================================

// ---------- 1. PROBLEMS Data ----------
const PROBLEMS = {
  1: [
    {id:'u1p1',level:'easy',q:'다음 중 소수(Prime Number)는?',choices:['1','4','7','9'],ans:2,hint:'약수가 1과 자기 자신뿐인 수를 소수라 합니다. 1은 소수가 아닙니다!',explain:'7의 약수는 1과 7뿐 → 소수! 1은 약수가 1개뿐 → 소수 아님. 4=2×2, 9=3×3 → 합성수'},
    {id:'u1p2',level:'easy',q:'48을 소인수분해한 결과는?',choices:['2² × 3 × 4','2⁴ × 3','2³ × 6','4 × 12'],ans:1,hint:'48 ÷ 2 = 24 ÷ 2 = 12 ÷ 2 = 6 ÷ 2 = 3. 2가 몇 번 나왔나요?',explain:'48 = 2×24 = 2×2×12 = 2×2×2×6 = 2×2×2×2×3 = 2⁴×3'},
    {id:'u1p3',level:'medium',q:'2³ × 3² 의 약수의 개수는?',choices:['6개','8개','10개','12개'],ans:3,hint:'약수의 개수 = (지수+1) × (지수+1)을 모두 곱합니다.',explain:'2³×3² → (3+1)×(2+1) = 4×3 = 12개'},
    {id:'u1p4',level:'hard',q:'두 수 A = 2² × 3 × 7, B = 2 × 3² × 5 의 최대공약수는?',choices:['2×3','2×3×7','2²×3','2×3×5'],ans:0,hint:'최대공약수는 공통 소인수 중 지수가 작은 것을 선택합니다.',explain:'공통 소인수: 2(지수 1), 3(지수 1) → GCD = 2¹×3¹ = 6'},
  ],
  2: [
    {id:'u2p1',level:'easy',q:'|−8| + |+3| 의 값은?',choices:['5','11','−5','−11'],ans:1,hint:'절댓값은 수직선에서 0까지의 거리입니다. 항상 0 이상이에요.',explain:'|−8|=8, |+3|=3 → 8+3=11'},
    {id:'u2p2',level:'easy',q:'(−5) + (−3) = ?',choices:['2','−2','8','−8'],ans:3,hint:'같은 부호(−)끼리 더하면: 절댓값을 더하고 부호는 (−)를 유지합니다.',explain:'(−5)+(−3): 둘 다 음수 → 절댓값 합 5+3=8, 부호 (−) → −8'},
    {id:'u2p3',level:'medium',q:'(−3) × (−4) ÷ (−2) = ?',choices:['6','−6','12','−12'],ans:1,hint:'음수 × 음수 = 양수. 양수 ÷ 음수 = 음수.',explain:'(−3)×(−4)=+12 (음×음=양) → 12÷(−2)=−6 (양÷음=음)'},
    {id:'u2p4',level:'hard',q:'다음 수를 작은 것부터 순서대로 나열할 때 세 번째 수는?\n−3, +1, −0.5, +2, −4',choices:['−3','−0.5','+1','+2'],ans:1,hint:'수직선에서 왼쪽이 더 작습니다. 음수 중에서도 절댓값이 큰 것이 더 작아요.',explain:'−4 < −3 < −0.5 < +1 < +2 → 3번째는 −0.5'},
  ],
  3: [
    {id:'u3p1',level:'easy',q:'다음 중 일차방정식인 것은?',choices:['x² + 2 = 0','2x + 3 = 7','x + y = 5','x = x'],ans:1,hint:'일차방정식: 미지수가 1개이고 차수가 1인 방정식. x²는 이차!',explain:'2x+3=7: 미지수 x 한 개, 최고차수 1 → 일차방정식'},
    {id:'u3p2',level:'easy',q:'방정식 5x − 3 = 12 를 풀면?',choices:['x=1','x=2','x=3','x=5'],ans:2,hint:'이항: 상수항을 오른쪽으로 옮겨 5x = 15. 그 다음 양변을 5로 나누세요.',explain:'5x−3=12 → 5x=12+3=15 → x=15÷5=3'},
    {id:'u3p3',level:'medium',q:'3(x − 2) = x + 4 의 해는?',choices:['x=3','x=4','x=5','x=6'],ans:2,hint:'먼저 괄호를 풀어 분배법칙을 적용하세요: 3x−6 = x+4',explain:'3x−6=x+4 → 3x−x=4+6 → 2x=10 → x=5'},
    {id:'u3p4',level:'hard',q:'어떤 수의 3배에 5를 더하면 그 수의 2배보다 8이 크다. 어떤 수는?',choices:['1','2','3','4'],ans:2,hint:'어떤 수를 x라 하면: 3x+5 = 2x+8',explain:'3x+5=2x+8 → 3x−2x=8−5 → x=3'},
  ],
  4: [
    {id:'u4p1',level:'easy',q:'점 (−3, 2)는 몇 사분면 위의 점인가?',choices:['제1사분면','제2사분면','제3사분면','제4사분면'],ans:1,hint:'x좌표가 음수, y좌표가 양수이면 어느 사분면일까요?',explain:'x<0, y>0 → 제2사분면 (왼쪽 위)'},
    {id:'u4p2',level:'easy',q:'y = 3x 의 그래프가 지나는 점은?',choices:['(1, 1)','(2, 5)','(3, 9)','(4, 10)'],ans:2,hint:'x 값을 식에 대입해 y 값을 계산해보세요.',explain:'x=3 대입: y=3×3=9 → 점 (3,9)를 지남'},
    {id:'u4p3',level:'medium',q:'반비례 관계 y = 12/x 에서 x=3일 때 y의 값은?',choices:['2','3','4','6'],ans:2,hint:'x 값을 분수 식에 대입하면 됩니다.',explain:'y=12/3=4'},
    {id:'u4p4',level:'hard',q:'정비례 관계 y=ax에서 x=2일 때 y=−6이다. a의 값은?',choices:['−3','−2','3','12'],ans:0,hint:'y=ax에 x=2, y=−6을 대입하여 a를 구하세요.',explain:'−6=a×2 → a=−6÷2=−3'},
  ],
};

// ---------- 2. YT_VIDEOS Data ----------
const YT_VIDEOS = [
  { unit: 1, unitLabel: '소인수분해', title: '[깨봉수학] 소인수분해 — 3강: 소인수분해는 어떻게 하는가?', channel: '인공지능수학 깨봉', desc: '소인수를 "수의 원자"로 비유하며 직관적으로 설명', url: 'https://www.youtube.com/watch?v=NR6r_BBQhvg', thumb: 'https://img.youtube.com/vi/NR6r_BBQhvg/mqdefault.jpg' },
  { unit: 2, unitLabel: '정수와 유리수', title: '[깨봉수학] 분수의 탄생부터 크기 비교까지 한방에!', channel: '인공지능수학 깨봉', desc: '분수가 왜 탄생했는지부터 시작하는 깨봉식 유리수 개념 강의', url: 'https://www.youtube.com/watch?v=8XOxsCVB3aI', thumb: 'https://img.youtube.com/vi/8XOxsCVB3aI/mqdefault.jpg' },
  { unit: 0, unitLabel: '전체', title: '[깨봉수학 소개] 인공지능수학 깨봉을 소개합니다', channel: '인공지능수학 깨봉', desc: '"핵심을 꿰뚫어라" — 깨봉수학 철학 소개', url: 'https://www.youtube.com/watch?v=g5prY3u6SI8', thumb: 'https://img.youtube.com/vi/g5prY3u6SI8/mqdefault.jpg' },
  { unit: 1, unitLabel: '소인수분해', title: '소인수분해 빠르게 정리 (중1-1 첫 단원)', channel: '카리수샘', desc: '소인수분해 용어와 방법을 빠르게 정리', url: 'https://www.youtube.com/watch?v=thSlZQit42c', thumb: 'https://img.youtube.com/vi/thSlZQit42c/mqdefault.jpg' },
  { unit: 3, unitLabel: '문자·방정식', title: '[중1-1 수학] 문자와 식 — 일차식의 계산', channel: '쉬운수학일산', desc: '문자와 식의 기초를 완성하는 강의', url: 'https://www.youtube.com/watch?v=c6c2Qwxjetg', thumb: 'https://img.youtube.com/vi/c6c2Qwxjetg/mqdefault.jpg' },
  { unit: 4, unitLabel: '좌표·그래프', title: '[중1] 좌표평면과 그래프 — 정비례와 반비례', channel: '수학 전문 강의', desc: '정비례와 반비례 그래프 개념을 시각적으로 이해', url: 'https://www.youtube.com/watch?v=uInNTNFbRUg', thumb: 'https://img.youtube.com/vi/uInNTNFbRUg/mqdefault.jpg' },
];

// ---------- 3. BOOKS Data ----------
const BOOKS = [
  { step: 'STEP 1', name: '수매씽 개념연산', publisher: '동아출판', desc: '도식형 개념 + 연산 반복', level: '기초 입문' },
  { step: 'STEP 2', name: '풍산자 반복수학', publisher: '지학사', desc: '유사 문제 반복 훈련', level: '기초 다지기' },
  { step: 'STEP 2', name: '개념원리', publisher: '이룸이앤비', desc: '개념 설명 충실', level: '중간 수준' },
  { step: 'STEP 3', name: '쎈수학', publisher: '좋은책신사고', desc: 'A·B단계 내신 대비', level: '표준~심화' },
  { step: 'STEP 3', name: 'RPM', publisher: '이룸이앤비', desc: '유형별 심화 문제', level: '심화 학생' },
];

// ---------- 4. Unit Colors ----------
const unitColors = {1:'#2563eb', 2:'#7c3aed', 3:'#dc2626', 4:'#059669'};

// ---------- 5. renderProblems(unit) ----------
function renderProblems(unit) {
  const container = document.getElementById(`probs-unit-${unit}`);
  if (!container) return;
  const probs = PROBLEMS[unit];
  if (!probs) return;
  const color = unitColors[unit];

  container.innerHTML = probs.map((p, idx) => {
    const solved = state.solved.has(p.id);
    const levelLabel = {easy:'기본',medium:'보통',hard:'심화'}[p.level] || p.level;
    const levelClass = `prob-level-${p.level}`;
    return `
    <div class="prob-card" id="card-${p.id}" style="border-left:4px solid ${color}">
      <div class="prob-header">
        <span class="prob-number">Q${idx+1}</span>
        <span class="prob-badge ${levelClass}">${levelLabel}</span>
        ${solved ? '<span class="prob-badge" style="background:#22c55e;color:#fff">완료</span>' : ''}
      </div>
      <p class="prob-question">${p.q.replace(/\n/g,'<br>')}</p>
      <div class="prob-choices" id="choices-${p.id}">
        ${p.choices.map((c, ci) => `
          <button class="prob-choice ${solved ? 'disabled' : ''}"
                  id="choice-${p.id}-${ci}"
                  onclick="checkAnswer('${p.id}',${ci},${p.ans},'exp-${p.id}')"
                  ${solved ? 'disabled' : ''}>
            <span class="choice-label">${['A','B','C','D'][ci]}</span>
            <span class="choice-text">${c}</span>
          </button>
        `).join('')}
      </div>
      <button class="hint-toggle" onclick="toggleHint('${p.id}')">힌트 보기</button>
      <div class="hint-box" id="hint-${p.id}" style="display:none">
        <strong>힌트:</strong> ${p.hint}
      </div>
      <div class="prob-feedback" id="feedback-${p.id}"></div>
      <div class="prob-explain" id="exp-${p.id}" style="display:none">
        <strong>풀이:</strong> ${p.explain}
      </div>
    </div>`;
  }).join('');
}

// ---------- 6. checkAnswer(id, chosen, correct, expId) ----------
function checkAnswer(id, chosen, correct, expId) {
  if (state.solved.has(id)) return;

  const choices = document.querySelectorAll(`#choices-${id} .prob-choice`);
  choices.forEach((btn, i) => {
    btn.disabled = true;
    btn.classList.add('disabled');
    if (i === correct) btn.classList.add('correct');
    if (i === chosen && chosen !== correct) btn.classList.add('wrong');
  });

  const feedback = document.getElementById(`feedback-${id}`);
  const expEl = document.getElementById(expId);

  if (chosen === correct) {
    feedback.innerHTML = '<span style="color:#22c55e;font-weight:700">&#10003; 정답입니다! 잘했어요!</span>';
    state.solved.add(id);
    updateProgress();
    showToast('정답! 대단해요!');
  } else {
    feedback.innerHTML = '<span style="color:#ef4444;font-weight:700">&#10007; 틀렸어요. 풀이를 확인해보세요.</span>';
    // Find problem data for wrong note
    for (const unit in PROBLEMS) {
      const prob = PROBLEMS[unit].find(p => p.id === id);
      if (prob) {
        state.wrongNotes.push({
          id: prob.id,
          unit: parseInt(unit),
          q: prob.q,
          chosen: prob.choices[chosen],
          correct: prob.choices[correct],
          choiceTexts: prob.choices,
          explain: prob.explain,
        });
        break;
      }
    }
  }

  if (expEl) expEl.style.display = 'block';
  unlockCheck();
}

// ---------- 7. toggleHint(id) ----------
function toggleHint(id) {
  const hint = document.getElementById(`hint-${id}`);
  if (!hint) return;
  const visible = hint.style.display !== 'none';
  hint.style.display = visible ? 'none' : 'block';
  const btn = hint.previousElementSibling;
  if (btn) btn.textContent = visible ? '힌트 보기' : '힌트 숨기기';
}

// ---------- 8. renderNotes() ----------
function renderNotes() {
  const container = document.getElementById('page-notes');
  if (!container) return;

  if (state.wrongNotes.length === 0) {
    container.innerHTML = `
      <div style="text-align:center;padding:3rem 1rem">
        <div style="font-size:3rem;margin-bottom:1rem">&#9733;</div>
        <h2 style="margin-bottom:0.5rem">아직 틀린 문제가 없어요!</h2>
        <p style="color:var(--text-muted)">대단해요! 계속 이렇게 잘 해봐요.</p>
      </div>`;
    return;
  }

  const unitNames = {1:'소인수분해',2:'정수와 유리수',3:'문자와 식',4:'좌표와 그래프'};

  container.innerHTML = `
    <div style="padding:1rem">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem">
        <h3>틀린 문제 ${state.wrongNotes.length}개</h3>
        <button class="btn-danger" onclick="clearAllNotes()">전체 삭제</button>
      </div>
      ${state.wrongNotes.map((note, idx) => `
        <div class="note-card" style="border-left:4px solid ${unitColors[note.unit] || '#888'}">
          <div class="note-unit">${unitNames[note.unit] || '단원 '+note.unit}</div>
          <p class="note-question">${note.q.replace(/\n/g,'<br>')}</p>
          <div class="note-detail">
            <span style="color:#ef4444">내 답: ${note.chosen}</span>
            <span style="color:#22c55e">정답: ${note.correct}</span>
          </div>
          <p class="note-explain">${note.explain}</p>
          <div class="note-actions">
            <button class="btn-small btn-primary" onclick="navigate('unit${note.unit}')">다시 풀기</button>
            <button class="btn-small btn-outline" onclick="removeNote(${idx})">삭제</button>
          </div>
        </div>
      `).join('')}
    </div>`;
}

function removeNote(idx) {
  state.wrongNotes.splice(idx, 1);
  renderNotes();
  showToast('오답이 삭제되었습니다.');
}

function clearAllNotes() {
  showModal(`
    <h3 style="margin-bottom:1rem">전체 삭제</h3>
    <p>모든 오답 기록을 삭제할까요?</p>
    <div style="display:flex;gap:0.5rem;margin-top:1.5rem;justify-content:flex-end">
      <button class="btn-small btn-outline" onclick="closeModal()">취소</button>
      <button class="btn-small btn-danger" onclick="state.wrongNotes=[];renderNotes();closeModal();showToast('오답노트를 비웠습니다.')">삭제</button>
    </div>
  `);
}

// ---------- 9. renderResources() ----------
function renderResources() {
  const container = document.getElementById('page-resources');
  if (!container) return;

  const videoCards = YT_VIDEOS.map(v => `
    <a class="yt-card" href="${v.url}" target="_blank" rel="noopener">
      <img class="yt-thumb" src="${v.thumb}" alt="${v.title}" loading="lazy">
      <div class="yt-info">
        <span class="yt-unit-badge" style="background:${unitColors[v.unit] || '#64748b'}">${v.unitLabel}</span>
        <h4 class="yt-title">${v.title}</h4>
        <p class="yt-channel">${v.channel}</p>
        <p class="yt-desc">${v.desc}</p>
      </div>
    </a>
  `).join('');

  const bookCards = BOOKS.map(b => `
    <div class="book-card">
      <span class="book-step">${b.step}</span>
      <h4 class="book-name">${b.name}</h4>
      <p class="book-publisher">${b.publisher}</p>
      <p class="book-desc">${b.desc}</p>
      <span class="book-level">${b.level}</span>
    </div>
  `).join('');

  const roadmapRows = [
    ['1~2주','소인수분해','수매씽 개념연산','깨봉 소인수분해 강의'],
    ['3~4주','정수와 유리수','풍산자 반복수학','깨봉 유리수 강의'],
    ['5~6주','복습 + 중간점검','개념원리 1~2단원','오답노트 복습'],
    ['7~8주','문자와 식','개념원리 3단원','쉬운수학일산 강의'],
    ['9~10주','좌표와 그래프','쎈수학 A단계','정비례·반비례 강의'],
    ['11~12주','종합 복습','RPM 유형 훈련','전 단원 오답 정리'],
  ];

  container.innerHTML = `
    <div style="padding:1rem">
      <!-- YouTube Videos -->
      <section class="resource-section">
        <h3 class="section-title">추천 영상</h3>
        <div class="yt-grid">${videoCards}</div>
      </section>

      <!-- Books -->
      <section class="resource-section">
        <h3 class="section-title">추천 교재</h3>
        <div class="book-grid">${bookCards}</div>
      </section>

      <!-- 12-Week Roadmap -->
      <section class="resource-section">
        <h3 class="section-title">12주 학습 로드맵</h3>
        <div class="roadmap-table-wrap">
          <table class="roadmap-table">
            <thead>
              <tr><th>기간</th><th>단원</th><th>교재</th><th>영상</th></tr>
            </thead>
            <tbody>
              ${roadmapRows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <!-- Daily Routine -->
      <section class="resource-section">
        <h3 class="section-title">하루 40분 루틴</h3>
        <div class="routine-card">
          <div class="routine-step">
            <span class="routine-num">1</span>
            <div>
              <strong>개념 이해</strong>
              <span class="routine-time">10분</span>
              <p>교재로 개념 읽기 + 예제 따라 풀기</p>
            </div>
          </div>
          <div class="routine-step">
            <span class="routine-num">2</span>
            <div>
              <strong>영상 시청</strong>
              <span class="routine-time">10분</span>
              <p>추천 영상으로 개념 시각화</p>
            </div>
          </div>
          <div class="routine-step">
            <span class="routine-num">3</span>
            <div>
              <strong>문제 풀기</strong>
              <span class="routine-time">15분</span>
              <p>이 앱에서 문제 풀기 + 교재 연습</p>
            </div>
          </div>
          <div class="routine-step">
            <span class="routine-num">4</span>
            <div>
              <strong>오답 복습</strong>
              <span class="routine-time">5분</span>
              <p>오답노트 확인 + 틀린 유형 다시 풀기</p>
            </div>
          </div>
        </div>
      </section>
    </div>`;
}

// ---------- 10. renderSettings() ----------
function renderSettings() {
  const container = document.getElementById('page-settings');
  if (!container) return;

  const isDark = (document.documentElement.getAttribute('data-theme') || 'light') === 'dark';
  const currentSize = document.documentElement.style.fontSize || '16px';
  const sizeMap = {'14px':'small','16px':'medium','18px':'large'};
  const activeSize = sizeMap[currentSize] || 'medium';

  container.innerHTML = `
    <div style="padding:1rem">
      <!-- Dark Mode -->
      <div class="setting-card">
        <div class="setting-row">
          <div>
            <strong>다크 모드</strong>
            <p class="setting-desc">어두운 테마로 전환합니다</p>
          </div>
          <label class="toggle-switch">
            <input type="checkbox" id="darkToggle" ${isDark ? 'checked' : ''} onchange="toggleTheme()">
            <span class="toggle-slider"></span>
          </label>
        </div>
      </div>

      <!-- Font Size -->
      <div class="setting-card">
        <strong>글꼴 크기</strong>
        <p class="setting-desc">앱 전체 글자 크기를 조절합니다</p>
        <div class="font-size-group" style="margin-top:0.75rem">
          <button class="font-size-btn ${activeSize==='small'?'active':''}" onclick="setFontSize('14px')">작게</button>
          <button class="font-size-btn ${activeSize==='medium'?'active':''}" onclick="setFontSize('16px')">보통</button>
          <button class="font-size-btn ${activeSize==='large'?'active':''}" onclick="setFontSize('18px')">크게</button>
        </div>
      </div>

      <!-- Reset Progress -->
      <div class="setting-card">
        <div class="setting-row">
          <div>
            <strong>학습 초기화</strong>
            <p class="setting-desc">모든 풀이 기록과 오답노트를 초기화합니다</p>
          </div>
          <button class="btn-danger" onclick="confirmReset()">초기화</button>
        </div>
      </div>

      <!-- App Info -->
      <div class="setting-card">
        <strong>앱 정보</strong>
        <div style="margin-top:0.5rem;color:var(--text-muted);font-size:0.875rem">
          <p>깨봉수학 중1 — 박세범 전용 학습 앱</p>
          <p>버전 1.0.0</p>
          <p style="margin-top:0.5rem">중학교 1학년 1학기 수학을 단원별로<br>개념 학습, 문제 풀이, 오답 관리까지<br>한 곳에서 할 수 있는 학습 도우미입니다.</p>
        </div>
      </div>
    </div>`;
}

function setFontSize(size) {
  document.documentElement.style.fontSize = size;
  renderSettings();
  showToast('글꼴 크기가 변경되었습니다.');
}

function confirmReset() {
  showModal(`
    <h3 style="margin-bottom:1rem">학습 초기화</h3>
    <p>모든 풀이 기록과 오답노트가 삭제됩니다.<br>정말 초기화할까요?</p>
    <div style="display:flex;gap:0.5rem;margin-top:1.5rem;justify-content:flex-end">
      <button class="btn-small btn-outline" onclick="closeModal()">취소</button>
      <button class="btn-small btn-danger" onclick="resetProgress()">초기화</button>
    </div>
  `);
}

function resetProgress() {
  state.solved.clear();
  state.wrongNotes = [];
  state.unlockedUnits = [true, false, false, false];
  closeModal();
  updateProgress();
  showToast('학습 기록이 초기화되었습니다.');
  navigate('home');
}
