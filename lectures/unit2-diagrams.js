// ══════════════════════════════════════════════════════════════
// unit2-diagrams.js — 2단원: SVG 다이어그램 함수 + DIAGRAM_MAP 등록
// ══════════════════════════════════════════════════════════════

// ══════════════════════════════════════════════════════════════
// Hook / Why / Story 비주얼 다이어그램
// ══════════════════════════════════════════════════════════════

function diagramHookDebt(unitColor) {
  const c = _svgColors();
  return `<svg viewBox="0 0 420 120" width="100%" xmlns="http://www.w3.org/2000/svg">
    <text x="210" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="${c.accent}" font-family="Noto Sans KR,sans-serif">빚(음수)은 왼쪽으로 늘어난다!</text>
    <line x1="30" y1="60" x2="390" y2="60" stroke="${c.border}" stroke-width="2"/>
    <line x1="210" y1="45" x2="210" y2="75" stroke="${c.text}" stroke-width="2"/>
    <text x="210" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="${c.text}" font-family="Noto Sans KR,sans-serif">0</text>
    <rect x="90" y="50" width="120" height="20" rx="4" fill="${c.red}44" stroke="${c.red}" stroke-width="1.5"/>
    <text x="150" y="64" text-anchor="middle" font-size="10" font-weight="700" fill="${c.red}" font-family="Noto Sans KR,sans-serif">−300만</text>
    <rect x="30" y="50" width="180" height="20" rx="4" fill="${c.red}22" stroke="${c.red}" stroke-width="1.5" stroke-dasharray="4,2"/>
    <text x="120" y="105" text-anchor="middle" font-size="10" font-weight="600" fill="${c.red}" font-family="Noto Sans KR,sans-serif">×2 → −600만 😱</text>
    <text x="300" y="52" font-size="10" fill="${c.green}" font-weight="600" font-family="Noto Sans KR,sans-serif">빚 갚기 = 양수 방향!</text>
    <path d="M90 42 L240 42" fill="none" stroke="${c.green}" stroke-width="2" marker-end="url(#arrowG2)"/>
    <defs><marker id="arrowG2" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><polygon points="0,0 8,4 0,8" fill="${c.green}"/></marker></defs>
  </svg>`;
}

function diagramWhyThermometer(unitColor) {
  const c = _svgColors();
  return `<svg viewBox="0 0 360 140" width="100%" xmlns="http://www.w3.org/2000/svg">
    <text x="180" y="16" text-anchor="middle" font-size="12" font-weight="700" fill="${c.accent}" font-family="Noto Sans KR,sans-serif">온도계: −5°에서 +3도 상승!</text>
    <rect x="40" y="50" rx="12" ry="12" width="280" height="24" fill="${c.surface}" stroke="${c.border}" stroke-width="1.5"/>
    ${[-5,-4,-3,-2,-1,0,1,2,3,4,5].map(i => {
      const x = 180 + i * 25;
      const clr = i < 0 ? c.blue : i > 0 ? c.red : c.text;
      return `<line x1="${x}" y1="50" x2="${x}" y2="74" stroke="${c.border}" stroke-width="1"/>
        <text x="${x}" y="90" text-anchor="middle" font-size="9" fill="${clr}" font-weight="${i===0||i===-5?'700':'400'}" font-family="Noto Sans KR,sans-serif">${i}°</text>`;
    }).join('')}
    <circle cx="${180-5*25}" cy="62" r="8" fill="${c.blue}"/>
    <text x="${180-5*25}" y="44" text-anchor="middle" font-size="10" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">시작</text>
    <path d="M${180-5*25+10} 62 L${180-2*25-10} 62" fill="none" stroke="${c.accent}" stroke-width="3" marker-end="url(#arrowT2)"/>
    <text x="${180-3.5*25}" y="110" text-anchor="middle" font-size="10" font-weight="700" fill="${c.accent}" font-family="Noto Sans KR,sans-serif">+3도 상승 →</text>
    <circle cx="${180-2*25}" cy="62" r="8" fill="${c.green}"/>
    <text x="${180-2*25}" y="44" text-anchor="middle" font-size="10" font-weight="700" fill="${c.green}" font-family="Noto Sans KR,sans-serif">−2°C!</text>
    <defs><marker id="arrowT2" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><polygon points="0,0 8,4 0,8" fill="${c.accent}"/></marker></defs>
  </svg>`;
}

