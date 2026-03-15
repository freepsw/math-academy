// ============================================================
// 03-pages.js  --  Dashboard & Unit pages for 깨봉수학 중1
// ============================================================

// ---------- 1. UNIT_DATA ----------
const UNIT_DATA = {
  1: {
    title: '소인수분해',
    emoji: '🌳',
    color: 'var(--color-unit1)',
    colorLight: 'var(--color-unit1-light)',
    why: '세상 모든 물질이 원자로 이루어지듯, 모든 자연수도 소수라는 "수의 원자"로 쪼갤 수 있습니다. 소인수분해는 그 쪼개는 방법입니다. 최대공약수·최소공배수, 분수 계산, 나아가 고등학교 인수분해의 뿌리입니다.',
    analogy: '소수(Prime)는 곱셈의 "알맹이"입니다. 12 = 2 × 2 × 3 — 더 이상 쪼갤 수 없는 소수들의 곱으로 표현한 것이 소인수분해입니다.',
    formulas: [
      { name: '소수(Prime)', eq: '약수가 1과 자기 자신뿐', desc: '2, 3, 5, 7, 11, 13 … (1은 소수 아님!)' },
      { name: '거듭제곱', eq: 'a × a × a = a³', desc: '같은 수를 여러 번 곱할 때 지수로 간단히' },
      { name: '소인수분해', eq: 'N = p₁ᵃ × p₂ᵇ × …', desc: '소수들만의 곱으로 나타내기 (작은 소수부터)' },
      { name: '약수의 개수', eq: '(a+1)(b+1)…', desc: 'p₁ᵃ × p₂ᵇ일 때 약수의 개수' },
    ],
    mistakes: [
      '1을 소수로 착각 → "소수는 약수가 정확히 2개"로 기억',
      '소인수분해 시 합성수가 남아있는데 멈추는 경우 → 모든 인수가 소수일 때까지 계속',
      '2⁴ × 3을 (4+1)(1+1)=10이 아니라 (4)(1)=4로 잘못 계산',
    ],
  },
  2: {
    title: '정수와 유리수',
    emoji: '🔢',
    color: 'var(--color-unit2)',
    colorLight: 'var(--color-unit2-light)',
    why: '온도 −10℃, 해저 −200m, 빚 −5만원… 현실에는 음수가 넘칩니다. 정수와 유리수를 이해하면 모든 방향의 크기를 수로 표현할 수 있습니다.',
    analogy: '수직선은 지구를 둘로 나누는 적도 같은 것입니다. 0을 기준으로 오른쪽(양수)은 가진 것, 왼쪽(음수)은 빚입니다. 절댓값은 적도(0)에서 얼마나 멀리 떨어져 있는지의 "거리"입니다.',
    formulas: [
      { name: '수의 체계', eq: '자연수 ⊂ 정수 ⊂ 유리수', desc: '자연수는 정수의 일부, 정수는 유리수의 일부' },
      { name: '절댓값', eq: '|a| = 수직선 위 0까지 거리', desc: '|-3| = 3, |+5| = 5 (항상 0 이상)' },
      { name: '덧셈·뺄셈', eq: '같은 부호 → 합, 다른 부호 → 차', desc: '+가 같으면 더하고 부호 그대로, 다르면 빼고 큰 쪽 부호' },
      { name: '곱셈·나눗셈', eq: '(+)(+)=+, (+)(-)=−, (−)(−)=+', desc: '같은 부호끼리 → 양수, 다른 부호끼리 → 음수' },
    ],
    mistakes: [
      '(−3)² = 9와 −3² = −9 혼동 → 괄호 유무 확인',
      '음수 뺄셈: (−2)−(−5) = (−2)+(+5) = +3에서 이중 부호 처리 오류',
      '0을 양수도 음수도 아닌 정수임을 잊음',
    ],
  },
  3: {
    title: '일차방정식',
    emoji: '⚖️',
    color: 'var(--color-unit3)',
    colorLight: 'var(--color-unit3-light)',
    why: '"어떤 수에 3을 더하면 10이다" → 매번 말로 쓰기 불편합니다. x + 3 = 10이라고 쓰면 간결합니다. 문자는 모르는 수를 표현하는 도구이고, 방정식은 그 수를 찾는 방법입니다.',
    analogy: '방정식은 저울입니다. 등호(=)는 저울이 균형 잡힌 상태. 양쪽에 같은 것을 더하거나 빼거나 곱해도 저울은 계속 균형을 유지합니다. 이게 등식의 성질입니다.',
    formulas: [
      { name: '항과 계수', eq: '3x + 5 → 항: 3x, 5', desc: '3은 계수, x는 문자, 5는 상수항' },
      { name: '동류항', eq: '3x + 2x = 5x', desc: '문자와 차수가 같은 항끼리만 계산 가능' },
      { name: '등식의 성질', eq: 'a=b → a±c = b±c', desc: '양변에 같은 수를 더/빼/곱/나눠도 등호 유지' },
      { name: '이항', eq: 'x+3=7 → x=7−3', desc: '한 쪽 항을 반대쪽으로 부호 바꿔서 이동' },
    ],
    mistakes: [
      '이항 시 부호 변환 오류: x + 3 = 7 → x = 7−3 (부호 반드시 바뀜)',
      '괄호 앞 음수 분배 오류: −(x−3) = −x+3 (마이너스 골고루 분배)',
      '검산 생략 → 검산은 모든 풀이의 마지막 단계',
    ],
  },
  4: {
    title: '좌표와 그래프',
    emoji: '🗺️',
    color: 'var(--color-unit4)',
    colorLight: 'var(--color-unit4-light)',
    why: '구글 지도에서 위치를 (위도, 경도)로 표현하듯, 수학에서도 평면 위의 점을 (x, y)로 나타냅니다. 그래프는 두 양의 관계를 한눈에 볼 수 있게 해주는 "수학의 지도"입니다.',
    analogy: '정비례 y = ax는 "1km 달릴 때마다 칼로리 a가 소모된다"는 규칙입니다. 원점을 지나는 직선 그래프가 됩니다. 반비례 y = a/x는 "같은 일을 빠르게 하면 시간이 줄어든다"는 규칙입니다.',
    formulas: [
      { name: '순서쌍·좌표', eq: '점 P(a, b)', desc: 'x좌표 a, y좌표 b. 순서 바꾸면 다른 점!' },
      { name: '사분면', eq: '1사: (+,+) 2사: (−,+)', desc: '3사: (−,−) 4사: (+,−). 축 위의 점은 어느 사분면도 아님' },
      { name: '정비례', eq: 'y = ax (a≠0)', desc: '원점을 지나는 직선. a>0 우상향, a<0 우하향' },
      { name: '반비례', eq: 'y = a/x (a≠0)', desc: '쌍곡선. a>0 1·3사분면, a<0 2·4사분면' },
    ],
    mistakes: [
      '순서쌍 x, y 순서 바꾸기 → "(x 먼저, y 나중)" 원칙 반복 암기',
      '축 위의 점을 사분면에 포함 → 축 위의 점은 사분면 없음',
      '정비례·반비례 그래프 방향 혼동 → y=ax는 직선, y=a/x는 쌍곡선',
    ],
  },
};

