// ══════════════════════════════════════════════════════════════
// unit3-data.js — 3단원: 일차방정식
// ══════════════════════════════════════════════════════════════

// ── UNIT_DATA ──
UNIT_DATA[3] = {
  title:'일차방정식', emoji:'⚖️', color:'var(--color-unit3)', colorLight:'var(--color-unit3-light)',
  why:'x + 3 = 10처럼 모르는 수를 문자로 표현하고, 방정식으로 그 수를 찾습니다.',
  analogy:'방정식은 저울입니다. 등호(=)는 균형 상태. 양쪽에 같은 것을 더하거나 빼도 저울은 균형을 유지합니다.',
  hook:'사탕 몇 개인지 모를 때 x개라고 하면 돼. x는 비밀 상자야!',
  story:{title:'저울로 이해하는 방정식',body:'양팔 저울을 떠올려봐! 왼쪽에 "사탕 3봉지 + 구슬 6개", 오른쪽에 "구슬 15개"가 올려져 있어서 균형이잖아? 양쪽에서 구슬 6개씩 빼도 균형! 이제 사탕 3봉지 = 구슬 9개. 한 봉지에 구슬 3개! 이게 바로 방정식 풀기야.',realExample:'형이랑 합쳐서 용돈 15000원. 형이 나보다 3000원 더 많다면? x + (x+3000) = 15000 → 내 용돈 x = 6000원!'},
  concepts:[
    {id:'c3_1',title:'항 · 계수 · 상수항',simple:'3x + 5에서 3x와 5가 "항"이야. 3x에서 x 앞의 숫자 3이 "계수", 문자 없는 5가 "상수항"이야.',diagram:'diagramExprLabels',formal:'3x + 5 → 항: 3x(변수항), 5(상수항) / 계수: 3',tip:'계수가 1이면 생략! x는 사실 1·x야.'},
    {id:'c3_2',title:'이항 (항 옮기기)',simple:'등호 너머로 항을 옮기면 부호가 뒤바뀌어! x + 3 = 7에서 +3을 오른쪽으로 옮기면 x = 7 - 3이 돼.',diagram:'diagramTranspose',formal:'x + a = b → x = b - a (부호 반전)',tip:'+가 넘어가면 -, ×가 넘어가면 ÷ 로 바뀌어!'},
    {id:'c3_3',title:'등식의 성질',simple:'저울 양쪽에 같은 걸 해도 균형은 유지돼! 양변에 같은 수를 더하거나 빼거나 곱하거나 나눠도 OK.',diagram:'diagramBalance',formal:'a = b → a ± c = b ± c, a × c = b × c',tip:'양변에 0을 곱하면 안 돼! 0 = 0이 되어 정보가 사라져.'}
  ],
  workedExample:{title:'2x + 3 = 11 을 풀어보자!',steps:[
    {expr:'2x + 3 = 11',note:'주어진 방정식'},
    {expr:'2x = 11 - 3',note:'+3을 오른쪽으로 이항 (부호 바꿔서!)'},
    {expr:'2x = 8',note:'우변을 계산'},
    {expr:'x = 8 ÷ 2 = 4',note:'양변을 2로 나누기'},
    {expr:'검산: 2(4) + 3 = 11 ✓',note:'x=4를 원래 식에 대입! 맞다!'}
  ]},
  formulas:[
    {name:'항과 계수',eq:'3x + 5 → 항: 3x, 5',desc:'3은 계수, x는 문자, 5는 상수항'},
    {name:'동류항',eq:'3x + 2x = 5x',desc:'문자와 차수가 같은 항끼리만 계산 가능'},
    {name:'등식의 성질',eq:'a=b → a±c = b±c',desc:'양변에 같은 수를 더/빼/곱/나눠도 등호 유지'},
    {name:'이항',eq:'x+3=7 → x=7−3',desc:'한 쪽 항을 반대쪽으로 부호 바꿔서 이동'},
  ],
  mistakes:['이항 시 부호 변환 오류: 부호 반드시 바뀜','−(x−3) = −x+3 마이너스 골고루 분배','검산 생략 → 검산은 모든 풀이의 마지막 단계'],
};

