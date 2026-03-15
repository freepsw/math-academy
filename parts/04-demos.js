/* ============================================================
   04-demos.js  –  5 Interactive Demos for Math SPA
   ============================================================ */

// ── State ────────────────────────────────────────────────────
let nlValue = 3;
let balanceStep = 0;
const balanceData = [
  { left: '3x + 6', right: '15', label: '처음: 3x + 6 = 15', desc: '저울이 균형 상태입니다.' },
  { left: '3x', right: '9', label: '양쪽에서 6을 빼기', desc: '3x + 6 − 6 = 15 − 6 → 3x = 9' },
  { left: 'x', right: '3', label: '양쪽을 3으로 나누기', desc: '3x ÷ 3 = 9 ÷ 3 → x = 3' },
  { left: '3', right: '3', label: '검산: x=3 대입', desc: '3×3 = 9 ≠ 15? → 3×3+6 = 15 ✅' },
];
let coordPoints = [];

// ── Main entry point ─────────────────────────────────────────
function initDemos(unitNum) {
  const container = document.getElementById(`demo-unit-${unitNum}`);
  if (!container) return;

  switch (unitNum) {
    case 1: initFactorTreeDemo(container); break;
    case 2: initNumberLineDemo(container); break;
    case 3: initBalanceDemo(container); break;
    case 4: initCoordDemo(container); initPropGraphDemo(container); break;
  }
}

// ══════════════════════════════════════════════════════════════
// DEMO 1: Factor Tree SVG  (Unit 1)
// ══════════════════════════════════════════════════════════════
function initFactorTreeDemo(container) {
  container.innerHTML = `
    <div class="demo-card">
      <h3>🌳 소인수분해 나무 <span class="demo-badge">인터랙티브</span></h3>
      <p style="font-size:.875rem;color:var(--color-text-muted);margin-bottom:1rem">숫자를 입력하면 소인수분해 과정을 나무 형태로 보여줍니다.</p>
      <div class="factor-input-row">
        <input type="number" id="factorInput" value="72" min="2" max="1000" placeholder="숫자 입력">
        <button class="btn btn-unit1" onclick="drawFactorTree()">🌳 나무 그리기</button>
        <button class="btn btn-ghost btn-sm" onclick="setFactorQuick(36)">36</button>
        <button class="btn btn-ghost btn-sm" onclick="setFactorQuick(120)">120</button>
        <button class="btn btn-ghost btn-sm" onclick="setFactorQuick(504)">504</button>
      </div>
      <svg id="factorSVG" viewBox="0 0 540 280"></svg>
      <div class="factor-result" id="factorResult"></div>
    </div>`;
  drawFactorTree();
}

function setFactorQuick(n) {
  document.getElementById('factorInput').value = n;
  drawFactorTree();
}

function getPrimeFactors(n) {
  const factors = [];
  for (let d = 2; d * d <= n; d++) {
    while (n % d === 0) { factors.push(d); n = Math.floor(n / d); }
  }
  if (n > 1) factors.push(n);
  return factors;
}

