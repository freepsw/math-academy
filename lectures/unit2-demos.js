// ══════════════════════════════════════════════════════════════
// unit2-demos.js — 2단원: 인터랙티브 데모 (4개)
// ══════════════════════════════════════════════════════════════

// ══════════════════════════════════════════════════════════════
// 인터랙티브 데모 (4개)
// ══════════════════════════════════════════════════════════════

// ── 데모 1: 수직선 탐험기 (개선) ──
var nlValue = 3;

function initNumberLineDemo(container) {
  container.innerHTML = `<div class="demo-card-dark"><h3>🔢 수직선 놀이터</h3>
    <p>수직선 위의 보라색 공을 클릭해서 숫자를 탐험해보세요!</p>
    <div class="number-line-wrap"><svg id="numberLineSVG" width="560" height="120" viewBox="0 0 560 120"></svg></div>
    <div class="abs-result" id="absResult" style="color:#a78bfa">← 수직선을 클릭해보세요!</div>
    <div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-top:8px">
      <button class="btn btn-ghost btn-sm" style="color:#94a3b8;border-color:#334155" onclick="drawNumberLine(-7)">−7</button>
      <button class="btn btn-ghost btn-sm" style="color:#94a3b8;border-color:#334155" onclick="drawNumberLine(-3)">−3</button>
      <button class="btn btn-ghost btn-sm" style="color:#94a3b8;border-color:#334155" onclick="drawNumberLine(0)">0</button>
      <button class="btn btn-ghost btn-sm" style="color:#94a3b8;border-color:#334155" onclick="drawNumberLine(3)">+3</button>
      <button class="btn btn-ghost btn-sm" style="color:#94a3b8;border-color:#334155" onclick="drawNumberLine(7)">+7</button>
    </div>
    <button class="demo-cta-btn unit2" onclick="drawNumberLine(5)">놀이터 시작하기</button></div>`;
  drawNumberLine(3);
  document.getElementById('numberLineSVG').addEventListener('click', function(e) {
    var rect = this.getBoundingClientRect();
    var ratio = 560 / rect.width;
    var svgX = (e.clientX - rect.left) * ratio;
    var val = Math.round((svgX - 280) / 25 * 2) / 2;
    drawNumberLine(Math.max(-10, Math.min(10, val)));
  });
}