// ---------- 2. QUOTES ----------
const QUOTES = [
  '"수학은 계산이 아니라 이미지로 이해하는 것입니다." — 깨봉',
  '"핵심을 꿰뚫어라, 꿰뚫으면 쉬워진다." — 깨봉',
  '"쉬운 게 옳은 것이다." — 깨봉',
  '"AI 시대, 계산은 기계가 한다. 우리는 원리를 이해한다." — 깨봉',
];

// ---------- Helper: count solved per unit ----------
function _unitSolved(unitNum) {
  const prefix = `u${unitNum}`;
  let count = 0;
  for (let i = 1; i <= 4; i++) {
    if (state.solved.has(`${prefix}p${i}`)) count++;
  }
  return count;
}

// ---------- 3. renderHome() ----------
function renderHome() {
  const totalSolved = state.solved.size;
  const totalProblems = 16;
  const pct = Math.round((totalSolved / totalProblems) * 100);
  const quote = QUOTES[Math.floor(Math.random() * QUOTES.length)];

  const unitCards = [1, 2, 3, 4].map(n => {
    const u = UNIT_DATA[n];
    const locked = !state.unlockedUnits[n - 1];
    const solved = _unitSolved(n);
    const done = solved === 4;
    const statusLabel = done ? '완료' : (solved > 0 ? '진행 중' : '대기');
    const statusClass = done ? 'status-done' : (solved > 0 ? 'status-progress' : 'status-wait');

    return `
      <div class="unit-card ${locked ? 'unit-locked' : ''}" style="--unit-color:${u.color};--unit-color-light:${u.colorLight}"
           onclick="${locked ? `showToast('이전 단원을 먼저 완료하세요!')` : `navigate('unit${n}')`}">
        <div class="unit-card-header">
          <span class="unit-emoji">${u.emoji}</span>
          <span class="unit-badge ${statusClass}">${statusLabel}</span>
        </div>
        <div class="unit-card-num">단원 ${n}</div>
        <div class="unit-card-title">${u.title}</div>
        <div class="unit-card-progress">
          <div class="mini-progress-bar">
            <div class="mini-progress-fill" style="width:${(solved / 4) * 100}%;background:${u.color}"></div>
          </div>
          <span class="unit-card-fraction">${solved}/4</span>
        </div>
        ${locked ? '<div class="lock-overlay"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></div>' : ''}
      </div>`;
  }).join('');

  let motivText;
  if (pct === 0) motivText = '첫 문제를 풀어볼까요?';
  else if (pct < 50) motivText = '좋은 출발이에요! 계속 가봅시다.';
  else if (pct < 100) motivText = '절반 넘었어요! 거의 다 왔습니다.';
  else motivText = '모든 문제를 마스터했어요!';

  document.getElementById('page-home').innerHTML = `
    <section class="welcome-section">
      <h2 class="welcome-title">반가워요, 세범!</h2>
      <p class="welcome-sub">수학의 본질을 꿰뚫어 볼까요?</p>
    </section>

    <section class="progress-card">
      <div class="progress-card-header">
        <span class="progress-label">전체 진도</span>
        <span class="progress-pct">${pct}%</span>
      </div>
      <div class="progress-bar-track">
        <div class="progress-bar-fill" id="progressBar" style="width:${pct}%"></div>
      </div>
      <p class="progress-text" id="progressText">${totalSolved} / ${totalProblems} 문제 완료</p>
      <p class="progress-motiv">${motivText}</p>
    </section>

    <section class="unit-section">
      <div class="section-header">
        <h3 class="section-title">단원별 학습 현황</h3>
      </div>
      <div class="unit-grid">
        ${unitCards}
      </div>
    </section>

    <section class="quick-actions">
      <div class="quick-card" onclick="navigate('notes')">
        <div class="quick-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
          </svg>
        </div>
        <div class="quick-label">오답 노트</div>
        <div class="quick-count">${state.wrongNotes.length}개</div>
      </div>
      <div class="quick-card" onclick="showModal('<div class=\\'philosophy-modal\\'><h3>깨봉의 철학</h3><p>수학은 암기가 아니라 <strong>이해</strong>입니다.</p><p>공식을 외우기 전에, 왜 그 공식이 성립하는지 그림으로 느껴보세요.</p><p>핵심을 꿰뚫으면 100개의 문제가 1개로 보입니다.</p><button class=\\'btn btn-primary\\' onclick=\\'closeModal()\\'>닫기</button></div>')">
        <div class="quick-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>
          </svg>
        </div>
        <div class="quick-label">깨봉 철학</div>
        <div class="quick-count">읽기</div>
      </div>
    </section>

    <section class="quote-banner">
      <p class="quote-text">${quote}</p>
    </section>
  `;
}

