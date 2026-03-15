// ══════════════════════════════════════════════════════════════
// unit2-checkpoints.js — 2단원: 체크포인트, 데모 위임, 후처리
// ══════════════════════════════════════════════════════════════

// ── CHECKPOINTS ──
var CHECKPOINTS_U2 = [
  {afterConcept:'c2_1',type:'mcq',q:'✅ 체크! "−3은 어떤 수?"',choices:['양수','음의 정수','자연수'],answer:1,
    right:'정답! −3은 0보다 작은 음의 정수야!',wrong:'−3은 0보다 작으니까 음수, 그 중에서도 소수점 없는 음의 정수야!'},
  {afterConcept:'c2_2',type:'mcq',q:'✅ 체크! |−7| = ?',choices:['−7','7','0'],answer:1,
    right:'정답! 절댓값은 거리니까 항상 0 이상!',wrong:'절댓값 = 0까지의 거리! −7은 0에서 7만큼 떨어져 있어 → 7!'},
  {afterConcept:'c2_3',type:'mcq',q:'✅ 체크! (−4) + (−3) = ?',choices:['−7','−1','+7'],answer:0,
    right:'정답! 같은 부호끼리 더하면 절댓값 합 + 공통 부호!',wrong:'같은 부호(−)끼리 더하면 크기를 합치고(4+3=7) 부호 유지(−) → −7!'},
  {afterConcept:'c2_4',type:'true-false',q:'✅ 체크! "(−2) × (−5) = −10이다." 맞을까?',answer:false,options:['⭕ 맞다','❌ 틀리다'],
    right:'정답! 음수×음수 = 양수이므로 +10이야!',wrong:'(−)×(−)=(+)! 적의 적은 아군! 정답은 +10이야!'},
  {afterConcept:'c2_5',type:'mcq',q:'✅ 체크! (−12) ÷ (+4) = ?',choices:['+3','−3','−8'],answer:1,
    right:'정답! 음수÷양수 = 음수! 12÷4=3 → −3!',wrong:'다른 부호끼리 나누면 음수! 12÷4=3이고 부호는 − → −3!'},
  {afterConcept:'c2_6',type:'mcq',q:'✅ 체크! (−1/2) × (2/3) = ?',choices:['−1/3','+1/3','−2/6'],answer:0,
    right:'정답! 부호(−)×(+)=− , 크기 1×2/2×3=2/6=1/3 → −1/3!',wrong:'부호: (−)×(+)=−. 분자끼리: 1×2=2, 분모끼리: 2×3=6. 2/6=1/3. 답: −1/3!'},
  {afterConcept:'c2_7',type:'mcq',q:'✅ 체크! (−1)×(−1)×(−1) = ?',choices:['+1','−1','0'],answer:1,
    right:'정답! 음수 3개(홀수) → 결과 음수!',wrong:'음수가 3개(홀수)이므로 결과는 음수! (−1)×(−1)=+1, (+1)×(−1)=−1!'}
];

// ══════════════════════════════════════════════════════════════
// 데모 위임 / 후처리
// ══════════════════════════════════════════════════════════════
window._initUnitDemos = function(n) {
  if (n === 2) {
    if (!UNIT_DATA[2].demoInserts) {
      var c = document.getElementById('demo-unit-'+n);
      if (!c) return;
      c.innerHTML = [
        '<div id="numberline-explore-container"></div>',
        '<div id="addsub-demo-container"></div>',
        '<div id="mult-pattern-container"></div>',
        '<div id="frac-mult-container"></div>'
      ].join('<div class="demo-section-divider"></div>');
    }
    var ne = document.getElementById('numberline-explore-container');
    if (ne) initNumberLineDemo(ne);
    var as = document.getElementById('addsub-demo-container');
    if (as) initAddSubDemo(as);
    var mp = document.getElementById('mult-pattern-container');
    if (mp) initMultPatternDemo(mp);
    var fm = document.getElementById('frac-mult-container');
    if (fm) initFracMultDemo(fm);
  }
};

window._postRenderUnit = function(n) {
  if (n !== 2) return;
  renderCheckpointsU2();
  replaceWorkedExampleWithAccordionU2();
};