function diagramStoryElevator(unitColor) {
  const c = _svgColors();
  const floors = [3,2,1,0,-1,-2,-3];
  return `<svg viewBox="0 0 300 200" width="100%" xmlns="http://www.w3.org/2000/svg">
    <text x="150" y="16" text-anchor="middle" font-size="12" font-weight="700" fill="${c.accent}" font-family="Noto Sans KR,sans-serif">엘리베이터: −3층 → +2층</text>
    ${floors.map((f,i) => {
      const y = 30 + i * 24;
      const isNeg = f < 0, isZero = f === 0;
      const bg = isZero ? c.accent+'22' : isNeg ? c.blue+'15' : c.green+'15';
      const fg = isZero ? c.accent : isNeg ? c.blue : c.green;
      const label = isZero ? '로비(0)' : f > 0 ? f+'층' : '지하'+Math.abs(f)+'층';
      return `<rect x="60" y="${y}" width="180" height="20" rx="4" fill="${bg}" stroke="${c.border}" stroke-width="1"/>
        <text x="80" y="${y+14}" font-size="11" fill="${fg}" font-weight="${f===-3||f===2?'700':'400'}" font-family="Noto Sans KR,sans-serif">${label} (${f>=0?'+':''}${f})</text>`;
    }).join('')}
    <circle cx="260" cy="${30+4*24+10}" r="8" fill="${c.blue}"/><text x="280" y="${30+4*24+14}" font-size="9" fill="${c.blue}" font-weight="700" font-family="Noto Sans KR,sans-serif">출발</text>
    <path d="M260 ${30+4*24} L260 ${30+1*24+12}" fill="none" stroke="${c.green}" stroke-width="3" marker-end="url(#arrowE2)"/>
    <text x="280" y="${30+1*24+14}" font-size="9" fill="${c.green}" font-weight="700" font-family="Noto Sans KR,sans-serif">도착!</text>
    <text x="150" y="198" text-anchor="middle" font-size="11" font-weight="700" fill="${c.purple}" font-family="Noto Sans KR,sans-serif">(−3) + 5 = +2 ✓</text>
    <defs><marker id="arrowE2" markerWidth="8" markerHeight="8" refX="4" refY="7" orient="auto"><polygon points="0,0 4,8 8,0" fill="${c.green}"/></marker></defs>
  </svg>`;
}

function diagramStorySubmarine(unitColor) {
  const c = _svgColors();
  return `<svg viewBox="0 0 360 140" width="100%" xmlns="http://www.w3.org/2000/svg">
    <text x="180" y="16" text-anchor="middle" font-size="12" font-weight="700" fill="${c.accent}" font-family="Noto Sans KR,sans-serif">잠수함: −200m → +50m 상승</text>
    <rect x="20" y="30" width="320" height="3" fill="${c.blue}" opacity="0.5"/>
    <text x="350" y="34" font-size="9" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">해수면(0m)</text>
    <line x1="50" y1="30" x2="50" y2="130" stroke="${c.border}" stroke-width="1" stroke-dasharray="3,3"/>
    ${[0,-50,-100,-150,-200].map((d,i) => {
      const y = 30 + i * 25;
      return `<text x="40" y="${y+4}" text-anchor="end" font-size="9" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">${d}m</text>
        <line x1="45" y1="${y}" x2="55" y2="${y}" stroke="${c.muted}" stroke-width="1"/>`;
    }).join('')}
    <text x="140" y="134" font-size="20" text-anchor="middle">🚢</text>
    <text x="140" y="118" text-anchor="middle" font-size="9" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">−200m</text>
    <path d="M160 125 L160 85" fill="none" stroke="${c.green}" stroke-width="3" marker-end="url(#arrowS2)"/>
    <text x="190" y="105" font-size="10" font-weight="600" fill="${c.green}" font-family="Noto Sans KR,sans-serif">+50m ↑</text>
    <text x="240" y="90" font-size="9" font-weight="700" fill="${c.purple}" font-family="Noto Sans KR,sans-serif">→ −150m (아직 해저!)</text>
    <defs><marker id="arrowS2" markerWidth="8" markerHeight="8" refX="4" refY="0" orient="auto"><polygon points="0,8 4,0 8,8" fill="${c.green}"/></marker></defs>
  </svg>`;
}