// ── PROBLEMS ──
PROBLEMS[3] = [
  {id:'u3p1',level:'easy',q:'다음 중 일차방정식인 것은?',choices:['x² + 2 = 0','2x + 3 = 7','x + y = 5','x = x'],ans:1,
    hint:{concept:'일차방정식 조건 3가지: ①등호 있고 ②미지수 1개 ③차수가 1',approach:'각 보기에서 미지수 개수와 차수를 확인해봐',tip:'x²이 있으면 이차, x+y면 미지수 2개, x=x는 항등식!'},
    explain:{conceptReview:'일차방정식 = 미지수가 1개이고, 그 미지수의 최고 차수가 1인 등식. "일(1)차" = x의 1승까지만!',steps:[{expr:'x² + 2 = 0',note:'x² → 차수 2 → 이차방정식 (탈락!)'},{expr:'2x + 3 = 7 ✓',note:'미지수 x 1개, 차수 1 → 일차방정식!'},{expr:'x + y = 5',note:'미지수 2개(x, y) → 일차방정식 아님'},{expr:'x = x',note:'모든 x에서 성립 → 항등식 (방정식 아님!)'}],wrongAnalysis:'x=x는 모든 x에서 성립하므로 "항등식"이지 방정식이 아니야!',takeaway:'일차방정식 = 미지수 1개 + 차수 1 + 등호'}},
  {id:'u3p2',level:'easy',q:'5x − 3 = 12 를 풀면?',choices:['x=1','x=2','x=3','x=5'],ans:2,
    hint:{concept:'방정식 풀기 = x를 한쪽에 모으는 것! 이항할 때 부호 반전!',approach:'5x−3=12에서 −3을 오른쪽으로 이항해봐 (부호 바꿔서!)',tip:'이항 = 등호 넘으면 부호가 뒤바뀌는 마법!'},
    explain:{conceptReview:'등식의 성질: 양변에 같은 수를 더해도 등호 유지! 5x−3=12 양변에 +3하면 5x=15',steps:[{expr:'5x − 3 = 12',note:'−3을 오른쪽으로 이항!'},{expr:'5x = 12 + 3 = 15',note:'−3이 +3으로 바뀜!'},{expr:'x = 15 ÷ 5 = 3',note:'양변을 5로 나누기'},{expr:'검산: 5(3)−3 = 15−3 = 12 ✓',note:'원래 식에 대입해서 확인!'}],wrongAnalysis:'−3을 이항할 때 +3으로 바꿔야 해! −3 그대로 넘기면 5x=9→x=1.8 오답',takeaway:'이항 = 부호 반전! 항상 검산으로 확인'}},
  {id:'u3p3',level:'medium',q:'3(x − 2) = x + 4 의 해는?',choices:['x=3','x=4','x=5','x=6'],ans:2,
    hint:{concept:'괄호 안 분배법칙: a(b+c) = ab+ac. 괄호부터 풀자!',approach:'3(x−2)를 전개하면 3x−6. 이걸 x+4와 같다고 놓고 풀어!',tip:'3×(−2) = −6이야! 부호 실수 조심'},
    explain:{conceptReview:'분배법칙: 3×(x−2) = 3×x + 3×(−2) = 3x−6. 곱셈은 괄호 안 모든 항에 골고루!',steps:[{expr:'3(x−2) = x+4',note:'분배법칙으로 괄호 풀기!'},{expr:'3x − 6 = x + 4',note:'3×x=3x, 3×(−2)=−6'},{expr:'3x − x = 4 + 6',note:'x는 왼쪽, 숫자는 오른쪽으로 이항'},{expr:'2x = 10',note:'정리하면'},{expr:'x = 5',note:'양변을 2로 나누기'},{expr:'검산: 3(5−2)=9, 5+4=9 ✓',note:'양변 모두 9!'}],diagram:'diagramProbU3P3',wrongAnalysis:'3(x−2)=3x−2로 쓰면 틀려! −2에도 3을 곱해야 해 → 3x−6',takeaway:'괄호 있으면 분배법칙 먼저! 모든 항에 골고루 곱하기'}},
  {id:'u3p4',level:'hard',q:'어떤 수의 3배에 5를 더하면 그 수의 2배보다 8이 크다. 어떤 수는?',choices:['1','2','3','4'],ans:2,
    hint:{concept:'문장을 식으로 바꾸는 게 핵심! 모르는 수를 x로 놓아',approach:'"어떤 수의 3배에 5를 더한 것" = 3x+5, "그 수의 2배보다 8 큰 것" = 2x+8',tip:'"~보다 8이 크다" = 2x+8이야, 8−2x가 아니야!'},
    explain:{conceptReview:'문장제 풀기 순서: ①모르는 수를 x로 놓기 ②문장을 식으로 번역 ③등호로 연결 ④풀기!',steps:[{expr:'어떤 수 = x',note:'모르는 수를 x로 설정'},{expr:'"3배에 5를 더한" → 3x+5',note:'3×x + 5'},{expr:'"2배보다 8 큰" → 2x+8',note:'2×x + 8'},{expr:'3x + 5 = 2x + 8',note:'두 식이 같다!'},{expr:'3x − 2x = 8 − 5',note:'이항 정리'},{expr:'x = 3',note:'정답!'},{expr:'검산: 3(3)+5=14, 2(3)+8=14 ✓',note:'양변 모두 14!'}],diagram:'diagramProbU3P4',wrongAnalysis:'"2배보다 8 크다"를 8−2x로 쓰는 실수! "크다"는 더하기, 2x+8이 맞아',takeaway:'문장제 = 한국어를 수학어로 번역하기!'}},
];

