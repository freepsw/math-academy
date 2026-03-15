// ══════════════════════════════════════════════════════════════
// unit4-data.js — 4단원: 좌표와 그래프
// ══════════════════════════════════════════════════════════════

// ── UNIT_DATA ──
UNIT_DATA[4] = {
  title:'좌표와 그래프', emoji:'🗺️', color:'var(--color-unit4)', colorLight:'var(--color-unit4-light)',
  why:'구글 지도에서 위치를 (위도, 경도)로 표현하듯, 수학에서도 평면 위의 점을 (x, y)로 나타냅니다.',
  analogy:'정비례 y=ax는 "1km 달릴 때마다 칼로리 a 소모" 규칙. 반비례 y=a/x는 "빠르게 하면 시간 줄어듬" 규칙.',
  hook:'영화관에서 "C열 5번" 좌석을 찾는 것, 그게 바로 좌표야!',
  story:{title:'GPS로 이해하는 좌표',body:'네이버 지도 써봤지? 모든 장소에는 주소(좌표)가 있어. 수학에서도 마찬가지야! 가로(x축)와 세로(y축)가 만드는 평면에서, 모든 점은 (x, y)라는 주소를 가져. 원점(0,0)은 우리 집이라고 생각하면 돼!',realExample:'영화관 좌석 "D열 7번"은 (7, 4)와 같아! 가로로 7번째, 세로로 4번째 자리.'},
  concepts:[
    {id:'c4_1',title:'4개의 사분면',simple:'x축과 y축이 만나서 평면을 4구역으로 나눠. 오른쪽 위부터 반시계 방향으로 1·2·3·4사분면이야.',diagram:'diagramQuadrants',formal:'1사(+,+), 2사(-,+), 3사(-,-), 4사(+,-)',tip:'축 위의 점(예: (3,0))은 어떤 사분면에도 속하지 않아!'},
    {id:'c4_2',title:'정비례 y = ax',simple:'x가 2배 되면 y도 2배! 항상 원점을 지나는 직선이야. a가 양수면 오른쪽 위로, 음수면 오른쪽 아래로 기울어.',diagram:'diagramProportional',formal:'y = ax (a ≠ 0), 원점을 지나는 직선',tip:'a의 절댓값이 클수록 그래프가 가파르게 기울어!'},
    {id:'c4_3',title:'반비례 y = a/x',simple:'x가 커지면 y가 줄어들어! 그래프가 축에 가까이 가지만 절대 만나지 않는 곡선(쌍곡선)이야.',diagram:'diagramInverseProp',formal:'y = a/x (a ≠ 0), 쌍곡선',tip:'xy = a (일정)! x와 y를 곱하면 항상 같은 값이야.'}
  ],
  workedExample:{title:'y = -3x 의 그래프를 그려보자!',steps:[
    {expr:'x = 0 → y = 0',note:'원점 (0, 0)을 지남 (정비례 특징!)'},
    {expr:'x = 1 → y = -3',note:'점 (1, -3) 표시'},
    {expr:'x = -1 → y = 3',note:'점 (-1, 3) 표시'},
    {expr:'세 점을 직선으로 연결!',note:'a = -3 < 0 이므로 오른쪽 아래로 기울어진 직선'}
  ]},
  formulas:[
    {name:'순서쌍·좌표',eq:'점 P(a, b)',desc:'x좌표 a, y좌표 b. 순서 바꾸면 다른 점!'},
    {name:'사분면',eq:'1사:(+,+) 2사:(−,+)',desc:'3사:(−,−) 4사:(+,−). 축 위 점은 사분면 없음'},
    {name:'정비례',eq:'y = ax (a≠0)',desc:'원점을 지나는 직선. a>0 우상향, a<0 우하향'},
    {name:'반비례',eq:'y = a/x (a≠0)',desc:'쌍곡선. a>0 1·3사분면, a<0 2·4사분면'},
  ],
  mistakes:['순서쌍 x, y 순서 바꾸기 주의','축 위의 점은 어느 사분면도 아님','y=ax는 직선, y=a/x는 쌍곡선 구별'],
};