function renderCheckpointsU2() {
  CHECKPOINTS_U2.forEach(function(cp) {
    var conceptCards = document.querySelectorAll('.concept-card');
    var concepts = UNIT_DATA[2].concepts;
    var idx = concepts.findIndex(function(c){ return c.id === cp.afterConcept; });
    if (idx < 0 || idx >= conceptCards.length) return;
    var card = conceptCards[idx];
    if (card.nextElementSibling && card.nextElementSibling.classList.contains('checkpoint-card')) return;

    var div = document.createElement('div');
    div.className = 'checkpoint-card';
    var cpId = 'cp-' + cp.afterConcept;

    if (cp.type === 'true-false') {
      div.innerHTML = '<div class="checkpoint-q">'+cp.q+'</div>'
        +'<div class="checkpoint-options">'
        +'<button class="checkpoint-btn" data-val="true" onclick="handleCheckpoint(\''+cpId+'\',true,'+cp.answer+',\''+encodeURIComponent(cp.right)+'\',\''+encodeURIComponent(cp.wrong)+'\')">'+cp.options[0]+'</button>'
        +'<button class="checkpoint-btn" data-val="false" onclick="handleCheckpoint(\''+cpId+'\',false,'+cp.answer+',\''+encodeURIComponent(cp.right)+'\',\''+encodeURIComponent(cp.wrong)+'\')">'+cp.options[1]+'</button>'
        +'</div><div class="checkpoint-feedback" id="'+cpId+'-fb"></div>';
    } else if (cp.type === 'mcq') {
      var btns = cp.choices.map(function(ch,i){
        return '<button class="checkpoint-btn" onclick="handleMcqCheckpoint(\''+cpId+'\','+i+','+cp.answer+',\''+encodeURIComponent(cp.right)+'\',\''+encodeURIComponent(cp.wrong)+'\')">'+ch+'</button>';
      }).join('');
      div.innerHTML = '<div class="checkpoint-q">'+cp.q+'</div>'
        +'<div class="checkpoint-options">'+btns+'</div>'
        +'<div class="checkpoint-feedback" id="'+cpId+'-fb"></div>';
    }
    card.parentNode.insertBefore(div, card.nextSibling);
  });
}

// Checkpoint handlers (shared with unit1 if already defined)
if (typeof window.handleCheckpoint !== 'function') {
  window.handleCheckpoint = function(cpId, chosen, answer, rightMsg, wrongMsg) {
    var fb = document.getElementById(cpId + '-fb');
    var isCorrect = chosen === answer;
    fb.className = 'checkpoint-feedback show ' + (isCorrect ? 'right' : 'wrong-fb');
    fb.textContent = decodeURIComponent(isCorrect ? rightMsg : wrongMsg);
    var card = fb.parentElement;
    card.querySelectorAll('.checkpoint-btn').forEach(function(btn){
      var val = btn.dataset.val === 'true';
      if (val === answer) btn.classList.add('checkpoint-correct');
      else if (val === chosen && !isCorrect) btn.classList.add('checkpoint-wrong');
      btn.disabled = true;
    });
  };
}

if (typeof window.handleMcqCheckpoint !== 'function') {
  window.handleMcqCheckpoint = function(cpId, chosen, answer, rightMsg, wrongMsg) {
    var fb = document.getElementById(cpId + '-fb');
    var isCorrect = chosen === answer;
    fb.className = 'checkpoint-feedback show ' + (isCorrect ? 'right' : 'wrong-fb');
    fb.textContent = decodeURIComponent(isCorrect ? rightMsg : wrongMsg);
    var btns = fb.parentElement.querySelectorAll('.checkpoint-btn');
    btns.forEach(function(btn, i){
      if (i === answer) btn.classList.add('checkpoint-correct');
      else if (i === chosen && !isCorrect) btn.classList.add('checkpoint-wrong');
      btn.disabled = true;
    });
  };
}

function replaceWorkedExampleWithAccordionU2() {
  var examples = UNIT_DATA[2].workedExamples;
  if (!examples) return;
  var container = document.querySelector('.worked-examples-section');
  if (!container) return;

  var html = '';
  examples.forEach(function(ex, idx) {
    html += '<div class="progressive-section" data-ex="'+idx+'">'
      +'<div class="progressive-header" onclick="toggleWorkedExampleU2('+idx+')">'
      +'<span class="badge '+ex.badgeClass+'">'+ex.badge+'</span> '
      +ex.title
      +'<span class="progressive-toggle">▶</span></div>'
      +'<div class="progressive-body" id="we2-body-'+idx+'" style="display:none">';
    ex.steps.forEach(function(s,si){
      html += '<div class="progressive-step" data-step="'+si+'">'
        +'<div class="step-expr">'+s.expr+'</div>'
        +'<div class="step-note">'+s.note+'</div></div>';
    });
    html += '</div></div>';
  });
  container.innerHTML = html;
}

window.toggleWorkedExampleU2 = function(idx) {
  var body = document.getElementById('we2-body-'+idx);
  if (!body) return;
  var isOpen = body.style.display !== 'none';
  body.style.display = isOpen ? 'none' : 'block';
  var header = body.previousElementSibling;
  if (header) {
    var toggle = header.querySelector('.progressive-toggle');
    if (toggle) toggle.textContent = isOpen ? '▶' : '▼';
  }
  if (!isOpen) {
    var steps = body.querySelectorAll('.progressive-step');
    steps.forEach(function(s,i){
      s.style.opacity = '0';
      s.style.transform = 'translateY(10px)';
      setTimeout(function(){ s.style.transition='all 0.3s'; s.style.opacity='1'; s.style.transform='translateY(0)'; }, i*300);
    });
  }
};

window._refreshUnitDemos = function() {
  if (document.getElementById('numberLineSVG')) drawNumberLine();
};