function drawFactorTree() {
  const n = parseInt(document.getElementById('factorInput').value) || 72;
  const svg = document.getElementById('factorSVG');
  if (!svg) return;
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const textColor = isDark ? '#e8e7e3' : '#1a1814';
  const lineColor = isDark ? '#4f98a3' : '#01696f';
  const leafColor = isDark ? '#1c3437' : '#e0f0ee';
  const leafText = isDark ? '#4f98a3' : '#01696f';
  svg.innerHTML = '';

  function buildTree(num, x, y, spread) {
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    const factors = getPrimeFactors(num);
    const isPrime = factors.length === 1 || num <= 1;
    circle.setAttribute('cx', x); circle.setAttribute('cy', y);
    circle.setAttribute('r', 22);
    circle.setAttribute('fill', isPrime ? leafColor : 'var(--color-surface)');
    circle.setAttribute('stroke', isPrime ? leafText : lineColor);
    circle.setAttribute('stroke-width', '2');
    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('x', x); text.setAttribute('y', y + 5);
    text.setAttribute('text-anchor', 'middle'); text.setAttribute('font-size', '13');
    text.setAttribute('font-weight', '700');
    text.setAttribute('fill', isPrime ? leafText : textColor);
    text.setAttribute('font-family', 'Noto Sans KR,sans-serif');
    text.textContent = num;
    g.appendChild(circle); g.appendChild(text);
    if (!isPrime && factors.length > 0) {
      const d = factors[0];
      const q = num / d;
      const lx = x - spread, rx = x + spread, ny = y + 60;
      [lx, rx].forEach(cx => {
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', x); line.setAttribute('y1', y + 22);
        line.setAttribute('x2', cx); line.setAttribute('y2', ny - 22);
        line.setAttribute('stroke', lineColor); line.setAttribute('stroke-width', '2');
        g.appendChild(line);
      });
      g.appendChild(buildTree(d, lx, ny, Math.max(20, spread * .55)));
      g.appendChild(buildTree(q, rx, ny, Math.max(20, spread * .55)));
    }
    return g;
  }

  svg.setAttribute('viewBox', '0 0 540 280');
  const tree = buildTree(n, 270, 30, 110);
  svg.appendChild(tree);

  // Result
  const primes = getPrimeFactors(n);
  const grouped = {};
  primes.forEach(p => grouped[p] = (grouped[p] || 0) + 1);
  const expr = Object.entries(grouped).map(([p, e]) => e > 1 ? `${p}^${e}` : p).join(' × ');
  document.getElementById('factorResult').innerHTML =
    `<strong>${n}</strong> = ${expr} &nbsp;|&nbsp; 약수의 개수: <strong>${Object.values(grouped).reduce((a, e) => a * (e + 1), 1)}</strong>개`;
}

// ══════════════════════════════════════════════════════════════
// DEMO 2: Number Line SVG  (Unit 2)
// ══════════════════════════════════════════════════════════════
function initNumberLineDemo(container) {
  container.innerHTML = `
    <div class="demo-card">
      <h3>📏 수직선과 절댓값 <span class="demo-badge">인터랙티브</span></h3>
      <p style="font-size:.875rem;color:var(--color-text-muted);margin-bottom:1rem">수직선 위 점을 클릭하거나 드래그하세요. 절댓값은 0에서의 거리입니다.</p>
      <div class="number-line-wrap">
        <svg id="numberLineSVG" width="560" height="120" viewBox="0 0 560 120"></svg>
      </div>
      <div class="abs-result" id="absResult">← 수직선을 클릭해보세요!</div>
      <div style="display:flex;gap:.75rem;justify-content:center;flex-wrap:wrap;margin-top:.75rem">
        <button class="btn btn-ghost btn-sm" onclick="setNumberLine(-7)">점 −7</button>
        <button class="btn btn-ghost btn-sm" onclick="setNumberLine(-3.5)">점 −3.5</button>
        <button class="btn btn-ghost btn-sm" onclick="setNumberLine(0)">점 0</button>
        <button class="btn btn-ghost btn-sm" onclick="setNumberLine(4)">점 +4</button>
        <button class="btn btn-ghost btn-sm" onclick="setNumberLine(8)">점 +8</button>
      </div>
    </div>`;

  document.getElementById('numberLineSVG').addEventListener('click', function (e) {
    const rect = this.getBoundingClientRect();
    const svgW = 560, cx = svgW / 2, scale = 25;
    const ratio = svgW / rect.width;
    const svgX = (e.clientX - rect.left) * ratio;
    const val = Math.round((svgX - cx) / scale * 2) / 2;
    const clamped = Math.max(-10, Math.min(10, val));
    drawNumberLine(clamped);
  });

  drawNumberLine(3);
}

function setNumberLine(v) { drawNumberLine(v); }

