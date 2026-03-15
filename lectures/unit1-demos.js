// ══════════════════════════════════════════════════════════════
// unit1-demos.js — 1단원: 소인수분해 (데모 초기화 함수)
// ══════════════════════════════════════════════════════════════

// ══════════════════════════════════════════════════════════════
// 유틸리티
// ══════════════════════════════════════════════════════════════
function getPrimeFactors(n) {
  const f = [];
  for (let d = 2; d*d <= n; d++) { while (n%d===0) { f.push(d); n = Math.floor(n/d); } }
  if (n > 1) f.push(n);
  return f;
}
function groupFactors(factors) {
  const g = {};
  factors.forEach(p => g[p] = (g[p]||0)+1);
  return g;
}
function formatFactorization(grouped) {
  return Object.entries(grouped).map(([p,e]) => e>1?`${p}<sup>${e}</sup>`:p).join(' × ');
}
function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i*i <= n; i++) if (n%i===0) return false;
  return true;
}

// ══════════════════════════════════════════════════════════════
// 데모 0: 숫자 탐험 그리드 (1~50)
// ══════════════════════════════════════════════════════════════
function initNumberExploreDemo(container) {
  let cells = '';
  for (let i = 1; i <= 50; i++) {
    const cls = i === 1 ? 'one' : isPrime(i) ? 'prime' : 'comp';
    cells += `<div class="explore-cell ${cls}" data-n="${i}">${i}</div>`;
  }
  container.innerHTML = `<div class="demo-card-dark">
    <h3>숫자 탐험 (1~50)</h3>
    <p>숫자를 클릭해서 소수/합성수를 확인하고, 약수와 소인수분해 결과를 알아보세요!</p>
    <div class="explore-grid">${cells}</div>
    <div class="explore-info" id="explore-info" style="background:#334155;border-color:#475569;color:#e2e8f0">👆 위 숫자를 클릭해 보세요!</div>
  </div>`;

  const grid = container.querySelector('.explore-grid');
  const info = container.querySelector('#explore-info');
  grid.addEventListener('click', e => {
    const cell = e.target.closest('.explore-cell');
    if (!cell) return;
    const n = parseInt(cell.dataset.n);
    grid.querySelectorAll('.explore-cell').forEach(c => c.classList.remove('active'));
    cell.classList.add('active');

    // 약수 목록
    const divisors = [];
    for (let d = 1; d <= n; d++) if (n % d === 0) divisors.push(d);

    let html = `<strong style="font-size:1.2rem">${n}</strong> `;
    if (n === 1) {
      html += '— <span style="color:var(--color-text-muted)">1은 소수도 합성수도 아닙니다</span>';
      html += `<br>약수: {1} (1개)`;
    } else if (isPrime(n)) {
      html += '— <span style="color:var(--color-unit1);font-weight:700">소수</span>';
      html += `<br>약수: {${divisors.join(', ')}} (${divisors.length}개)`;
    } else {
      const factors = getPrimeFactors(n);
      const grouped = groupFactors(factors);
      const factStr = formatFactorization(grouped);
      html += '— <span style="color:var(--color-unit2);font-weight:700">합성수</span>';
      html += `<br>약수: {${divisors.join(', ')}} (${divisors.length}개)`;
      html += `<br>소인수분해: ${n} = ${factStr}`;
    }
    info.innerHTML = html;
  });
}