function drawNumberLine(val) {
  if (val !== undefined) nlValue = val;
  var svg = document.getElementById('numberLineSVG');
  if (!svg) return;
  var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  var w=560, h=120, cx=w/2, lineY=60, scale=25;
  svg.innerHTML = '';
  svg.insertAdjacentHTML('beforeend', '<defs><marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto"><polygon points="0,0 8,3.5 0,7" fill="'+(isDark?'#8a8986':'#6b6a66')+'"/></marker></defs>');
  var line = document.createElementNS('http://www.w3.org/2000/svg','line');
  line.setAttribute('x1',10); line.setAttribute('y1',lineY); line.setAttribute('x2',w-10); line.setAttribute('y2',lineY);
  line.setAttribute('stroke',isDark?'#8a8986':'#6b6a66'); line.setAttribute('stroke-width','2'); line.setAttribute('marker-end','url(#arrow)');
  svg.appendChild(line);
  for (var i = -10; i <= 10; i++) {
    var x = cx + i*scale;
    var tick = document.createElementNS('http://www.w3.org/2000/svg','line');
    tick.setAttribute('x1',x); tick.setAttribute('y1',lineY-5); tick.setAttribute('x2',x); tick.setAttribute('y2',lineY+5);
    tick.setAttribute('stroke',isDark?'#5a5956':'#b0afa9'); tick.setAttribute('stroke-width','1.5'); svg.appendChild(tick);
    var lbl = document.createElementNS('http://www.w3.org/2000/svg','text');
    lbl.setAttribute('x',x); lbl.setAttribute('y',lineY+22); lbl.setAttribute('text-anchor','middle');
    lbl.setAttribute('font-size','11'); lbl.setAttribute('fill',isDark?'#8a8986':'#6b6a66');
    lbl.setAttribute('font-family','Noto Sans KR,sans-serif'); lbl.textContent = i===0?'0':i; svg.appendChild(lbl);
  }
  if (nlValue !== 0) {
    var absLine = document.createElementNS('http://www.w3.org/2000/svg','line');
    absLine.setAttribute('x1',cx); absLine.setAttribute('y1',lineY-14);
    absLine.setAttribute('x2',cx+nlValue*scale); absLine.setAttribute('y2',lineY-14);
    absLine.setAttribute('stroke','#d97706'); absLine.setAttribute('stroke-width','3');
    absLine.setAttribute('stroke-dasharray','5,3'); svg.appendChild(absLine);
    var absLbl = document.createElementNS('http://www.w3.org/2000/svg','text');
    absLbl.setAttribute('x',cx+nlValue*scale/2); absLbl.setAttribute('y',lineY-20);
    absLbl.setAttribute('text-anchor','middle'); absLbl.setAttribute('font-size','12');
    absLbl.setAttribute('font-weight','700'); absLbl.setAttribute('fill','#d97706');
    absLbl.setAttribute('font-family','Noto Sans KR,sans-serif');
    absLbl.textContent = '|'+nlValue+'| = '+Math.abs(nlValue); svg.appendChild(absLbl);
  }
  var px = cx + nlValue*scale;
  var point = document.createElementNS('http://www.w3.org/2000/svg','circle');
  point.setAttribute('cx',px); point.setAttribute('cy',lineY); point.setAttribute('r',9);
  point.setAttribute('fill','#7c3aed'); point.setAttribute('stroke','#fff'); point.setAttribute('stroke-width','2');
  svg.appendChild(point);
  var ptLbl = document.createElementNS('http://www.w3.org/2000/svg','text');
  ptLbl.setAttribute('x',px); ptLbl.setAttribute('y',lineY-16); ptLbl.setAttribute('text-anchor','middle');
  ptLbl.setAttribute('font-size','13'); ptLbl.setAttribute('font-weight','700'); ptLbl.setAttribute('fill','#7c3aed');
  ptLbl.setAttribute('font-family','Noto Sans KR,sans-serif'); ptLbl.textContent = nlValue; svg.appendChild(ptLbl);

  var type = nlValue>0?'양수 (양의 정수)':nlValue<0?'음수 (음의 정수)':'0 (양수도 음수도 아님)';
  var el = document.getElementById('absResult');
  if (el) el.textContent = '점 '+nlValue+' → '+type+' | 절댓값 |'+nlValue+'| = '+Math.abs(nlValue);
}