function drawNumberLine(val) {
  if (val !== undefined) nlValue = val;
  const svg = document.getElementById('numberLineSVG');
  if (!svg) return;
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const w = 560, h = 120, cx = w / 2, lineY = 60;
  const scale = 25;
  const min = -10, max = 10;
  svg.innerHTML = '';
  const defs = `<defs>
    <marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto">
      <polygon points="0,0 8,3.5 0,7" fill="${isDark ? '#8a8986' : '#6b6a66'}"/>
    </marker></defs>`;
  svg.insertAdjacentHTML('beforeend', defs);
  // Main line
  const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  line.setAttribute('x1', 10); line.setAttribute('y1', lineY);
  line.setAttribute('x2', w - 10); line.setAttribute('y2', lineY);
  line.setAttribute('stroke', isDark ? '#8a8986' : '#6b6a66');
  line.setAttribute('stroke-width', '2'); line.setAttribute('marker-end', 'url(#arrow)');
  svg.appendChild(line);
  // Ticks & labels
  for (let i = min; i <= max; i++) {
    const x = cx + i * scale;
    const tick = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    tick.setAttribute('x1', x); tick.setAttribute('y1', lineY - 5);
    tick.setAttribute('x2', x); tick.setAttribute('y2', lineY + 5);
    tick.setAttribute('stroke', isDark ? '#5a5956' : '#b0afa9'); tick.setAttribute('stroke-width', '1.5');
    svg.appendChild(tick);
    const lbl = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    lbl.setAttribute('x', x); lbl.setAttribute('y', lineY + 22);
    lbl.setAttribute('text-anchor', 'middle'); lbl.setAttribute('font-size', '11');
    lbl.setAttribute('fill', isDark ? '#8a8986' : '#6b6a66');
    lbl.setAttribute('font-family', 'Noto Sans KR,sans-serif');
    lbl.textContent = i === 0 ? '0' : i;
    svg.appendChild(lbl);
  }
  // Abs line
  if (nlValue !== 0) {
    const absLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    absLine.setAttribute('x1', cx); absLine.setAttribute('y1', lineY - 14);
    absLine.setAttribute('x2', cx + nlValue * scale); absLine.setAttribute('y2', lineY - 14);
    absLine.setAttribute('stroke', '#d97706'); absLine.setAttribute('stroke-width', '3');
    absLine.setAttribute('stroke-dasharray', '5,3');
    svg.appendChild(absLine);
    const absLbl = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    const mx = cx + nlValue * scale / 2;
    absLbl.setAttribute('x', mx); absLbl.setAttribute('y', lineY - 20);
    absLbl.setAttribute('text-anchor', 'middle'); absLbl.setAttribute('font-size', '12');
    absLbl.setAttribute('font-weight', '700'); absLbl.setAttribute('fill', '#d97706');
    absLbl.setAttribute('font-family', 'Noto Sans KR,sans-serif');
    absLbl.textContent = `|${nlValue}| = ${Math.abs(nlValue)}`;
    svg.appendChild(absLbl);
  }
  // Point
  const px = cx + nlValue * scale;
  const point = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  point.setAttribute('cx', px); point.setAttribute('cy', lineY);
  point.setAttribute('r', 9); point.setAttribute('fill', '#7c3aed'); point.setAttribute('stroke', '#fff');
  point.setAttribute('stroke-width', '2');
  svg.appendChild(point);
  const ptLbl = document.createElementNS('http://www.w3.org/2000/svg', 'text');
  ptLbl.setAttribute('x', px); ptLbl.setAttribute('y', lineY - 16);
  ptLbl.setAttribute('text-anchor', 'middle'); ptLbl.setAttribute('font-size', '13');
  ptLbl.setAttribute('font-weight', '700'); ptLbl.setAttribute('fill', '#7c3aed');
  ptLbl.setAttribute('font-family', 'Noto Sans KR,sans-serif');
  ptLbl.textContent = nlValue;
  svg.appendChild(ptLbl);

  const type = nlValue > 0 ? '양수 (양의 정수)' : nlValue < 0 ? '음수 (음의 정수)' : '0 (정수이지만 양수도 음수도 아님)';
  const absV = Math.abs(nlValue);
  document.getElementById('absResult').textContent =
    `점 ${nlValue} → ${type} | 절댓값 |${nlValue}| = ${absV} (0으로부터의 거리)`;
}

