// ══════════════════════════════════════════════════════════════
// unit1-diagrams.js — 1단원: 소인수분해 (다이어그램 함수)
// ══════════════════════════════════════════════════════════════

// ══════════════════════════════════════════════════════════════
// 개념 다이어그램
// ══════════════════════════════════════════════════════════════

function diagramPrimeGrid(unitColor) {
  const c = _svgColors();
  const nums = [1,2,3,4,5,6,7,8,9,10,11,12];
  const primes = new Set([2,3,5,7,11]);
  let cells = '';
  nums.forEach((n,i) => {
    const col = i % 6, row = Math.floor(i / 6);
    const x = 20 + col * 75, y = 12 + row * 52;
    const isPrime = primes.has(n);
    cells += `<rect x="${x}" y="${y}" width="65" height="42" rx="8" fill="${isPrime ? (c.blue+'22') : c.light}" stroke="${isPrime ? c.blue : c.border}" stroke-width="${isPrime?2:1}"/>`;
    cells += `<text x="${x+32}" y="${y+26}" text-anchor="middle" font-size="15" font-weight="${isPrime?'700':'400'}" fill="${isPrime ? c.blue : c.muted}" font-family="Noto Sans KR,sans-serif">${n}</text>`;
    if (isPrime) cells += `<text x="${x+56}" y="${y+14}" font-size="9" fill="${c.green}" font-weight="700" font-family="Noto Sans KR,sans-serif">P</text>`;
  });
  return `<svg viewBox="0 0 470 120" width="100%" xmlns="http://www.w3.org/2000/svg">${cells}
    <text x="235" y="114" text-anchor="middle" font-size="11" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">P = 소수 (약수가 딱 2개)</text></svg>`;
}

function diagramDivLadder(unitColor) {
  const c = _svgColors();
  const steps = [{d:2,q:30},{d:2,q:15},{d:3,q:5},{d:5,q:1}];
  let rows = '', y = 10;
  rows += `<text x="140" y="${y+16}" text-anchor="middle" font-size="16" font-weight="700" fill="${c.text}" font-family="Noto Sans KR,sans-serif">60</text>`;
  y += 28;
  steps.forEach((s,i) => {
    rows += `<text x="40" y="${y+16}" text-anchor="middle" font-size="14" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">${s.d}</text>`;
    rows += `<line x1="70" y1="${y-2}" x2="210" y2="${y-2}" stroke="${c.border}" stroke-width="2"/>`;
    rows += `<text x="140" y="${y+16}" text-anchor="middle" font-size="14" font-weight="600" fill="${c.text}" font-family="Noto Sans KR,sans-serif">${s.q === 1 ? '(끝)' : (i===0?30:s.q)}</text>`;
    y += 32;
  });
  rows += `<text x="300" y="70" text-anchor="start" font-size="13" font-weight="700" fill="${c.green}" font-family="Noto Sans KR,sans-serif">60 = 2² × 3 × 5</text>`;
  rows += `<text x="300" y="92" text-anchor="start" font-size="11" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">왼쪽의 소수들을 모아서 정리!</text>`;
  return `<svg viewBox="0 0 460 150" width="100%" xmlns="http://www.w3.org/2000/svg">${rows}</svg>`;
}

function diagramDivisorGrid(unitColor) {
  const c = _svgColors();
  let html = '';
  const header = ['','3⁰=1','3¹=3'];
  const rows = [['2⁰=1','1','3'],['2¹=2','2','6'],['2²=4','4','12']];
  let y = 5;
  header.forEach((h,i) => {
    const x = 80 + i * 110;
    html += `<text x="${x}" y="${y+16}" text-anchor="middle" font-size="12" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">${h}</text>`;
  });
  y += 28;
  rows.forEach((row,ri) => {
    row.forEach((cell,ci) => {
      const x = 25 + ci * 110;
      if (ci === 0) {
        html += `<text x="${x+55}" y="${y+18}" text-anchor="middle" font-size="12" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">${cell}</text>`;
      } else {
        html += `<rect x="${x+20}" y="${y}" width="80" height="28" rx="6" fill="${c.light}" stroke="${c.border}" stroke-width="1"/>`;
        html += `<text x="${x+60}" y="${y+19}" text-anchor="middle" font-size="14" font-weight="700" fill="${c.text}" font-family="Noto Sans KR,sans-serif">${cell}</text>`;
      }
    });
    y += 34;
  });
  html += `<text x="195" y="${y+10}" text-anchor="middle" font-size="11" fill="${c.green}" font-weight="600" font-family="Noto Sans KR,sans-serif">12 = 2² × 3 → 약수 (2+1)(1+1) = 6개</text>`;
  return `<svg viewBox="0 0 390 ${y+20}" width="100%" xmlns="http://www.w3.org/2000/svg">${html}</svg>`;
}