// ── 데모 2: 덧셈·뺄셈 애니메이션 ──
function initAddSubDemo(container) {
  var presets = [
    {a:-3,b:5,label:'(−3)+(+5)'},
    {a:-3,b:-5,label:'(−3)+(−5)'},
    {a:-3,b:5,op:'sub_neg',label:'(−3)−(−5)'},
    {a:4,b:-7,label:'(+4)+(−7)'}
  ];
  var current = presets[0];
  container.innerHTML = '<div class="demo-card-dark"><h3>➕➖ 덧셈·뺄셈 수직선</h3>'
    +'<p>두 수의 덧셈·뺄셈을 수직선 위 화살표로 확인하세요!</p>'
    +'<div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-bottom:8px">'
    +presets.map(function(p,i){return '<button class="btn btn-ghost btn-sm addsub-preset" data-idx="'+i+'" style="color:#94a3b8;border-color:#334155">'+p.label+'</button>';}).join('')
    +'</div>'
    +'<svg id="addsubSVG" width="100%" height="130" viewBox="0 0 560 130"></svg>'
    +'<div id="addsubResult" style="text-align:center;padding:8px;color:#a78bfa;font-weight:700;font-size:14px"></div>'
    +'<button class="demo-cta-btn unit2" id="addsubAnimBtn">애니메이션 실행!</button></div>';

  var animId = null; // track running animation

  function drawBase(isDark, cx, lineY, scale, w) {
    var html = '<line x1="10" y1="'+lineY+'" x2="'+(w-10)+'" y2="'+lineY+'" stroke="'+(isDark?'#8a8986':'#6b6a66')+'" stroke-width="2"/>';
    for (var i=-10;i<=10;i++){
      var x=cx+i*scale;
      html+='<line x1="'+x+'" y1="'+(lineY-4)+'" x2="'+x+'" y2="'+(lineY+4)+'" stroke="'+(isDark?'#5a5956':'#b0afa9')+'" stroke-width="1"/>';
      html+='<text x="'+x+'" y="'+(lineY+18)+'" text-anchor="middle" font-size="9" fill="'+(i===0?(isDark?'#e8e7e3':'#1a1814'):(isDark?'#8a8986':'#6b6a66'))+'" font-family="Noto Sans KR,sans-serif">'+i+'</text>';
    }
    return html;
  }

  function draw(p, animate) {
    current = p;
    if (animId) { cancelAnimationFrame(animId); animId = null; }
    var svg = document.getElementById('addsubSVG');
    if (!svg) return;
    var isDark = document.documentElement.getAttribute('data-theme')==='dark';
    var cx=280,lineY=60,scale=25,w=560;
    var a = p.a, b = p.b;
    var actualB = b;
    if (p.op === 'sub_neg') { actualB = -b; }
    var result = a + actualB;
    var ax=cx+a*scale;
    var rx=cx+result*scale;
    var arrowColor = actualB>=0?'#22c55e':'#3b82f6';

    function renderFrame(progress) {
      // progress: 0 → 1
      var curX = ax + (rx - ax) * progress;
      var html = drawBase(isDark, cx, lineY, scale, w);
      html+='<defs><marker id="arrowASD" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><polygon points="0,0 8,4 0,8" fill="'+arrowColor+'"/></marker></defs>';
      // start point
      html+='<circle cx="'+ax+'" cy="'+lineY+'" r="7" fill="#ef4444"/>';
      html+='<text x="'+ax+'" y="'+(lineY-12)+'" text-anchor="middle" font-size="10" font-weight="700" fill="#ef4444" font-family="Noto Sans KR,sans-serif">'+a+'</text>';
      // arrow (growing)
      if (Math.abs(curX - ax) > 2) {
        html+='<path d="M'+ax+' '+(lineY-20)+' L'+curX+' '+(lineY-20)+'" fill="none" stroke="'+arrowColor+'" stroke-width="3" marker-end="url(#arrowASD)"/>';
      }
      // sub_neg flip label shown early
      if (p.op === 'sub_neg' && progress > 0.1) {
        html+='<text x="'+((ax+curX)/2)+'" y="'+(lineY-28)+'" text-anchor="middle" font-size="10" font-weight="700" fill="'+arrowColor+'" font-family="Noto Sans KR,sans-serif">−(−'+Math.abs(b)+') → +'+Math.abs(b)+' 뒤집기!</text>';
      } else if (progress > 0.1) {
        var moveLabel = actualB>=0?'+'+actualB:''+actualB;
        html+='<text x="'+((ax+curX)/2)+'" y="'+(lineY-28)+'" text-anchor="middle" font-size="10" font-weight="700" fill="'+arrowColor+'" font-family="Noto Sans KR,sans-serif">'+moveLabel+'</text>';
      }
      // result dot (only when done)
      if (progress >= 1) {
        html+='<circle cx="'+rx+'" cy="'+lineY+'" r="7" fill="#a78bfa"/>';
        html+='<text x="'+rx+'" y="'+(lineY+34)+'" text-anchor="middle" font-size="11" font-weight="700" fill="#a78bfa" font-family="Noto Sans KR,sans-serif">= '+(result>=0?'+':'')+result+'</text>';
      }
      svg.innerHTML = html;
    }

    if (!animate) {
      renderFrame(1);
    } else {
      var duration = 800; // ms
      var start = null;
      function step(ts) {
        if (!start) start = ts;
        var elapsed = ts - start;
        var t = Math.min(elapsed / duration, 1);
        // ease-out
        var progress = 1 - Math.pow(1 - t, 3);
        renderFrame(progress);
        if (t < 1) { animId = requestAnimationFrame(step); }
        else { animId = null; }
      }
      animId = requestAnimationFrame(step);
    }

    var resEl = document.getElementById('addsubResult');
    if (resEl) {
      var expr = p.op==='sub_neg' ? a+' − (−'+Math.abs(b)+') = '+a+' + '+Math.abs(b)+' = '+(result>=0?'+':'')+result : a+' + ('+(actualB>=0?'+':'')+actualB+') = '+(result>=0?'+':'')+result;
      resEl.textContent = expr;
    }
  }

  container.querySelectorAll('.addsub-preset').forEach(function(btn){
    btn.addEventListener('click',function(){ draw(presets[parseInt(this.dataset.idx)], true); });
  });
  var animBtn = document.getElementById('addsubAnimBtn');
  if (animBtn) animBtn.addEventListener('click',function(){ draw(current, true); });
  draw(presets[0], false);
}