// ---------- 4. renderUnit(n) ----------
function renderUnit(n) {
  const u = UNIT_DATA[n];
  if (!u) return;
  const solved = _unitSolved(n);
  const pct = Math.round((solved / 4) * 100);

  const formulaCards = u.formulas.map(f => `
    <div class="formula-card" style="border-left:4px solid ${u.color}">
      <div class="formula-name">${f.name}</div>
      <div class="formula-eq">${f.eq}</div>
      <div class="formula-desc">${f.desc}</div>
    </div>
  `).join('');

  const mistakeItems = u.mistakes.map(m => `<li>${m}</li>`).join('');

  document.getElementById(`page-unit${n}`).innerHTML = `
    <div class="unit-progress-section" style="--unit-color:${u.color}">
      <div class="unit-progress-header">
        <span>${u.emoji} ${u.title}</span>
        <span class="unit-progress-frac">${solved}/4 문제</span>
      </div>
      <div class="progress-bar-track">
        <div class="progress-bar-fill" style="width:${pct}%;background:${u.color}"></div>
      </div>
    </div>

    <div class="concept-section">
      <div class="concept-box concept-why" style="border-color:${u.color}">
        <h4 class="concept-box-title">왜 배울까?</h4>
        <p>${u.why}</p>
      </div>

      <div class="concept-box concept-analogy" style="border-color:${u.color}">
        <h4 class="concept-box-title">쉽게 이해하기</h4>
        <p>${u.analogy}</p>
      </div>
    </div>

    <div class="formula-section">
      <h4 class="section-subtitle">핵심 공식</h4>
      <div class="formula-grid">
        ${formulaCards}
      </div>
    </div>

    <div class="mistakes-section">
      <h4 class="section-subtitle warning-title">자주 하는 실수</h4>
      <ul class="mistakes-list">
        ${mistakeItems}
      </ul>
    </div>

    <div class="demo-section">
      <h4 class="section-subtitle">체험하기</h4>
      <div id="demo-unit-${n}"></div>
    </div>

    <div class="problems-section">
      <h4 class="section-subtitle">연습 문제</h4>
      <div id="probs-unit-${n}"></div>
    </div>
  `;

  initDemos(n);
  renderProblems(n);
}