// ══════════════════════════════════════════════════════════════
// 데모 1: 에라토스테네스의 체
// ══════════════════════════════════════════════════════════════
function initSieveDemo(container) {
  container.innerHTML = `<div class="demo-card-dark">
    <h3>에라토스테네스의 체</h3>
    <p>그리드에서 소수를 제외한 모든 수를 걸러보세요!</p>
    <div class="sieve-grid" id="sieveGrid"></div>
    <div class="sieve-counter" id="sieveCounter" style="color:#60a5fa">발견한 소수: 0개</div>
    <div class="sieve-controls" style="margin-top:8px">
      <button class="btn btn-unit1 btn-sm" id="sieveAutoBtn">자동 재생</button>
      <button class="btn btn-ghost btn-sm" style="color:#94a3b8;border-color:#334155" id="sieveResetBtn">초기화</button>
    </div>
    <button class="demo-cta-btn unit1" onclick="document.getElementById('sieveAutoBtn').click()">놀이터 시작하기</button>
  </div>`;

  const grid = document.getElementById('sieveGrid');
  let cells = [];
  let eliminated = new Set();
  let foundPrimes = new Set();
  let autoTimer = null;

  function render() {
    grid.innerHTML = '';
    cells = [];
    for (let i = 1; i <= 100; i++) {
      const cell = document.createElement('div');
      cell.className = 'sieve-cell';
      cell.textContent = i;
      if (i === 1) {
        cell.classList.add('sieve-one');
      } else if (eliminated.has(i)) {
        cell.classList.add('sieve-eliminated');
      } else if (foundPrimes.has(i)) {
        cell.classList.add('sieve-prime');
      }
      cells.push(cell);
      grid.appendChild(cell);
    }
    document.getElementById('sieveCounter').textContent = `발견한 소수: ${foundPrimes.size}개`;
  }

  function reset() {
    if (autoTimer) { clearTimeout(autoTimer); autoTimer = null; }
    eliminated = new Set();
    foundPrimes = new Set();
    render();
    document.getElementById('sieveAutoBtn').textContent = '자동 재생';
  }

  function eliminateMultiples(p) {
    foundPrimes.add(p);
    let delay = 0;
    for (let m = p * 2; m <= 100; m += p) {
      if (!eliminated.has(m)) {
        setTimeout(() => {
          eliminated.add(m);
          const cell = cells[m-1];
          if (cell) {
            cell.classList.add('sieve-current');
            setTimeout(() => {
              cell.classList.remove('sieve-current');
              cell.classList.add('sieve-eliminated');
            }, 200);
          }
          document.getElementById('sieveCounter').textContent = `발견한 소수: ${foundPrimes.size}개`;
        }, delay);
        delay += 80;
      }
    }
    return delay;
  }

  function autoPlay() {
    reset();
    const btn = document.getElementById('sieveAutoBtn');
    btn.textContent = '재생 중...';
    const primes = [2,3,5,7];
    let totalDelay = 0;
    primes.forEach((p) => {
      autoTimer = setTimeout(() => {
        // highlight current prime
        const cell = cells[p-1];
        if (cell) cell.classList.add('sieve-prime');
        const d = eliminateMultiples(p);
        totalDelay += d;
      }, totalDelay);
      totalDelay += 1500;
    });
    autoTimer = setTimeout(() => {
      // Mark remaining primes
      for (let i = 2; i <= 100; i++) {
        if (!eliminated.has(i) && !foundPrimes.has(i)) {
          if (isPrime(i)) {
            foundPrimes.add(i);
            const cell = cells[i-1];
            if (cell) cell.classList.add('sieve-prime');
          }
        }
      }
      document.getElementById('sieveCounter').textContent = `발견한 소수: ${foundPrimes.size}개 / 25개`;
      btn.textContent = '자동 재생';
    }, totalDelay + 500);
  }

  render();
  document.getElementById('sieveAutoBtn').addEventListener('click', autoPlay);
  document.getElementById('sieveResetBtn').addEventListener('click', reset);
}