// ── 데모 3: 곱셈 패턴 발견기 ──
function initMultPatternDemo(container) {
  container.innerHTML = '<div class="demo-card-dark"><h3>✖️ 곱셈 패턴 발견기</h3>'
    +'<p>슬라이더를 움직여 곱셈 결과의 패턴을 찾아보세요!</p>'
    +'<div style="text-align:center;margin:10px 0">'
    +'<label style="color:#a78bfa;font-weight:700;font-size:14px">a = <span id="multAVal">3</span></label><br>'
    +'<input type="range" id="multSlider" min="-5" max="5" value="3" style="width:80%;margin:8px 0">'
    +'</div>'
    +'<div id="multTable" style="display:flex;flex-direction:column;align-items:center;gap:4px"></div>'
    +'<div id="multInsight" style="text-align:center;padding:10px;color:#fbbf24;font-weight:700;font-size:13px"></div>'
    +'<button class="demo-cta-btn unit2" onclick="document.getElementById(\'multSlider\').value=-3;updateMultTable(-3)">음수로 해보기!</button></div>';

  function updateMultTable(a) {
    var valEl = document.getElementById('multAVal');
    if (valEl) valEl.textContent = (a>=0?'+':'')+a;
    var table = document.getElementById('multTable');
    if (!table) return;
    var isDark = document.documentElement.getAttribute('data-theme')==='dark';
    var html = '';
    for (var b=-3;b<=3;b++) {
      var result = a * b;
      var clr = result>0?'#22c55e':result<0?'#ef4444':'#fbbf24';
      var bg = isDark?'#2a2927':'#f7f6f2';
      html += '<div style="display:flex;align-items:center;gap:8px;padding:4px 12px;background:'+bg+';border-radius:6px;min-width:260px">';
      html += '<span style="color:'+(isDark?'#e8e7e3':'#1a1814')+';font-weight:600;width:120px;text-align:right;font-size:13px">'+(a>=0?'+':'')+a+' × ('+(b>=0?'+':'')+b+')</span>';
      html += '<span style="color:'+(isDark?'#8a8986':'#6b6a66')+'"> = </span>';
      html += '<span style="color:'+clr+';font-weight:700;font-size:14px">'+(result>=0?'+':'')+result+'</span>';
      html += '</div>';
    }
    table.innerHTML = html;
    var insight = document.getElementById('multInsight');
    if (insight) {
      if (a > 0) insight.textContent = 'a가 양수(+'+a+'): b가 줄어들면 결과도 줄어든다!';
      else if (a < 0) insight.textContent = 'a가 음수('+a+'): b가 줄어들면 결과는 오히려 커진다! (방향 뒤집기!)';
      else insight.textContent = 'a가 0이면 뭘 곱해도 0!';
    }
  }
  window.updateMultTable = updateMultTable;

  var slider = document.getElementById('multSlider');
  if (slider) {
    slider.addEventListener('input',function(){ updateMultTable(parseInt(this.value)); });
  }
  updateMultTable(3);
}

