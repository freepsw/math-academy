// ══════════════════════════════════════════════════════════════
// core.js — State, Theme, Toast, Modal, Renderers
// ══════════════════════════════════════════════════════════════

const state = {
  solved: new Set(),
  wrongNotes: [],
  unlockedUnits: [true, true, true, true],
  currentPage: 'home',
};

// ── localStorage 영속화 ──
const STORAGE_KEY = 'mathGrade1State';
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const s = JSON.parse(raw);
      state.solved = new Set(s.solved || []);
      state.wrongNotes = s.wrongNotes || [];
    }
  } catch(e) {}
}
function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({
    solved: [...state.solved],
    wrongNotes: state.wrongNotes
  }));
}

// ── 빈 레지스트리 (unit-data.js 에서 채움) ──
const UNIT_DATA = {};
const PROBLEMS = {};
const DIAGRAM_MAP = {};

const unitColors = {1:'#2563eb',2:'#7c3aed',3:'#dc2626',4:'#059669'};

// ── SVG 색상 헬퍼 ──
function _svgColors() {
  const d = document.documentElement.getAttribute('data-theme') === 'dark';
  return {
    bg: d?'#1a1917':'#fdfcfa', text: d?'#e8e7e3':'#1a1814', muted: d?'#8a8986':'#6b6a66',
    border: d?'#353432':'#d4d1ca', surface: d?'#222120':'#f7f6f2',
    green: d?'#34d399':'#059669', red: d?'#f87171':'#dc2626',
    blue: d?'#60a5fa':'#2563eb', purple: d?'#a78bfa':'#7c3aed',
    accent: d?'#fbbf24':'#d97706', light: d?'#2a2927':'#edeae5'
  };
}

// ── Toast / Modal ──
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2200);
}
function closeModal() { document.getElementById('modalOverlay').classList.remove('show'); }
function showModal(content) {
  document.getElementById('modalContent').innerHTML = content;
  document.getElementById('modalOverlay').classList.add('show');
}

// ── Theme ──
function toggleTheme() {
  const html = document.documentElement;
  const next = (html.getAttribute('data-theme')||'light') === 'light' ? 'dark' : 'light';
  html.setAttribute('data-theme', next);
  localStorage.setItem('mathGrade1Theme', next);
  const btn = document.querySelector('.header-action');
  if (btn) btn.innerHTML = next === 'dark'
    ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>'
    : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
}

// ── Progress ──
function updateProgress() {
  const total = Object.values(PROBLEMS).reduce((s, a) => s + a.length, 0) || 16;
  const done = state.solved.size, pct = Math.round((done/total)*100);
  const bar = document.getElementById('progressBar');
  const txt = document.getElementById('progressText');
  if (bar) bar.style.width = pct + '%';
  if (txt) txt.textContent = `${done} / ${total} 문제 완료`;
  if (done === total) showToast('모든 문제를 풀었어요! 대단해요!');
}

function unlockCheck() {
  // 모든 단원 자유 접근 — 잠금 없음
}

// ── Unit Solved Count ──
function _unitSolved(n) {
  return (PROBLEMS[n] || []).filter(p => state.solved.has(p.id)).length;
}

// ── Demo 스텁 (unit-data.js에서 오버라이드) ──
function initDemos(n) {
  if (window._initUnitDemos) window._initUnitDemos(n);
}
function refreshAllDemos() {
  if (window._refreshUnitDemos) window._refreshUnitDemos();
}

// ── MutationObserver (테마 변경 시 데모 새로고침) ──
const themeObserver = new MutationObserver(() => { refreshAllDemos(); });
themeObserver.observe(document.documentElement, {attributes:true, attributeFilter:['data-theme']});

// ── Section Renderers ──
function renderHookBanner(u) {
  if (!u.hook) return '';
  const diagramFn = u.hookVisual ? DIAGRAM_MAP[u.hookVisual] : null;
  const visualHTML = diagramFn ? `<div class="hook-visual">${diagramFn(u.color)}</div>` : '';
  return `<div class="concept-hook">
    <div class="hook-text">${u.hook}</div>${visualHTML}</div>`;
}

function renderStorySection(u) {
  if (!u.story) return '';
  const s = u.story;
  const bodyVisFn = s.bodyVisual ? DIAGRAM_MAP[s.bodyVisual] : null;
  const bodyVisHTML = bodyVisFn ? `<div class="story-visual">${bodyVisFn(u.color)}</div>` : '';
  const realVisFn = s.realExampleVisual ? DIAGRAM_MAP[s.realExampleVisual] : null;
  const realVisHTML = realVisFn ? `<div class="story-visual">${realVisFn(u.color)}</div>` : '';
  return `<div class="story-section">
    <h4>📖 ${s.title}</h4>
    <p>${s.body}</p>${bodyVisHTML}
    <div class="story-example"><strong>실생활 예시</strong>${s.realExample}</div>${realVisHTML}
  </div>`;
}