// ══════════════════════════════════════════════════════════════
// 개념 다이어그램 (기존 유지 + 신규)
// ══════════════════════════════════════════════════════════════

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
    <text x="60" y="80" text-anchor="middle" font-size="11" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">0, −1, −2…</text>
    <text x="350" y="90" text-anchor="middle" font-size="11" fill="${c.purple}" font-family="Noto Sans KR,sans-serif">½, −⅓…</text>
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
    <circle cx="${220-3*36}" cy="55" r="7" fill="${c.red}"/><text x="${220-3*36}" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="${c.red}" font-family="Noto Sans KR,sans-serif">−3</text>
    <circle cx="${220+3*36}" cy="55" r="7" fill="${c.blue}"/><text x="${220+3*36}" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">+3</text>
    <path d="M${220-3*36} 30 Q${220} 10 ${220+3*36} 30" fill="none" stroke="${c.accent}" stroke-width="2" stroke-dasharray="5,3"/>
    <text x="220" y="16" text-anchor="middle" font-size="12" font-weight="700" fill="${c.accent}" font-family="Noto Sans KR,sans-serif">거리 = 3 = 거리</text>
  </svg>`;
}

function diagramAddSub(unitColor) {
  const c = _svgColors();
  return `<svg viewBox="0 0 460 130" width="100%" xmlns="http://www.w3.org/2000/svg">
    <text x="230" y="14" text-anchor="middle" font-size="12" font-weight="700" fill="${c.accent}" font-family="Noto Sans KR,sans-serif">수직선 덧셈·뺄셈</text>
    <line x1="20" y1="50" x2="440" y2="50" stroke="${c.muted}" stroke-width="2"/>
    ${[-8,-7,-6,-5,-4,-3,-2,-1,0,1,2,3].map(i => {
      const x = 250 + i * 22;
      return `<line x1="${x}" y1="46" x2="${x}" y2="54" stroke="${c.border}" stroke-width="1"/>
        <text x="${x}" y="68" text-anchor="middle" font-size="9" fill="${i===0?c.text:c.muted}" font-weight="${i===0?'700':'400'}" font-family="Noto Sans KR,sans-serif">${i}</text>`;
    }).join('')}
    <circle cx="${250-3*22}" cy="50" r="5" fill="${c.red}"/>
    <path d="M${250-3*22} 40 L${250-8*22} 40" fill="none" stroke="${c.blue}" stroke-width="2.5" marker-end="url(#arrowAS)"/>
    <text x="${250-5.5*22}" y="34" text-anchor="middle" font-size="9" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">+(−5) = −8</text>
    <circle cx="${250-3*22}" cy="50" r="5" fill="${c.red}"/>
    <path d="M${250-3*22} 80 L${250+2*22} 80" fill="none" stroke="${c.green}" stroke-width="2.5" marker-end="url(#arrowAS2)"/>
    <text x="${250-0.5*22}" y="96" text-anchor="middle" font-size="9" font-weight="700" fill="${c.green}" font-family="Noto Sans KR,sans-serif">−(−5)=+5 → +2</text>
    <text x="230" y="120" text-anchor="middle" font-size="11" font-weight="700" fill="${c.purple}" font-family="Noto Sans KR,sans-serif">빼기 음수 = 방향 뒤집기 = 더하기!</text>
    <defs>
      <marker id="arrowAS" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><polygon points="0,0 8,4 0,8" fill="${c.blue}"/></marker>
      <marker id="arrowAS2" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><polygon points="0,0 8,4 0,8" fill="${c.green}"/></marker>
    </defs>
  </svg>`;
}

function diagramMultSign(unitColor) {
  const c = _svgColors();
  const rows = [[3,2,6],[3,1,3],[3,0,0],[3,-1,-3],[3,-2,-6]];
  let html = `<text x="200" y="16" text-anchor="middle" font-size="12" font-weight="700" fill="${c.accent}" font-family="Noto Sans KR,sans-serif">곱셈 패턴: 결과가 3씩 줄어든다!</text>`;
  rows.forEach((r,i) => {
    const y = 28 + i * 26;
    const sign = r[2] > 0 ? '+' : r[2] === 0 ? '' : '';
    const clr = r[2] > 0 ? c.green : r[2] < 0 ? c.red : c.accent;
    html += `<text x="60" y="${y+16}" text-anchor="middle" font-size="13" fill="${c.text}" font-weight="600" font-family="Noto Sans KR,sans-serif">${r[0]} × (${r[1]>=0?'+':''}${r[1]})</text>`;
    html += `<text x="160" y="${y+16}" text-anchor="middle" font-size="13" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">=</text>`;
    html += `<text x="210" y="${y+16}" text-anchor="middle" font-size="14" font-weight="700" fill="${clr}" font-family="Noto Sans KR,sans-serif">${r[2]>=0?'+':''}${r[2]}</text>`;
    if (i < 4) html += `<text x="280" y="${y+22}" font-size="10" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">↓ 3씩 감소</text>`;
  });
  html += `<text x="200" y="168" text-anchor="middle" font-size="11" font-weight="700" fill="${c.purple}" font-family="Noto Sans KR,sans-serif">패턴이 계속되려면 → 3×(−1)은 반드시 −3!</text>`;
  return `<svg viewBox="0 0 400 180" width="100%" xmlns="http://www.w3.org/2000/svg">${html}</svg>`;
}