// ── 데모 4: 분수 곱셈 시각화 ──
function initFracMultDemo(container) {
  var presets = [
    {n1:2,d1:3,s1:1,n2:3,d2:4,s2:1,label:'(2/3)×(3/4)'},
    {n1:1,d1:2,s1:-1,n2:4,d2:5,s2:1,label:'(−1/2)×(4/5)'},
    {n1:2,d1:3,s1:-1,n2:3,d2:4,s2:-1,label:'(−2/3)×(−3/4)'}
  ];

  container.innerHTML = '<div class="demo-card-dark">'
    +'<h3 style="display:flex;align-items:center;gap:8px"><span style="font-size:1.3em">🍕</span> 분수 곱셈 시각화 과정</h3>'
    +'<div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-bottom:12px">'
    +presets.map(function(p,i){return '<button class="btn btn-ghost btn-sm frac-preset" data-idx="'+i+'" style="color:#94a3b8;border-color:#334155">'+p.label+'</button>';}).join('')
    +'</div>'
    +'<div id="fracVizContent"></div>'
    +'</div>';

  function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=b;b=a%b;a=t;}return a;}

  function fmtFrac(s,n,d) {
    return (s<0?'−':'')+n+'/'+d;
  }

  function drawFrac(p) {
    var el = document.getElementById('fracVizContent');
    if (!el) return;

    var signResult = p.s1*p.s2>0?'+':'−';
    var signWord  = p.s1*p.s2>0?'양수':'음수';
    var sameSign  = (p.s1<0)===(p.s2<0);
    var signExpr  = (p.s1<0?'(−)':'(+)')+' × '+(p.s2<0?'(−)':'(+)')+' = '+signResult;
    var signReason = sameSign?'부호가 같으므로 '+signWord:'부호가 다르므로 '+signWord;
    var numResult = p.n1*p.n2;
    var denResult = p.d1*p.d2;
    var g = gcd(numResult,denResult);
    var simpNum = numResult/g, simpDen = denResult/g;
    var finalStr = signResult+(simpDen===1?simpNum:simpNum+'/'+simpDen);

    // Expression display
    var frac1 = (p.s1<0?'−':'')+p.n1+'/'+p.d1;
    var frac2 = (p.s2<0?'−':'')+p.n2+'/'+p.d2;
    var html = '<div class="frac-viz-expr">'
      +'<span style="color:var(--color-text-faint)">(</span>'+frac1
      +'<span style="color:var(--color-text-faint)">)</span>'
      +' × '
      +'<span style="color:var(--color-text-faint)">(</span>'+frac2
      +'<span style="color:var(--color-text-faint)">)</span>'
      +'</div>';

    // Step 1 + Step 2 side by side
    html += '<div class="frac-viz-grid-wrap">';

    // Step 1: first fraction model (vertical split)
    html += '<div class="frac-viz-step-box">'
      +'<div class="frac-viz-step-label" style="color:#93c5fd">STEP 1. ('+fmtFrac(p.s1,p.n1,p.d1)+') 모델</div>'
      +'<div class="frac-viz-mini-grid" style="grid-template-rows:repeat('+p.d1+',1fr)">';
    for(var r=0;r<p.d1;r++){
      html += '<div class="frac-viz-cell'+(r<p.n1?' row-only':'')+'"></div>';
    }
    html += '</div>'
      +'<div class="frac-viz-step-desc">세로 '+p.d1+'등분 중 '+p.n1+'칸</div>'
      +'</div>';

    // Step 2: second fraction model (horizontal split)
    html += '<div class="frac-viz-step-box">'
      +'<div class="frac-viz-step-label" style="color:#fca5a5">STEP 2. ('+fmtFrac(p.s2,p.n2,p.d2)+') 모델</div>'
      +'<div class="frac-viz-mini-grid" style="grid-template-columns:repeat('+p.d2+',1fr)">';
    for(var c=0;c<p.d2;c++){
      html += '<div class="frac-viz-cell'+(c<p.n2?' col-only':'')+'"></div>';
    }
    html += '</div>'
      +'<div class="frac-viz-step-desc">가로 '+p.d2+'등분 중 '+p.n2+'칸</div>'
      +'</div>';

    html += '</div>'; // end grid-wrap

    // Step 3: combined grid
    html += '<div style="margin-top:16px;width:100%">'
      +'<div class="frac-viz-step-label" style="color:#c4b5fd;text-align:center;margin-bottom:8px">STEP 3. 두 모델의 결합 (겹친 부분)</div>'
      +'<div style="position:relative;width:50%;margin:0 auto;padding-top:28px;padding-left:32px">';

    // Column label (above grid)
    html += '<div class="frac-viz-label-col" style="width:'+((p.n2/p.d2)*100)+'%">'
      +'<span style="color:#f87171;font-weight:800;font-size:10px">'+p.n2+'/'+p.d2+'</span>'
      +'<div style="width:100%;height:2px;border-top:2px solid #ef4444;border-left:2px solid #ef4444;border-right:2px solid #ef4444;border-radius:2px"></div>'
      +'</div>';

    // Row label (left of grid)
    html += '<div class="frac-viz-label-row" style="height:'+((p.n1/p.d1)*100)+'%">'
      +'<div style="height:100%;width:2px;border-left:2px solid #3b82f6;border-top:2px solid #3b82f6;border-bottom:2px solid #3b82f6;border-radius:2px"></div>'
      +'<span style="color:#60a5fa;font-weight:800;font-size:10px">'+p.n1+'/'+p.d1+'</span>'
      +'</div>';

    // Overlap badge (top-right)
    html += '<div class="frac-viz-badge">'
      +'<span style="display:inline-block;width:6px;height:6px;background:#facc15;border-radius:50%"></span>'
      +' 겹친 부분: '+numResult+'칸</div>';

    // Grid
    html += '<div class="frac-viz-grid" style="grid-template-columns:repeat('+p.d2+',1fr);grid-template-rows:repeat('+p.d1+',1fr);aspect-ratio:'+p.d2+'/'+p.d1+'">';
    var cellNum=0;
    for(var row=0;row<p.d1;row++){
      for(var col=0;col<p.d2;col++){
        cellNum++;
        var isRowHit = row<p.n1;
        var isColHit = col<p.n2;
        var cls = 'frac-viz-cell';
        if(isRowHit&&isColHit) cls+=' overlap';
        else if(isRowHit) cls+=' row-only';
        else if(isColHit) cls+=' col-only';
        html += '<div class="'+cls+'"><span class="frac-viz-cell-num">'+cellNum+'</span></div>';
      }
    }
    html += '</div></div></div>';

    // Logic steps
    html += '<div class="frac-viz-steps">';

    // Step 1: sign
    html += '<div class="frac-viz-logic-row">'
      +'<span class="frac-viz-logic-num" style="background:#3b82f6">1</span>'
      +'<div><div style="font-weight:700;color:#93c5fd;font-size:13px">부호 결정 규칙</div>'
      +'<div style="font-size:12px;color:#cbd5e1;margin-top:2px">'+signExpr+' <span style="color:#60a5fa;font-weight:700">('+signReason+')</span></div>'
      +'</div></div>';

    // Step 2: absolute value
    html += '<div class="frac-viz-logic-row">'
      +'<span class="frac-viz-logic-num" style="background:#ef4444">2</span>'
      +'<div style="width:100%"><div style="font-weight:700;color:#fca5a5;font-size:13px;margin-bottom:6px">절댓값의 곱 (그리드 크기)</div>'
      +'<div style="font-size:12px;color:#cbd5e1">'
      +'<div style="display:flex;justify-content:space-between;border-bottom:1px solid rgba(255,255,255,.1);padding-bottom:4px;margin-bottom:4px">'
      +'<span>① 전체 칸수 (분모의 곱)</span><span style="font-weight:700;color:#e2e8f0">'+p.d1+' × '+p.d2+' = '+denResult+'칸</span></div>'
      +'<div style="display:flex;justify-content:space-between;border-bottom:1px solid rgba(255,255,255,.1);padding-bottom:4px;margin-bottom:4px">'
      +'<span>② <span style="color:#c4b5fd;font-weight:700">겹친 칸수</span> (분자의 곱)</span><span style="font-weight:700;color:#e2e8f0">'+p.n1+' × '+p.n2+' = '+numResult+'칸</span></div>'
      +'<div style="display:flex;justify-content:space-between;padding-top:2px">'
      +'<span>③ 결과의 크기</span><span style="font-weight:700;color:#fbbf24;font-size:14px">'+numResult+'/'+denResult+(g>1?' → '+simpNum+'/'+simpDen:'')+'</span></div>'
      +'</div></div></div>';

    // Final result
    html += '<div class="frac-viz-result">'
      +'<div style="font-size:10px;color:var(--color-primary);font-weight:700;margin-bottom:4px">최종 결과 요약</div>'
      +'<div style="font-size:13px;color:#cbd5e1">전체 <span style="color:#e2e8f0;font-weight:800;text-decoration:underline">'+denResult+'칸</span> 중 겹친 <span style="color:#c4b5fd;font-weight:800;text-decoration:underline">'+numResult+'칸</span></div>'
      +'<div style="font-size:1.8em;font-weight:900;color:var(--color-primary);margin-top:4px">'+signResult+'('+numResult+'/'+denResult+') = '+finalStr+'</div>'
      +'</div>';

    html += '</div>';
    el.innerHTML = html;
  }

  container.querySelectorAll('.frac-preset').forEach(function(btn){
    btn.addEventListener('click',function(){ drawFrac(presets[parseInt(this.dataset.idx)]); });
  });
  drawFrac(presets[0]);
}