// ══════════════════════════════════════════════════════════════
// DEMO 3: Balance Scale SVG  (Unit 3)
// ══════════════════════════════════════════════════════════════
function initBalanceDemo(container) {
  container.innerHTML = `
    <div class="demo-card">
      <h3>⚖️ 방정식 저울 <span class="demo-badge">인터랙티브</span></h3>
      <p style="font-size:.875rem;color:var(--color-text-muted);margin-bottom:1rem">3x + 6 = 15 를 저울로 단계별로 풀어봅시다.</p>
      <div class="balance-wrap">
        <svg id="balanceSVG" viewBox="0 0 500 200" width="500" height="200"></svg>
      </div>
      <div class="balance-steps" id="balanceSteps"></div>
      <div class="balance-controls">
        <button class="btn btn-unit3" onclick="nextBalanceStep()">다음 단계 →</button>
        <button class="btn btn-ghost" onclick="resetBalance()">처음으로 ↺</button>
      </div>
    </div>`;
  balanceStep = 0;
  drawBalanceSVG(0);
}

function drawBalanceSVG(step) {
  const svg = document.getElementById('balanceSVG');
  if (!svg) return;
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const tc = isDark ? '#e8e7e3' : '#1a1814';
  const bc = isDark ? '#353432' : '#d4d1ca';
  const pc = isDark ? '#f87171' : '#dc2626';
  const d = balanceData[step] || balanceData[0];
  const balanced = d.left === d.right || step === balanceData.length - 1;
  svg.innerHTML = `
    <rect x="0" y="0" width="500" height="200" rx="12" fill="${isDark ? '#222120' : '#fdfcfa'}"/>
    <!-- Stand -->
    <rect x="245" y="140" width="10" height="50" rx="3" fill="${bc}"/>
    <rect x="200" y="185" width="100" height="10" rx="4" fill="${bc}"/>
    <!-- Beam -->
    <line x1="100" y1="100" x2="400" y2="100" stroke="${balanced ? '#437a22' : pc}" stroke-width="5" stroke-linecap="round"/>
    <!-- Pivot -->
    <circle cx="250" cy="100" r="8" fill="${bc}" stroke="${isDark ? '#5a5956' : '#6b6a66'}" stroke-width="2"/>
    <!-- Left pan -->
    <ellipse cx="120" cy="140" rx="55" ry="14" fill="${isDark ? '#2a2927' : '#e8e7e3'}" stroke="${bc}" stroke-width="2"/>
    <line x1="120" y1="100" x2="120" y2="130" stroke="${bc}" stroke-width="2"/>
    <!-- Right pan -->
    <ellipse cx="380" cy="140" rx="55" ry="14" fill="${isDark ? '#2a2927' : '#e8e7e3'}" stroke="${bc}" stroke-width="2"/>
    <line x1="380" y1="100" x2="380" y2="130" stroke="${bc}" stroke-width="2"/>
    <!-- Left text -->
    <text x="120" y="137" text-anchor="middle" font-size="14" font-weight="700" fill="${pc}" font-family="Noto Sans KR,sans-serif">${d.left}</text>
    <!-- Right text -->
    <text x="380" y="137" text-anchor="middle" font-size="14" font-weight="700" fill="${isDark ? '#34d399' : '#059669'}" font-family="Noto Sans KR,sans-serif">${d.right}</text>
    <!-- Equal sign -->
    <text x="250" y="80" text-anchor="middle" font-size="16" font-weight="900" fill="${balanced ? '#437a22' : pc}" font-family="serif">${balanced ? '⚖️' : '='}</text>
  `;
}