function diagramGCD(unitColor) {
  const c = _svgColors();
  // 12 = 2² × 3, 18 = 2 × 3² → GCD = 2 × 3 = 6
  const data = [
    {p:'2', a:2, b:1, min:1},
    {p:'3', a:1, b:2, min:1}
  ];
  let html = '';
  const hdr = ['소인수','A=12','B=18','작은 지수=최대공약수'];
  hdr.forEach((h,i) => {
    const x = 20 + i * 110;
    html += `<rect x="${x}" y="5" width="100" height="28" rx="6" fill="${i===3?c.green+'22':c.blue+'22'}"/>`;
    html += `<text x="${x+50}" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="${i===3?c.green:c.blue}" font-family="Noto Sans KR,sans-serif">${h}</text>`;
  });
  data.forEach((d,ri) => {
    const y = 40 + ri * 34;
    const vals = [d.p, d.a+'', d.b+'', d.min+''];
    vals.forEach((v,ci) => {
      const x = 20 + ci * 110;
      const isMin = ci === 3;
      html += `<rect x="${x}" y="${y}" width="100" height="28" rx="6" fill="${isMin?c.green+'11':c.light}" stroke="${isMin?c.green:c.border}" stroke-width="${isMin?2:1}"/>`;
      html += `<text x="${x+50}" y="${y+19}" text-anchor="middle" font-size="13" font-weight="${isMin?'700':'600'}" fill="${isMin?c.green:c.text}" font-family="Noto Sans KR,sans-serif">${v}</text>`;
    });
  });
  html += `<text x="230" y="125" text-anchor="middle" font-size="12" font-weight="700" fill="${c.green}" font-family="Noto Sans KR,sans-serif">최대공약수(12,18) = 2¹ × 3¹ = 6</text>`;
  return `<svg viewBox="0 0 460 140" width="100%" xmlns="http://www.w3.org/2000/svg">${html}</svg>`;
}

function diagramLCM(unitColor) {
  const c = _svgColors();
  const data = [
    {p:'2', a:2, b:1, max:2},
    {p:'3', a:1, b:2, max:2}
  ];
  let html = '';
  const hdr = ['소인수','A=12','B=18','큰 지수=최소공배수'];
  hdr.forEach((h,i) => {
    const x = 20 + i * 110;
    html += `<rect x="${x}" y="5" width="100" height="28" rx="6" fill="${i===3?c.blue+'22':c.blue+'22'}"/>`;
    html += `<text x="${x+50}" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">${h}</text>`;
  });
  data.forEach((d,ri) => {
    const y = 40 + ri * 34;
    const vals = [d.p, d.a+'', d.b+'', d.max+''];
    vals.forEach((v,ci) => {
      const x = 20 + ci * 110;
      const isMax = ci === 3;
      html += `<rect x="${x}" y="${y}" width="100" height="28" rx="6" fill="${isMax?c.blue+'11':c.light}" stroke="${isMax?c.blue:c.border}" stroke-width="${isMax?2:1}"/>`;
      html += `<text x="${x+50}" y="${y+19}" text-anchor="middle" font-size="13" font-weight="${isMax?'700':'600'}" fill="${isMax?c.blue:c.text}" font-family="Noto Sans KR,sans-serif">${v}</text>`;
    });
  });
  html += `<text x="230" y="125" text-anchor="middle" font-size="12" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">최소공배수(12,18) = 2² × 3² = 36</text>`;
  return `<svg viewBox="0 0 460 140" width="100%" xmlns="http://www.w3.org/2000/svg">${html}</svg>`;
}

// ── 문제 다이어그램 ──
function diagramProbU1P1() {
  const c = _svgColors();
  const nums = [1,2,3,4,5,6,7,8,9];
  const divCounts = [1,2,2,3,2,4,2,4,3];
  const primes = [2,3,5,7];
  let cells = '';
  nums.forEach((n,i) => {
    const x = (i%3)*100+30, y = Math.floor(i/3)*56+30;
    const isPrime = primes.includes(n);
    cells += `<rect x="${x}" y="${y}" width="80" height="40" rx="8" fill="${isPrime?c.blue+'22':c.surface}" stroke="${isPrime?c.blue:c.border}" stroke-width="${isPrime?2.5:1}"/>`;
    cells += `<text x="${x+20}" y="${y+26}" font-size="15" font-weight="700" fill="${isPrime?c.blue:c.text}" font-family="Noto Sans KR,sans-serif">${n}</text>`;
    cells += `<text x="${x+50}" y="${y+26}" font-size="10" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">약수${divCounts[i]}개</text>`;
  });
  return `<svg viewBox="0 0 340 210" xmlns="http://www.w3.org/2000/svg">
    <text x="170" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">1~9 약수 개수 (소수=약수 2개, 강조 표시)</text>
    ${cells}
    <text x="170" y="205" text-anchor="middle" font-size="10" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">약수가 딱 2개인 수 = 소수!</text>
  </svg>`;
}

