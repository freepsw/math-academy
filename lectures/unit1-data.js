// ══════════════════════════════════════════════════════════════
// unit1-data.js — 1단원: 소인수분해 (UNIT_DATA 정의)
// ══════════════════════════════════════════════════════════════

// ── UNIT_DATA ──
UNIT_DATA[1] = {
  title:'소인수분해', emoji:'🌳', color:'var(--color-unit1)', colorLight:'var(--color-unit1-light)',
  why:'물은 수소(H)와 산소(O)로 이루어져 있지? 숫자도 마찬가지야! 12 = 2×2×3 처럼 더 이상 쪼갤 수 없는 "소수"로 분해할 수 있어. 이걸 소인수분해라고 해!',
  whyVisual:'diagramWhyAtom',
  analogy:'레고로 자동차를 만들었다고 해봐. 분해하면 빨간 블록 2개, 파란 블록 1개가 나오지? 숫자도 똑같아! 12를 분해하면 [2][2][3] 블록이 나와!',
  analogyVisual:'diagramAnalogyBlocks',
  introCards: [
    { icon: '🔑', iconClass: 'bl', title: '소수 (Prime)',
      desc: '<strong>1보다 크고, 1과 자기 자신으로만</strong> 나누어지는 수. 약수가 딱 2개!',
      tags: [{v:'2',cls:'p'},{v:'3',cls:'p'},{v:'5',cls:'p'},{v:'7',cls:'p'},{v:'11',cls:'p'},{v:'13…',cls:'p'}] },
    { icon: '🧩', iconClass: 'pu', title: '합성수 (Composite)',
      desc: '약수가 3개 이상. 소수들로 쪼갤 수 있어요!',
      tags: [{v:'4',cls:'c'},{v:'6',cls:'c'},{v:'8',cls:'c'},{v:'9',cls:'c'},{v:'10…',cls:'c'}] },
    { icon: '✂️', iconClass: 'or', title: '소인수분해',
      desc: '자연수를 <strong>소수들의 곱</strong>으로 나타내는 것. 레고처럼 가장 작은 조각으로 분해!',
      tags: [{v:'12',cls:'p'},{v:'=2²×3',cls:'m'}] },
    { icon: '⚡', iconClass: 'gr', title: '거듭제곱 표현',
      desc: '같은 소수가 반복되면 지수로 써요.<br>2×2=2², 3×3×3=3³',
      tags: [{v:'2²',cls:'p'},{v:'3³',cls:'p'},{v:'5¹',cls:'p'}] },
  ],
  analogySteps: [
    { label: '소수', text: '더 이상 쪼갤 수 없는 <em>기본 레고 블록</em>' },
    { label: '합성수', text: '기본 블록 여러 개를 조합한 <em>복합 모델</em>' },
    { label: '소인수분해', text: '복합 모델을 <em>기본 블록으로 분리</em>하는 과정. 결과는 딱 하나!' },
    { label: '거듭제곱', text: '분해 결과를 깔끔하게 쓸 때: 2×2×2 = 2³' },
  ],
  hook:'12개 블록으로 직사각형을 만들어보자! 1×12, 2×6, 3×4 … 무려 6가지나 돼! 왜 이렇게 많은 모양이 가능할까? 비밀은 12라는 숫자 안에 숨어 있어!',
  hookVisual:'diagramHookRectangles',
  prerequisite: {
    title: '먼저 알아야 할 것: 약수란?',
    body: '<strong>약수</strong>란 어떤 수를 나머지 없이 딱 나눌 수 있는 수야!<br>예: 12 ÷ 1 = 12 ✓, 12 ÷ 2 = 6 ✓, 12 ÷ 3 = 4 ✓, 12 ÷ 4 = 3 ✓, 12 ÷ 5 = 2…나머지 2 ✗, 12 ÷ 6 = 2 ✓<br>→ 12의 약수: <strong>{1, 2, 3, 4, 6, 12}</strong> — 총 6개!<br>약수를 알면 소수가 뭔지 바로 이해할 수 있어!'
  },
  story:{title:'소인수분해, 어디에 쓸까?',body:'숫자를 기본 조각(소수)으로 나누면, 그 숫자로 할 수 있는 일이 한눈에 보여!',bodyVisual:'diagramStoryLego',realExample:'과자 60개를 친구들에게 똑같이 나눠주려면? 60 = 2² × 3 × 5니까, 2명·3명·4명·5명·6명… 다양한 인원에게 나눠줄 수 있어!',realExampleVisual:'diagramStoryCookies'},
  concepts:[
    {id:'c1_1',title:'소수 판별법',simple:'7개 블록으로 직사각형을 만들어봐. 1×7 한 가지뿐이지? 이렇게 1줄짜리 직사각형만 되는 수가 소수야! 6은 1×6, 2×3 두 가지나 돼 → 합성수!',visualExplain:'diagramPrimeRectangle',diagram:'diagramPrimeGrid',formal:'소수: 1보다 큰 자연수 중 1과 자기 자신만을 약수로 가지는 수',tip:'2는 유일한 짝수 소수! 나머지 짝수는 모두 합성수야.'},
    {id:'c1_2',title:'소인수분해 방법',simple:'12를 2로 나누면 6, 또 2로 나누면 3. 3은 소수니까 끝! → 2×2×3. 이렇게 가장 작은 소수부터 차례대로 나눠가는 거야!',visualExplain:'diagramFactorizationDots',diagram:'diagramDivLadder',formal:'N = p₁ᵃ × p₂ᵇ × … (소수들의 곱)',tip:'항상 가장 작은 소수부터! 2 → 3 → 5 → 7 순서로 나눠봐.'},
    {id:'c1_3',title:'약수의 개수 구하기',simple:'12 = 2² × 3에서, 2는 0번~2번 쓸 수 있어(3가지), 3은 0번~1번(2가지). 3가지 × 2가지 = 6개! 뷔페에서 메뉴 고르기와 같아!',visualExplain:'diagramDivisorChoice',diagram:'diagramDivisorGrid',formal:'N = pᵃ × qᵇ 일 때 약수의 개수 = (a+1)(b+1)',tip:'12 = 2² × 3¹ → (2+1)(1+1) = 6개. 실제 약수: 1,2,3,4,6,12'},
    {id:'c1_4',title:'최대공약수',simple:'12=[2][2][3], 18=[2][3][3]. 둘 다 가진 블록만 모아봐! 공통: [2][3] → 최대공약수는 6이야! 과자와 사탕을 공평하게 나눌 때 쓰여.',visualExplain:'diagramGcdBlocks',diagram:'diagramGCD',formal:'최대공약수 = 공통 소인수의 작은 지수의 곱',tip:'12=2²×3, 18=2×3² → 최대공약수 = 2¹×3¹ = 6'},
    {id:'c1_5',title:'최소공배수',simple:'12=[2][2][3], 18=[2][3][3]. 양쪽 블록을 합쳐서 빠진 것 없이 모아봐! [2][2][3][3] → 최소공배수는 36이야! 버스 시간표 맞출 때 쓰여.',visualExplain:'diagramLcmBlocks',diagram:'diagramLCM',formal:'최소공배수 = 모든 소인수의 큰 지수의 곱',tip:'12=2²×3, 18=2×3² → 최소공배수 = 2²×3² = 36'}
  ],
  workedExample:{title:'60을 소인수분해해보자!',steps:[
    {expr:'60 ÷ 2 = 30',note:'가장 작은 소수 2로 나누기'},
    {expr:'30 ÷ 2 = 15',note:'또 2로 나눌 수 있어!'},
    {expr:'15 ÷ 3 = 5',note:'2로 안 나눠지니 다음 소수 3으로'},
    {expr:'5는 소수!',note:'더 이상 나눌 수 없으니 멈춰'},
    {expr:'60 = 2² × 3 × 5',note:'나눈 소수들을 모아 거듭제곱으로 정리!'}
  ]},
  workedExamples:[
    {title:'12를 소인수분해해보자!',number:12,badge:'기초',badgeClass:'badge-easy',steps:[
      {expr:'12 ÷ 2 = 6',note:'가장 작은 소수 2로 나누기'},
      {expr:'6 ÷ 2 = 3',note:'또 2로 나눌 수 있어!'},
      {expr:'3은 소수!',note:'더 이상 나눌 수 없으니 멈춰'},
      {expr:'12 = 2² × 3',note:'나눈 소수들을 모아 정리!'}
    ]},
    {title:'36을 소인수분해해보자!',number:36,badge:'표준',badgeClass:'badge-medium',steps:[
      {expr:'36 ÷ 2 = 18',note:'2로 나누기'},
      {expr:'18 ÷ 2 = 9',note:'또 2로!'},
      {expr:'9 ÷ 3 = 3',note:'이제 3으로 나눠봐'},
      {expr:'3은 소수!',note:'멈춰!'},
      {expr:'36 = 2² × 3²',note:'2가 2번, 3이 2번!'}
    ]},
    {title:'60을 소인수분해해보자!',number:60,badge:'표준',badgeClass:'badge-medium',steps:[
      {expr:'60 ÷ 2 = 30',note:'가장 작은 소수 2로 나누기'},
      {expr:'30 ÷ 2 = 15',note:'또 2로 나눌 수 있어!'},
      {expr:'15 ÷ 3 = 5',note:'2로 안 나눠지니 다음 소수 3으로'},
      {expr:'5는 소수!',note:'더 이상 나눌 수 없으니 멈춰'},
      {expr:'60 = 2² × 3 × 5',note:'나눈 소수들을 모아 거듭제곱으로 정리!'}
    ]},
    {title:'360을 소인수분해해보자!',number:360,badge:'도전!',badgeClass:'badge-hard',steps:[
      {expr:'360 ÷ 2 = 180',note:'2로 나누기'},
      {expr:'180 ÷ 2 = 90',note:'계속 2로!'},
      {expr:'90 ÷ 2 = 45',note:'아직 짝수!'},
      {expr:'45 ÷ 3 = 15',note:'이제 3으로'},
      {expr:'15 ÷ 3 = 5',note:'또 3으로!'},
      {expr:'5는 소수!',note:'멈춰!'},
      {expr:'360 = 2³ × 3² × 5',note:'2가 3번, 3이 2번, 5가 1번!'}
    ]}
  ],
  formulas:[
    {name:'소수',eq:'약수가 1과 자기 자신뿐',desc:'2, 3, 5, 7, 11, 13 … (1은 소수 아님!)'},
    {name:'거듭제곱',eq:'a × a × a = a³',desc:'같은 수를 여러 번 곱할 때 지수로 간단히'},
    {name:'소인수분해',eq:'N = p₁ᵃ × p₂ᵇ × …',desc:'소수들만의 곱으로 나타내기'},
    {name:'약수의 개수',eq:'(a+1)(b+1)…',desc:'p₁ᵃ × p₂ᵇ일 때 약수의 개수'},
    {name:'최대공약수',eq:'공통 소인수의 작은 지수',desc:'두 수의 공통인 소인수만, 작은 지수로'},
    {name:'최소공배수',eq:'모든 소인수의 큰 지수',desc:'모든 소인수를 큰 지수로 곱하기'},
  ],
  mistakes:[
    '1을 소수로 착각 → "소수는 약수가 정확히 2개"로 기억',
    '소인수분해 시 합성수가 남아있는데 멈추는 경우',
    '2⁴ × 3의 약수 개수: (4+1)(1+1)=10 ← 올바름',
    '최대공약수와 최소공배수 혼동 → 최대공약수는 작은 지수, 최소공배수는 큰 지수!'
  ],
  realLifeExamples:[
    {title:'과자 나눠주기 (최대공약수)',
      scenario:'과자 12개와 사탕 18개를 남김없이 최대한 많은 친구에게 똑같이 나눠주려면?',
      visual:'diagramCookieSharing',
      solution:'최대공약수 = 6 → 6명에게! 각자 과자 2개, 사탕 3개!'},
    {title:'버스 시간표 (최소공배수)',
      scenario:'6분마다 오는 빨간 버스와 9분마다 오는 파란 버스가 동시에 출발! 다음에 같이 출발하는 건 몇 분 후?',
      visual:'diagramBusSchedule',
      solution:'최소공배수 = 18분 후에 다시 같이 출발!'}
  ],
  demoInserts: [
    { afterSection: 'introCards', demoIds: ['number-explore-container'] },
    { afterConcept: 0, demoIds: ['sieve-container'] },
    { afterConcept: 1, demoIds: ['ladder-container', 'factor-game-container', 'factor-tree-container'] },
    { afterConcept: 4, demoIds: ['gcd-lcm-container'] },
  ],
  workedExampleAfterConcept: 1,
  sections: [
    { id: 'intro',     title: '도입',       icon: '💡' },
    { id: 'prime',     title: '소수',       icon: '⭐', fromConcept: 0, toConcept: 0 },
    { id: 'factorize', title: '소인수분해', icon: '🌳', fromConcept: 1, toConcept: 2 },
    { id: 'apply',     title: '응용',       icon: '🔗', fromConcept: 3, toConcept: 4 },
    { id: 'practice',  title: '정리·연습',  icon: '✏️' },
  ],
};