function renderConceptCards(u, n) {
  if (!u.concepts) return '';
  const color = u.color;
  return `<div class="concept-cards">${u.concepts.map((con, i) => {
    const diagramFn = DIAGRAM_MAP[con.diagram];
    const diagramHTML = diagramFn ? `<div class="concept-diagram">${diagramFn(color)}</div>` : '';
    const visualFn = con.visualExplain ? DIAGRAM_MAP[con.visualExplain] : null;
    const visualHTML = visualFn ? `<div class="concept-visual-explain">${visualFn(color)}</div>` : '';
    return `<div class="concept-card">
      <div class="concept-card-header"><div class="concept-card-num" style="background:${color}">${i+1}</div><div class="concept-card-title">${con.title}</div></div>
      <div class="concept-simple">${con.simple}</div>
      ${visualHTML}
      ${diagramHTML}
      <div class="concept-formal">${con.formal}</div>
      <div class="concept-tip">${con.tip}</div>
    </div>`;
  }).join('')}</div>`;
}

function renderWorkedExample(u, n) {
  if (!u.workedExample) return '';
  const we = u.workedExample;
  const color = u.color;
  return `<div class="worked-example-section">
    <h4>📝 ${we.title}</h4>
    ${we.steps.map((s, i) => `<div class="worked-step">
      <div class="worked-step-num" style="background:${color}">${i+1}</div>
      <div><div class="worked-step-expr">${s.expr}</div><div class="worked-step-note">${s.note}</div></div>
    </div>`).join('')}
  </div>`;
}

// ── Real Life Examples ──
function renderRealLifeExamples(u) {
  if (!u.realLifeExamples || u.realLifeExamples.length === 0) return '';
  return `<div class="reallife-section"><h4 class="section-subtitle">실생활에서 만나는 소인수분해</h4>${u.realLifeExamples.map(ex => {
    const visFn = ex.visual ? DIAGRAM_MAP[ex.visual] : null;
    const visHTML = visFn ? `<div class="reallife-visual">${visFn(u.color)}</div>` : '';
    return `<div class="reallife-card">
      <div class="reallife-title">${ex.title}</div>
      <div class="reallife-scenario">${ex.scenario}</div>
      ${visHTML}
      <div class="reallife-solution">${ex.solution}</div>
    </div>`;
  }).join('')}</div>`;
}

// ── Intro Cards ──
function renderIntroCards(u) {
  if (!u.introCards) return '';
  let html = '<div class="intro-section"><h4 class="section-subtitle">먼저 이것만 이해하면 끝!</h4><div class="intro-grid">';
  u.introCards.forEach(c => {
    html += `<div class="intro-card"><div class="intro-icon ${c.iconClass}">${c.icon}</div>
      <h5>${c.title}</h5><p>${c.desc}</p>`;
    if (c.tags) html += '<div class="intro-tags">' + c.tags.map(t => `<span class="intro-tag ${t.cls}">${t.v}</span>`).join('') + '</div>';
    html += '</div>';
  });
  return html + '</div></div>';
}

// ── Prerequisite Box ──
function renderPrerequisite(u) {
  if (!u.prerequisite) return '';
  return `<div class="concept-section"><div class="concept-box concept-prereq">
    <h4 class="concept-box-title">${u.prerequisite.title}</h4>
    <p>${u.prerequisite.body}</p>
  </div></div>`;
}

// ── Single Concept Card ──
function renderSingleConceptCard(con, i, color) {
  const diagramFn = DIAGRAM_MAP[con.diagram];
  const diagramHTML = diagramFn ? `<div class="concept-diagram">${diagramFn(color)}</div>` : '';
  const visualFn = con.visualExplain ? DIAGRAM_MAP[con.visualExplain] : null;
  const visualHTML = visualFn ? `<div class="concept-visual-explain">${visualFn(color)}</div>` : '';
  return `<div class="concept-card">
    <div class="concept-card-header"><div class="concept-card-num" style="background:${color}">${i+1}</div><div class="concept-card-title">${con.title}</div></div>
    <div class="concept-simple">${con.simple}</div>
    ${visualHTML}
    ${diagramHTML}
    <div class="concept-formal">${con.formal}</div>
    <div class="concept-tip">${con.tip}</div>
  </div>`;
}

// ── Section Tabs ──
function renderSectionTabs(u) {
  if (!u.sections) return '';
  const tabs = u.sections.map(s =>
    `<button class="section-tab" data-section="${s.id}">${s.icon} ${s.title}</button>`
  ).join('');
  return `<div class="section-tabs" id="sectionTabs">${tabs}<button class="section-tabs-toggle" id="sectionToggleAll" onclick="toggleAllSections()">☰</button></div>`;
}

