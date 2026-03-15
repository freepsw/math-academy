// ══════════════════════════════════════════════════════════════
// unit1-checkpoints.js — 1단원: 소인수분해 (체크포인트 및 훅)
// ══════════════════════════════════════════════════════════════

// ══════════════════════════════════════════════════════════════
// 중간 체크포인트 시스템
// ══════════════════════════════════════════════════════════════
const CHECKPOINTS = [
  { afterConcept: 'c1_1', type: 'true-false',
    q: '✅ 체크! "1은 소수이다." 맞을까?', answer: false,
    options: ['⭕ 맞다', '❌ 틀리다'],
    right: '정답! 1은 약수가 1개뿐이라 소수가 아니야. 소수는 약수가 딱 2개!',
    wrong: '1의 약수는 {1}뿐이야. 소수는 약수가 딱 2개인 수! 그래서 1은 소수가 아니야.' },
  { afterConcept: 'c1_2', type: 'fill-in',
    q: '✅ 체크! 18 = 2 × ___', answer: '3²',
    acceptedAnswers: ['3²','3^2','9','3의제곱','3의 제곱'],
    right: '정확해! 18 = 2 × 3²  (18 ÷ 2 = 9, 그리고 9 = 3²)',
    wrong: '18 ÷ 2 = 9, 그리고 9 = 3²이니까 18 = 2 × 3²야!' },
  { afterConcept: 'c1_3', type: 'mcq',
    q: '✅ 체크! 12 = 2² × 3 의 약수는 몇 개?',
    choices: ['4개','6개','8개'], answer: 1,
    right: '맞아! (2+1)(1+1) = 3 × 2 = 6개!',
    wrong: '(지수+1)을 곱해봐: (2+1)(1+1) = 6개야!' },
  { afterConcept: 'c1_4', type: 'mcq',
    q: '✅ 체크! 12와 18의 최대공약수는?',
    choices: ['3','6','12'], answer: 1,
    right: '맞아! 공통 소인수의 작은 지수: 2¹×3¹ = 6!',
    wrong: '12 = 2²×3, 18 = 2×3² → 공통 소인수(2,3)의 작은 지수를 곱해봐: 2¹×3¹ = 6!' },
  { afterConcept: 'c1_5', type: 'mcq',
    q: '✅ 체크! 12와 18의 최소공배수는?',
    choices: ['18','36','72'], answer: 1,
    right: '정확해! 모든 소인수의 큰 지수: 2²×3² = 36!',
    wrong: '12 = 2²×3, 18 = 2×3² → 모든 소인수의 큰 지수를 곱해: 2²×3² = 36!' },
];

function renderCheckpoints() {
  CHECKPOINTS.forEach(cp => {
    const conceptCards = document.querySelectorAll('.concept-card');
    const concepts = UNIT_DATA[1].concepts;
    const idx = concepts.findIndex(c => c.id === cp.afterConcept);
    if (idx < 0 || idx >= conceptCards.length) return;
    const card = conceptCards[idx];

    // Don't insert twice
    if (card.nextElementSibling && card.nextElementSibling.classList.contains('checkpoint-card')) return;

    const div = document.createElement('div');
    div.className = 'checkpoint-card';
    const cpId = 'cp-' + cp.afterConcept;

    if (cp.type === 'true-false') {
      div.innerHTML = `<div class="checkpoint-q">${cp.q}</div>
        <div class="checkpoint-options">
          <button class="checkpoint-btn" data-val="true" onclick="handleCheckpoint('${cpId}',true,${cp.answer},'${encodeURIComponent(cp.right)}','${encodeURIComponent(cp.wrong)}')">⭕ 맞다</button>
          <button class="checkpoint-btn" data-val="false" onclick="handleCheckpoint('${cpId}',false,${cp.answer},'${encodeURIComponent(cp.right)}','${encodeURIComponent(cp.wrong)}')">❌ 틀리다</button>
        </div>
        <div class="checkpoint-feedback" id="${cpId}-fb"></div>`;
    } else if (cp.type === 'fill-in') {
      div.innerHTML = `<div class="checkpoint-q">${cp.q}</div>
        <div class="checkpoint-options">
          <input type="text" class="checkpoint-fill-input" id="${cpId}-input" placeholder="정답 입력">
          <button class="checkpoint-btn" onclick="handleFillCheckpoint('${cpId}')">확인</button>
        </div>
        <div class="checkpoint-feedback" id="${cpId}-fb"></div>`;
      div.dataset.accepted = JSON.stringify(cp.acceptedAnswers || [cp.answer]);
      div.dataset.right = cp.right;
      div.dataset.wrong = cp.wrong;
      div.id = cpId + '-card';
    } else if (cp.type === 'mcq') {
      const btns = cp.choices.map((ch, i) =>
        `<button class="checkpoint-btn" onclick="handleMcqCheckpoint('${cpId}',${i},${cp.answer},'${encodeURIComponent(cp.right)}','${encodeURIComponent(cp.wrong)}')">${ch}</button>`
      ).join('');
      div.innerHTML = `<div class="checkpoint-q">${cp.q}</div>
        <div class="checkpoint-options">${btns}</div>
        <div class="checkpoint-feedback" id="${cpId}-fb"></div>`;
    }

    card.parentNode.insertBefore(div, card.nextSibling);
  });
}