// ── 개념 다이어그램 ──
function diagramExprLabels(unitColor) {
  const c = _svgColors();
  return `<svg viewBox="0 0 400 110" width="100%" xmlns="http://www.w3.org/2000/svg">
    <text x="200" y="45" text-anchor="middle" font-size="28" font-weight="900" fill="${c.text}" font-family="Noto Serif KR,serif">3x + 5</text>
    <rect x="110" y="55" width="68" height="24" rx="6" fill="${c.red+'22'}" stroke="${c.red}" stroke-width="1.5"/>
    <text x="144" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="${c.red}" font-family="Noto Sans KR,sans-serif">변수항 3x</text>
    <line x1="144" y1="50" x2="144" y2="55" stroke="${c.red}" stroke-width="1.5"/>
    <rect x="222" y="55" width="68" height="24" rx="6" fill="${c.blue+'22'}" stroke="${c.blue}" stroke-width="1.5"/>
    <text x="256" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">상수항 5</text>
    <line x1="256" y1="50" x2="256" y2="55" stroke="${c.blue}" stroke-width="1.5"/>
    <rect x="95" y="84" width="55" height="20" rx="4" fill="${c.accent+'22'}"/>
    <text x="122" y="98" text-anchor="middle" font-size="10" font-weight="600" fill="${c.accent}" font-family="Noto Sans KR,sans-serif">계수 = 3</text>
  </svg>`;
}