function wrapSection(id, icon, title, contentHTML, color) {
  return `<div class="unit-section open" id="section-${id}">
    <div class="unit-section-header" onclick="toggleSection('${id}')">
      <span class="unit-section-title">${icon} ${title}</span>
      <span class="unit-section-toggle">▼</span>
    </div>
    <div class="unit-section-body">${contentHTML}</div>
  </div>`;
}

function toggleSection(id) {
  const el = document.getElementById('section-' + id);
  if (!el) return;
  el.classList.toggle('open');
  // Update active tab
  const tabs = document.querySelectorAll('.section-tab');
  tabs.forEach(t => {
    if (t.dataset.section === id) {
      t.classList.toggle('active', el.classList.contains('open'));
    }
  });
}

function toggleAllSections() {
  const sections = document.querySelectorAll('.unit-section');
  const allOpen = Array.from(sections).every(s => s.classList.contains('open'));
  sections.forEach(s => {
    if (allOpen) s.classList.remove('open');
    else s.classList.add('open');
  });
}

function initSectionNav() {
  const tabs = document.querySelectorAll('.section-tab');
  if (!tabs.length) return;

  // Tab click → scroll to section + open if collapsed
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const id = tab.dataset.section;
      const section = document.getElementById('section-' + id);
      if (!section) return;
      if (!section.classList.contains('open')) section.classList.add('open');
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Scroll spy with IntersectionObserver
  const sectionEls = document.querySelectorAll('.unit-section');
  if (!sectionEls.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id.replace('section-', '');
        tabs.forEach(t => t.classList.toggle('active', t.dataset.section === id));
        // Auto-scroll tab bar to show active tab
        const activeTab = document.querySelector(`.section-tab[data-section="${id}"]`);
        if (activeTab) {
          activeTab.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        }
      }
    });
  }, { rootMargin: '-80px 0px -60% 0px', threshold: 0 });
  sectionEls.forEach(s => observer.observe(s));
}