function nextBalanceStep() {
  if (balanceStep < balanceData.length - 1) {
    balanceStep++;
    drawBalanceSVG(balanceStep);
    const stepsEl = document.getElementById('balanceSteps');
    const step = document.createElement('div');
    step.className = 'balance-step';
    const d = balanceData[balanceStep];
    step.innerHTML = `<div class="step-num">${balanceStep}</div><div><strong>${d.label}</strong><br><span style="color:var(--color-text-muted);font-size:.85rem">${d.desc}</span></div>`;
    stepsEl.appendChild(step);
    setTimeout(() => step.classList.add('show'), 50);
  } else {
    showToast('🎉 방정식 풀이 완성! x = 3');
  }
}

function resetBalance() {
  balanceStep = 0;
  drawBalanceSVG(0);
  document.getElementById('balanceSteps').innerHTML = '';
}

// ══════════════════════════════════════════════════════════════
// DEMO 4: Coordinate Plane Canvas  (Unit 4)
// ══════════════════════════════════════════════════════════════
function getCoordStyle() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  return {
    bg: isDark ? '#222120' : '#fdfcfa',
    grid: isDark ? '#2a2927' : '#edeae5',
    axis: isDark ? '#5a5956' : '#b0afa9',
    text: isDark ? '#8a8986' : '#6b6a66',
    bold: isDark ? '#e8e7e3' : '#1a1814',
  };
}

function initCoordDemo(container) {
  container.innerHTML = `
    <div class="demo-card">
      <h3>🎯 좌표평면 — 클릭하여 점 찍기 <span class="demo-badge">인터랙티브</span></h3>
      <canvas id="coordCanvas" width="460" height="380"></canvas>
      <div class="coord-info" id="coordInfo">← 캔버스를 클릭해 점을 찍어보세요!</div>
      <div class="coord-points-list" id="coordPointsList"></div>
      <div style="display:flex;gap:.5rem;justify-content:center;margin-top:.75rem;flex-wrap:wrap">
        <button class="btn btn-ghost btn-sm" onclick="clearCoordPoints()">🗑 지우기</button>
        <button class="btn btn-ghost btn-sm" onclick="addSpecialPoint(-3,4)">점 (−3, 4)</button>
        <button class="btn btn-ghost btn-sm" onclick="addSpecialPoint(5,-2)">점 (5, −2)</button>
        <button class="btn btn-ghost btn-sm" onclick="addSpecialPoint(-4,-3)">점 (−4, −3)</button>
      </div>
    </div>`;

  document.getElementById('coordCanvas').addEventListener('click', function (e) {
    const rect = this.getBoundingClientRect();
    const W = this.width, H = this.height, cx = W / 2, cy = H / 2, scale = 32;
    const ratio = W / rect.width;
    const canvasX = (e.clientX - rect.left) * ratio;
    const canvasY = (e.clientY - rect.top) * ratio;
    const mx = Math.round((canvasX - cx) / scale);
    const my = Math.round(-(canvasY - cy) / scale);
    if (Math.abs(mx) > 6 || Math.abs(my) > 6) return;
    if (coordPoints.length >= 5) coordPoints.shift();
    coordPoints.push({ x: mx, y: my });
    drawCoordPlane();
    const quad = mx > 0 && my > 0 ? '제1사분면' : mx < 0 && my > 0 ? '제2사분면' : mx < 0 && my < 0 ? '제3사분면' : mx > 0 && my < 0 ? '제4사분면' : '축 위의 점';
    document.getElementById('coordInfo').textContent = `점 (${mx}, ${my}) → ${quad}`;
    updateCoordList();
  });

  coordPoints = [];
  drawCoordPlane();
}