function diagramDivSign(unitColor) {
  const c = _svgColors();
  const pairs = [
    ['(+12)÷(+3)','= +4','같은 부호 → +',c.green],
    ['(−12)÷(−3)','= +4','같은 부호 → +',c.green],
    ['(+12)÷(−3)','= −4','다른 부호 → −',c.red],
    ['(−12)÷(+3)','= −4','다른 부호 → −',c.red]
  ];
  let html = `<text x="210" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="${c.accent}" font-family="Noto Sans KR,sans-serif">나눗셈 부호 = 곱셈 부호!</text>`;
  pairs.forEach((p,i) => {
    const y = 30 + i * 30;
    html += `<text x="30" y="${y+20}" font-size="13" fill="${c.text}" font-weight="600" font-family="Noto Sans KR,sans-serif">${p[0]}</text>`;
    html += `<text x="200" y="${y+20}" font-size="14" font-weight="700" fill="${p[3]}" font-family="Noto Sans KR,sans-serif">${p[1]}</text>`;
    html += `<text x="290" y="${y+20}" font-size="10" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">${p[2]}</text>`;
  });
  html += `<text x="210" y="165" text-anchor="middle" font-size="11" font-weight="700" fill="${c.purple}" font-family="Noto Sans KR,sans-serif">곱셈 규칙 외우면 나눗셈은 공짜!</text>`;
  return `<svg viewBox="0 0 420 175" width="100%" xmlns="http://www.w3.org/2000/svg">${html}</svg>`;
}

function diagramFracMult(unitColor) {
  const c = _svgColors();
  // 시각 격자: 3/4 × 2/3 = 6/12 = 1/2
  let html = `<text x="220" y="16" text-anchor="middle" font-size="12" font-weight="700" fill="${c.accent}" font-family="Noto Sans KR,sans-serif">분수 곱셈 격자: 3/4 × 2/3</text>`;
  // 4×3 격자
  const gx = 80, gy = 28, cs = 30;
  for (let r = 0; r < 3; r++) {
    for (let col = 0; col < 4; col++) {
      const x = gx + col * cs, y = gy + r * cs;
      const inCol = col < 3; // 3/4 → 3칸
      const inRow = r < 2;   // 2/3 → 2행
      const bg = (inCol && inRow) ? c.purple+'55' : inCol ? c.blue+'22' : inRow ? c.green+'22' : c.surface;
      html += `<rect x="${x}" y="${y}" width="${cs}" height="${cs}" fill="${bg}" stroke="${c.border}" stroke-width="1"/>`;
    }
  }
  html += `<text x="${gx+2*cs}" y="${gy+3*cs+16}" text-anchor="middle" font-size="10" fill="${c.blue}" font-weight="600" font-family="Noto Sans KR,sans-serif">← 3/4 →</text>`;
  html += `<text x="${gx-8}" y="${gy+1.5*cs}" text-anchor="end" font-size="10" fill="${c.green}" font-weight="600" font-family="Noto Sans KR,sans-serif" transform="rotate(-90,${gx-12},${gy+1.5*cs})">2/3</text>`;
  // 결과 설명
  html += `<text x="300" y="50" font-size="11" fill="${c.text}" font-weight="600" font-family="Noto Sans KR,sans-serif">전체: 4×3 = 12칸</text>`;
  html += `<text x="300" y="70" font-size="11" fill="${c.purple}" font-weight="700" font-family="Noto Sans KR,sans-serif">색칠: 3×2 = 6칸</text>`;
  html += `<text x="300" y="90" font-size="11" fill="${c.text}" font-weight="600" font-family="Noto Sans KR,sans-serif">→ 6/12 = 1/2</text>`;
  html += `<text x="300" y="115" font-size="11" fill="${c.red}" font-weight="700" font-family="Noto Sans KR,sans-serif">부호: (−)×(+) = −</text>`;
  html += `<text x="300" y="135" font-size="13" fill="${c.accent}" font-weight="700" font-family="Noto Sans KR,sans-serif">답: −1/2</text>`;
  return `<svg viewBox="0 0 440 150" width="100%" xmlns="http://www.w3.org/2000/svg">${html}</svg>`;
}