// ── PROBLEMS ──
PROBLEMS[4] = [
  {id:'u4p1',level:'easy',q:'점 (−3, 2)는 몇 사분면?',choices:['제1사분면','제2사분면','제3사분면','제4사분면'],ans:1,
    hint:{concept:'사분면은 x, y 부호 조합으로 결정돼! 1사(+,+) 2사(−,+) 3사(−,−) 4사(+,−)',approach:'(−3, 2)에서 x=−3(음수), y=2(양수). 이 조합은?',tip:'반시계 방향으로 1→2→3→4! 첫 번째(오른쪽위)만 기억하면 나머진 돌면 돼'},
    explain:{conceptReview:'좌표평면은 x축·y축으로 4구역 나뉨. x가 음수면 왼쪽, y가 양수면 위쪽!',steps:[{expr:'x = −3 → 음수 → 왼쪽',note:'x축 기준 왼쪽에 위치'},{expr:'y = 2 → 양수 → 위쪽',note:'y축 기준 위쪽에 위치'},{expr:'왼쪽 + 위쪽 = 제2사분면',note:'(−,+) 조합 = 2사분면!'}],diagram:'diagramProbU4P1',wrongAnalysis:'(−3,2)와 (2,−3)은 완전 다른 점! 순서 바꾸지 마',takeaway:'x부호로 좌우, y부호로 상하 결정!'}},
  {id:'u4p2',level:'easy',q:'y = 3x 의 그래프가 지나는 점은?',choices:['(1, 1)','(2, 5)','(3, 9)','(4, 10)'],ans:2,
    hint:{concept:'y=3x는 x에 숫자를 넣으면 y가 나오는 규칙이야!',approach:'각 보기의 x값을 y=3x에 대입해서 y가 맞는지 확인해봐',tip:'정비례는 항상 원점(0,0)을 지나! x가 2배면 y도 2배'},
    explain:{conceptReview:'y=3x에서 x에 값을 대입하면 y가 정해져. 이 (x,y) 쌍이 그래프 위의 점이야!',steps:[{expr:'(1, 1): y=3×1=3 ≠ 1 ✗',note:'y가 1이 아니라 3'},{expr:'(2, 5): y=3×2=6 ≠ 5 ✗',note:'y가 5가 아니라 6'},{expr:'(3, 9): y=3×3=9 = 9 ✓',note:'딱 맞아! 정답!'},{expr:'(4, 10): y=3×4=12 ≠ 10 ✗',note:'y가 10이 아니라 12'}],diagram:'diagramProbU4P2',wrongAnalysis:'감으로 고르지 말고 반드시 대입해서 확인! y=3×3=9',takeaway:'그래프 위의 점 = 식에 대입했을 때 등호 성립!'}},
  {id:'u4p3',level:'medium',q:'y = 12/x 에서 x=3일 때 y는?',choices:['2','3','4','6'],ans:2,
    hint:{concept:'y=12/x에서 x자리에 3을 넣으면 y가 나와!',approach:'12를 3으로 나눠봐. 그게 y야!',tip:'반비례에서 xy는 항상 일정! x×y = 12인 쌍을 찾아'},
    explain:{conceptReview:'y=a/x(반비례)에서 핵심은 xy=a(일정)! x가 커지면 y는 줄어들지만 곱은 항상 같아',steps:[{expr:'y = 12/x 에 x=3 대입',note:'x 자리에 3을 넣자'},{expr:'y = 12 ÷ 3 = 4',note:'나눗셈 실행!'},{expr:'검증: 3 × 4 = 12 ✓',note:'x×y=12 맞아!'}],wrongAnalysis:'12÷3=4인데 6을 고르는 경우 — 12/2=6으로 x=2를 대입한 것! x=3을 넣어야 해',takeaway:'반비례 = x에 값 대입 → y=a÷x 계산'}},
  {id:'u4p4',level:'hard',q:'y=ax에서 x=2, y=−6일 때 a는?',choices:['−3','−2','3','12'],ans:0,
    hint:{concept:'y=ax에서 a를 구하려면 y÷x를 하면 돼!',approach:'y=−6, x=2를 식에 대입하면 −6=a×2. a를 구해봐!',tip:'a의 부호에 주의! y가 음수이고 x가 양수면 a도 음수'},
    explain:{conceptReview:'y=ax에서 a는 "비례상수". x가 1일 때 y의 값이 바로 a야! a=y/x로 구할 수 있어',steps:[{expr:'−6 = a × 2',note:'x=2, y=−6을 대입'},{expr:'a = −6 ÷ 2',note:'양변을 2로 나누기'},{expr:'a = −3',note:'(−) ÷ (+) = (−) → 부호 주의!'},{expr:'검증: y = −3×2 = −6 ✓',note:'원래 조건과 일치!'}],wrongAnalysis:'−6÷2=−3인데 부호를 빼먹고 3을 고르면 안 돼! (−)÷(+)=(−)',takeaway:'비례상수 a = y÷x, 부호까지 정확히!'}},
];