function drawCoordPlane() {
  const canvas = document.getElementById('coordCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const cx = W / 2, cy = H / 2, scale = 32;
  const s = getCoordStyle();
  ctx.fillStyle = s.bg; ctx.fillRect(0, 0, W, H);
  // Grid
  ctx.strokeStyle = s.grid; ctx.lineWidth = 1;
  for (let i = -7; i <= 7; i++) {
    ctx.beginPath(); ctx.moveTo(cx + i * scale, 0); ctx.lineTo(cx + i * scale, H); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, cy + i * scale); ctx.lineTo(W, cy + i * scale); ctx.stroke();
  }
  // Axes
  ctx.strokeStyle = s.axis; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(W, cy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, H); ctx.stroke();
  // Axis labels
  ctx.fillStyle = s.text; ctx.font = 'bold 11px Noto Sans KR,sans-serif'; ctx.textAlign = 'center';
  for (let i = -6; i <= 6; i++) {
    if (i === 0) continue;
    ctx.fillText(i, cx + i * scale, cy + 18);
    ctx.fillText(-i, cx - 8, cy + i * scale + 4);
  }
  ctx.fillStyle = s.bold; ctx.font = 'bold 13px Noto Sans KR,sans-serif';
  ctx.fillText('x', W - 12, cy - 8); ctx.fillText('y', cx + 10, 14);
  ctx.fillText('O', cx - 14, cy + 16);
  // Quadrant labels
  ctx.fillStyle = s.text; ctx.font = 'bold 12px Noto Sans KR,sans-serif';
  ctx.fillText('1사분면', cx + 60, cy - 80); ctx.fillText('2사분면', cx - 80, cy - 80);
  ctx.fillText('3사분면', cx - 80, cy + 80); ctx.fillText('4사분면', cx + 60, cy + 80);
  // Points
  const colors = ['#2563eb', '#7c3aed', '#dc2626', '#059669', '#d97706'];
  coordPoints.forEach((pt, i) => {
    const px = cx + pt.x * scale, py = cy - pt.y * scale;
    ctx.beginPath(); ctx.arc(px, py, 7, 0, Math.PI * 2);
    ctx.fillStyle = colors[i % colors.length]; ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = colors[i % colors.length]; ctx.font = 'bold 11px Noto Sans KR,sans-serif';
    ctx.fillText(`(${pt.x},${pt.y})`, px + 10, py - 6);
  });
}

function addSpecialPoint(x, y) {
  if (coordPoints.length >= 5) coordPoints.shift();
  coordPoints.push({ x, y }); drawCoordPlane();
  const quad = x > 0 && y > 0 ? '제1사분면' : x < 0 && y > 0 ? '제2사분면' : x < 0 && y < 0 ? '제3사분면' : x > 0 && y < 0 ? '제4사분면' : '축 위의 점';
  document.getElementById('coordInfo').textContent = `점 (${x}, ${y}) → ${quad}`;
  updateCoordList();
}

function clearCoordPoints() {
  coordPoints = []; drawCoordPlane();
  document.getElementById('coordInfo').textContent = '← 캔버스를 클릭해 점을 찍어보세요!';
  document.getElementById('coordPointsList').innerHTML = '';
}

function updateCoordList() {
  const list = document.getElementById('coordPointsList');
  list.innerHTML = coordPoints.map((p, i) => `<span class="coord-point-tag">(${p.x}, ${p.y})</span>`).join('');
}