function diagramTranspose(unitColor) {
  const c = _svgColors();
  return `<svg viewBox="0 0 440 100" width="100%" xmlns="http://www.w3.org/2000/svg">
    <text x="50" y="35" font-size="20" font-weight="700" fill="${c.text}" font-family="Noto Serif KR,serif">x + 3</text>
    <text x="185" y="35" font-size="20" font-weight="700" fill="${c.text}" font-family="Noto Serif KR,serif">=</text>
    <text x="225" y="35" font-size="20" font-weight="700" fill="${c.text}" font-family="Noto Serif KR,serif">7</text>
    <path d="M105 42 C130 70 190 70 215 42" fill="none" stroke="${c.red}" stroke-width="2.5" marker-end="url(#arrowR)"/>
    <text x="160" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="${c.red}" font-family="Noto Sans KR,sans-serif">부호 반전!</text>
    <text x="50" y="98" font-size="18" font-weight="700" fill="${c.green}" font-family="Noto Serif KR,serif">x = 7 - 3 = 4</text>
    <defs><marker id="arrowR" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><polygon points="0,0 8,4 0,8" fill="${c.red}"/></marker></defs>
  </svg>`;
}

function diagramBalance(unitColor) {
  const c = _svgColors();
  return `<svg viewBox="0 0 400 130" width="100%" xmlns="http://www.w3.org/2000/svg">
    <rect x="195" y="85" width="10" height="35" rx="3" fill="${c.border}"/>
    <rect x="160" y="118" width="80" height="8" rx="4" fill="${c.border}"/>
    <line x1="60" y1="65" x2="340" y2="65" stroke="${c.green}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="200" cy="65" r="7" fill="${c.border}" stroke="${c.muted}" stroke-width="2"/>
    <ellipse cx="90" cy="90" rx="50" ry="12" fill="${c.light}" stroke="${c.border}" stroke-width="1.5"/>
    <line x1="90" y1="65" x2="90" y2="80" stroke="${c.border}" stroke-width="2"/>
    <text x="90" y="88" text-anchor="middle" font-size="13" font-weight="700" fill="${c.red}" font-family="Noto Sans KR,sans-serif">a + c</text>
    <ellipse cx="310" cy="90" rx="50" ry="12" fill="${c.light}" stroke="${c.border}" stroke-width="1.5"/>
    <line x1="310" y1="65" x2="310" y2="80" stroke="${c.border}" stroke-width="2"/>
    <text x="310" y="88" text-anchor="middle" font-size="13" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">b + c</text>
    <text x="200" y="25" text-anchor="middle" font-size="12" font-weight="700" fill="${c.green}" font-family="Noto Sans KR,sans-serif">a = b 이면 a + c = b + c</text>
    <text x="200" y="42" text-anchor="middle" font-size="11" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">양쪽에 같은 걸 해도 균형 유지!</text>
  </svg>`;
}

// ── 문제 다이어그램 ──
function diagramProbU3P3() {
  const c = _svgColors();
  return `<svg viewBox="0 0 300 100" xmlns="http://www.w3.org/2000/svg">
    <text x="150" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="${c.red}" font-family="Noto Sans KR,sans-serif">분배법칙: 3(x − 2)</text>
    <rect x="80" y="28" width="30" height="30" rx="6" fill="${c.red}22" stroke="${c.red}" stroke-width="2"/>
    <text x="95" y="48" text-anchor="middle" font-size="14" font-weight="700" fill="${c.red}" font-family="Noto Sans KR,sans-serif">3</text>
    <text x="120" y="48" text-anchor="middle" font-size="16" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">×</text>
    <text x="135" y="48" text-anchor="middle" font-size="14" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">(</text>
    <rect x="142" y="28" width="30" height="30" rx="6" fill="${c.accent}22" stroke="${c.accent}" stroke-width="1.5"/>
    <text x="157" y="48" text-anchor="middle" font-size="14" font-weight="700" fill="${c.accent}" font-family="Noto Sans KR,sans-serif">x</text>
    <text x="180" y="48" text-anchor="middle" font-size="14" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">−</text>
    <rect x="190" y="28" width="30" height="30" rx="6" fill="${c.blue}22" stroke="${c.blue}" stroke-width="1.5"/>
    <text x="205" y="48" text-anchor="middle" font-size="14" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">2</text>
    <text x="228" y="48" text-anchor="middle" font-size="14" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">)</text>
    <path d="M 108,58 C 108,72 157,72 157,62" fill="none" stroke="${c.red}" stroke-width="1.5" stroke-dasharray="3"/>
    <text x="133" y="80" text-anchor="middle" font-size="10" font-weight="600" fill="${c.red}" font-family="Noto Sans KR,sans-serif">3×x = 3x</text>
    <path d="M 108,58 C 108,85 205,85 205,62" fill="none" stroke="${c.red}" stroke-width="1.5" stroke-dasharray="3"/>
    <text x="160" y="96" text-anchor="middle" font-size="10" font-weight="600" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">3×(−2) = −6</text>
  </svg>`;
}