// ── 개념 다이어그램 ──
function diagramQuadrants(unitColor) {
  const c = _svgColors();
  return `<svg viewBox="0 0 320 260" width="100%" xmlns="http://www.w3.org/2000/svg">
    <rect x="165" y="10" width="145" height="110" rx="8" fill="${c.green+'18'}"/>
    <rect x="10" y="10" width="145" height="110" rx="8" fill="${c.blue+'18'}"/>
    <rect x="10" y="130" width="145" height="110" rx="8" fill="${c.purple+'18'}"/>
    <rect x="165" y="130" width="145" height="110" rx="8" fill="${c.accent+'18'}"/>
    <line x1="160" y1="5" x2="160" y2="245" stroke="${c.text}" stroke-width="2"/>
    <line x1="5" y1="125" x2="315" y2="125" stroke="${c.text}" stroke-width="2"/>
    <text x="237" y="55" text-anchor="middle" font-size="16" font-weight="900" fill="${c.green}" font-family="Noto Sans KR,sans-serif">1사분면</text>
    <text x="237" y="75" text-anchor="middle" font-size="12" fill="${c.green}" font-family="Noto Sans KR,sans-serif">(+, +)</text>
    <text x="82" y="55" text-anchor="middle" font-size="16" font-weight="900" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">2사분면</text>
    <text x="82" y="75" text-anchor="middle" font-size="12" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">(-, +)</text>
    <text x="82" y="175" text-anchor="middle" font-size="16" font-weight="900" fill="${c.purple}" font-family="Noto Sans KR,sans-serif">3사분면</text>
    <text x="82" y="195" text-anchor="middle" font-size="12" fill="${c.purple}" font-family="Noto Sans KR,sans-serif">(-, -)</text>
    <text x="237" y="175" text-anchor="middle" font-size="16" font-weight="900" fill="${c.accent}" font-family="Noto Sans KR,sans-serif">4사분면</text>
    <text x="237" y="195" text-anchor="middle" font-size="12" fill="${c.accent}" font-family="Noto Sans KR,sans-serif">(+, -)</text>
    <text x="305" y="122" font-size="13" font-weight="700" fill="${c.text}" font-family="Noto Sans KR,sans-serif">x</text>
    <text x="165" y="18" font-size="13" font-weight="700" fill="${c.text}" font-family="Noto Sans KR,sans-serif">y</text>
    <text x="168" y="140" font-size="11" font-weight="700" fill="${c.text}" font-family="Noto Sans KR,sans-serif">O</text>
  </svg>`;
}

function diagramProportional(unitColor) {
  const c = _svgColors();
  return `<svg viewBox="0 0 340 220" width="100%" xmlns="http://www.w3.org/2000/svg">
    <line x1="170" y1="10" x2="170" y2="210" stroke="${c.border}" stroke-width="1.5"/>
    <line x1="10" y1="110" x2="330" y2="110" stroke="${c.border}" stroke-width="1.5"/>
    <text x="325" y="105" font-size="12" font-weight="700" fill="${c.text}" font-family="Noto Sans KR,sans-serif">x</text>
    <text x="175" y="18" font-size="12" font-weight="700" fill="${c.text}" font-family="Noto Sans KR,sans-serif">y</text>
    <line x1="30" y1="180" x2="310" y2="40" stroke="${c.green}" stroke-width="2.5"/>
    <text x="290" y="35" font-size="12" font-weight="700" fill="${c.green}" font-family="Noto Sans KR,sans-serif">y=2x</text>
    <line x1="30" y1="40" x2="310" y2="180" stroke="${c.red}" stroke-width="2.5"/>
    <text x="290" y="195" font-size="12" font-weight="700" fill="${c.red}" font-family="Noto Sans KR,sans-serif">y=-2x</text>
    <circle cx="170" cy="110" r="4" fill="${c.text}"/>
    <text x="158" y="126" font-size="11" font-weight="700" fill="${c.text}" font-family="Noto Sans KR,sans-serif">O</text>
    <text x="170" y="210" text-anchor="middle" font-size="10" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">a &gt; 0 → 우상향 / a &lt; 0 → 우하향</text>
  </svg>`;
}

