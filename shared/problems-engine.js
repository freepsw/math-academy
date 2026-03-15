// ══════════════════════════════════════════════════════════════
// problems-engine.js — Problem Rendering, Grading, Hints, Explanations
// ══════════════════════════════════════════════════════════════

function renderHintHTML(hint) {
  if (typeof hint === 'string') return hint;
  return `<div class="hint-concept">💡 ${hint.concept}</div>
    <div class="hint-approach">👉 ${hint.approach}</div>
    <div class="hint-tip">⚡ ${hint.tip}</div>`;
}

function renderExplainHTML(explain, color) {
  if (typeof explain === 'string') return explain;
  let html = `<div class="explain-concept-review">${explain.conceptReview}</div>`;
  if (explain.steps) {
    html += `<div class="explain-steps">${explain.steps.map((s,i) => `<div class="explain-step">
      <div class="explain-step-num" style="background:${color}">${i+1}</div>
      <div><div class="explain-step-expr">${s.expr}</div><div class="explain-step-note">${s.note}</div></div>
    </div>`).join('')}</div>`;
  }
  if (explain.diagram && DIAGRAM_MAP[explain.diagram]) {
    html += `<div class="explain-diagram">${DIAGRAM_MAP[explain.diagram]()}</div>`;
  }
  if (explain.wrongAnalysis) {
    html += `<div class="explain-wrong">${explain.wrongAnalysis}</div>`;
  }
  if (explain.takeaway) {
    html += `<div class="explain-takeaway">${explain.takeaway}</div>`;
  }
  return html;
}

function renderProblems(unit) {
  const container = document.getElementById(`probs-unit-${unit}`);
  if (!container) return;
  const probs = PROBLEMS[unit] || [];
  container.innerHTML = probs.map((p,i) => {
    const color = unitColors[unit];
    const levelLabel = p.level==='easy'?'기초':p.level==='medium'?'표준':'응용';
    const choices = p.choices.map((c,ci) => `<button class="prob-choice" data-prob="${p.id}" data-ci="${ci}" onclick="checkAnswer('${p.id}',${ci},${p.ans})">${c}</button>`).join('');
    return `<div class="prob-card" id="${p.id}-card">
      <div class="prob-header"><div class="prob-num" style="background:${color}">${i+1}</div><div style="font-size:.85rem;font-weight:600;flex:1">문제 ${i+1}</div><span class="prob-level ${p.level}">${levelLabel}</span></div>
      <div class="prob-q">${p.q}</div>
      <div class="prob-choices" id="${p.id}-choices">${choices}</div>
      <button class="prob-hint-btn" onclick="this.nextElementSibling.classList.toggle('show')">힌트 보기</button>
      <div class="prob-hint">${renderHintHTML(p.hint)}</div>
      <div class="feedback" id="${p.id}-fb"></div>
      <div class="prob-explanation" id="${p.id}-exp"><h4>풀이 과정</h4>${renderExplainHTML(p.explain, color)}</div>
    </div>`;
  }).join('');
}

function checkAnswer(id, chosen, correct) {
  if (state.solved.has(id)) return;
  const choicesEl = document.getElementById(`${id}-choices`);
  const choices = choicesEl.querySelectorAll('.prob-choice');
  choices.forEach((c,i) => {
    if (i === correct) c.classList.add('correct');
    else if (i === chosen) c.classList.add('wrong');
    c.classList.add('disabled');
  });
  const fb = document.getElementById(`${id}-fb`);
  fb.classList.add('show');
  if (chosen === correct) {
    fb.className = 'feedback show correct-fb'; fb.textContent = '정답입니다! 훌륭해요!';
    state.solved.add(id); updateProgress(); showToast('정답! +1점');
  } else {
    fb.className = 'feedback show wrong-fb'; fb.textContent = '틀렸어요. 풀이를 확인해보세요.';
    for (const [unit, probs] of Object.entries(PROBLEMS)) {
      const p = probs.find(pr => pr.id === id);
      if (p) {
        state.wrongNotes.push({id:p.id, unit:parseInt(unit), q:p.q, chosen:p.choices[chosen], correct:p.choices[correct], explain:p.explain, color:unitColors[parseInt(unit)]});
        break;
      }
    }
  }
  document.getElementById(`${id}-exp`).classList.add('show');
  unlockCheck();
  saveState();
}