function diagramProbU1P2() {
  const c = _svgColors();
  const steps = [{val:48,div:2},{val:24,div:2},{val:12,div:2},{val:6,div:2},{val:3,div:''}];
  let rects = '';
  steps.forEach((s,i) => {
    const y = i*42+30;
    rects += `<rect x="100" y="${y}" width="60" height="30" rx="6" fill="${s.div?c.surface:c.blue+'22'}" stroke="${s.div?c.border:c.blue}" stroke-width="${s.div?1:2}"/>`;
    rects += `<text x="130" y="${y+20}" text-anchor="middle" font-size="14" font-weight="700" fill="${s.div?c.text:c.blue}" font-family="Noto Sans KR,sans-serif">${s.val}</text>`;
    if (s.div) {
      rects += `<text x="80" y="${y+20}" text-anchor="middle" font-size="12" font-weight="700" fill="${c.red}" font-family="Noto Sans KR,sans-serif">÷${s.div}</text>`;
      rects += `<line x1="130" y1="${y+30}" x2="130" y2="${y+42}" stroke="${c.muted}" stroke-width="1.5"/>`;
      rects += `<polygon points="126,${y+40} 134,${y+40} 130,${y+44}" fill="${c.muted}"/>`;
    }
  });
  return `<svg viewBox="0 0 260 260" xmlns="http://www.w3.org/2000/svg">
    <text x="130" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">48 나눗셈 사다리</text>
    ${rects}
    <text x="130" y="250" text-anchor="middle" font-size="11" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">결과: 2⁴ × 3</text>
  </svg>`;
}

function diagramProbU1P3() {
  const c = _svgColors();
  let cells = '';
  const pows2 = ['2⁰','2¹','2²','2³'];
  const pows3 = ['3⁰','3¹','3²'];
  cells += `<rect x="0" y="0" width="60" height="32" rx="4" fill="${c.blue}22"/>`;
  cells += `<text x="30" y="21" text-anchor="middle" font-size="10" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">×</text>`;
  pows2.forEach((p,i) => {
    cells += `<rect x="${(i+1)*60}" y="0" width="60" height="32" rx="4" fill="${c.blue}22"/>`;
    cells += `<text x="${(i+1)*60+30}" y="21" text-anchor="middle" font-size="11" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">${p}</text>`;
  });
  const vals = [[1,2,4,8],[3,6,12,24],[9,18,36,72]];
  pows3.forEach((p,ri) => {
    const y = (ri+1)*32;
    cells += `<rect x="0" y="${y}" width="60" height="32" rx="4" fill="${c.blue}22"/>`;
    cells += `<text x="30" y="${y+21}" text-anchor="middle" font-size="11" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">${p}</text>`;
    vals[ri].forEach((v,ci) => {
      const isDiv = v <= 72 && 72 % v === 0;
      cells += `<rect x="${(ci+1)*60}" y="${y}" width="60" height="32" rx="4" fill="${isDiv?c.green+'22':c.surface}" stroke="${c.border}" stroke-width="0.5"/>`;
      cells += `<text x="${(ci+1)*60+30}" y="${y+21}" text-anchor="middle" font-size="12" font-weight="${isDiv?'700':'400'}" fill="${isDiv?c.green:c.muted}" font-family="Noto Sans KR,sans-serif">${v}</text>`;
    });
  });
  return `<svg viewBox="0 0 300 148" xmlns="http://www.w3.org/2000/svg">
    <text x="150" y="-5" text-anchor="middle" font-size="10" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">2³×3² = 72의 약수 격자 (4×3=12개)</text>
    <g transform="translate(0,12)">${cells}</g>
  </svg>`;
}

function diagramProbU1P5() {
  const c = _svgColors();
  const steps = [{val:180,div:2},{val:90,div:2},{val:45,div:3},{val:15,div:3},{val:5,div:''}];
  let rects = '';
  steps.forEach((s,i) => {
    const y = i*42+30;
    rects += `<rect x="100" y="${y}" width="60" height="30" rx="6" fill="${s.div?c.surface:c.blue+'22'}" stroke="${s.div?c.border:c.blue}" stroke-width="${s.div?1:2}"/>`;
    rects += `<text x="130" y="${y+20}" text-anchor="middle" font-size="14" font-weight="700" fill="${s.div?c.text:c.blue}" font-family="Noto Sans KR,sans-serif">${s.val}</text>`;
    if (s.div) {
      rects += `<text x="80" y="${y+20}" text-anchor="middle" font-size="12" font-weight="700" fill="${c.red}" font-family="Noto Sans KR,sans-serif">÷${s.div}</text>`;
      rects += `<line x1="130" y1="${y+30}" x2="130" y2="${y+42}" stroke="${c.muted}" stroke-width="1.5"/>`;
      rects += `<polygon points="126,${y+40} 134,${y+40} 130,${y+44}" fill="${c.muted}"/>`;
    }
  });
  return `<svg viewBox="0 0 260 260" xmlns="http://www.w3.org/2000/svg">
    <text x="130" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">180 나눗셈 사다리</text>
    ${rects}
    <text x="130" y="250" text-anchor="middle" font-size="11" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">결과: 2² × 3² × 5</text>
  </svg>`;
}

// ══════════════════════════════════════════════════════════════
// 시각적 설명 다이어그램 (12개)
// ══════════════════════════════════════════════════════════════