function diagramProbU3P4() {
  const c = _svgColors();
  return `<svg viewBox="0 0 320 110" xmlns="http://www.w3.org/2000/svg">
    <text x="160" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="${c.red}" font-family="Noto Sans KR,sans-serif">문장 → 식 변환</text>
    <rect x="10" y="28" width="140" height="28" rx="8" fill="${c.accent}22" stroke="${c.accent}" stroke-width="1.5"/>
    <text x="80" y="47" text-anchor="middle" font-size="10" font-weight="600" fill="${c.accent}" font-family="Noto Sans KR,sans-serif">어떤 수의 3배에 5를 더한</text>
    <rect x="170" y="28" width="140" height="28" rx="8" fill="${c.red}22" stroke="${c.red}" stroke-width="1.5"/>
    <text x="240" y="47" text-anchor="middle" font-size="10" font-weight="600" fill="${c.red}" font-family="Noto Sans KR,sans-serif">2배보다 8이 크다</text>
    <polygon points="76,58 80,66 84,58" fill="${c.accent}"/>
    <polygon points="236,58 240,66 244,58" fill="${c.red}"/>
    <rect x="40" y="70" width="80" height="28" rx="8" fill="${c.accent}44" stroke="${c.accent}" stroke-width="2"/>
    <text x="80" y="89" text-anchor="middle" font-size="13" font-weight="700" fill="${c.accent}" font-family="Noto Sans KR,sans-serif">3x + 5</text>
    <text x="155" y="89" text-anchor="middle" font-size="16" font-weight="700" fill="${c.text}" font-family="Noto Sans KR,sans-serif">=</text>
    <rect x="195" y="70" width="85" height="28" rx="8" fill="${c.red}44" stroke="${c.red}" stroke-width="2"/>
    <text x="238" y="89" text-anchor="middle" font-size="13" font-weight="700" fill="${c.red}" font-family="Noto Sans KR,sans-serif">2x + 8</text>
  </svg>`;
}

// ── DIAGRAM_MAP 등록 ──
Object.assign(DIAGRAM_MAP, {
  diagramExprLabels, diagramTranspose, diagramBalance,
  diagramProbU3P3, diagramProbU3P4,
});

// ── 데모: 방정식 저울 ──
var balanceStep = 0;
var balanceData = [
  {left:'3x + 6',right:'15',label:'처음: 3x + 6 = 15',desc:'저울이 균형 상태입니다.'},
  {left:'3x',right:'9',label:'양쪽에서 6을 빼기',desc:'3x + 6 − 6 = 15 − 6 → 3x = 9'},
  {left:'x',right:'3',label:'양쪽을 3으로 나누기',desc:'3x ÷ 3 = 9 ÷ 3 → x = 3'},
  {left:'3',right:'3',label:'검산: x=3 대입',desc:'3×3+6 = 15 ✅'},
];

