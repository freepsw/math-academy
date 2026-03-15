// ══════════════════════════════════════════════════════════════
// unit2-data.js — 2단원: 정수와 유리수
// ══════════════════════════════════════════════════════════════

// ── UNIT_DATA ──
UNIT_DATA[2] = {
  title:'정수와 유리수', emoji:'🔢', color:'var(--color-unit2)', colorLight:'var(--color-unit2-light)',
  why:'온도 −10℃, 해저 −200m, 빚 −5만원… 현실에는 음수가 넘칩니다. 정수와 유리수를 이해하면 모든 방향의 크기를 수로 표현할 수 있습니다.',
  analogy:'수직선은 적도와 같습니다. 0을 기준으로 오른쪽(양수)은 가진 것, 왼쪽(음수)은 빚입니다. 절댓값은 0에서의 거리입니다.',
  hook:'오늘 온도 -5℃, 어제보다 3도 올랐대. 어제 온도는?',
  story:{title:'엘리베이터로 이해하는 정수',body:'건물 엘리베이터를 떠올려봐! 1층(지상)이 양수, 지하가 음수, 로비(0층)가 기준이야. 지하 3층에서 5층을 올라가면? (-3) + 5 = 2층! 이렇게 음수와 양수는 우리 생활 어디에나 있어.',realExample:'겨울 기온이 -8℃에서 낮에 11도 올랐다면? (-8) + 11 = 3℃! 영상 3도가 돼.'},
  concepts:[
    {id:'c2_1',title:'수의 체계',simple:'자연수(1, 2, 3…)에 0과 음수를 더하면 정수, 정수에 분수까지 합치면 유리수야. 마트료시카 인형처럼 안에서 밖으로 커져!',diagram:'diagramNumberSystem',formal:'자연수 ⊂ 정수 ⊂ 유리수',tip:'0은 자연수가 아니지만 정수야! 양수도 음수도 아닌 특별한 수.'},
    {id:'c2_2',title:'절댓값',simple:'절댓값은 수직선에서 0까지의 거리야. 거리니까 항상 0 이상이지! -5와 +5는 방향만 다르고 0에서의 거리는 같아.',diagram:'diagramAbsValue',formal:'|a| = 0까지의 거리 (항상 ≥ 0)',tip:'|-7| = |+7| = 7 → 부호만 다르면 절댓값은 같아!'},
    {id:'c2_3',title:'부호 규칙 (곱셈/나눗셈)',simple:'"적의 적은 아군"이야! 음수×음수 = 양수. 같은 편끼리는 양수, 다른 편끼리는 음수!',diagram:'diagramSignTable',formal:'(+)(+)=+, (+)(-)=-, (-)(-)=+',tip:'음수가 짝수 개 → 양수, 홀수 개 → 음수!'}
  ],
  workedExample:{title:'(-3) × (-4) ÷ (-2) 를 계산해보자!',steps:[
    {expr:'(-3) × (-4) = +12',note:'음수 × 음수 = 양수 (적의 적은 아군!)'},
    {expr:'(+12) ÷ (-2) = -6',note:'양수 ÷ 음수 = 음수 (다른 부호!)'},
    {expr:'답: -6',note:'음수가 총 3개(홀수) → 결과는 음수'}
  ]},
  formulas:[
    {name:'수의 체계',eq:'자연수 ⊂ 정수 ⊂ 유리수',desc:'자연수는 정수의 일부, 정수는 유리수의 일부'},
    {name:'절댓값',eq:'|a| = 0까지의 거리',desc:'|-3| = 3, |+5| = 5 (항상 0 이상)'},
    {name:'덧셈·뺄셈',eq:'같은 부호→합, 다른 부호→차',desc:'부호 같으면 더하고 그대로, 다르면 빼고 큰 쪽 부호'},
    {name:'곱셈·나눗셈',eq:'(+)(+)=+, (+)(-)=−, (−)(−)=+',desc:'같은 부호끼리 → 양수, 다른 부호 → 음수'},
  ],
  mistakes:['(−3)² = 9와 −3² = −9 혼동 → 괄호 유무 확인','(−2)−(−5) = (−2)+(+5) = +3 이중 부호 처리 주의','0은 양수도 음수도 아닌 정수'],
};