// 1. 훅 배너: 12블록 → 1×12, 2×6, 3×4 직사각형 (색 구분, 블록 스타일)
function diagramHookRectangles() {
  const c = _svgColors();
  let svg = '';
  const bs = 18, gap = 2, stride = bs + gap;
  const colors = [c.blue, c.green, c.accent];
  const configs = [
    {r:1, cols:12, label:'1×12'},
    {r:2, cols:6,  label:'2×6'},
    {r:3, cols:4,  label:'3×4'},
  ];
  const labelW = 52, ox = labelW + 6;
  let y = 4;

  configs.forEach((cfg, idx) => {
    const h = cfg.r * stride - gap;
    const w = cfg.cols * stride - gap;
    const midY = y + h / 2 + 5;
    const col = colors[idx];
    // label
    svg += `<text x="${labelW}" y="${midY}" text-anchor="end" font-size="13" font-weight="700" fill="${col}" font-family="Noto Sans KR,sans-serif">${cfg.label}</text>`;
    // subtle background
    svg += `<rect x="${ox - 3}" y="${y - 3}" width="${w + 6}" height="${h + 6}" rx="6" fill="${col}" opacity=".08"/>`;
    // filled blocks
    for (let row = 0; row < cfg.r; row++) {
      for (let ci = 0; ci < cfg.cols; ci++) {
        svg += `<rect x="${ox + ci * stride}" y="${y + row * stride}" width="${bs}" height="${bs}" rx="3" fill="${col}" opacity=".65"/>`;
      }
    }
    y += h + 14;
  });

  // bottom text
  const centerX = ox + (12 * stride) / 2;
  svg += `<text x="${centerX}" y="${y + 2}" text-anchor="middle" font-size="11" fill="${c.accent}" font-weight="700" font-family="Noto Sans KR,sans-serif">뒤집으면 3가지 더 → 총 6가지 모양!</text>`;
  svg += `<text x="${centerX}" y="${y + 18}" text-anchor="middle" font-size="10" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">같은 12개 블록인데, 비밀이 뭘까?</text>`;
  const svgW = ox + 12 * stride + 4;
  return `<svg viewBox="0 0 ${svgW} ${y + 26}" width="100%" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
}

// 2. 왜 배울까: "12" 큰 원 → 화살표 → [2][2][3] 작은 원들
function diagramWhyAtom() {
  const c = _svgColors();
  let svg = '';
  // Big "12" circle
  svg += `<circle cx="60" cy="50" r="35" fill="${c.blue}22" stroke="${c.blue}" stroke-width="2"/>`;
  svg += `<text x="60" y="56" text-anchor="middle" font-size="20" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">12</text>`;
  // Arrow
  svg += `<line x1="100" y1="50" x2="150" y2="50" stroke="${c.muted}" stroke-width="2" marker-end="url(#arrowWhy)"/>`;
  svg += `<defs><marker id="arrowWhy" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="${c.muted}"/></marker></defs>`;
  // Small circles [2][2][3]
  const primes = [{v:'2',x:190,col:c.red},{v:'2',x:240,col:c.red},{v:'3',x:290,col:c.green}];
  primes.forEach(p => {
    svg += `<circle cx="${p.x}" cy="50" r="22" fill="${p.col}22" stroke="${p.col}" stroke-width="2"/>`;
    svg += `<text x="${p.x}" y="56" text-anchor="middle" font-size="16" font-weight="700" fill="${p.col}" font-family="Noto Sans KR,sans-serif">${p.v}</text>`;
  });
  svg += `<text x="240" y="88" text-anchor="middle" font-size="10" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">더 이상 쪼갤 수 없는 "소수 원자"!</text>`;
  return `<svg viewBox="0 0 360 100" width="100%" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
}

// 3. 쉽게 이해하기: 12=[2][2][3] 블록, 60=[2][2][3][5] 블록
function diagramAnalogyBlocks() {
  const c = _svgColors();
  let svg = '';
  function drawBlocks(label, primes, y) {
    svg += `<text x="10" y="${y+20}" font-size="14" font-weight="700" fill="${c.text}" font-family="Noto Sans KR,sans-serif">${label} =</text>`;
    primes.forEach((p, i) => {
      const x = 75 + i * 52;
      const col = p === 2 ? c.red : p === 3 ? c.green : p === 5 ? c.purple : c.blue;
      svg += `<rect x="${x}" y="${y+2}" width="42" height="28" rx="6" fill="${col}22" stroke="${col}" stroke-width="2"/>`;
      svg += `<text x="${x+21}" y="${y+21}" text-anchor="middle" font-size="14" font-weight="700" fill="${col}" font-family="Noto Sans KR,sans-serif">${p}</text>`;
    });
  }
  drawBlocks('12', [2,2,3], 10);
  drawBlocks('60', [2,2,3,5], 55);
  return `<svg viewBox="0 0 400 100" width="100%" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
}