function diagramSignTable(unitColor) {
  const c = _svgColors();
  const data = [['×÷','(+)','(−)'],['(+)','+','−'],['(−)','−','+']];
  let html = `<text x="235" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="${c.accent}" font-family="Noto Sans KR,sans-serif">부호 규칙 총정리</text>`;
  data.forEach((row,ri) => {
    row.forEach((cell,ci) => {
      const x = 100 + ci * 90, y = 28 + ri * 40;
      const isHeader = ri === 0 || ci === 0;
      const isPositive = cell === '+';
      const isNegative = cell === '-';
      const bg = isHeader ? c.light : (isPositive ? (c.green+'22') : (isNegative ? (c.red+'22') : c.surface));
      const fg = isHeader ? c.text : (isPositive ? c.green : (isNegative ? c.red : c.text));
      html += `<rect x="${x}" y="${y}" width="80" height="32" rx="6" fill="${bg}" stroke="${c.border}" stroke-width="1"/>`;
      html += `<text x="${x+40}" y="${y+22}" text-anchor="middle" font-size="${isHeader?'13':'16'}" font-weight="700" fill="${fg}" font-family="Noto Sans KR,sans-serif">${cell}</text>`;
    });
  });
  html += `<text x="235" y="155" text-anchor="middle" font-size="11" fill="${c.purple}" font-weight="600" font-family="Noto Sans KR,sans-serif">음수 짝수개 → + / 음수 홀수개 → −</text>`;
  return `<svg viewBox="0 0 470 170" width="100%" xmlns="http://www.w3.org/2000/svg">${html}</svg>`;
}

// ══════════════════════════════════════════════════════════════
// visualExplain 다이어그램
// ══════════════════════════════════════════════════════════════

function diagramNumberLineMove(unitColor) {
  const c = _svgColors();
  return `<svg viewBox="0 0 420 90" width="100%" xmlns="http://www.w3.org/2000/svg">
    <text x="210" y="14" text-anchor="middle" font-size="11" font-weight="700" fill="${c.accent}" font-family="Noto Sans KR,sans-serif">−3과 +3은 0에서 같은 거리!</text>
    <line x1="30" y1="45" x2="390" y2="45" stroke="${c.muted}" stroke-width="2"/>
    ${[-5,-4,-3,-2,-1,0,1,2,3,4,5].map(i => {
      const x = 210 + i * 32;
      return `<line x1="${x}" y1="41" x2="${x}" y2="49" stroke="${c.border}" stroke-width="1"/>
        <text x="${x}" y="64" text-anchor="middle" font-size="9" fill="${i===0?c.text:c.muted}" font-weight="${i===0?'700':'400'}" font-family="Noto Sans KR,sans-serif">${i}</text>`;
    }).join('')}
    <circle cx="${210-3*32}" cy="45" r="6" fill="${c.red}"/>
    <circle cx="${210+3*32}" cy="45" r="6" fill="${c.blue}"/>
    <path d="M${210-3*32} 32 Q210 18 ${210+3*32} 32" fill="none" stroke="${c.accent}" stroke-width="2" stroke-dasharray="4,2"/>
    <text x="210" y="22" text-anchor="middle" font-size="10" font-weight="700" fill="${c.accent}" font-family="Noto Sans KR,sans-serif">|−3| = 3 = |+3|</text>
    <text x="210" y="82" text-anchor="middle" font-size="10" fill="${c.purple}" font-weight="600" font-family="Noto Sans KR,sans-serif">방향은 다르지만 거리는 같다!</text>
  </svg>`;
}

