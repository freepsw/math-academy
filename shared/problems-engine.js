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
    const levelLabel = p.level==='easy'?'★ 기초 레벨':p.level==='medium'?'★★ 표준 레벨':'★★★ 응용 레벨';
    const choices = p.choices.map((c,ci) => `<button class="prob-choice" data-prob="${p.id}" data-ci="${ci}" onclick="selectAnswer('${p.id}',${ci})">${c}</button>`).join('');
    const alreadySolved = state.solved.has(p.id);
    return `<div class="prob-card" id="${p.id}-card">
      <div class="prob-header">
        <span class="prob-level ${p.level}">${levelLabel}</span>
        <div style="flex:1"></div>
        <button class="prob-hint-btn" onclick="this.closest('.prob-card').querySelector('.prob-hint').classList.toggle('show')">💡 힌트보기</button>
      </div>
      <div class="prob-hint">${renderHintHTML(p.hint)}</div>
      <div class="prob-q">Q. ${p.q}</div>
      <div class="prob-choices" id="${p.id}-choices" data-ans="${p.ans}" data-chosen="-1">${choices}</div>
      <button class="prob-submit-btn unit${unit}" id="${p.id}-submit" disabled onclick="checkAnswer('${p.id}',${unit})"${alreadySolved?' style="display:none"':''}>정답 확인</button>
      <div class="feedback" id="${p.id}-fb"></div>
      <div class="prob-explanation" id="${p.id}-exp"><h4>풀이 과정</h4>${renderExplainHTML(p.explain, color)}</div>
    </div>`;
  }).join('');

  // Re-apply solved state for already solved problems
  probs.forEach(p => {
    if (state.solved.has(p.id)) {
      const choicesEl = document.getElementById(`${p.id}-choices`);
      if (choicesEl) {
        const choices = choicesEl.querySelectorAll('.prob-choice');
        choices.forEach((c,i) => {
          if (i === p.ans) c.classList.add('correct');
          c.classList.add('disabled');
        });
      }
      const fb = document.getElementById(`${p.id}-fb`);
      if (fb) { fb.className = 'feedback show correct-fb'; fb.textContent = '정답입니다! 훌륭해요!'; }
      const exp = document.getElementById(`${p.id}-exp`);
      if (exp) exp.classList.add('show');
    }
  });
}

function selectAnswer(id, ci) {
  if (state.solved.has(id)) return;
  const choicesEl = document.getElementById(`${id}-choices`);
  if (!choicesEl) return;
  // Clear previous selection
  choicesEl.querySelectorAll('.prob-choice').forEach(c => c.classList.remove('selected'));
  // Highlight selected
  const selected = choicesEl.querySelector(`[data-ci="${ci}"]`);
  if (selected) selected.classList.add('selected');
  // Store chosen index
  choicesEl.dataset.chosen = ci;
  // Enable submit button
  const submitBtn = document.getElementById(`${id}-submit`);
  if (submitBtn) submitBtn.disabled = false;
}

function checkAnswer(id, unit) {
  if (state.solved.has(id)) return;
  const choicesEl = document.getElementById(`${id}-choices`);
  if (!choicesEl) return;
  const chosen = parseInt(choicesEl.dataset.chosen);
  const correct = parseInt(choicesEl.dataset.ans);
  if (chosen < 0) return;

  const choices = choicesEl.querySelectorAll('.prob-choice');
  choices.forEach((c,i) => {
    if (i === correct) c.classList.add('correct');
    else if (i === chosen && chosen !== correct) c.classList.add('wrong');
    c.classList.add('disabled');
  });

  // Hide submit button
  const submitBtn = document.getElementById(`${id}-submit`);
  if (submitBtn) submitBtn.style.display = 'none';

  const fb = document.getElementById(`${id}-fb`);
  fb.classList.add('show');
  if (chosen === correct) {
    fb.className = 'feedback show correct-fb'; fb.textContent = '정답입니다! 훌륭해요!';
    state.solved.add(id); updateProgress(); showToast('정답! +1점');
  } else {
    fb.className = 'feedback show wrong-fb'; fb.textContent = '틀렸어요. 풀이를 확인해보세요.';
    for (const [u, probs] of Object.entries(PROBLEMS)) {
      const p = probs.find(pr => pr.id === id);
      if (p) {
        state.wrongNotes.push({id:p.id, unit:parseInt(u), q:p.q, chosen:p.choices[chosen], correct:p.choices[correct], explain:p.explain, color:unitColors[parseInt(u)]});
        break;
      }
    }
  }
  document.getElementById(`${id}-exp`).classList.add('show');
  unlockCheck();
  saveState();
}