// ── PROBLEMS ──
PROBLEMS[2] = [
  {id:'u2p1',level:'easy',q:'|−8| + |+3| 의 값은?',choices:['5','11','−5','−11'],ans:1,
    hint:{concept:'절댓값 |a|은 수직선에서 0까지의 거리야. 거리니까 항상 0 이상!',approach:'|−8|은 0에서 8만큼 떨어져 있어 → 8. |+3|은? 그 두 값을 더해봐!',tip:'절댓값 안의 부호를 벗기면 돼. 음수면 양수로, 양수면 그대로!'},
    explain:{conceptReview:'절댓값 = 0까지의 거리. |−8|을 구하려면 수직선에서 −8이 0에서 얼마나 멀리 있나 보면 돼 → 8칸!',steps:[{expr:'|−8| = 8',note:'−8은 0에서 왼쪽으로 8칸 → 거리 8'},{expr:'|+3| = 3',note:'+3은 0에서 오른쪽으로 3칸 → 거리 3'},{expr:'8 + 3 = 11',note:'두 거리를 더하면 정답!'}],diagram:'diagramProbU2P1',wrongAnalysis:'|−8+3|=|−5|=5로 계산하면 안 돼! 절댓값을 먼저 각각 구한 후 더하기!',takeaway:'절댓값은 각각 따로 벗기고 → 그다음 계산!'}},
  {id:'u2p2',level:'easy',q:'(−5) + (−3) = ?',choices:['2','−2','8','−8'],ans:3,
    hint:{concept:'같은 부호끼리 더하면 → 절댓값을 더하고, 공통 부호를 붙여!',approach:'5와 3을 먼저 더하고(=8), 둘 다 음수니까 결과도 음수!',tip:'엘리베이터로 생각! 지하5층에서 3층 더 내려가면 지하8층!'},
    explain:{conceptReview:'음수+음수: 둘 다 같은 방향(왼쪽)으로 가니까 거리를 합치고 방향 유지!',steps:[{expr:'절댓값: |−5|=5, |−3|=3',note:'먼저 크기(절댓값)를 구해'},{expr:'5 + 3 = 8',note:'크기를 합치면 8'},{expr:'공통 부호: (−)',note:'둘 다 음수니까 결과도 음수!'},{expr:'답: −8',note:'크기 8 + 음수 부호 = −8'}],wrongAnalysis:'5−3=2로 빼면 안 돼! "더하기"이므로 절댓값을 합침',takeaway:'같은 부호 덧셈 = 크기 합치고 + 공통 부호!'}},
  {id:'u2p3',level:'medium',q:'(−3) × (−4) ÷ (−2) = ?',choices:['6','−6','12','−12'],ans:1,
    hint:{concept:'곱셈/나눗셈에서 부호: 같은 부호→양수, 다른 부호→음수!',approach:'앞에서부터 순서대로! (−3)×(−4)를 먼저 계산하고, 그 결과를 (−2)로 나눠',tip:'"적의 적은 아군" — 음수×음수=양수 기억!'},
    explain:{conceptReview:'부호 규칙: (−)×(−)=(+), (+)÷(−)=(−). 음수가 짝수 개면 양수, 홀수 개면 음수!',steps:[{expr:'(−3) × (−4) = +12',note:'음수×음수 = 양수! 3×4=12'},{expr:'(+12) ÷ (−2) = −6',note:'양수÷음수 = 음수! 12÷2=6'},{expr:'답: −6',note:'음수 3개(홀수) → 최종 음수!'}],wrongAnalysis:'음수가 3개(홀수) → 최종 답은 음수여야 해! +6을 고르면 부호 실수',takeaway:'음수 개수: 짝수→양수, 홀수→음수!'}},
  {id:'u2p4',level:'hard',q:'−3, +1, −0.5, +2, −4를 작은 순서로 나열할 때 3번째 수는?',choices:['−3','−0.5','+1','+2'],ans:1,
    hint:{concept:'수직선에서 왼쪽에 있을수록 작은 수야!',approach:'5개 수를 수직선 위에 놓아봐. 가장 왼쪽부터 나열하면 작은 순서!',tip:'음수끼리는 절댓값이 클수록 더 작아! −4가 −3보다 작아'},
    explain:{conceptReview:'음수는 절댓값이 클수록 0에서 왼쪽으로 멀어져 → 더 작은 수! 양수는 반대.',steps:[{expr:'수직선 배치: ←작은 ... 큰→',note:'왼쪽이 작고, 오른쪽이 크다'},{expr:'−4 (가장 왼쪽)',note:'절댓값 4 → 음수 중 가장 작음'},{expr:'−3 (두 번째)',note:'절댓값 3'},{expr:'−0.5 (세 번째)',note:'0에 가장 가까운 음수!'},{expr:'+1, +2 (네·다섯 번째)',note:'양수는 오른쪽'},{expr:'3번째 = −0.5',note:'정답!'}],diagram:'diagramProbU2P4',wrongAnalysis:'−0.5가 −3보다 크다고? 맞아! −0.5는 0에 더 가까우니까 더 큰 수야',takeaway:'크기 비교는 수직선 위치로! 오른쪽이 크다'}},
];