function diagramAddSubArrows(unitColor) {
  const c = _svgColors();
  return `<svg viewBox="0 0 440 100" width="100%" xmlns="http://www.w3.org/2000/svg">
    <text x="220" y="14" text-anchor="middle" font-size="11" font-weight="700" fill="${c.accent}" font-family="Noto Sans KR,sans-serif">(−3)+5 단계별 이동</text>
    <line x1="20" y1="50" x2="420" y2="50" stroke="${c.muted}" stroke-width="2"/>
    ${[-5,-4,-3,-2,-1,0,1,2,3,4,5].map(i => {
      const x = 220 + i * 35;
      return `<line x1="${x}" y1="46" x2="${x}" y2="54" stroke="${c.border}" stroke-width="1"/>
        <text x="${x}" y="68" text-anchor="middle" font-size="9" fill="${i===0?c.text:c.muted}" font-weight="${i===0?'700':'400'}" font-family="Noto Sans KR,sans-serif">${i}</text>`;
    }).join('')}
    <circle cx="${220-3*35}" cy="50" r="6" fill="${c.red}"/>
    <text x="${220-3*35}" y="40" text-anchor="middle" font-size="9" font-weight="700" fill="${c.red}" font-family="Noto Sans KR,sans-serif">−3</text>
    <path d="M${220-3*35+8} 38 L${220+2*35-8} 38" fill="none" stroke="${c.green}" stroke-width="2.5" marker-end="url(#arrowASA)"/>
    <text x="${220-0.5*35}" y="32" text-anchor="middle" font-size="9" font-weight="700" fill="${c.green}" font-family="Noto Sans KR,sans-serif">+5 (오른쪽!)</text>
    <circle cx="${220+2*35}" cy="50" r="6" fill="${c.green}"/>
    <text x="${220+2*35}" y="82" text-anchor="middle" font-size="10" font-weight="700" fill="${c.green}" font-family="Noto Sans KR,sans-serif">+2 도착!</text>
    <defs><marker id="arrowASA" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><polygon points="0,0 8,4 0,8" fill="${c.green}"/></marker></defs>
  </svg>`;
}

function diagramMultPattern(unitColor) {
  const c = _svgColors();
  const items = [['3×(+3)','= +9'],['3×(+2)','= +6'],['3×(+1)','= +3'],['3× 0','=  0'],['3×(−1)','= −3'],['3×(−2)','= −6']];
  let html = `<text x="180" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="${c.accent}" font-family="Noto Sans KR,sans-serif">3씩 줄어드는 패턴 → 음수 곱 발견!</text>`;
  items.forEach((it,i) => {
    const y = 24 + i * 22;
    const val = [9,6,3,0,-3,-6][i];
    const clr = val > 0 ? c.green : val < 0 ? c.red : c.accent;
    html += `<text x="60" y="${y+16}" font-size="12" fill="${c.text}" font-weight="600" font-family="Noto Sans KR,sans-serif">${it[0]}</text>`;
    html += `<text x="180" y="${y+16}" font-size="13" font-weight="700" fill="${clr}" font-family="Noto Sans KR,sans-serif">${it[1]}</text>`;
    if (i < 5) html += `<text x="250" y="${y+22}" font-size="9" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">↓ −3</text>`;
  });
  return `<svg viewBox="0 0 360 165" width="100%" xmlns="http://www.w3.org/2000/svg">${html}</svg>`;
}

function diagramFracGrid(unitColor) {
  const c = _svgColors();
  // 4등분 × 3등분 = 12칸, 3/4 × 2/3 = 6/12 격자
  let html = `<text x="180" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="${c.accent}" font-family="Noto Sans KR,sans-serif">피자를 격자로 나눠 곱 구하기</text>`;
  const gx=50,gy=26,cs=35;
  for(let r=0;r<3;r++){for(let col=0;col<4;col++){
    const x=gx+col*cs,y=gy+r*cs;
    const overlap=col<3&&r<2;
    const bg=overlap?c.purple+'55':c.surface;
    html+=`<rect x="${x}" y="${y}" width="${cs}" height="${cs}" fill="${bg}" stroke="${c.border}" stroke-width="1"/>`;
  }}
  html+=`<text x="${gx+1.5*cs}" y="${gy-4}" text-anchor="middle" font-size="10" fill="${c.blue}" font-weight="600" font-family="Noto Sans KR,sans-serif">3/4</text>`;
  html+=`<text x="${gx-6}" y="${gy+cs}" text-anchor="end" font-size="10" fill="${c.green}" font-weight="600" font-family="Noto Sans KR,sans-serif">2/3</text>`;
  html+=`<text x="280" y="50" font-size="11" fill="${c.purple}" font-weight="700" font-family="Noto Sans KR,sans-serif">보라색 = 3×2 = 6칸</text>`;
  html+=`<text x="280" y="70" font-size="11" fill="${c.text}" font-family="Noto Sans KR,sans-serif">전체 = 4×3 = 12칸</text>`;
  html+=`<text x="280" y="95" font-size="12" fill="${c.accent}" font-weight="700" font-family="Noto Sans KR,sans-serif">6/12 = 1/2!</text>`;
  return `<svg viewBox="0 0 400 135" width="100%" xmlns="http://www.w3.org/2000/svg">${html}</svg>`;
}