// ══════════════════════════════════════════════════════════════
// 데모 2: 나눗셈 사다리 애니메이션
// ══════════════════════════════════════════════════════════════
function initDivisionLadderDemo(container) {
  container.innerHTML = `<div class="demo-card-dark">
    <h3>나눗셈 사다리</h3>
    <p>숫자를 소수로 차례차례 나눠가는 과정을 한 단계씩 봐요!</p>
    <div class="ladder-controls">
      <button class="btn btn-ghost btn-sm ladder-preset" style="color:#94a3b8;border-color:#334155" data-val="12">12</button>
      <button class="btn btn-ghost btn-sm ladder-preset" style="color:#94a3b8;border-color:#334155" data-val="36">36</button>
      <button class="btn btn-ghost btn-sm ladder-preset" style="color:#94a3b8;border-color:#334155" data-val="60">60</button>
      <button class="btn btn-ghost btn-sm ladder-preset" style="color:#94a3b8;border-color:#334155" data-val="120">120</button>
      <button class="btn btn-ghost btn-sm ladder-preset" style="color:#94a3b8;border-color:#334155" data-val="360">360</button>
      <input type="number" id="ladderInput" value="60" min="2" max="9999" style="width:70px;padding:6px;border:2px solid #475569;border-radius:var(--radius-md);text-align:center;font-weight:700;background:#334155;color:#e2e8f0">
    </div>
    <div class="ladder-controls" style="margin-top:8px">
      <button class="btn btn-unit1 btn-sm" id="ladderStepBtn">한 단계씩</button>
      <button class="btn btn-ghost btn-sm" id="ladderAutoBtn">자동 재생</button>
      <button class="btn btn-ghost btn-sm" id="ladderResetBtn">초기화</button>
    </div>
    <div class="ladder-demo" id="ladderSteps"></div>
    <div class="ladder-result" id="ladderResult"></div>
  </div>`;

  let currentNum, steps, currentStep, autoTimer;

  function buildSteps(n) {
    const s = [];
    let val = n;
    for (let d = 2; d*d <= val || (val > 1 && d <= val); d++) {
      while (val % d === 0) {
        s.push({divisor: d, quotient: val / d, value: val});
        val = val / d;
      }
    }
    return s;
  }

  function reset() {
    if (autoTimer) { clearTimeout(autoTimer); autoTimer = null; }
    currentNum = parseInt(document.getElementById('ladderInput').value) || 60;
    if (currentNum < 2) currentNum = 2;
    steps = buildSteps(currentNum);
    currentStep = 0;
    const stepsEl = document.getElementById('ladderSteps');
    stepsEl.innerHTML = `<div class="ladder-step visible" style="text-align:center;font-size:1.2rem;font-weight:700;padding:12px;color:var(--color-text)">${currentNum}</div>`;
    document.getElementById('ladderResult').className = 'ladder-result';
    document.getElementById('ladderResult').textContent = '';
  }

  function showStep() {
    if (currentStep >= steps.length) return;
    const s = steps[currentStep];
    const stepsEl = document.getElementById('ladderSteps');
    const div = document.createElement('div');
    div.className = 'ladder-step';
    div.innerHTML = `<span style="display:flex;align-items:center;justify-content:center;gap:12px;padding:8px">
      <span style="color:var(--color-unit1);font-weight:700">÷ ${s.divisor}</span>
      <span style="font-size:.9rem">→</span>
      <span style="font-weight:700;font-size:1.1rem">${s.quotient}</span>
      <span style="font-size:.8rem;color:var(--color-text-muted)">${s.quotient === 1 ? '(끝!)' : isPrime(s.quotient) ? '(소수!)' : ''}</span>
    </span>`;
    stepsEl.appendChild(div);
    requestAnimationFrame(() => { div.classList.add('visible'); });
    currentStep++;
    if (currentStep >= steps.length) {
      setTimeout(() => {
        const factors = getPrimeFactors(currentNum);
        const grouped = groupFactors(factors);
        const resultEl = document.getElementById('ladderResult');
        resultEl.innerHTML = `${currentNum} = ${formatFactorization(grouped)}`;
        resultEl.classList.add('visible');
      }, 400);
    }
  }

  function autoPlay() {
    reset();
    let i = 0;
    function next() {
      if (i >= steps.length) return;
      showStep();
      i++;
      autoTimer = setTimeout(next, 800);
    }
    autoTimer = setTimeout(next, 500);
  }

  reset();
  document.getElementById('ladderStepBtn').addEventListener('click', showStep);
  document.getElementById('ladderAutoBtn').addEventListener('click', autoPlay);
  document.getElementById('ladderResetBtn').addEventListener('click', reset);
  container.querySelectorAll('.ladder-preset').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById('ladderInput').value = btn.dataset.val;
      reset();
    });
  });
}