// ── 개념 다이어그램 ──
function diagramNumberSystem(unitColor) {
  const c = _svgColors();
  return `<svg viewBox="0 0 400 160" width="100%" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="200" cy="80" rx="190" ry="70" fill="${c.purple+'15'}" stroke="${c.purple}" stroke-width="2" stroke-dasharray="6,3"/>
    <text x="380" y="24" text-anchor="end" font-size="13" font-weight="700" fill="${c.purple}" font-family="Noto Sans KR,sans-serif">유리수</text>
    <ellipse cx="180" cy="80" rx="140" ry="50" fill="${c.blue+'15'}" stroke="${c.blue}" stroke-width="2" stroke-dasharray="6,3"/>
    <text x="310" y="48" text-anchor="end" font-size="12" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">정수</text>
    <ellipse cx="160" cy="80" rx="80" ry="32" fill="${c.green+'15'}" stroke="${c.green}" stroke-width="2"/>
    <text x="160" y="74" text-anchor="middle" font-size="13" font-weight="700" fill="${c.green}" font-family="Noto Sans KR,sans-serif">자연수</text>
    <text x="160" y="92" text-anchor="middle" font-size="11" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">1, 2, 3 …</text>
    <text x="60" y="80" text-anchor="middle" font-size="11" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">0, -1, -2…</text>
    <text x="350" y="90" text-anchor="middle" font-size="11" fill="${c.purple}" font-family="Noto Sans KR,sans-serif">½, -⅓…</text>
  </svg>`;
}

function diagramAbsValue(unitColor) {
  const c = _svgColors();
  return `<svg viewBox="0 0 440 100" width="100%" xmlns="http://www.w3.org/2000/svg">
    <line x1="20" y1="55" x2="420" y2="55" stroke="${c.muted}" stroke-width="2"/>
    ${[-5,-4,-3,-2,-1,0,1,2,3,4,5].map(i => {
      const x = 220 + i * 36;
      return `<line x1="${x}" y1="50" x2="${x}" y2="60" stroke="${c.border}" stroke-width="1.5"/>
        <text x="${x}" y="75" text-anchor="middle" font-size="11" fill="${i===0?c.text:c.muted}" font-weight="${i===0?'700':'400'}" font-family="Noto Sans KR,sans-serif">${i}</text>`;
    }).join('')}
    <circle cx="${220-3*36}" cy="55" r="7" fill="${c.red}"/><text x="${220-3*36}" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="${c.red}" font-family="Noto Sans KR,sans-serif">-3</text>
    <circle cx="${220+3*36}" cy="55" r="7" fill="${c.blue}"/><text x="${220+3*36}" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">+3</text>
    <path d="M${220-3*36} 30 Q${220} 10 ${220+3*36} 30" fill="none" stroke="${c.accent}" stroke-width="2" stroke-dasharray="5,3"/>
    <text x="220" y="16" text-anchor="middle" font-size="12" font-weight="700" fill="${c.accent}" font-family="Noto Sans KR,sans-serif">거리 = 3 = 거리</text>
  </svg>`;
}