function diagramInverseProp(unitColor) {
  const c = _svgColors();
  let curve1 = '';
  for (let px = 20; px <= 320; px += 2) {
    const x = (px - 170) / 30;
    if (Math.abs(x) < 0.25) continue;
    const y = 3 / x;
    const py = 110 - y * 30;
    if (py < 10 || py > 210) continue;
    curve1 += (curve1 === '' ? 'M' : 'L') + `${px},${py}`;
  }
  return `<svg viewBox="0 0 340 220" width="100%" xmlns="http://www.w3.org/2000/svg">
    <line x1="170" y1="10" x2="170" y2="210" stroke="${c.border}" stroke-width="1.5"/>
    <line x1="10" y1="110" x2="330" y2="110" stroke="${c.border}" stroke-width="1.5"/>
    <text x="325" y="105" font-size="12" font-weight="700" fill="${c.text}" font-family="Noto Sans KR,sans-serif">x</text>
    <text x="175" y="18" font-size="12" font-weight="700" fill="${c.text}" font-family="Noto Sans KR,sans-serif">y</text>
    <path d="${curve1}" fill="none" stroke="${c.green}" stroke-width="2.5"/>
    <text x="280" y="60" font-size="12" font-weight="700" fill="${c.green}" font-family="Noto Sans KR,sans-serif">y=3/x</text>
    <circle cx="170" cy="110" r="4" fill="${c.text}"/>
    <text x="158" y="126" font-size="11" font-weight="700" fill="${c.text}" font-family="Noto Sans KR,sans-serif">O</text>
    <text x="170" y="210" text-anchor="middle" font-size="10" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">x가 커지면 y는 줄어든다 (쌍곡선)</text>
  </svg>`;
}

// ── 문제 다이어그램 ──
function diagramProbU4P1() {
  const c = _svgColors();
  return `<svg viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg">
    <line x1="120" y1="10" x2="120" y2="230" stroke="${c.border}" stroke-width="1.5"/>
    <line x1="10" y1="120" x2="230" y2="120" stroke="${c.border}" stroke-width="1.5"/>
    <text x="232" y="118" font-size="10" font-weight="700" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">x</text>
    <text x="124" y="14" font-size="10" font-weight="700" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">y</text>
    <text x="170" y="70" text-anchor="middle" font-size="11" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">1사분면(+,+)</text>
    <text x="65" y="70" text-anchor="middle" font-size="11" fill="${c.green}" font-weight="700" font-family="Noto Sans KR,sans-serif">2사분면(−,+)</text>
    <text x="65" y="170" text-anchor="middle" font-size="11" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">3사분면(−,−)</text>
    <text x="170" y="170" text-anchor="middle" font-size="11" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">4사분면(+,−)</text>
    <circle cx="${120+(-3)*18}" cy="${120-2*18}" r="7" fill="${c.red}"/>
    <text x="${120+(-3)*18+12}" y="${120-2*18-8}" font-size="11" font-weight="700" fill="${c.red}" font-family="Noto Sans KR,sans-serif">(−3, 2)</text>
    <line x1="${120+(-3)*18}" y1="120" x2="${120+(-3)*18}" y2="${120-2*18}" stroke="${c.red}" stroke-width="1" stroke-dasharray="4"/>
    <line x1="120" y1="${120-2*18}" x2="${120+(-3)*18}" y2="${120-2*18}" stroke="${c.red}" stroke-width="1" stroke-dasharray="4"/>
    <text x="124" y="134" font-size="9" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">O</text>
  </svg>`;
}