// ══════════════════════════════════════════════════════════════
// 데모 3: 나누기 게임
// ══════════════════════════════════════════════════════════════
function initFactorGameDemo(container) {
  container.innerHTML = `<div class="demo-card-dark">
    <h3>나누기 게임</h3>
    <p>올바른 소수 버튼을 눌러 숫자를 1까지 나눠보세요!</p>
    <div class="ladder-controls" id="gamePresets">
      <button class="btn btn-ghost btn-sm game-preset" style="color:#94a3b8;border-color:#334155" data-val="12">12 기초</button>
      <button class="btn btn-ghost btn-sm game-preset" style="color:#94a3b8;border-color:#334155" data-val="36">36 기초</button>
      <button class="btn btn-ghost btn-sm game-preset" style="color:#94a3b8;border-color:#334155" data-val="60">60 표준</button>
      <button class="btn btn-ghost btn-sm game-preset" style="color:#94a3b8;border-color:#334155" data-val="84">84 표준</button>
      <button class="btn btn-ghost btn-sm game-preset" style="color:#94a3b8;border-color:#334155" data-val="180">180 응용</button>
      <button class="btn btn-ghost btn-sm game-preset" style="color:#94a3b8;border-color:#334155" data-val="360">360 응용</button>
    </div>
    <div class="factor-game" id="factorGameArea">
      <div class="game-number" id="gameNumber">60</div>
      <div class="game-chips" id="gameChips"></div>
      <div class="prime-btn-row" id="gameBtns"></div>
      <div class="game-status" id="gameStatus">소수 버튼을 눌러 나눠보세요!</div>
    </div>
  </div>`;

  let gameNum, collected;
  const primeButtons = [2,3,5,7,11,13];

  function startGame(n) {
    gameNum = n;
    collected = [];
    document.getElementById('gameNumber').textContent = n;
    document.getElementById('gameNumber').style.color = 'var(--color-text)';
    document.getElementById('gameChips').innerHTML = '';
    document.getElementById('gameStatus').textContent = '소수 버튼을 눌러 나눠보세요!';
    document.getElementById('gameStatus').className = 'game-status';
    renderGameBtns();
  }

  function renderGameBtns() {
    const row = document.getElementById('gameBtns');
    row.innerHTML = primeButtons.map(p =>
      `<button class="prime-btn" data-prime="${p}" ${gameNum <= 1 ? 'disabled' : ''}>${p}</button>`
    ).join('');
    row.querySelectorAll('.prime-btn').forEach(btn => {
      btn.addEventListener('click', () => handlePrimeClick(parseInt(btn.dataset.prime)));
    });
  }

  function handlePrimeClick(p) {
    if (gameNum <= 1) return;
    if (gameNum % p !== 0) {
      // Wrong!
      const numEl = document.getElementById('gameNumber');
      numEl.style.animation = 'none';
      requestAnimationFrame(() => { numEl.style.animation = 'shake .4s ease'; });
      document.getElementById('gameStatus').textContent = `${gameNum}은 ${p}로 나눠지지 않아!`;
      return;
    }
    // Correct!
    gameNum = gameNum / p;
    collected.push(p);
    const numEl = document.getElementById('gameNumber');
    numEl.style.animation = 'none';
    requestAnimationFrame(() => { numEl.style.animation = 'number-shrink .3s ease'; });
    numEl.textContent = gameNum;

    const chipsEl = document.getElementById('gameChips');
    const chip = document.createElement('span');
    chip.className = 'prime-chip';
    chip.textContent = p;
    chipsEl.appendChild(chip);

    if (gameNum === 1) {
      // Win!
      numEl.style.color = 'var(--color-success)';
      numEl.textContent = '1';
      const grouped = groupFactors(collected);
      const statusEl = document.getElementById('gameStatus');
      statusEl.className = 'game-status game-complete';
      statusEl.innerHTML = `🎉 완성! ${formatFactorization(grouped)}`;
      renderGameBtns();
    } else {
      document.getElementById('gameStatus').textContent = `좋아! ${p}로 나눴어! 계속 나눠봐!`;
    }
  }

  startGame(60);
  container.querySelectorAll('.game-preset').forEach(btn => {
    btn.addEventListener('click', () => startGame(parseInt(btn.dataset.val)));
  });
}