// ══════════════════════════════════════════════════════════════
// 문제 풀이 다이어그램
// ══════════════════════════════════════════════════════════════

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

function diagramProbU2P5() {
  const c = _svgColors();
  return `<svg viewBox="0 0 400 90" xmlns="http://www.w3.org/2000/svg">
    <text x="200" y="14" text-anchor="middle" font-size="11" font-weight="700" fill="${c.purple}" font-family="Noto Sans KR,sans-serif">(−7)−(−3) = (−7)+(+3)</text>
    <line x1="20" y1="45" x2="380" y2="45" stroke="${c.muted}" stroke-width="2"/>
    ${[-8,-7,-6,-5,-4,-3,-2,-1,0].map(n => {
      const x = 350 + n*40;
      return `<line x1="${x}" y1="41" x2="${x}" y2="49" stroke="${c.border}" stroke-width="1"/>
      <text x="${x}" y="62" text-anchor="middle" font-size="9" fill="${n===0?c.text:c.muted}" font-family="Noto Sans KR,sans-serif">${n}</text>`;
    }).join('')}
    <circle cx="${350-7*40}" cy="45" r="5" fill="${c.red}"/>
    <path d="M${350-7*40+7} 35 L${350-4*40-7} 35" fill="none" stroke="${c.green}" stroke-width="2.5" marker-end="url(#arrowP5)"/>
    <text x="${350-5.5*40}" y="28" text-anchor="middle" font-size="9" font-weight="700" fill="${c.green}" font-family="Noto Sans KR,sans-serif">+3 →</text>
    <circle cx="${350-4*40}" cy="45" r="6" fill="${c.green}"/>
    <text x="${350-4*40}" y="80" text-anchor="middle" font-size="10" font-weight="700" fill="${c.green}" font-family="Noto Sans KR,sans-serif">−4!</text>
    <defs><marker id="arrowP5" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><polygon points="0,0 8,4 0,8" fill="${c.green}"/></marker></defs>
  </svg>`;
}

function diagramProbU2P6() {
  const c = _svgColors();
  return `<svg viewBox="0 0 340 70" xmlns="http://www.w3.org/2000/svg">
    <text x="170" y="16" text-anchor="middle" font-size="12" font-weight="700" fill="${c.accent}" font-family="Noto Sans KR,sans-serif">(−4) × (+5) = ?</text>
    <rect x="30" y="28" width="120" height="28" rx="8" fill="${c.red}22" stroke="${c.red}" stroke-width="1.5"/>
    <text x="90" y="46" text-anchor="middle" font-size="11" font-weight="600" fill="${c.red}" font-family="Noto Sans KR,sans-serif">부호: (−)×(+) = −</text>
    <rect x="190" y="28" width="120" height="28" rx="8" fill="${c.blue}22" stroke="${c.blue}" stroke-width="1.5"/>
    <text x="250" y="46" text-anchor="middle" font-size="11" font-weight="600" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">크기: 4×5 = 20</text>
    <text x="170" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="${c.purple}" font-family="Noto Sans KR,sans-serif">→ −20</text>
  </svg>`;
}