// ── renderUnit ──
function renderUnit(n) {
  const u = UNIT_DATA[n]; if (!u) return;
  const probCount = (PROBLEMS[n]||[]).length || 4;
  const solved = _unitSolved(n), pct = Math.round((solved/probCount)*100);
  const formulas = u.formulas.map(f => `<div class="formula-card" style="border-left-color:${u.color}"><div class="formula-name">${f.name}</div><div class="formula-eq">${f.eq}</div><div class="formula-desc">${f.desc}</div></div>`).join('');
  const mistakes = u.mistakes.map(m => `<li>${m}</li>`).join('');
  const progressHTML = `<div class="unit-progress-section"><div class="unit-progress-header"><span>${u.emoji} ${u.title}</span><span class="unit-progress-frac">${solved}/${probCount} 문제</span></div><div class="progress-bar-track"><div class="progress-bar-fill" style="width:${pct}%;background:${u.color}"></div></div></div>`;
  const whyHTML = `<div class="concept-section"><div class="concept-box concept-why"><h4 class="concept-box-title">왜 배울까?</h4>${u.whyVisual && DIAGRAM_MAP[u.whyVisual] ? `<div class="concept-box-visual">${DIAGRAM_MAP[u.whyVisual](u.color)}</div>` : ''}<p>${u.why}</p></div>`;
  const analogyHTML = `<div class="concept-box concept-analogy"><h4 class="concept-box-title">쉽게 이해하기</h4>${u.analogyVisual && DIAGRAM_MAP[u.analogyVisual] ? `<div class="concept-box-visual">${DIAGRAM_MAP[u.analogyVisual](u.color)}</div>` : ''}${u.analogySteps ? '<div class="analogy-steps">' + u.analogySteps.map((s,i) => `<div class="analogy-step"><div class="analogy-step-num">${i+1}</div><span><strong>${s.label}</strong> — ${s.text}</span></div>`).join('') + '</div>' : `<p>${u.analogy}</p>`}</div></div>`;
  const formulaHTML = `<div class="formula-section"><h4 class="section-subtitle">핵심 공식 정리</h4><div class="formula-grid">${formulas}</div></div>`;
  const mistakesHTML = `<div class="mistakes-section"><h4 class="section-subtitle warning-title">자주 하는 실수</h4><ul class="mistakes-list">${mistakes}</ul></div>`;
  const problemsHTML = `<div class="problems-section"><h4 class="section-subtitle">연습 문제</h4><div id="probs-unit-${n}"></div></div>`;

  if (u.demoInserts) {
    // ── 나선형 학습 레이아웃: 개념 → 즉시 체험 → 다음 개념 ──
    function demoPlaceholders(afterType, afterValue) {
      return (u.demoInserts || [])
        .filter(di => afterType === 'section' ? di.afterSection === afterValue : di.afterConcept === afterValue)
        .map(di => di.demoIds.map(id => `<div id="${id}"></div>`).join(''))
        .join('');
    }

    if (u.sections) {
      // ── 섹션 래핑 모드 ──
      const tabsHTML = renderSectionTabs(u);
      // Apply unit color to tab active state via CSS custom property
      const tabStyle = `<style>.section-tab.active{background:${u.color}}</style>`;

      // Build section content arrays
      const sectionContents = {};
      u.sections.forEach(s => { sectionContents[s.id] = []; });

      // Find section IDs by type
      const introSection = u.sections[0];
      const practiceSection = u.sections[u.sections.length - 1];
      const conceptSections = u.sections.filter(s => s.fromConcept !== undefined);

      // Helper: find which section a concept index belongs to
      function sectionForConcept(ci) {
        for (const s of conceptSections) {
          if (ci >= s.fromConcept && ci <= s.toConcept) return s.id;
        }
        return null;
      }

      // 1) Intro section content
      sectionContents[introSection.id].push(
        renderHookBanner(u),
        whyHTML + '</div>',
        renderPrerequisite(u),
        '<div class="concept-section">' + analogyHTML,
        renderIntroCards(u),
        demoPlaceholders('section', 'introCards')
      );

      // 2) Concept sections
      (u.concepts || []).forEach((con, i) => {
        const secId = sectionForConcept(i);
        if (!secId) return;
        sectionContents[secId].push(
          `<div class="concept-cards">${renderSingleConceptCard(con, i, u.color)}</div>`
        );
        sectionContents[secId].push(demoPlaceholders('concept', i));
        if (u.workedExampleAfterConcept === i) {
          sectionContents[secId].push(renderWorkedExample(u, n));
          sectionContents[secId].push(renderStorySection(u));
        }
      });

      // 3) Apply section: add realLifeExamples
      const applySection = u.sections.find(s => s.id === 'apply');
      if (applySection && sectionContents['apply']) {
        sectionContents['apply'].push(renderRealLifeExamples(u));
      }

      // 4) Practice section content
      sectionContents[practiceSection.id].push(
        formulaHTML,
        mistakesHTML,
        problemsHTML
      );

      // Build final HTML
      const sectionsHTML = u.sections.map(s =>
        wrapSection(s.id, s.icon, s.title, sectionContents[s.id].join('\n'), u.color)
      ).join('\n');

      document.getElementById(`page-unit${n}`).innerHTML = progressHTML + tabStyle + tabsHTML + sectionsHTML;
      initSectionNav();
    } else {
      // ── 나선형 레이아웃 (섹션 없음) ──
      let conceptsHTML = '';
      (u.concepts || []).forEach((con, i) => {
        conceptsHTML += `<div class="concept-cards">${renderSingleConceptCard(con, i, u.color)}</div>`;
        conceptsHTML += demoPlaceholders('concept', i);
        if (u.workedExampleAfterConcept === i) {
          conceptsHTML += renderWorkedExample(u, n);
          conceptsHTML += renderStorySection(u);
        }
      });
      document.getElementById(`page-unit${n}`).innerHTML = [
        progressHTML,
        renderHookBanner(u),
        whyHTML + '</div>',
        renderPrerequisite(u),
        '<div class="concept-section">' + analogyHTML,
        renderIntroCards(u),
        demoPlaceholders('section', 'introCards'),
        conceptsHTML,
        renderRealLifeExamples(u),
        formulaHTML, mistakesHTML,
        `<div class="demo-section"><h4 class="section-subtitle">체험하기</h4><div id="demo-unit-${n}"><p style="font-size:.85rem;color:var(--color-text-muted);text-align:center;padding:16px">위 각 개념 아래에서 체험할 수 있어요!</p></div></div>`,
        problemsHTML
      ].join('\n');
    }
  } else {
    // ── 기본 레이아웃 (하위 호환) ──
    document.getElementById(`page-unit${n}`).innerHTML = `
      ${progressHTML}
      ${renderHookBanner(u)}
      ${whyHTML}${analogyHTML}
      ${renderIntroCards(u)}
      ${renderStorySection(u)}
      ${renderConceptCards(u, n)}
      ${renderRealLifeExamples(u)}
      ${renderWorkedExample(u, n)}
      ${formulaHTML}
      ${mistakesHTML}
      <div class="demo-section"><h4 class="section-subtitle">체험하기</h4><div id="demo-unit-${n}"></div></div>
      ${problemsHTML}`;
  }
  initDemos(n);
  renderProblems(n);
  if (window._postRenderUnit) window._postRenderUnit(n);
}