// ══════════════════════════════════════════════════════════════
// 데모 4: 소인수분해 나무 (기존 + 애니메이션)
// ══════════════════════════════════════════════════════════════
function initFactorTreeDemo(container) {
  container.innerHTML = `<div class="demo-card-dark"><h3>인수분해 나무</h3>
    <p>숫자를 입력하면 소인수분해 과정을 나무 형태로 보여줍니다.</p>
    <div class="factor-input-row" style="margin-bottom:12px">
      <input type="number" id="factorInput" value="72" min="2" max="1000" style="background:#334155;color:#e2e8f0;border-color:#475569">
      <button class="btn btn-unit1 btn-sm" onclick="drawFactorTree()">나무 그리기</button>
      <button class="btn btn-ghost btn-sm" style="color:#94a3b8;border-color:#334155" onclick="document.getElementById('factorInput').value=36;drawFactorTree()">36</button>
      <button class="btn btn-ghost btn-sm" style="color:#94a3b8;border-color:#334155" onclick="document.getElementById('factorInput').value=120;drawFactorTree()">120</button>
      <button class="btn btn-ghost btn-sm" style="color:#94a3b8;border-color:#334155" onclick="document.getElementById('factorInput').value=504;drawFactorTree()">504</button>
    </div>
    <svg id="factorSVG" viewBox="0 0 540 280"></svg>
    <div class="factor-result" id="factorResult" style="color:#60a5fa"></div></div>`;
  drawFactorTree();
}

function drawFactorTree() {
  const input = document.getElementById('factorInput');
  if (!input) return;
  const n = parseInt(input.value) || 72;
  const svg = document.getElementById('factorSVG');
  if (!svg) return;
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const textColor = isDark ? '#e8e7e3' : '#1a1814';
  const lineColor = isDark ? '#4f98a3' : '#01696f';
  const leafColor = isDark ? '#1c3437' : '#e0f0ee';
  const leafText = isDark ? '#4f98a3' : '#01696f';
  svg.innerHTML = '';

  let nodeDelay = 0;
  function buildTree(num, x, y, spread) {
    const g = document.createElementNS('http://www.w3.org/2000/svg','g');
    const factors = getPrimeFactors(num);
    const isP = factors.length === 1 || num <= 1;

    // Animate node appearance
    g.style.opacity = '0';
    g.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
    g.style.transformOrigin = `${x}px ${y}px`;
    setTimeout(() => { g.style.opacity = '1'; }, nodeDelay * 150);
    nodeDelay++;

    const circle = document.createElementNS('http://www.w3.org/2000/svg','circle');
    circle.setAttribute('cx',x); circle.setAttribute('cy',y); circle.setAttribute('r',22);
    circle.setAttribute('fill', isP ? leafColor : 'var(--color-surface)');
    circle.setAttribute('stroke', isP ? leafText : lineColor); circle.setAttribute('stroke-width','2');
    const text = document.createElementNS('http://www.w3.org/2000/svg','text');
    text.setAttribute('x',x); text.setAttribute('y',y+5); text.setAttribute('text-anchor','middle');
    text.setAttribute('font-size','13'); text.setAttribute('font-weight','700');
    text.setAttribute('fill', isP ? leafText : textColor);
    text.setAttribute('font-family','Noto Sans KR,sans-serif'); text.textContent = num;
    g.appendChild(circle); g.appendChild(text);
    if (!isP && factors.length > 0) {
      const d = factors[0], q = num/d;
      const lx = x-spread, rx = x+spread, ny = y+60;
      [lx, rx].forEach(cx => {
        const line = document.createElementNS('http://www.w3.org/2000/svg','line');
        line.setAttribute('x1',x); line.setAttribute('y1',y+22);
        line.setAttribute('x2',cx); line.setAttribute('y2',ny-22);
        line.setAttribute('stroke',lineColor); line.setAttribute('stroke-width','2');
        line.setAttribute('stroke-dasharray','100');
        line.setAttribute('stroke-dashoffset','100');
        line.style.transition = 'stroke-dashoffset 0.5s ease';
        setTimeout(() => { line.setAttribute('stroke-dashoffset','0'); }, nodeDelay * 150);
        g.appendChild(line);
      });
      g.appendChild(buildTree(d, lx, ny, Math.max(20, spread*.55)));
      g.appendChild(buildTree(q, rx, ny, Math.max(20, spread*.55)));
    }
    return g;
  }
  nodeDelay = 0;
  svg.setAttribute('viewBox','0 0 540 280');
  svg.appendChild(buildTree(n, 270, 30, 110));
  const primes = getPrimeFactors(n);
  const grouped = groupFactors(primes);
  const expr = Object.entries(grouped).map(([p,e]) => e>1?`${p}^${e}`:p).join(' × ');
  const cnt = Object.values(grouped).reduce((a,e)=>a*(e+1),1);
  document.getElementById('factorResult').innerHTML = `<strong>${n}</strong> = ${expr} &nbsp;|&nbsp; 약수의 개수: <strong>${cnt}</strong>개`;
}