function diagramSignTable(unitColor) {
  const c = _svgColors();
  const data = [['×','(+)','(-)'],['(+)','+','-'],['(-)','-','+']];
  let html = '';
  data.forEach((row,ri) => {
    row.forEach((cell,ci) => {
      const x = 100 + ci * 90, y = 10 + ri * 40;
      const isHeader = ri === 0 || ci === 0;
      const isPositive = cell === '+';
      const isNegative = cell === '-';
      const bg = isHeader ? c.light : (isPositive ? (c.green+'22') : (isNegative ? (c.red+'22') : c.surface));
      const fg = isHeader ? c.text : (isPositive ? c.green : (isNegative ? c.red : c.text));
      html += `<rect x="${x}" y="${y}" width="80" height="32" rx="6" fill="${bg}" stroke="${c.border}" stroke-width="1"/>`;
      html += `<text x="${x+40}" y="${y+22}" text-anchor="middle" font-size="${isHeader?'13':'16'}" font-weight="700" fill="${fg}" font-family="Noto Sans KR,sans-serif">${cell}</text>`;
    });
  });
  html += `<text x="235" y="142" text-anchor="middle" font-size="11" fill="${c.accent}" font-weight="600" font-family="Noto Sans KR,sans-serif">같은 부호 → +  /  다른 부호 → -</text>`;
  return `<svg viewBox="0 0 470 155" width="100%" xmlns="http://www.w3.org/2000/svg">${html}</svg>`;
}

