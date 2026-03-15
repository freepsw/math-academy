// ============================================================
// 02-infra.js  --  SPA infrastructure for 깨봉수학 중1
// ============================================================

// ---------- 1. HTML Shell ----------
const HTML_SHELL = `
<!-- Top Header -->
<header class="top-header" id="topHeader">
  <button class="back-btn" id="backBtn" onclick="navigate('home')" style="display:none">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>
  </button>
  <h1 class="header-title" id="headerTitle">깨봉수학 중1</h1>
  <button class="header-action" onclick="toggleTheme()" aria-label="다크모드 전환">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
  </button>
</header>

<!-- Page containers -->
<div id="page-home" class="page"></div>
<div id="page-unit1" class="page"></div>
<div id="page-unit2" class="page"></div>
<div id="page-unit3" class="page"></div>
<div id="page-unit4" class="page"></div>
<div id="page-notes" class="page"></div>
<div id="page-resources" class="page"></div>
<div id="page-settings" class="page"></div>

<!-- Bottom Navigation -->
<nav class="bottom-nav" id="bottomNav">
  <div class="bottom-nav-item active" data-nav="home" onclick="navigate('home')">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
    <span>홈</span>
  </div>
  <div class="bottom-nav-item" data-nav="lectures" onclick="navigate('unit1')">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>
    <span>내 강의</span>
  </div>
  <div class="bottom-nav-item" data-nav="notes" onclick="navigate('notes')">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
    <span>오답노트</span>
  </div>
  <div class="bottom-nav-item" data-nav="settings" onclick="navigate('settings')">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
    <span>설정</span>
  </div>
</nav>

<!-- Toast -->
<div class="toast" id="toast"></div>

<!-- Modal -->
<div class="modal-overlay" id="modalOverlay" onclick="closeModal()">
  <div class="modal" onclick="event.stopPropagation()">
    <div class="modal-content" id="modalContent"></div>
  </div>
</div>
`;

// ---------- 2. Global State ----------
const state = {
  solved: new Set(),
  wrongNotes: [],   // {id, unit, q, chosen, correct, choiceTexts, explain}
  unlockedUnits: [true, false, false, false],
  currentPage: 'home',
};

// ---------- 3. navigate(page) ----------
const PAGE_TITLES = {
  home: '깨봉수학 중1',
  unit1: '단원 1 · 소인수분해',
  unit2: '단원 2 · 정수와 유리수',
  unit3: '단원 3 · 문자와 식',
  unit4: '단원 4 · 좌표와 그래프',
  notes: '오답노트',
  resources: '학습 자료',
  settings: '설정',
};

function navigate(page) {
  state.currentPage = page;

  // Hide all pages, show target
  document.querySelectorAll('.page').forEach(el => el.classList.remove('active'));
  const target = document.getElementById('page-' + page);
  if (target) target.classList.add('active');

  // Update bottom nav active state
  document.querySelectorAll('.bottom-nav-item').forEach(item => {
    item.classList.remove('active');
  });
  const navMap = { home: 'home', unit1: 'lectures', unit2: 'lectures', unit3: 'lectures', unit4: 'lectures', notes: 'notes', settings: 'settings', resources: 'settings' };
  const activeNav = document.querySelector(`.bottom-nav-item[data-nav="${navMap[page] || 'home'}"]`);
  if (activeNav) activeNav.classList.add('active');

  // Header
  const headerTitle = document.getElementById('headerTitle');
  const backBtn = document.getElementById('backBtn');
  headerTitle.textContent = PAGE_TITLES[page] || '깨봉수학 중1';
  backBtn.style.display = (page === 'home') ? 'none' : 'flex';

  // Render page content
  switch (page) {
    case 'home':      renderHome(); break;
    case 'unit1':     renderUnit(1); break;
    case 'unit2':     renderUnit(2); break;
    case 'unit3':     renderUnit(3); break;
    case 'unit4':     renderUnit(4); break;
    case 'notes':     renderNotes(); break;
    case 'resources': renderResources(); break;
    case 'settings':  renderSettings(); break;
  }

  // Scroll to top
  window.scrollTo(0, 0);

  // Update hash
  location.hash = page;
}

// ---------- 4. showToast(msg) ----------
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2200);
}

// ---------- 5. updateProgress() ----------
function updateProgress() {
  const total = 16;
  const solved = state.solved.size;
  const pct = Math.round((solved / total) * 100);
  const bar = document.getElementById('progressBar');
  const txt = document.getElementById('progressText');
  if (bar) bar.style.width = pct + '%';
  if (txt) txt.textContent = `${solved} / ${total} 문제 완료 (${pct}%)`;
}

// ---------- 6. unlockCheck() ----------
function unlockCheck() {
  const unitPrefixes = ['u1', 'u2', 'u3'];
  for (let i = 0; i < 3; i++) {
    if (state.unlockedUnits[i + 1]) continue; // already unlocked
    const prefix = unitPrefixes[i];
    const allSolved = [1, 2, 3, 4].every(n => state.solved.has(`${prefix}p${n}`));
    if (allSolved) {
      state.unlockedUnits[i + 1] = true;
      showToast(`단원 ${i + 2} 잠금 해제!`);
    }
  }
}

// ---------- 7. toggleTheme() ----------
function toggleTheme() {
  const html = document.documentElement;
  const current = html.getAttribute('data-theme') || 'light';
  const next = current === 'light' ? 'dark' : 'light';
  html.setAttribute('data-theme', next);

  // Update theme toggle icon
  const btn = document.querySelector('.header-action');
  if (btn) {
    btn.innerHTML = next === 'dark'
      ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>'
      : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  }
}

// ---------- 8. MutationObserver for theme changes ----------
const themeObserver = new MutationObserver(mutations => {
  for (const m of mutations) {
    if (m.attributeName === 'data-theme') {
      if (typeof refreshAllDemos === 'function') refreshAllDemos();
    }
  }
});
themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

// ---------- 9. hashchange listener ----------
window.addEventListener('hashchange', () => {
  const hash = location.hash.replace('#', '') || 'home';
  if (hash !== state.currentPage) navigate(hash);
});

// ---------- 11. closeModal() ----------
function closeModal() {
  document.getElementById('modalOverlay').classList.remove('show');
}

// ---------- 12. showModal(content) ----------
function showModal(content) {
  document.getElementById('modalContent').innerHTML = content;
  document.getElementById('modalOverlay').classList.add('show');
}