// ══════════════════════════════════════════════════════════════
// 데모 5: GCD/LCM 벤 다이어그램
// ══════════════════════════════════════════════════════════════
function initGcdLcmDemo(container) {
  container.innerHTML = `<div class="demo-card-dark">
    <h3>GCD/LCM 벤 다이어그램</h3>
    <p>두 수를 입력하면 최대공약수와 최소공배수를 벤 다이어그램으로 보여줘요!</p>
    <div class="venn-inputs" style="margin-top:12px">
      <input type="number" class="venn-input" id="vennA" value="12" min="2" max="9999" style="background:#334155;color:#e2e8f0;border-color:#475569">
      <span style="font-weight:700;color:#e2e8f0">와</span>
      <input type="number" class="venn-input" id="vennB" value="18" min="2" max="9999" style="background:#334155;color:#e2e8f0;border-color:#475569">
      <button class="btn btn-unit1 btn-sm" id="vennCalcBtn">계산</button>
    </div>
    <div class="ladder-controls" style="margin-bottom:12px">
      <button class="btn btn-ghost btn-sm venn-preset" style="color:#94a3b8;border-color:#334155" data-a="12" data-b="18">12 & 18</button>
      <button class="btn btn-ghost btn-sm venn-preset" style="color:#94a3b8;border-color:#334155" data-a="24" data-b="36">24 & 36</button>
      <button class="btn btn-ghost btn-sm venn-preset" style="color:#94a3b8;border-color:#334155" data-a="48" data-b="60">48 & 60</button>
    </div>
    <div id="vennDiagram" style="text-align:center"></div>
    <div class="venn-result-row" id="vennResults"></div>
  </div>`;

  function compute() {
    const a = parseInt(document.getElementById('vennA').value) || 12;
    const b = parseInt(document.getElementById('vennB').value) || 18;
    const fa = groupFactors(getPrimeFactors(a));
    const fb = groupFactors(getPrimeFactors(b));
    const allPrimes = [...new Set([...Object.keys(fa), ...Object.keys(fb)])].sort((x,y) => x-y);

    // Compute GCD and LCM
    let gcd = 1, lcm = 1;
    const gcdFactors = {}, lcmFactors = {};
    allPrimes.forEach(p => {
      const ea = fa[p] || 0, eb = fb[p] || 0;
      const minE = Math.min(ea, eb), maxE = Math.max(ea, eb);
      if (minE > 0) { gcdFactors[p] = minE; gcd *= Math.pow(parseInt(p), minE); }
      lcmFactors[p] = maxE; lcm *= Math.pow(parseInt(p), maxE);
    });

    // Draw SVG Venn diagram
    const c = _svgColors();
    const onlyA = [], common = [], onlyB = [];
    allPrimes.forEach(p => {
      const ea = fa[p] || 0, eb = fb[p] || 0;
      const minE = Math.min(ea, eb);
      // A only part
      if (ea > minE) onlyA.push(`${p}${ea-minE>1?'<tspan font-size="9" baseline-shift="super">'+(ea-minE)+'</tspan>':''}`);
      // Common part
      if (minE > 0) common.push(`${p}${minE>1?'<tspan font-size="9" baseline-shift="super">'+minE+'</tspan>':''}`);
      // B only part
      if (eb > minE) onlyB.push(`${p}${eb-minE>1?'<tspan font-size="9" baseline-shift="super">'+(eb-minE)+'</tspan>':''}`);
    });

    // Simple text representation for Venn
    const svgW = 400, svgH = 200;
    let svg = `<svg viewBox="0 0 ${svgW} ${svgH}" width="100%" xmlns="http://www.w3.org/2000/svg">`;
    // Left circle
    svg += `<circle cx="150" cy="100" r="85" fill="${c.blue}11" stroke="${c.blue}" stroke-width="2" opacity=".7"/>`;
    // Right circle
    svg += `<circle cx="250" cy="100" r="85" fill="${c.green}11" stroke="${c.green}" stroke-width="2" opacity=".7"/>`;
    // Labels
    svg += `<text x="110" y="40" text-anchor="middle" font-size="12" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">A = ${a}</text>`;
    svg += `<text x="290" y="40" text-anchor="middle" font-size="12" font-weight="700" fill="${c.green}" font-family="Noto Sans KR,sans-serif">B = ${b}</text>`;
    // Only A factors
    onlyA.forEach((f, i) => {
      svg += `<text x="100" y="${80+i*22}" text-anchor="middle" font-size="14" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">${f}</text>`;
    });
    if (onlyA.length === 0) {
      svg += `<text x="100" y="90" text-anchor="middle" font-size="11" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">-</text>`;
    }
    // Common factors
    common.forEach((f, i) => {
      svg += `<text x="200" y="${80+i*22}" text-anchor="middle" font-size="14" font-weight="700" fill="${c.accent}" font-family="Noto Sans KR,sans-serif">${f}</text>`;
    });
    if (common.length === 0) {
      svg += `<text x="200" y="90" text-anchor="middle" font-size="11" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">없음</text>`;
    }
    // Only B factors
    onlyB.forEach((f, i) => {
      svg += `<text x="300" y="${80+i*22}" text-anchor="middle" font-size="14" font-weight="700" fill="${c.green}" font-family="Noto Sans KR,sans-serif">${f}</text>`;
    });
    if (onlyB.length === 0) {
      svg += `<text x="300" y="90" text-anchor="middle" font-size="11" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">-</text>`;
    }
    // Bottom label
    svg += `<text x="200" y="${svgH-10}" text-anchor="middle" font-size="11" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">교집합 = 공통 인수(최대공약수) | 합집합 = 모든 인수(최소공배수)</text>`;
    svg += `</svg>`;

    document.getElementById('vennDiagram').innerHTML = svg;

    const gcdExpr = Object.keys(gcdFactors).length > 0 ? Object.entries(gcdFactors).map(([p,e]) => e>1?`${p}<sup>${e}</sup>`:p).join(' × ') : '1';
    const lcmExpr = Object.entries(lcmFactors).map(([p,e]) => e>1?`${p}<sup>${e}</sup>`:p).join(' × ');
    document.getElementById('vennResults').innerHTML = `
      <div class="venn-result-box venn-gcd">최대공약수 = ${gcdExpr} = ${gcd}</div>
      <div class="venn-result-box venn-lcm">최소공배수 = ${lcmExpr} = ${lcm}</div>`;
  }

  compute();
  document.getElementById('vennCalcBtn').addEventListener('click', compute);
  container.querySelectorAll('.venn-preset').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById('vennA').value = btn.dataset.a;
      document.getElementById('vennB').value = btn.dataset.b;
      compute();
    });
  });
}