// ══════════════════════════════════════════════════════════════
// DEMO 5: Proportional Graph Canvas  (Unit 4)
// ══════════════════════════════════════════════════════════════
function initPropGraphDemo(container) {
  container.insertAdjacentHTML('beforeend', `
    <div class="demo-card">
      <h3>📈 정비례·반비례 그래프 <span class="demo-badge">인터랙티브</span></h3>
      <div class="prop-controls">
        <label>y =</label>
        <div class="prop-k-display" id="propKDisplay">2</div>
        <label>× x</label>
        <input type="range" id="propSlider" min="-4" max="4" step="0.5" value="2" oninput="updatePropGraph()">
        <select id="propType" onchange="updatePropGraph()" style="padding:.4rem .75rem;border-radius:var(--radius-md);border:2px solid var(--color-border);background:var(--color-bg);color:var(--color-text);font-family:var(--font-body)">
          <option value="proportional">정비례 y=ax</option>
          <option value="inverse">반비례 y=a/x</option>
        </select>
      </div>
      <canvas id="propCanvas" width="460" height="380"></canvas>
    </div>`);
  updatePropGraph();
}

function updatePropGraph() {
  const slider = document.getElementById('propSlider');
  if (!slider) return;
  const k = parseFloat(slider.value) || 2;
  document.getElementById('propKDisplay').textContent = k;
  const type = document.getElementById('propType').value;
  const canvas = document.getElementById('propCanvas');
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height, cx = W / 2, cy = H / 2, scale = 32;
  const s = getCoordStyle();
  ctx.fillStyle = s.bg; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = s.grid; ctx.lineWidth = 1;
  for (let i = -7; i <= 7; i++) {
    ctx.beginPath(); ctx.moveTo(cx + i * scale, 0); ctx.lineTo(cx + i * scale, H); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, cy + i * scale); ctx.lineTo(W, cy + i * scale); ctx.stroke();
  }
  ctx.strokeStyle = s.axis; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(W, cy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, H); ctx.stroke();
  ctx.fillStyle = s.text; ctx.font = 'bold 11px Noto Sans KR,sans-serif'; ctx.textAlign = 'center';
  for (let i = -6; i <= 6; i++) {
    if (i === 0) continue;
    ctx.fillText(i, cx + i * scale, cy + 18);
  }
  ctx.fillStyle = s.bold; ctx.font = 'bold 13px Noto Sans KR,sans-serif';
  ctx.fillText('x', W - 12, cy - 8); ctx.fillText('y', cx + 10, 14);
  // Draw graph
  ctx.strokeStyle = k >= 0 ? '#059669' : '#dc2626'; ctx.lineWidth = 2.5;
  if (type === 'proportional') {
    ctx.beginPath();
    ctx.moveTo(0, cy - (-W / 2 / scale) * k * scale);
    ctx.lineTo(W, cy - (W / 2 / scale) * k * scale);
    ctx.stroke();
    ctx.fillStyle = k >= 0 ? '#059669' : '#dc2626'; ctx.font = 'bold 12px Noto Sans KR,sans-serif';
    const eqY = cy - (2) * k * scale;
    ctx.fillText(`y = ${k}x`, cx + 2 * scale + 20, eqY - 8);
  } else {
    ctx.beginPath(); let first = true;
    for (let px = 5; px < W - 5; px++) {
      const x = (px - cx) / scale;
      if (Math.abs(x) < 0.3) continue;
      const y = k / x;
      const py = cy - y * scale;
      if (py < 0 || py > H) { first = true; continue; }
      if (first) { ctx.moveTo(px, py); first = false; } else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.strokeStyle = k >= 0 ? '#059669' : '#dc2626';
    ctx.fillStyle = k >= 0 ? '#059669' : '#dc2626'; ctx.font = 'bold 12px Noto Sans KR,sans-serif';
    ctx.fillText(`y = ${k}/x`, cx + 80, cy - 80);
  }
}

// ══════════════════════════════════════════════════════════════
// Theme refresh – called by MutationObserver on data-theme change
// ══════════════════════════════════════════════════════════════
function refreshAllDemos() {
  if (document.getElementById('factorSVG')) drawFactorTree();
  if (document.getElementById('numberLineSVG')) drawNumberLine();
  if (document.getElementById('balanceSVG')) drawBalanceSVG(balanceStep);
  if (document.getElementById('coordCanvas')) drawCoordPlane();
  if (document.getElementById('propCanvas')) updatePropGraph();
}