window.handleCheckpoint = function(cpId, chosen, answer, rightMsg, wrongMsg) {
  const fb = document.getElementById(cpId + '-fb');
  const isCorrect = chosen === answer;
  fb.className = `checkpoint-feedback show ${isCorrect ? 'right' : 'wrong-fb'}`;
  fb.textContent = decodeURIComponent(isCorrect ? rightMsg : wrongMsg);
  // Highlight button
  const card = fb.parentElement;
  card.querySelectorAll('.checkpoint-btn').forEach(btn => {
    const val = btn.dataset.val === 'true';
    if (val === answer) btn.classList.add('checkpoint-correct');
    else if (val === chosen && !isCorrect) btn.classList.add('checkpoint-wrong');
    btn.disabled = true;
  });
};

window.handleFillCheckpoint = function(cpId) {
  const card = document.getElementById(cpId + '-card');
  if (!card) return;
  const input = document.getElementById(cpId + '-input');
  const val = input.value.trim();
  const accepted = JSON.parse(card.dataset.accepted);
  const isCorrect = accepted.some(a => val === a);
  const fb = document.getElementById(cpId + '-fb');
  fb.className = `checkpoint-feedback show ${isCorrect ? 'right' : 'wrong-fb'}`;
  fb.textContent = isCorrect ? card.dataset.right : card.dataset.wrong;
  if (isCorrect) input.style.borderColor = 'var(--color-success)';
  else input.style.borderColor = 'var(--color-error)';
};

window.handleMcqCheckpoint = function(cpId, chosen, answer, rightMsg, wrongMsg) {
  const fb = document.getElementById(cpId + '-fb');
  const isCorrect = chosen === answer;
  fb.className = `checkpoint-feedback show ${isCorrect ? 'right' : 'wrong-fb'}`;
  fb.textContent = decodeURIComponent(isCorrect ? rightMsg : wrongMsg);
  const card = fb.parentElement;
  const btns = card.querySelectorAll('.checkpoint-btn');
  btns.forEach((btn, i) => {
    if (i === answer) btn.classList.add('checkpoint-correct');
    else if (i === chosen && !isCorrect) btn.classList.add('checkpoint-wrong');
    btn.disabled = true;
  });
};

// ══════════════════════════════════════════════════════════════
// 아코디언 풀이 예제
// ══════════════════════════════════════════════════════════════
function replaceWorkedExampleWithAccordion() {
  const examples = UNIT_DATA[1].workedExamples;
  if (!examples) return;
  const section = document.querySelector('.worked-example-section');
  if (!section) return;

  let html = '<h4 class="section-subtitle">📝 풀이 예제</h4>';
  examples.forEach((ex, i) => {
    const isOpen = i === 0;
    html += `<div class="progressive-section${isOpen ? ' open' : ''}" data-example="${i}">
      <div class="progressive-header" onclick="this.parentElement.classList.toggle('open')">
        <span>${ex.title}</span>
        <span class="progressive-badge ${ex.badgeClass}">${ex.badge}</span>
      </div>
      <div class="progressive-body">
        <div class="progressive-body-inner">
          ${ex.steps.map((s, si) => `<div class="progressive-step${isOpen ? ' visible' : ''}" data-step="${si}">
            <div class="progressive-step-num">${si+1}</div>
            <div>
              <div class="worked-step-expr">${s.expr}</div>
              <div class="worked-step-note">${s.note}</div>
            </div>
          </div>`).join('')}
          ${!isOpen ? `<button class="btn btn-ghost btn-sm" style="margin-top:8px" onclick="revealAccordionSteps(this)">단계별로 보기</button>` : ''}
        </div>
      </div>
    </div>`;
  });

  section.outerHTML = `<div class="worked-examples-accordion">${html}</div>`;
}

window.revealAccordionSteps = function(btn) {
  const body = btn.closest('.progressive-body-inner');
  const steps = body.querySelectorAll('.progressive-step');
  let delay = 0;
  steps.forEach(step => {
    setTimeout(() => step.classList.add('visible'), delay);
    delay += 300;
  });
  btn.style.display = 'none';
};

// ══════════════════════════════════════════════════════════════
// 데모 위임
// ══════════════════════════════════════════════════════════════
window._initUnitDemos = function(n) {
  if (n === 1) {
    // demoInserts가 있으면 인라인 컨테이너가 이미 DOM에 존재
    // 없으면 하단 demo-section에 생성 (하위 호환)
    if (!UNIT_DATA[1].demoInserts) {
      const c = document.getElementById(`demo-unit-1`);
      if (!c) return;
      c.innerHTML = [
        '<div id="number-explore-container"></div>',
        '<div id="sieve-container"></div>',
        '<div id="ladder-container"></div>',
        '<div id="factor-game-container"></div>',
        '<div id="factor-tree-container"></div>',
        '<div id="gcd-lcm-container"></div>'
      ].join('<div class="demo-section-divider"></div>');
    }
    // 컨테이너 ID로 데모 초기화 (인라인이든 하단이든 동일)
    const ne = document.getElementById('number-explore-container');
    if (ne) initNumberExploreDemo(ne);
    const si = document.getElementById('sieve-container');
    if (si) initSieveDemo(si);
    const la = document.getElementById('ladder-container');
    if (la) initDivisionLadderDemo(la);
    const fg = document.getElementById('factor-game-container');
    if (fg) initFactorGameDemo(fg);
    const ft = document.getElementById('factor-tree-container');
    if (ft) initFactorTreeDemo(ft);
    const gl = document.getElementById('gcd-lcm-container');
    if (gl) initGcdLcmDemo(gl);
  }
};

window._postRenderUnit = function(n) {
  if (n !== 1) return;
  renderCheckpoints();
  replaceWorkedExampleWithAccordion();
};

window._refreshUnitDemos = function() {
  if (document.getElementById('factorSVG')) drawFactorTree();
};