// ── 문제 다이어그램 ──
function diagramProbU2P1() {
  const c = _svgColors();
  return `<svg viewBox="0 0 340 100" xmlns="http://www.w3.org/2000/svg">
    <text x="170" y="14" text-anchor="middle" font-size="11" font-weight="700" fill="${c.purple}" font-family="Noto Sans KR,sans-serif">수직선: |−8| + |+3|</text>
    <line x1="20" y1="50" x2="320" y2="50" stroke="${c.border}" stroke-width="2"/>
    ${[-8,-6,-4,-2,0,2,4].map(n => {
      const x = 170 + n*18;
      return `<line x1="${x}" y1="46" x2="${x}" y2="54" stroke="${c.muted}" stroke-width="1.5"/>
      <text x="${x}" y="66" text-anchor="middle" font-size="9" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">${n}</text>`;
    }).join('')}
    <circle cx="${170-8*18}" cy="50" r="5" fill="${c.red}"/>
    <text x="${170-8*18}" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="${c.red}" font-family="Noto Sans KR,sans-serif">−8</text>
    <line x1="${170-8*18}" y1="76" x2="170" y2="76" stroke="${c.red}" stroke-width="2" stroke-dasharray="4"/>
    <text x="${170-4*18}" y="90" text-anchor="middle" font-size="9" font-weight="700" fill="${c.red}" font-family="Noto Sans KR,sans-serif">거리 8</text>
    <circle cx="${170+3*18}" cy="50" r="5" fill="${c.purple}"/>
    <text x="${170+3*18}" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="${c.purple}" font-family="Noto Sans KR,sans-serif">+3</text>
    <line x1="170" y1="82" x2="${170+3*18}" y2="82" stroke="${c.purple}" stroke-width="2" stroke-dasharray="4"/>
    <text x="${170+1.5*18}" y="95" text-anchor="middle" font-size="9" font-weight="700" fill="${c.purple}" font-family="Noto Sans KR,sans-serif">거리 3</text>
    <circle cx="170" cy="50" r="4" fill="${c.text}"/>
  </svg>`;
}

function diagramProbU2P4() {
  const c = _svgColors();
  const nums = [-4,-3,-0.5,1,2];
  return `<svg viewBox="0 0 340 90" xmlns="http://www.w3.org/2000/svg">
    <text x="170" y="14" text-anchor="middle" font-size="11" font-weight="700" fill="${c.purple}" font-family="Noto Sans KR,sans-serif">수직선에 5개 수 배치</text>
    <line x1="20" y1="45" x2="320" y2="45" stroke="${c.border}" stroke-width="2"/>
    <polygon points="318,41 318,49 325,45" fill="${c.border}"/>
    ${[-4,-3,-2,-1,0,1,2].map(n => {
      const x = 170 + n*35;
      return `<line x1="${x}" y1="41" x2="${x}" y2="49" stroke="${c.muted}" stroke-width="1"/>
      <text x="${x}" y="62" text-anchor="middle" font-size="9" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">${n}</text>`;
    }).join('')}
    ${nums.map((n,i) => {
      const x = 170 + n*35;
      const colors = [c.red, c.red, c.accent, c.purple, c.purple];
      return `<circle cx="${x}" cy="45" r="5" fill="${colors[i]}"/>
      <text x="${x}" y="80" text-anchor="middle" font-size="9" font-weight="700" fill="${colors[i]}" font-family="Noto Sans KR,sans-serif">${i+1}번째</text>`;
    }).join('')}
  </svg>`;
}

// ── DIAGRAM_MAP 등록 ──
Object.assign(DIAGRAM_MAP, {
  diagramNumberSystem, diagramAbsValue, diagramSignTable,
  diagramProbU2P1, diagramProbU2P4,
});

// ── 데모: 수직선과 절댓값 ──
var nlValue = 3;

function initNumberLineDemo(container) {
  container.innerHTML = `<div class="demo-card"><h3>📏 수직선과 절댓값 <span class="demo-badge">인터랙티브</span></h3>
    <p style="font-size:.85rem;color:var(--color-text-muted);margin-bottom:12px">수직선을 클릭하여 점을 이동해보세요.</p>
    <div class="number-line-wrap"><svg id="numberLineSVG" width="560" height="120" viewBox="0 0 560 120"></svg></div>
    <div class="abs-result" id="absResult">← 수직선을 클릭해보세요!</div>
    <div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-top:8px">
      <button class="btn btn-ghost btn-sm" onclick="drawNumberLine(-7)">−7</button>
      <button class="btn btn-ghost btn-sm" onclick="drawNumberLine(-3.5)">−3.5</button>
      <button class="btn btn-ghost btn-sm" onclick="drawNumberLine(0)">0</button>
      <button class="btn btn-ghost btn-sm" onclick="drawNumberLine(4)">+4</button>
      <button class="btn btn-ghost btn-sm" onclick="drawNumberLine(8)">+8</button>
    </div></div>`;
  drawNumberLine(3);
  document.getElementById('numberLineSVG').addEventListener('click', function(e) {
    const rect = this.getBoundingClientRect();
    const ratio = 560 / rect.width;
    const svgX = (e.clientX - rect.left) * ratio;
    const val = Math.round((svgX - 280) / 25 * 2) / 2;
    drawNumberLine(Math.max(-10, Math.min(10, val)));
  });
}

function drawNumberLine(val) {
  if (val !== undefined) nlValue = val;
  const svg = document.getElementById('numberLineSVG');
  if (!svg) return;
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const w=560, h=120, cx=w/2, lineY=60, scale=25;
  svg.innerHTML = '';
  svg.insertAdjacentHTML('beforeend', `<defs><marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto"><polygon points="0,0 8,3.5 0,7" fill="${isDark?'#8a8986':'#6b6a66'}"/></marker></defs>`);
  const line = document.createElementNS('http://www.w3.org/2000/svg','line');
  line.setAttribute('x1',10); line.setAttribute('y1',lineY); line.setAttribute('x2',w-10); line.setAttribute('y2',lineY);
  line.setAttribute('stroke',isDark?'#8a8986':'#6b6a66'); line.setAttribute('stroke-width','2'); line.setAttribute('marker-end','url(#arrow)');
  svg.appendChild(line);
  for (let i = -10; i <= 10; i++) {
    const x = cx + i*scale;
    const tick = document.createElementNS('http://www.w3.org/2000/svg','line');
    tick.setAttribute('x1',x); tick.setAttribute('y1',lineY-5); tick.setAttribute('x2',x); tick.setAttribute('y2',lineY+5);
    tick.setAttribute('stroke',isDark?'#5a5956':'#b0afa9'); tick.setAttribute('stroke-width','1.5'); svg.appendChild(tick);
    const lbl = document.createElementNS('http://www.w3.org/2000/svg','text');
    lbl.setAttribute('x',x); lbl.setAttribute('y',lineY+22); lbl.setAttribute('text-anchor','middle');
    lbl.setAttribute('font-size','11'); lbl.setAttribute('fill',isDark?'#8a8986':'#6b6a66');
    lbl.setAttribute('font-family','Noto Sans KR,sans-serif'); lbl.textContent = i===0?'0':i; svg.appendChild(lbl);
  }
  if (nlValue !== 0) {
    const absLine = document.createElementNS('http://www.w3.org/2000/svg','line');
    absLine.setAttribute('x1',cx); absLine.setAttribute('y1',lineY-14);
    absLine.setAttribute('x2',cx+nlValue*scale); absLine.setAttribute('y2',lineY-14);
    absLine.setAttribute('stroke','#d97706'); absLine.setAttribute('stroke-width','3');
    absLine.setAttribute('stroke-dasharray','5,3'); svg.appendChild(absLine);
    const absLbl = document.createElementNS('http://www.w3.org/2000/svg','text');
    absLbl.setAttribute('x',cx+nlValue*scale/2); absLbl.setAttribute('y',lineY-20);
    absLbl.setAttribute('text-anchor','middle'); absLbl.setAttribute('font-size','12');
    absLbl.setAttribute('font-weight','700'); absLbl.setAttribute('fill','#d97706');
    absLbl.setAttribute('font-family','Noto Sans KR,sans-serif');
    absLbl.textContent = `|${nlValue}| = ${Math.abs(nlValue)}`; svg.appendChild(absLbl);
  }
  const px = cx + nlValue*scale;
  const point = document.createElementNS('http://www.w3.org/2000/svg','circle');
  point.setAttribute('cx',px); point.setAttribute('cy',lineY); point.setAttribute('r',9);
  point.setAttribute('fill','#7c3aed'); point.setAttribute('stroke','#fff'); point.setAttribute('stroke-width','2');
  svg.appendChild(point);
  const ptLbl = document.createElementNS('http://www.w3.org/2000/svg','text');
  ptLbl.setAttribute('x',px); ptLbl.setAttribute('y',lineY-16); ptLbl.setAttribute('text-anchor','middle');
  ptLbl.setAttribute('font-size','13'); ptLbl.setAttribute('font-weight','700'); ptLbl.setAttribute('fill','#7c3aed');
  ptLbl.setAttribute('font-family','Noto Sans KR,sans-serif'); ptLbl.textContent = nlValue; svg.appendChild(ptLbl);

  const type = nlValue>0?'양수 (양의 정수)':nlValue<0?'음수 (음의 정수)':'0 (양수도 음수도 아님)';
  const el = document.getElementById('absResult');
  if (el) el.textContent = `점 ${nlValue} → ${type} | 절댓값 |${nlValue}| = ${Math.abs(nlValue)}`;
}

// ── 데모 위임 ──
window._initUnitDemos = function(n) {
  const c = document.getElementById(`demo-unit-${n}`);
  if (!c) return;
  if (n === 2) initNumberLineDemo(c);
};
window._refreshUnitDemos = function() {
  if (document.getElementById('numberLineSVG')) drawNumberLine();
};