// 4. 스토리: 레고 조립/분해 과정 도해
function diagramStoryLego() {
  const c = _svgColors();
  let svg = '';
  // "12" assembled block
  svg += `<rect x="10" y="20" width="70" height="40" rx="8" fill="${c.blue}22" stroke="${c.blue}" stroke-width="2"/>`;
  svg += `<text x="45" y="46" text-anchor="middle" font-size="18" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">12</text>`;
  svg += `<text x="45" y="72" text-anchor="middle" font-size="9" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">조립된 작품</text>`;
  // Arrow "분해!"
  svg += `<text x="120" y="38" text-anchor="middle" font-size="10" font-weight="700" fill="${c.accent}" font-family="Noto Sans KR,sans-serif">분해!</text>`;
  svg += `<line x1="90" y1="42" x2="150" y2="42" stroke="${c.accent}" stroke-width="2" marker-end="url(#arrowLego)"/>`;
  svg += `<defs><marker id="arrowLego" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="${c.accent}"/></marker></defs>`;
  // Blocks [2][2][3]
  const blocks = [{v:'2',x:165},{v:'2',x:210},{v:'3',x:255}];
  blocks.forEach(b => {
    const col = b.v === '2' ? c.red : c.green;
    svg += `<rect x="${b.x}" y="25" width="36" height="30" rx="6" fill="${col}22" stroke="${col}" stroke-width="2"/>`;
    svg += `<text x="${b.x+18}" y="46" text-anchor="middle" font-size="14" font-weight="700" fill="${col}" font-family="Noto Sans KR,sans-serif">${b.v}</text>`;
  });
  svg += `<text x="210" y="72" text-anchor="middle" font-size="9" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">기본 블록(소수)</text>`;
  // = sign and result
  svg += `<text x="308" y="46" text-anchor="middle" font-size="12" font-weight="700" fill="${c.text}" font-family="Noto Sans KR,sans-serif">= 2²×3</text>`;
  return `<svg viewBox="0 0 400 85" width="100%" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
}

// 5. 스토리: 과자 60개 나누기 시각화
function diagramStoryCookies() {
  const c = _svgColors();
  let svg = '';
  svg += `<text x="200" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="${c.accent}" font-family="Noto Sans KR,sans-serif">60개 과자 → 여러 인원으로 나누기!</text>`;
  const divs = [{n:2,each:30},{n:3,each:20},{n:4,each:15},{n:5,each:12},{n:6,each:10}];
  divs.forEach((d, i) => {
    const x = 15 + i * 78;
    svg += `<rect x="${x}" y="30" width="68" height="50" rx="8" fill="${c.light}" stroke="${c.border}" stroke-width="1"/>`;
    svg += `<text x="${x+34}" y="50" text-anchor="middle" font-size="12" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">${d.n}명</text>`;
    svg += `<text x="${x+34}" y="68" text-anchor="middle" font-size="10" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">각 ${d.each}개</text>`;
  });
  svg += `<text x="200" y="100" text-anchor="middle" font-size="10" fill="${c.green}" font-weight="600" font-family="Noto Sans KR,sans-serif">60 = 2² × 3 × 5 → 약수가 12개나 되니까 나눌 방법이 많아!</text>`;
  return `<svg viewBox="0 0 400 110" width="100%" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
}

// 6. 소수 개념: 7(소수) vs 6(합성수) 직사각형 비교
function diagramPrimeRectangle() {
  const c = _svgColors();
  let svg = '';
  const dotR = 5, gap = 14;
  // 7: only 1×7
  svg += `<text x="100" y="15" text-anchor="middle" font-size="12" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">7 (소수) → 직사각형 1가지만!</text>`;
  for (let i = 0; i < 7; i++) {
    svg += `<circle cx="${20 + i*gap + dotR}" cy="35" r="${dotR}" fill="${c.blue}" opacity=".8"/>`;
  }
  svg += `<rect x="16" y="26" width="${7*gap + 2}" height="18" rx="4" fill="none" stroke="${c.blue}" stroke-width="1.5" stroke-dasharray="3"/>`;
  svg += `<text x="140" y="40" font-size="10" fill="${c.blue}" font-weight="600" font-family="Noto Sans KR,sans-serif">1×7뿐!</text>`;

  // 6: 1×6, 2×3
  svg += `<text x="290" y="15" text-anchor="middle" font-size="12" font-weight="700" fill="${c.accent}" font-family="Noto Sans KR,sans-serif">6 (합성수) → 직사각형 여러 가지!</text>`;
  // 1×6
  for (let i = 0; i < 6; i++) {
    svg += `<circle cx="${220 + i*gap + dotR}" cy="35" r="${dotR}" fill="${c.accent}" opacity=".8"/>`;
  }
  svg += `<rect x="216" y="26" width="${6*gap + 2}" height="18" rx="4" fill="none" stroke="${c.accent}" stroke-width="1.5" stroke-dasharray="3"/>`;
  svg += `<text x="320" y="40" font-size="9" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">1×6</text>`;
  // 2×3
  for (let r = 0; r < 2; r++) {
    for (let col = 0; col < 3; col++) {
      svg += `<circle cx="${220 + col*gap + dotR}" cy="${60 + r*gap + dotR}" r="${dotR}" fill="${c.accent}" opacity=".8"/>`;
    }
  }
  svg += `<rect x="216" y="56" width="${3*gap + 2}" height="${2*gap + 2}" rx="4" fill="none" stroke="${c.accent}" stroke-width="1.5" stroke-dasharray="3"/>`;
  svg += `<text x="290" y="75" font-size="9" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">2×3</text>`;

  return `<svg viewBox="0 0 400 100" width="100%" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
}

// 7. 소인수분해: 12점 → 2묶음→2묶음→3묶음 그룹핑
function diagramFactorizationDots() {
  const c = _svgColors();
  let svg = '';
  const dotR = 5;
  // Step 1: 12 dots in a row
  svg += `<text x="10" y="15" font-size="10" font-weight="700" fill="${c.text}" font-family="Noto Sans KR,sans-serif">12개:</text>`;
  for (let i = 0; i < 12; i++) {
    svg += `<circle cx="${60 + i*15 + dotR}" cy="12" r="${dotR}" fill="${c.blue}" opacity=".6"/>`;
  }
  // Step 2: ÷2 → two groups of 6
  svg += `<text x="10" y="42" font-size="10" font-weight="700" fill="${c.red}" font-family="Noto Sans KR,sans-serif">÷2:</text>`;
  for (let g = 0; g < 2; g++) {
    const ox = 60 + g * 110;
    svg += `<rect x="${ox-4}" y="30" width="94" height="18" rx="6" fill="${c.red}11" stroke="${c.red}" stroke-width="1" stroke-dasharray="3"/>`;
    for (let i = 0; i < 6; i++) {
      svg += `<circle cx="${ox + i*15 + dotR}" cy="39" r="${dotR}" fill="${c.red}" opacity=".7"/>`;
    }
  }
  // Step 3: ÷2 → four groups of 3
  svg += `<text x="10" y="72" font-size="10" font-weight="700" fill="${c.red}" font-family="Noto Sans KR,sans-serif">÷2:</text>`;
  for (let g = 0; g < 4; g++) {
    const ox = 60 + g * 60;
    svg += `<rect x="${ox-4}" y="60" width="49" height="18" rx="6" fill="${c.red}11" stroke="${c.red}" stroke-width="1" stroke-dasharray="3"/>`;
    for (let i = 0; i < 3; i++) {
      svg += `<circle cx="${ox + i*15 + dotR}" cy="69" r="${dotR}" fill="${c.red}" opacity=".7"/>`;
    }
  }
  // Step 4: ÷3 → result: each dot is a unit → 3 is prime
  svg += `<text x="10" y="102" font-size="10" font-weight="700" fill="${c.green}" font-family="Noto Sans KR,sans-serif">÷3:</text>`;
  svg += `<text x="60" y="102" font-size="11" font-weight="700" fill="${c.green}" font-family="Noto Sans KR,sans-serif">각 묶음이 3개씩 = 소수! 끝!</text>`;
  svg += `<text x="200" y="125" text-anchor="middle" font-size="12" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">12 = 2 × 2 × 3</text>`;
  return `<svg viewBox="0 0 400 135" width="100%" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
}

// 8. 약수 개수: 선택지 조합 트리 (3×2=6)
function diagramDivisorChoice() {
  const c = _svgColors();
  let svg = '';
  svg += `<text x="190" y="15" text-anchor="middle" font-size="11" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">12 = 2² × 3¹ → 약수 고르기 (뷔페!)</text>`;
  // Row 1: 2의 선택지
  svg += `<text x="10" y="50" font-size="10" font-weight="700" fill="${c.red}" font-family="Noto Sans KR,sans-serif">2를 몇 번?</text>`;
  const choices2 = ['2⁰=1','2¹=2','2²=4'];
  choices2.forEach((ch, i) => {
    const x = 90 + i * 80;
    svg += `<rect x="${x}" y="35" width="65" height="24" rx="6" fill="${c.red}15" stroke="${c.red}" stroke-width="1"/>`;
    svg += `<text x="${x+32}" y="52" text-anchor="middle" font-size="10" font-weight="600" fill="${c.red}" font-family="Noto Sans KR,sans-serif">${ch}</text>`;
  });
  // Row 2: 3의 선택지
  svg += `<text x="10" y="86" font-size="10" font-weight="700" fill="${c.green}" font-family="Noto Sans KR,sans-serif">3을 몇 번?</text>`;
  const choices3 = ['3⁰=1','3¹=3'];
  choices3.forEach((ch, i) => {
    const x = 90 + i * 80;
    svg += `<rect x="${x}" y="72" width="65" height="24" rx="6" fill="${c.green}15" stroke="${c.green}" stroke-width="1"/>`;
    svg += `<text x="${x+32}" y="89" text-anchor="middle" font-size="10" font-weight="600" fill="${c.green}" font-family="Noto Sans KR,sans-serif">${ch}</text>`;
  });
  // Multiplication
  svg += `<text x="190" y="115" text-anchor="middle" font-size="12" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">3가지 × 2가지 = 6개 약수!</text>`;
  // List all 6 divisors
  const divs = [1,2,3,4,6,12];
  divs.forEach((d, i) => {
    const x = 55 + i * 48;
    svg += `<rect x="${x}" y="126" width="38" height="22" rx="6" fill="${c.light}" stroke="${c.border}" stroke-width="1"/>`;
    svg += `<text x="${x+19}" y="141" text-anchor="middle" font-size="11" font-weight="700" fill="${c.text}" font-family="Noto Sans KR,sans-serif">${d}</text>`;
  });
  return `<svg viewBox="0 0 380 155" width="100%" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
}

// 9. 최대공약수: 12·18 블록 비교 → 공통 [2][3]=6
function diagramGcdBlocks() {
  const c = _svgColors();
  let svg = '';
  function drawBlock(v, x, y, col) {
    svg += `<rect x="${x}" y="${y}" width="32" height="24" rx="5" fill="${col}22" stroke="${col}" stroke-width="1.5"/>`;
    svg += `<text x="${x+16}" y="${y+17}" text-anchor="middle" font-size="12" font-weight="700" fill="${col}" font-family="Noto Sans KR,sans-serif">${v}</text>`;
  }
  // 12 = [2][2][3]
  svg += `<text x="10" y="20" font-size="11" font-weight="700" fill="${c.text}" font-family="Noto Sans KR,sans-serif">12 =</text>`;
  drawBlock('2', 55, 6, c.red);
  drawBlock('2', 92, 6, c.red);
  drawBlock('3', 129, 6, c.green);
  // 18 = [2][3][3]
  svg += `<text x="10" y="56" font-size="11" font-weight="700" fill="${c.text}" font-family="Noto Sans KR,sans-serif">18 =</text>`;
  drawBlock('2', 55, 42, c.red);
  drawBlock('3', 92, 42, c.green);
  drawBlock('3', 129, 42, c.green);
  // Arrows to common
  svg += `<text x="190" y="15" font-size="10" font-weight="700" fill="${c.accent}" font-family="Noto Sans KR,sans-serif">공통!</text>`;
  svg += `<line x1="170" y1="18" x2="195" y2="37" stroke="${c.accent}" stroke-width="1.5"/>`;
  svg += `<line x1="170" y1="54" x2="195" y2="37" stroke="${c.accent}" stroke-width="1.5"/>`;
  // Common blocks
  svg += `<text x="210" y="28" font-size="10" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">→</text>`;
  drawBlock('2', 230, 25, c.accent);
  drawBlock('3', 267, 25, c.accent);
  svg += `<text x="310" y="42" font-size="12" font-weight="700" fill="${c.accent}" font-family="Noto Sans KR,sans-serif">= 6</text>`;
  svg += `<text x="190" y="82" text-anchor="middle" font-size="10" fill="${c.green}" font-weight="600" font-family="Noto Sans KR,sans-serif">공통 블록만 모으면 → 최대공약수!</text>`;
  return `<svg viewBox="0 0 380 95" width="100%" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
}

// 10. 최소공배수: 12·18 블록 합치기 → [2][2][3][3]=36
function diagramLcmBlocks() {
  const c = _svgColors();
  let svg = '';
  function drawBlock(v, x, y, col) {
    svg += `<rect x="${x}" y="${y}" width="32" height="24" rx="5" fill="${col}22" stroke="${col}" stroke-width="1.5"/>`;
    svg += `<text x="${x+16}" y="${y+17}" text-anchor="middle" font-size="12" font-weight="700" fill="${col}" font-family="Noto Sans KR,sans-serif">${v}</text>`;
  }
  // 12 = [2][2][3]
  svg += `<text x="10" y="20" font-size="11" font-weight="700" fill="${c.text}" font-family="Noto Sans KR,sans-serif">12 =</text>`;
  drawBlock('2', 55, 6, c.red);
  drawBlock('2', 92, 6, c.red);
  drawBlock('3', 129, 6, c.green);
  // 18 = [2][3][3]
  svg += `<text x="10" y="56" font-size="11" font-weight="700" fill="${c.text}" font-family="Noto Sans KR,sans-serif">18 =</text>`;
  drawBlock('2', 55, 42, c.red);
  drawBlock('3', 92, 42, c.green);
  drawBlock('3', 129, 42, c.green);
  // Arrow to merged
  svg += `<text x="185" y="15" font-size="10" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">합치기!</text>`;
  svg += `<text x="185" y="40" font-size="10" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">→</text>`;
  // Merged blocks [2][2][3][3]
  drawBlock('2', 210, 25, c.red);
  drawBlock('2', 247, 25, c.red);
  drawBlock('3', 284, 25, c.green);
  drawBlock('3', 321, 25, c.green);
  svg += `<text x="365" y="42" font-size="12" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">= 36</text>`;
  svg += `<text x="210" y="82" text-anchor="middle" font-size="10" fill="${c.green}" font-weight="600" font-family="Noto Sans KR,sans-serif">양쪽에서 큰 쪽으로 합치면 → 최소공배수!</text>`;
  return `<svg viewBox="0 0 420 95" width="100%" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
}

// 11. 실생활: 과자 12개 + 사탕 18개 → 6명 분배
function diagramCookieSharing() {
  const c = _svgColors();
  let svg = '';
  svg += `<text x="200" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="${c.accent}" font-family="Noto Sans KR,sans-serif">과자 12개 + 사탕 18개 → 몇 명에게?</text>`;
  // Top: 12 cookies
  svg += `<text x="20" y="42" font-size="10" font-weight="600" fill="${c.text}" font-family="Noto Sans KR,sans-serif">과자 12:</text>`;
  for (let i = 0; i < 12; i++) {
    svg += `<circle cx="${80 + i*18}" cy="38" r="6" fill="${c.accent}" opacity=".7"/>`;
  }
  // Middle: 18 candies
  svg += `<text x="20" y="65" font-size="10" font-weight="600" fill="${c.text}" font-family="Noto Sans KR,sans-serif">사탕 18:</text>`;
  for (let i = 0; i < 18; i++) {
    svg += `<rect x="${80 + i*14}" y="55" width="10" height="10" rx="2" fill="${c.purple}" opacity=".7"/>`;
  }
  // Arrow
  svg += `<text x="200" y="88" text-anchor="middle" font-size="10" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">최대공약수 = 6 → 6명에게 나누기!</text>`;
  // Bottom: 6 groups
  for (let g = 0; g < 6; g++) {
    const x = 20 + g * 64;
    svg += `<rect x="${x}" y="98" width="56" height="50" rx="8" fill="${c.light}" stroke="${c.border}" stroke-width="1"/>`;
    svg += `<text x="${x+28}" y="115" text-anchor="middle" font-size="9" font-weight="700" fill="${c.text}" font-family="Noto Sans KR,sans-serif">${g+1}번 친구</text>`;
    // 2 cookies + 3 candies
    svg += `<circle cx="${x+14}" cy="132" r="5" fill="${c.accent}" opacity=".7"/>`;
    svg += `<circle cx="${x+28}" cy="132" r="5" fill="${c.accent}" opacity=".7"/>`;
    svg += `<rect x="${x+36}" y="128" width="8" height="8" rx="1.5" fill="${c.purple}" opacity=".7"/>`;
    svg += `<text x="${x+28}" y="146" text-anchor="middle" font-size="7" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">2+3개</text>`;
  }
  svg += `<text x="200" y="168" text-anchor="middle" font-size="11" font-weight="700" fill="${c.green}" font-family="Noto Sans KR,sans-serif">6명이 공평하게! (최대공약수 = 6)</text>`;
  return `<svg viewBox="0 0 400 180" width="100%" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
}

// 12. 실생활: 6분/9분 버스 타임라인 → 18분 교차
function diagramBusSchedule() {
  const c = _svgColors();
  let svg = '';
  const ox = 30, lineY1 = 40, lineY2 = 75, lineW = 340, maxT = 24;
  svg += `<text x="200" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">버스 시간표 (6분 vs 9분)</text>`;
  // Timeline axis
  for (let t = 0; t <= maxT; t += 3) {
    const x = ox + (t / maxT) * lineW;
    svg += `<line x1="${x}" y1="28" x2="${x}" y2="95" stroke="${c.border}" stroke-width=".5"/>`;
    svg += `<text x="${x}" y="105" text-anchor="middle" font-size="8" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">${t}분</text>`;
  }
  // Red bus: every 6 min
  svg += `<line x1="${ox}" y1="${lineY1}" x2="${ox+lineW}" y2="${lineY1}" stroke="${c.red}" stroke-width="2"/>`;
  svg += `<text x="10" y="${lineY1+4}" font-size="9" font-weight="700" fill="${c.red}" font-family="Noto Sans KR,sans-serif">6분</text>`;
  [0,6,12,18,24].forEach(t => {
    const x = ox + (t / maxT) * lineW;
    const isCommon = t === 0 || t === 18;
    svg += `<circle cx="${x}" cy="${lineY1}" r="${isCommon?7:5}" fill="${isCommon?c.accent:c.red}"/>`;
  });
  // Blue bus: every 9 min
  svg += `<line x1="${ox}" y1="${lineY2}" x2="${ox+lineW}" y2="${lineY2}" stroke="${c.blue}" stroke-width="2"/>`;
  svg += `<text x="10" y="${lineY2+4}" font-size="9" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">9분</text>`;
  [0,9,18].forEach(t => {
    const x = ox + (t / maxT) * lineW;
    const isCommon = t === 0 || t === 18;
    svg += `<circle cx="${x}" cy="${lineY2}" r="${isCommon?7:5}" fill="${isCommon?c.accent:c.blue}"/>`;
  });
  // Highlight 0 and 18
  [0,18].forEach(t => {
    const x = ox + (t / maxT) * lineW;
    svg += `<line x1="${x}" y1="${lineY1-8}" x2="${x}" y2="${lineY2+8}" stroke="${c.accent}" stroke-width="2" stroke-dasharray="4"/>`;
  });
  svg += `<text x="${ox + (18/maxT)*lineW}" y="${lineY2+25}" text-anchor="middle" font-size="10" font-weight="700" fill="${c.accent}" font-family="Noto Sans KR,sans-serif">18분 후 동시 출발!</text>`;
  svg += `<text x="200" y="125" text-anchor="middle" font-size="10" fill="${c.green}" font-weight="600" font-family="Noto Sans KR,sans-serif">최소공배수(6,9) = 18</text>`;
  return `<svg viewBox="0 0 400 135" width="100%" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
}

// ══════════════════════════════════════════════════════════════
// DIAGRAM_MAP 등록
// ══════════════════════════════════════════════════════════════
Object.assign(DIAGRAM_MAP, {
  // 기존
  diagramPrimeGrid, diagramDivLadder, diagramDivisorGrid,
  diagramGCD, diagramLCM,
  diagramProbU1P1, diagramProbU1P2, diagramProbU1P3, diagramProbU1P5,
  // 새로 추가 (12개)
  diagramHookRectangles, diagramWhyAtom, diagramAnalogyBlocks,
  diagramStoryLego, diagramStoryCookies,
  diagramPrimeRectangle, diagramFactorizationDots, diagramDivisorChoice,
  diagramGcdBlocks, diagramLcmBlocks,
  diagramCookieSharing, diagramBusSchedule,
});