function initBalanceDemo(container) {
  container.innerHTML = `<div class="demo-card-dark"><h3>방정식 풀이 실험실</h3>
    <p>저울을 조절하며 등식의 성질을 배워보세요!</p>
    <div class="balance-wrap"><svg id="balanceSVG" viewBox="0 0 500 200" width="500" height="200"></svg></div>
    <div class="balance-steps" id="balanceSteps"></div>
    <div class="balance-controls" style="margin-top:8px">
      <button class="btn btn-unit3 btn-sm" onclick="nextBalanceStep()">다음 단계 →</button>
      <button class="btn btn-ghost btn-sm" style="color:#94a3b8;border-color:#334155" onclick="resetBalance()">처음으로</button>
    </div>
    <button class="demo-cta-btn unit3" onclick="resetBalance();nextBalanceStep()">실험실 시작하기</button></div>`;
  balanceStep = 0;
  drawBalanceSVG(0);
}

function drawBalanceSVG(step) {
  const svg = document.getElementById('balanceSVG');
  if (!svg) return;
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const tc=isDark?'#e8e7e3':'#1a1814', bc=isDark?'#353432':'#d4d1ca', pc=isDark?'#f87171':'#dc2626';
  const d = balanceData[step] || balanceData[0];
  const balanced = d.left===d.right || step===balanceData.length-1;
  svg.innerHTML = `
    <rect x="0" y="0" width="500" height="200" rx="12" fill="${isDark?'#222120':'#fdfcfa'}"/>
    <rect x="245" y="140" width="10" height="50" rx="3" fill="${bc}"/>
    <rect x="200" y="185" width="100" height="10" rx="4" fill="${bc}"/>
    <line x1="100" y1="100" x2="400" y2="100" stroke="${balanced?'#437a22':pc}" stroke-width="5" stroke-linecap="round"/>
    <circle cx="250" cy="100" r="8" fill="${bc}" stroke="${isDark?'#5a5956':'#6b6a66'}" stroke-width="2"/>
    <ellipse cx="120" cy="140" rx="55" ry="14" fill="${isDark?'#2a2927':'#e8e7e3'}" stroke="${bc}" stroke-width="2"/>
    <line x1="120" y1="100" x2="120" y2="130" stroke="${bc}" stroke-width="2"/>
    <ellipse cx="380" cy="140" rx="55" ry="14" fill="${isDark?'#2a2927':'#e8e7e3'}" stroke="${bc}" stroke-width="2"/>
    <line x1="380" y1="100" x2="380" y2="130" stroke="${bc}" stroke-width="2"/>
    <text x="120" y="137" text-anchor="middle" font-size="14" font-weight="700" fill="${pc}" font-family="Noto Sans KR,sans-serif">${d.left}</text>
    <text x="380" y="137" text-anchor="middle" font-size="14" font-weight="700" fill="${isDark?'#34d399':'#059669'}" font-family="Noto Sans KR,sans-serif">${d.right}</text>
    <text x="250" y="80" text-anchor="middle" font-size="16" font-weight="900" fill="${balanced?'#437a22':pc}" font-family="serif">${balanced?'⚖️':'='}</text>`;
}

function nextBalanceStep() {
  if (balanceStep < balanceData.length-1) {
    balanceStep++;
    drawBalanceSVG(balanceStep);
    const stepsEl = document.getElementById('balanceSteps');
    const d = balanceData[balanceStep];
    const step = document.createElement('div');
    step.className = 'balance-step';
    step.innerHTML = `<div class="step-num">${balanceStep}</div><div><strong>${d.label}</strong><br><span style="color:var(--color-text-muted);font-size:.8rem">${d.desc}</span></div>`;
    stepsEl.appendChild(step);
    setTimeout(() => step.classList.add('show'), 50);
  } else { showToast('방정식 풀이 완성! x = 3'); }
}

function resetBalance() {
  balanceStep = 0; drawBalanceSVG(0);
  const el = document.getElementById('balanceSteps');
  if (el) el.innerHTML = '';
}

// ── 데모 위임 ──
window._initUnitDemos = function(n) {
  const c = document.getElementById(`demo-unit-${n}`);
  if (!c) return;
  if (n === 3) initBalanceDemo(c);
};
window._refreshUnitDemos = function() {
  if (document.getElementById('balanceSVG')) drawBalanceSVG(balanceStep);
};