function diagramProbU4P2() {
  const c = _svgColors();
  const pts = [[0,0],[1,3],[2,6],[3,9],[4,12]];
  const ox=40, oy=170, sx=35, sy=12;
  let line = '';
  pts.forEach((p,i) => {
    if (i > 0) line += `<line x1="${ox+pts[i-1][0]*sx}" y1="${oy-pts[i-1][1]*sy}" x2="${ox+p[0]*sx}" y2="${oy-p[1]*sy}" stroke="${c.green}" stroke-width="2"/>`;
  });
  return `<svg viewBox="0 0 260 200" xmlns="http://www.w3.org/2000/svg">
    <text x="130" y="14" text-anchor="middle" font-size="11" font-weight="700" fill="${c.green}" font-family="Noto Sans KR,sans-serif">y = 3x 그래프</text>
    <line x1="${ox}" y1="25" x2="${ox}" y2="${oy+10}" stroke="${c.border}" stroke-width="1.5"/>
    <line x1="${ox-10}" y1="${oy}" x2="240" y2="${oy}" stroke="${c.border}" stroke-width="1.5"/>
    <text x="245" y="${oy+4}" font-size="9" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">x</text>
    <text x="${ox+4}" y="22" font-size="9" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">y</text>
    ${[1,2,3,4].map(n => `<text x="${ox+n*sx}" y="${oy+14}" text-anchor="middle" font-size="8" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">${n}</text>`).join('')}
    ${[3,6,9,12].map(n => `<text x="${ox-12}" y="${oy-n*sy+4}" text-anchor="middle" font-size="8" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">${n}</text>`).join('')}
    ${line}
    ${pts.map(p => `<circle cx="${ox+p[0]*sx}" cy="${oy-p[1]*sy}" r="3" fill="${p[0]===3?c.red:c.green}"/>`).join('')}
    <circle cx="${ox+3*sx}" cy="${oy-9*sy}" r="6" fill="none" stroke="${c.red}" stroke-width="2"/>
    <text x="${ox+3*sx+12}" y="${oy-9*sy+4}" font-size="10" font-weight="700" fill="${c.red}" font-family="Noto Sans KR,sans-serif">(3, 9) ✓</text>
  </svg>`;
}

// ── DIAGRAM_MAP 등록 ──
Object.assign(DIAGRAM_MAP, {
  diagramQuadrants, diagramProportional, diagramInverseProp,
  diagramProbU4P1, diagramProbU4P2,
});

// ── 데모: 좌표평면 + 정비례·반비례 그래프 ──
var coordPoints = [];
function getCoordStyle() {
  const d = document.documentElement.getAttribute('data-theme') === 'dark';
  return { bg:d?'#222120':'#fdfcfa', grid:d?'#2a2927':'#edeae5', axis:d?'#5a5956':'#b0afa9', text:d?'#8a8986':'#6b6a66', bold:d?'#e8e7e3':'#1a1814' };
}

function initCoordDemo(container) {
  container.innerHTML = `<div class="demo-card-dark"><h3>좌표평면 놀이터</h3>
    <p>그리드에서 점을 찍어 위치를 확인해 보세요!</p>
    <canvas id="coordCanvas" width="460" height="380"></canvas>
    <div class="coord-info" id="coordInfo" style="color:#34d399">← 캔버스를 클릭해 점을 찍어보세요!</div>
    <div class="coord-points-list" id="coordPointsList"></div>
    <div style="display:flex;gap:6px;justify-content:center;margin-top:8px;flex-wrap:wrap">
      <button class="btn btn-ghost btn-sm" style="color:#94a3b8;border-color:#334155" onclick="coordPoints=[];drawCoordPlane();document.getElementById('coordPointsList').innerHTML='';document.getElementById('coordInfo').textContent='← 클릭해 점을 찍어보세요!'">지우기</button>
      <button class="btn btn-ghost btn-sm" style="color:#94a3b8;border-color:#334155" onclick="addSpecialPoint(-3,4)">(−3, 4)</button>
      <button class="btn btn-ghost btn-sm" style="color:#94a3b8;border-color:#334155" onclick="addSpecialPoint(5,-2)">(5, −2)</button>
    </div>
    <button class="demo-cta-btn unit4" onclick="addSpecialPoint(2,3)">놀이터 시작하기</button></div>`;
  coordPoints = [];
  drawCoordPlane();
  document.getElementById('coordCanvas').addEventListener('click', function(e) {
    const rect=this.getBoundingClientRect(), W=this.width, H=this.height, cx=W/2, cy=H/2, scale=32;
    const ratio=W/rect.width;
    const mx=Math.round(((e.clientX-rect.left)*ratio-cx)/scale);
    const my=Math.round(-((e.clientY-rect.top)*ratio-cy)/scale);
    if(Math.abs(mx)>6||Math.abs(my)>6)return;
    if(coordPoints.length>=5)coordPoints.shift();
    coordPoints.push({x:mx,y:my}); drawCoordPlane();
    const quad=mx>0&&my>0?'제1사분면':mx<0&&my>0?'제2사분면':mx<0&&my<0?'제3사분면':mx>0&&my<0?'제4사분면':'축 위의 점';
    document.getElementById('coordInfo').textContent=`점 (${mx}, ${my}) → ${quad}`;
    document.getElementById('coordPointsList').innerHTML=coordPoints.map(p=>`<span class="coord-point-tag">(${p.x}, ${p.y})</span>`).join('');
  });
}

function addSpecialPoint(x,y) {
  if(coordPoints.length>=5)coordPoints.shift();
  coordPoints.push({x,y}); drawCoordPlane();
  const quad=x>0&&y>0?'제1사분면':x<0&&y>0?'제2사분면':x<0&&y<0?'제3사분면':x>0&&y<0?'제4사분면':'축 위의 점';
  document.getElementById('coordInfo').textContent=`점 (${x}, ${y}) → ${quad}`;
  document.getElementById('coordPointsList').innerHTML=coordPoints.map(p=>`<span class="coord-point-tag">(${p.x}, ${p.y})</span>`).join('');
}

function drawCoordPlane() {
  const canvas=document.getElementById('coordCanvas');
  if(!canvas)return;
  const ctx=canvas.getContext('2d'), W=canvas.width, H=canvas.height, cx=W/2, cy=H/2, scale=32;
  const s=getCoordStyle();
  ctx.fillStyle=s.bg; ctx.fillRect(0,0,W,H);
  ctx.strokeStyle=s.grid; ctx.lineWidth=1;
  for(let i=-7;i<=7;i++){ctx.beginPath();ctx.moveTo(cx+i*scale,0);ctx.lineTo(cx+i*scale,H);ctx.stroke();ctx.beginPath();ctx.moveTo(0,cy+i*scale);ctx.lineTo(W,cy+i*scale);ctx.stroke();}
  ctx.strokeStyle=s.axis; ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(0,cy);ctx.lineTo(W,cy);ctx.stroke();
  ctx.beginPath();ctx.moveTo(cx,0);ctx.lineTo(cx,H);ctx.stroke();
  ctx.fillStyle=s.text; ctx.font='bold 11px Noto Sans KR,sans-serif'; ctx.textAlign='center';
  for(let i=-6;i<=6;i++){if(i===0)continue;ctx.fillText(i,cx+i*scale,cy+18);ctx.fillText(-i,cx-8,cy+i*scale+4);}
  ctx.fillStyle=s.bold; ctx.font='bold 13px Noto Sans KR,sans-serif';
  ctx.fillText('x',W-12,cy-8);ctx.fillText('y',cx+10,14);ctx.fillText('O',cx-14,cy+16);
  ctx.fillStyle=s.text; ctx.font='bold 12px Noto Sans KR,sans-serif';
  ctx.fillText('1사분면',cx+60,cy-80);ctx.fillText('2사분면',cx-80,cy-80);
  ctx.fillText('3사분면',cx-80,cy+80);ctx.fillText('4사분면',cx+60,cy+80);
  const colors=['#2563eb','#7c3aed','#dc2626','#059669','#d97706'];
  coordPoints.forEach((pt,i)=>{
    const px=cx+pt.x*scale, py=cy-pt.y*scale;
    ctx.beginPath();ctx.arc(px,py,7,0,Math.PI*2);ctx.fillStyle=colors[i%colors.length];ctx.fill();
    ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.stroke();
    ctx.fillStyle=colors[i%colors.length];ctx.font='bold 11px Noto Sans KR,sans-serif';
    ctx.fillText(`(${pt.x},${pt.y})`,px+10,py-6);
  });
}

function initPropGraphDemo(container) {
  container.insertAdjacentHTML('beforeend', `<div class="demo-card-dark"><h3>비례 그래프 놀이터</h3>
    <p>슬라이더를 조절해 비례 그래프의 변화를 관찰해보세요!</p>
    <div class="prop-controls" style="margin-bottom:12px">
      <label style="color:#e2e8f0">y =</label><div class="prop-k-display" id="propKDisplay" style="color:#34d399">2</div><label style="color:#e2e8f0">× x</label>
      <input type="range" id="propSlider" min="-4" max="4" step="0.5" value="2" oninput="updatePropGraph()">
      <select id="propType" onchange="updatePropGraph()" style="background:#334155;color:#e2e8f0;border-color:#475569">
        <option value="proportional">정비례 y=ax</option>
        <option value="inverse">반비례 y=a/x</option>
      </select>
    </div>
    <canvas id="propCanvas" width="460" height="380"></canvas></div>`);
  updatePropGraph();
}

function updatePropGraph() {
  const slider=document.getElementById('propSlider');
  if(!slider)return;
  const k=parseFloat(slider.value)||2;
  document.getElementById('propKDisplay').textContent=k;
  const type=document.getElementById('propType').value;
  const canvas=document.getElementById('propCanvas');
  const ctx=canvas.getContext('2d'), W=canvas.width, H=canvas.height, cx=W/2, cy=H/2, scale=32;
  const s=getCoordStyle();
  ctx.fillStyle=s.bg; ctx.fillRect(0,0,W,H);
  ctx.strokeStyle=s.grid; ctx.lineWidth=1;
  for(let i=-7;i<=7;i++){ctx.beginPath();ctx.moveTo(cx+i*scale,0);ctx.lineTo(cx+i*scale,H);ctx.stroke();ctx.beginPath();ctx.moveTo(0,cy+i*scale);ctx.lineTo(W,cy+i*scale);ctx.stroke();}
  ctx.strokeStyle=s.axis; ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(0,cy);ctx.lineTo(W,cy);ctx.stroke();
  ctx.beginPath();ctx.moveTo(cx,0);ctx.lineTo(cx,H);ctx.stroke();
  ctx.fillStyle=s.text; ctx.font='bold 11px Noto Sans KR,sans-serif'; ctx.textAlign='center';
  for(let i=-6;i<=6;i++){if(i===0)continue;ctx.fillText(i,cx+i*scale,cy+18);}
  ctx.fillStyle=s.bold; ctx.font='bold 13px Noto Sans KR,sans-serif';
  ctx.fillText('x',W-12,cy-8);ctx.fillText('y',cx+10,14);
  ctx.strokeStyle=k>=0?'#059669':'#dc2626'; ctx.lineWidth=2.5;
  if(type==='proportional'){
    ctx.beginPath();ctx.moveTo(0,cy-(-W/2/scale)*k*scale);ctx.lineTo(W,cy-(W/2/scale)*k*scale);ctx.stroke();
    ctx.fillStyle=k>=0?'#059669':'#dc2626';ctx.font='bold 12px Noto Sans KR,sans-serif';
    ctx.fillText(`y = ${k}x`,cx+2*scale+20,cy-(2)*k*scale-8);
  } else {
    ctx.beginPath();let first=true;
    for(let px=5;px<W-5;px++){const x=(px-cx)/scale;if(Math.abs(x)<0.3)continue;const y=k/x;const py=cy-y*scale;if(py<0||py>H){first=true;continue;}if(first){ctx.moveTo(px,py);first=false;}else ctx.lineTo(px,py);}
    ctx.stroke();
    ctx.fillStyle=k>=0?'#059669':'#dc2626';ctx.font='bold 12px Noto Sans KR,sans-serif';
    ctx.fillText(`y = ${k}/x`,cx+80,cy-80);
  }
}

// ── 데모 위임 ──
window._initUnitDemos = function(n) {
  const c = document.getElementById(`demo-unit-${n}`);
  if (!c) return;
  if (n === 4) { initCoordDemo(c); initPropGraphDemo(c); }
};
window._refreshUnitDemos = function() {
  if (document.getElementById('coordCanvas')) drawCoordPlane();
  if (document.getElementById('propCanvas')) updatePropGraph();
};