function diagramProbU2P7() {
  const c = _svgColors();
  return `<svg viewBox="0 0 380 80" xmlns="http://www.w3.org/2000/svg">
    <text x="190" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="${c.accent}" font-family="Noto Sans KR,sans-serif">(−2/3) × (3/4) 3단계</text>
    <rect x="10" y="26" width="110" height="24" rx="6" fill="${c.red}22" stroke="${c.red}" stroke-width="1"/>
    <text x="65" y="42" text-anchor="middle" font-size="10" font-weight="600" fill="${c.red}" font-family="Noto Sans KR,sans-serif">① (−)×(+)=−</text>
    <rect x="135" y="26" width="110" height="24" rx="6" fill="${c.blue}22" stroke="${c.blue}" stroke-width="1"/>
    <text x="190" y="42" text-anchor="middle" font-size="10" font-weight="600" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">② 2×3/3×4=6/12</text>
    <rect x="260" y="26" width="110" height="24" rx="6" fill="${c.green}22" stroke="${c.green}" stroke-width="1"/>
    <text x="315" y="42" text-anchor="middle" font-size="10" font-weight="600" fill="${c.green}" font-family="Noto Sans KR,sans-serif">③ 약분 → 1/2</text>
    <text x="190" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="${c.purple}" font-family="Noto Sans KR,sans-serif">답: −1/2</text>
  </svg>`;
}

function diagramProbU2P9() {
  const c = _svgColors();
  return `<svg viewBox="0 0 380 80" xmlns="http://www.w3.org/2000/svg">
    <text x="190" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="${c.accent}" font-family="Noto Sans KR,sans-serif">(−1/2)² × (−8) 단계별</text>
    <rect x="10" y="26" width="120" height="24" rx="6" fill="${c.green}22" stroke="${c.green}" stroke-width="1"/>
    <text x="70" y="42" text-anchor="middle" font-size="10" font-weight="600" fill="${c.green}" font-family="Noto Sans KR,sans-serif">(−1/2)² = +1/4</text>
    <text x="145" y="42" font-size="14" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">→</text>
    <rect x="160" y="26" width="100" height="24" rx="6" fill="${c.red}22" stroke="${c.red}" stroke-width="1"/>
    <text x="210" y="42" text-anchor="middle" font-size="10" font-weight="600" fill="${c.red}" font-family="Noto Sans KR,sans-serif">×(−8) = −2</text>
    <text x="190" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="${c.purple}" font-family="Noto Sans KR,sans-serif">답: −2</text>
  </svg>`;
}

function diagramProbU2P10() {
  const c = _svgColors();
  return `<svg viewBox="0 0 440 100" xmlns="http://www.w3.org/2000/svg">
    <text x="220" y="14" text-anchor="middle" font-size="11" font-weight="700" fill="${c.accent}" font-family="Noto Sans KR,sans-serif">−2 + 3×(−4) − (−6)÷2 순서</text>
    <rect x="10" y="24" width="130" height="22" rx="6" fill="${c.blue}22" stroke="${c.blue}" stroke-width="1"/>
    <text x="75" y="39" text-anchor="middle" font-size="10" font-weight="600" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">① 3×(−4) = −12</text>
    <rect x="155" y="24" width="130" height="22" rx="6" fill="${c.blue}22" stroke="${c.blue}" stroke-width="1"/>
    <text x="220" y="39" text-anchor="middle" font-size="10" font-weight="600" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">② (−6)÷2 = −3</text>
    <rect x="50" y="54" width="300" height="22" rx="6" fill="${c.green}22" stroke="${c.green}" stroke-width="1"/>
    <text x="200" y="69" text-anchor="middle" font-size="10" font-weight="600" fill="${c.green}" font-family="Noto Sans KR,sans-serif">③ −2 + (−12) − (−3) = −2 −12 +3 = −11</text>
    <text x="220" y="94" text-anchor="middle" font-size="13" font-weight="700" fill="${c.purple}" font-family="Noto Sans KR,sans-serif">답: −11</text>
  </svg>`;
}

// ══════════════════════════════════════════════════════════════
// DIAGRAM_MAP 등록
// ══════════════════════════════════════════════════════════════
Object.assign(DIAGRAM_MAP, {
  // 개념 다이어그램
  diagramNumberSystem, diagramAbsValue, diagramAddSub, diagramMultSign,
  diagramDivSign, diagramFracMult, diagramSignTable,
  // Hook/Why/Story 비주얼
  diagramHookDebt, diagramWhyThermometer, diagramStoryElevator, diagramStorySubmarine,
  // visualExplain
  diagramNumberLineMove, diagramAddSubArrows, diagramMultPattern, diagramFracGrid,
  // 문제 다이어그램
  diagramProbU2P1, diagramProbU2P4, diagramProbU2P5, diagramProbU2P6,
  diagramProbU2P7, diagramProbU2P9, diagramProbU2P10,
});
