// ══════════════════════════════════════════════════════════════
// unit1-data.js — 1단원: 소인수분해 (몰입형 인터랙티브 버전)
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

// ── PROBLEMS (10개) ──
PROBLEMS[1] = [
  // ── 기초 (easy) ──
  {id:'u1p1',level:'easy',q:'다음 중 소수는?',choices:['1','4','7','9'],ans:2,
    hint:{concept:'소수란 약수가 딱 2개인 수야. 1과 자기 자신으로만 나눠져!',approach:'각 보기 숫자의 약수를 하나씩 세어봐. 2개인 놈이 정답!',tip:'1은 약수가 1개뿐이라 소수가 아니야 — 가장 흔한 함정!'},
    explain:{conceptReview:'소수 = 1보다 크고, 약수가 정확히 2개(1과 자신)인 수. 2, 3, 5, 7, 11…',steps:[{expr:'1의 약수: {1} → 1개',note:'약수가 2개가 아니므로 소수 아님!'},{expr:'4의 약수: {1, 2, 4} → 3개',note:'2로 나눠지니까 합성수'},{expr:'7의 약수: {1, 7} → 2개',note:'딱 2개! 소수 맞아!'},{expr:'9의 약수: {1, 3, 9} → 3개',note:'3으로 나눠지니까 합성수'}],diagram:'diagramProbU1P1',wrongAnalysis:'"1도 소수 아닐까?" → 소수는 반드시 약수가 2개여야 해. 1은 1개뿐!',takeaway:'소수 = 약수 딱 2개!'}},
  {id:'u1p2',level:'easy',q:'48을 소인수분해한 결과는?',choices:['2² × 3 × 4','2⁴ × 3','2³ × 6','4 × 12'],ans:1,
    hint:{concept:'소인수분해는 가장 작은 소수(2)부터 나눠가는 거야!',approach:'48을 2로 계속 나눠봐. 안 나눠지면 3으로 넘어가!',tip:'답에 4나 6 같은 합성수가 있으면 그건 아직 완전히 안 쪼갠 거야!'},
    explain:{conceptReview:'소인수분해 = 소수의 곱으로만 나타내기. 합성수(4, 6, 8…)는 남으면 안 돼!',steps:[{expr:'48 ÷ 2 = 24',note:'2로 나눠진다!'},{expr:'24 ÷ 2 = 12',note:'계속 2로!'},{expr:'12 ÷ 2 = 6',note:'아직 짝수!'},{expr:'6 ÷ 2 = 3',note:'이제 3은 소수 → 끝!'},{expr:'48 = 2⁴ × 3',note:'2가 4번, 3이 1번 = 정답!'}],diagram:'diagramProbU1P2',wrongAnalysis:'2²×3×4에서 4=2²를 더 쪼개야 해! 답에 소수 아닌 수가 있으면 오답',takeaway:'소인수분해 결과엔 소수만 남아야 해!'}},
  {id:'u1p3',level:'easy',q:'2³은 얼마인가?',choices:['6','8','9','12'],ans:1,
    hint:{concept:'거듭제곱은 같은 수를 여러 번 곱하는 거야!',approach:'2³ = 2 × 2 × 2를 계산해봐.',tip:'지수 3은 "2를 3번 곱한다"는 뜻이야!'},
    explain:{conceptReview:'aⁿ은 a를 n번 곱한다는 뜻. 2³ = 2 × 2 × 2',steps:[{expr:'2¹ = 2',note:'2를 1번'},{expr:'2² = 2 × 2 = 4',note:'2를 2번'},{expr:'2³ = 2 × 2 × 2 = 8',note:'2를 3번 = 8!'}],wrongAnalysis:'2³ = 2×3 = 6으로 계산하면 안 돼! 곱셈이 아니라 거듭제곱이야.',takeaway:'aⁿ = a를 n번 곱하기!'}},

  // ── 표준 (medium) ──
  {id:'u1p4',level:'medium',q:'2³ × 3² 의 약수의 개수는?',choices:['6개','8개','10개','12개'],ans:3,
    hint:{concept:'약수의 개수 = 각 소인수 지수에 1을 더해서 곱하기!',approach:'2³×3²에서 지수는 3과 2. 여기에 각각 1을 더하면?',tip:'지수를 곱하는 게 아니라, (지수+1)을 곱하는 거야!'},
    explain:{conceptReview:'왜 (지수+1)을 곱할까? 2³의 약수에는 2⁰, 2¹, 2², 2³이 가능 → 0~3까지 4가지 선택지! 3²도 3⁰, 3¹, 3² → 3가지. 조합하면 4×3=12!',steps:[{expr:'2³에서 지수 = 3',note:'선택지: 2⁰, 2¹, 2², 2³ → (3+1)=4가지'},{expr:'3²에서 지수 = 2',note:'선택지: 3⁰, 3¹, 3² → (2+1)=3가지'},{expr:'약수의 개수 = 4 × 3 = 12개',note:'각 선택지를 조합하면 12개!'}],diagram:'diagramProbU1P3',wrongAnalysis:'지수끼리 곱하면 3×2=6 ← 이건 틀려! 반드시 +1 먼저!',takeaway:'(지수+1)의 곱 = 약수 개수'}},
  {id:'u1p5',level:'medium',q:'180을 소인수분해한 결과는?',choices:['2² × 3² × 5','2 × 3 × 30','2² × 45','12 × 15'],ans:0,
    hint:{concept:'180을 가장 작은 소수 2부터 나눠봐!',approach:'180 ÷ 2 = 90, 90 ÷ 2 = 45, 45 ÷ 3 = 15, 15 ÷ 3 = 5',tip:'소인수분해 결과에 합성수(30, 45, 12, 15)가 있으면 틀린 답이야!'},
    explain:{conceptReview:'소인수분해는 소수만의 곱. 합성수가 남으면 더 쪼개야 해!',steps:[{expr:'180 ÷ 2 = 90',note:'2로 나눈다'},{expr:'90 ÷ 2 = 45',note:'또 2로!'},{expr:'45 ÷ 3 = 15',note:'이제 3으로'},{expr:'15 ÷ 3 = 5',note:'또 3으로!'},{expr:'5는 소수!',note:'끝!'},{expr:'180 = 2² × 3² × 5',note:'정답!'}],diagram:'diagramProbU1P5',wrongAnalysis:'2×3×30에서 30은 합성수! 30 = 2×3×5로 더 쪼개야 해.',takeaway:'소인수분해는 소수만 남을 때까지!'}},
  {id:'u1p6',level:'medium',q:'30 이하의 소수는 몇 개인가?',choices:['8개','10개','12개','15개'],ans:1,
    hint:{concept:'소수 = 약수가 정확히 2개인 수. 1은 소수 아님!',approach:'2, 3, 5, 7, … 하나씩 찾아보거나, 에라토스테네스의 체를 써봐!',tip:'30 이하 소수: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29'},
    explain:{conceptReview:'에라토스테네스의 체: 2의 배수 제거 → 3의 배수 제거 → 5의 배수 제거 → 남은 수 = 소수',steps:[{expr:'2, 3, 5, 7, 11',note:'처음 5개'},{expr:'13, 17, 19, 23, 29',note:'나머지 5개'},{expr:'총 10개!',note:'30 이하 소수는 10개'}],wrongAnalysis:'1을 소수로 세면 11개가 되어 오답! 1은 소수가 아니야.',takeaway:'30 이하 소수: 2,3,5,7,11,13,17,19,23,29 = 10개'}},

  // ── 응용 (hard) ──
  {id:'u1p7',level:'hard',q:'A = 2² × 3 × 7, B = 2 × 3² × 5 의 최대공약수는?',choices:['2 × 3 = 6','2 × 3 × 7','2² × 3','2 × 3 × 5'],ans:0,
    hint:{concept:'최대공약수 = 공통 소인수를 찾아서 지수가 작은 쪽을 선택!',approach:'A와 B를 나란히 놓고 공통으로 있는 소인수(2와 3)를 찾아봐',tip:'5와 7은 한쪽에만 있으니 최대공약수에 포함 안 돼!'},
    explain:{conceptReview:'최대공약수 구하기: ① 각각 소인수분해 ② 공통 소인수만 골라 ③ 작은 지수를 선택해서 곱하기',steps:[{expr:'A = 2² × 3¹ × 7¹',note:'A의 소인수: 2, 3, 7'},{expr:'B = 2¹ × 3² × 5¹',note:'B의 소인수: 2, 3, 5'},{expr:'공통 소인수: 2와 3',note:'7과 5는 한쪽에만 → 제외!'},{expr:'2: 작은 지수 = 1, 3: 작은 지수 = 1',note:'작은 지수를 선택!'},{expr:'최대공약수 = 2¹ × 3¹ = 6',note:'정답!'}],wrongAnalysis:'2²×3을 고르면? 2의 지수를 2로 했는데, B는 2¹이므로 작은 쪽 1을 골라야 해!',takeaway:'최대공약수 = 공통 소인수의 작은 지수끼리 곱하기'}},
  {id:'u1p8',level:'hard',q:'12와 18의 최소공배수는?',choices:['6','36','72','216'],ans:1,
    hint:{concept:'최소공배수 = 모든 소인수를 큰 지수로 곱하기!',approach:'12 = 2² × 3, 18 = 2 × 3²를 먼저 소인수분해해.',tip:'최소공배수는 최대공약수와 반대! 큰 지수를 골라.'},
    explain:{conceptReview:'최소공배수 구하기: ① 각각 소인수분해 ② 모든 소인수를 모아 ③ 큰 지수를 선택해서 곱하기',steps:[{expr:'12 = 2² × 3¹',note:'12의 소인수분해'},{expr:'18 = 2¹ × 3²',note:'18의 소인수분해'},{expr:'2: 큰 지수 = 2',note:'큰 지수 선택!'},{expr:'3: 큰 지수 = 2',note:'큰 지수 선택!'},{expr:'최소공배수 = 2² × 3² = 4 × 9 = 36',note:'정답!'}],wrongAnalysis:'6은 최대공약수야! 최소공배수는 큰 지수로 곱해야 해.',takeaway:'최소공배수 = 모든 소인수의 큰 지수끼리 곱하기'}},
  {id:'u1p9',level:'hard',q:'두 자연수 A, B에 대해 최대공약수 × 최소공배수 = ?',choices:['A + B','A × B','A² + B²','(A+B)²'],ans:1,
    hint:{concept:'최대공약수와 최소공배수의 관계를 생각해봐!',approach:'예시: A=12, B=18일 때 최대공약수=6, 최소공배수=36. 6×36=216, 12×18=216!',tip:'공통 인수를 한 번은 작은 지수, 한 번은 큰 지수로 뽑으면 결국 모두 한 번씩!'},
    explain:{conceptReview:'최대공약수 × 최소공배수 = A × B는 소인수분해의 핵심 성질!',steps:[{expr:'A = 12 = 2² × 3',note:'예시'},{expr:'B = 18 = 2 × 3²',note:'예시'},{expr:'최대공약수 = 2¹ × 3¹ = 6',note:'작은 지수'},{expr:'최소공배수 = 2² × 3² = 36',note:'큰 지수'},{expr:'최대공약수 × 최소공배수 = 6 × 36 = 216',note:'계산!'},{expr:'A × B = 12 × 18 = 216',note:'같다!'}],wrongAnalysis:'각 소인수의 작은 지수 + 큰 지수 = 두 지수의 합이므로, 최대공약수 × 최소공배수 = A × B',takeaway:'최대공약수 × 최소공배수 = A × B'}},
  {id:'u1p10',level:'hard',q:'12의 모든 약수의 합은?',choices:['24','28','36','42'],ans:1,
    hint:{concept:'12의 약수를 모두 구한 뒤 더해봐!',approach:'12 = 2² × 3이니까 약수: 1, 2, 3, 4, 6, 12',tip:'공식: (2⁰+2¹+2²)(3⁰+3¹) = (1+2+4)(1+3) = 7×4 = 28'},
    explain:{conceptReview:'약수의 합 공식: N = pᵃ × qᵇ일 때, (1+p+…+pᵃ)(1+q+…+qᵇ)',steps:[{expr:'12 = 2² × 3¹',note:'소인수분해'},{expr:'2의 부분: 2⁰+2¹+2² = 1+2+4 = 7',note:'2의 0승부터 2승까지'},{expr:'3의 부분: 3⁰+3¹ = 1+3 = 4',note:'3의 0승부터 1승까지'},{expr:'약수의 합 = 7 × 4 = 28',note:'두 부분을 곱한다!'},{expr:'검증: 1+2+3+4+6+12 = 28 ✓',note:'일일이 더해도 같다!'}],wrongAnalysis:'약수를 빠뜨리기 쉬워! 공식을 쓰면 빠뜨릴 일 없어.',takeaway:'약수의 합 = (1+p+…+pᵃ)(1+q+…+qᵇ)'}},
];

// ══════════════════════════════════════════════════════════════
// 개념 다이어그램
// ══════════════════════════════════════════════════════════════

function diagramPrimeGrid(unitColor) {
  const c = _svgColors();
  const nums = [1,2,3,4,5,6,7,8,9,10,11,12];
  const primes = new Set([2,3,5,7,11]);
  let cells = '';
  nums.forEach((n,i) => {
    const col = i % 6, row = Math.floor(i / 6);
    const x = 20 + col * 75, y = 12 + row * 52;
    const isPrime = primes.has(n);
    cells += `<rect x="${x}" y="${y}" width="65" height="42" rx="8" fill="${isPrime ? (c.blue+'22') : c.light}" stroke="${isPrime ? c.blue : c.border}" stroke-width="${isPrime?2:1}"/>`;
    cells += `<text x="${x+32}" y="${y+26}" text-anchor="middle" font-size="15" font-weight="${isPrime?'700':'400'}" fill="${isPrime ? c.blue : c.muted}" font-family="Noto Sans KR,sans-serif">${n}</text>`;
    if (isPrime) cells += `<text x="${x+56}" y="${y+14}" font-size="9" fill="${c.green}" font-weight="700" font-family="Noto Sans KR,sans-serif">P</text>`;
  });
  return `<svg viewBox="0 0 470 120" width="100%" xmlns="http://www.w3.org/2000/svg">${cells}
    <text x="235" y="114" text-anchor="middle" font-size="11" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">P = 소수 (약수가 딱 2개)</text></svg>`;
}

function diagramDivLadder(unitColor) {
  const c = _svgColors();
  const steps = [{d:2,q:30},{d:2,q:15},{d:3,q:5},{d:5,q:1}];
  let rows = '', y = 10;
  rows += `<text x="140" y="${y+16}" text-anchor="middle" font-size="16" font-weight="700" fill="${c.text}" font-family="Noto Sans KR,sans-serif">60</text>`;
  y += 28;
  steps.forEach((s,i) => {
    rows += `<text x="40" y="${y+16}" text-anchor="middle" font-size="14" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">${s.d}</text>`;
    rows += `<line x1="70" y1="${y-2}" x2="210" y2="${y-2}" stroke="${c.border}" stroke-width="2"/>`;
    rows += `<text x="140" y="${y+16}" text-anchor="middle" font-size="14" font-weight="600" fill="${c.text}" font-family="Noto Sans KR,sans-serif">${s.q === 1 ? '(끝)' : (i===0?30:s.q)}</text>`;
    y += 32;
  });
  rows += `<text x="300" y="70" text-anchor="start" font-size="13" font-weight="700" fill="${c.green}" font-family="Noto Sans KR,sans-serif">60 = 2² × 3 × 5</text>`;
  rows += `<text x="300" y="92" text-anchor="start" font-size="11" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">왼쪽의 소수들을 모아서 정리!</text>`;
  return `<svg viewBox="0 0 460 150" width="100%" xmlns="http://www.w3.org/2000/svg">${rows}</svg>`;
}

function diagramDivisorGrid(unitColor) {
  const c = _svgColors();
  let html = '';
  const header = ['','3⁰=1','3¹=3'];
  const rows = [['2⁰=1','1','3'],['2¹=2','2','6'],['2²=4','4','12']];
  let y = 5;
  header.forEach((h,i) => {
    const x = 80 + i * 110;
    html += `<text x="${x}" y="${y+16}" text-anchor="middle" font-size="12" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">${h}</text>`;
  });
  y += 28;
  rows.forEach((row,ri) => {
    row.forEach((cell,ci) => {
      const x = 25 + ci * 110;
      if (ci === 0) {
        html += `<text x="${x+55}" y="${y+18}" text-anchor="middle" font-size="12" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">${cell}</text>`;
      } else {
        html += `<rect x="${x+20}" y="${y}" width="80" height="28" rx="6" fill="${c.light}" stroke="${c.border}" stroke-width="1"/>`;
        html += `<text x="${x+60}" y="${y+19}" text-anchor="middle" font-size="14" font-weight="700" fill="${c.text}" font-family="Noto Sans KR,sans-serif">${cell}</text>`;
      }
    });
    y += 34;
  });
  html += `<text x="195" y="${y+10}" text-anchor="middle" font-size="11" fill="${c.green}" font-weight="600" font-family="Noto Sans KR,sans-serif">12 = 2² × 3 → 약수 (2+1)(1+1) = 6개</text>`;
  return `<svg viewBox="0 0 390 ${y+20}" width="100%" xmlns="http://www.w3.org/2000/svg">${html}</svg>`;
}

function diagramGCD(unitColor) {
  const c = _svgColors();
  // 12 = 2² × 3, 18 = 2 × 3² → GCD = 2 × 3 = 6
  const data = [
    {p:'2', a:2, b:1, min:1},
    {p:'3', a:1, b:2, min:1}
  ];
  let html = '';
  const hdr = ['소인수','A=12','B=18','작은 지수=최대공약수'];
  hdr.forEach((h,i) => {
    const x = 20 + i * 110;
    html += `<rect x="${x}" y="5" width="100" height="28" rx="6" fill="${i===3?c.green+'22':c.blue+'22'}"/>`;
    html += `<text x="${x+50}" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="${i===3?c.green:c.blue}" font-family="Noto Sans KR,sans-serif">${h}</text>`;
  });
  data.forEach((d,ri) => {
    const y = 40 + ri * 34;
    const vals = [d.p, d.a+'', d.b+'', d.min+''];
    vals.forEach((v,ci) => {
      const x = 20 + ci * 110;
      const isMin = ci === 3;
      html += `<rect x="${x}" y="${y}" width="100" height="28" rx="6" fill="${isMin?c.green+'11':c.light}" stroke="${isMin?c.green:c.border}" stroke-width="${isMin?2:1}"/>`;
      html += `<text x="${x+50}" y="${y+19}" text-anchor="middle" font-size="13" font-weight="${isMin?'700':'600'}" fill="${isMin?c.green:c.text}" font-family="Noto Sans KR,sans-serif">${v}</text>`;
    });
  });
  html += `<text x="230" y="125" text-anchor="middle" font-size="12" font-weight="700" fill="${c.green}" font-family="Noto Sans KR,sans-serif">최대공약수(12,18) = 2¹ × 3¹ = 6</text>`;
  return `<svg viewBox="0 0 460 140" width="100%" xmlns="http://www.w3.org/2000/svg">${html}</svg>`;
}

function diagramLCM(unitColor) {
  const c = _svgColors();
  const data = [
    {p:'2', a:2, b:1, max:2},
    {p:'3', a:1, b:2, max:2}
  ];
  let html = '';
  const hdr = ['소인수','A=12','B=18','큰 지수=최소공배수'];
  hdr.forEach((h,i) => {
    const x = 20 + i * 110;
    html += `<rect x="${x}" y="5" width="100" height="28" rx="6" fill="${i===3?c.blue+'22':c.blue+'22'}"/>`;
    html += `<text x="${x+50}" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">${h}</text>`;
  });
  data.forEach((d,ri) => {
    const y = 40 + ri * 34;
    const vals = [d.p, d.a+'', d.b+'', d.max+''];
    vals.forEach((v,ci) => {
      const x = 20 + ci * 110;
      const isMax = ci === 3;
      html += `<rect x="${x}" y="${y}" width="100" height="28" rx="6" fill="${isMax?c.blue+'11':c.light}" stroke="${isMax?c.blue:c.border}" stroke-width="${isMax?2:1}"/>`;
      html += `<text x="${x+50}" y="${y+19}" text-anchor="middle" font-size="13" font-weight="${isMax?'700':'600'}" fill="${isMax?c.blue:c.text}" font-family="Noto Sans KR,sans-serif">${v}</text>`;
    });
  });
  html += `<text x="230" y="125" text-anchor="middle" font-size="12" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">최소공배수(12,18) = 2² × 3² = 36</text>`;
  return `<svg viewBox="0 0 460 140" width="100%" xmlns="http://www.w3.org/2000/svg">${html}</svg>`;
}

// ── 문제 다이어그램 ──
function diagramProbU1P1() {
  const c = _svgColors();
  const nums = [1,2,3,4,5,6,7,8,9];
  const divCounts = [1,2,2,3,2,4,2,4,3];
  const primes = [2,3,5,7];
  let cells = '';
  nums.forEach((n,i) => {
    const x = (i%3)*100+30, y = Math.floor(i/3)*56+30;
    const isPrime = primes.includes(n);
    cells += `<rect x="${x}" y="${y}" width="80" height="40" rx="8" fill="${isPrime?c.blue+'22':c.surface}" stroke="${isPrime?c.blue:c.border}" stroke-width="${isPrime?2.5:1}"/>`;
    cells += `<text x="${x+20}" y="${y+26}" font-size="15" font-weight="700" fill="${isPrime?c.blue:c.text}" font-family="Noto Sans KR,sans-serif">${n}</text>`;
    cells += `<text x="${x+50}" y="${y+26}" font-size="10" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">약수${divCounts[i]}개</text>`;
  });
  return `<svg viewBox="0 0 340 210" xmlns="http://www.w3.org/2000/svg">
    <text x="170" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">1~9 약수 개수 (소수=약수 2개, 강조 표시)</text>
    ${cells}
    <text x="170" y="205" text-anchor="middle" font-size="10" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">약수가 딱 2개인 수 = 소수!</text>
  </svg>`;
}

function diagramProbU1P2() {
  const c = _svgColors();
  const steps = [{val:48,div:2},{val:24,div:2},{val:12,div:2},{val:6,div:2},{val:3,div:''}];
  let rects = '';
  steps.forEach((s,i) => {
    const y = i*42+30;
    rects += `<rect x="100" y="${y}" width="60" height="30" rx="6" fill="${s.div?c.surface:c.blue+'22'}" stroke="${s.div?c.border:c.blue}" stroke-width="${s.div?1:2}"/>`;
    rects += `<text x="130" y="${y+20}" text-anchor="middle" font-size="14" font-weight="700" fill="${s.div?c.text:c.blue}" font-family="Noto Sans KR,sans-serif">${s.val}</text>`;
    if (s.div) {
      rects += `<text x="80" y="${y+20}" text-anchor="middle" font-size="12" font-weight="700" fill="${c.red}" font-family="Noto Sans KR,sans-serif">÷${s.div}</text>`;
      rects += `<line x1="130" y1="${y+30}" x2="130" y2="${y+42}" stroke="${c.muted}" stroke-width="1.5"/>`;
      rects += `<polygon points="126,${y+40} 134,${y+40} 130,${y+44}" fill="${c.muted}"/>`;
    }
  });
  return `<svg viewBox="0 0 260 260" xmlns="http://www.w3.org/2000/svg">
    <text x="130" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">48 나눗셈 사다리</text>
    ${rects}
    <text x="130" y="250" text-anchor="middle" font-size="11" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">결과: 2⁴ × 3</text>
  </svg>`;
}

function diagramProbU1P3() {
  const c = _svgColors();
  let cells = '';
  const pows2 = ['2⁰','2¹','2²','2³'];
  const pows3 = ['3⁰','3¹','3²'];
  cells += `<rect x="0" y="0" width="60" height="32" rx="4" fill="${c.blue}22"/>`;
  cells += `<text x="30" y="21" text-anchor="middle" font-size="10" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">×</text>`;
  pows2.forEach((p,i) => {
    cells += `<rect x="${(i+1)*60}" y="0" width="60" height="32" rx="4" fill="${c.blue}22"/>`;
    cells += `<text x="${(i+1)*60+30}" y="21" text-anchor="middle" font-size="11" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">${p}</text>`;
  });
  const vals = [[1,2,4,8],[3,6,12,24],[9,18,36,72]];
  pows3.forEach((p,ri) => {
    const y = (ri+1)*32;
    cells += `<rect x="0" y="${y}" width="60" height="32" rx="4" fill="${c.blue}22"/>`;
    cells += `<text x="30" y="${y+21}" text-anchor="middle" font-size="11" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">${p}</text>`;
    vals[ri].forEach((v,ci) => {
      const isDiv = v <= 72 && 72 % v === 0;
      cells += `<rect x="${(ci+1)*60}" y="${y}" width="60" height="32" rx="4" fill="${isDiv?c.green+'22':c.surface}" stroke="${c.border}" stroke-width="0.5"/>`;
      cells += `<text x="${(ci+1)*60+30}" y="${y+21}" text-anchor="middle" font-size="12" font-weight="${isDiv?'700':'400'}" fill="${isDiv?c.green:c.muted}" font-family="Noto Sans KR,sans-serif">${v}</text>`;
    });
  });
  return `<svg viewBox="0 0 300 148" xmlns="http://www.w3.org/2000/svg">
    <text x="150" y="-5" text-anchor="middle" font-size="10" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">2³×3² = 72의 약수 격자 (4×3=12개)</text>
    <g transform="translate(0,12)">${cells}</g>
  </svg>`;
}

function diagramProbU1P5() {
  const c = _svgColors();
  const steps = [{val:180,div:2},{val:90,div:2},{val:45,div:3},{val:15,div:3},{val:5,div:''}];
  let rects = '';
  steps.forEach((s,i) => {
    const y = i*42+30;
    rects += `<rect x="100" y="${y}" width="60" height="30" rx="6" fill="${s.div?c.surface:c.blue+'22'}" stroke="${s.div?c.border:c.blue}" stroke-width="${s.div?1:2}"/>`;
    rects += `<text x="130" y="${y+20}" text-anchor="middle" font-size="14" font-weight="700" fill="${s.div?c.text:c.blue}" font-family="Noto Sans KR,sans-serif">${s.val}</text>`;
    if (s.div) {
      rects += `<text x="80" y="${y+20}" text-anchor="middle" font-size="12" font-weight="700" fill="${c.red}" font-family="Noto Sans KR,sans-serif">÷${s.div}</text>`;
      rects += `<line x1="130" y1="${y+30}" x2="130" y2="${y+42}" stroke="${c.muted}" stroke-width="1.5"/>`;
      rects += `<polygon points="126,${y+40} 134,${y+40} 130,${y+44}" fill="${c.muted}"/>`;
    }
  });
  return `<svg viewBox="0 0 260 260" xmlns="http://www.w3.org/2000/svg">
    <text x="130" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">180 나눗셈 사다리</text>
    ${rects}
    <text x="130" y="250" text-anchor="middle" font-size="11" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">결과: 2² × 3² × 5</text>
  </svg>`;
}

// ══════════════════════════════════════════════════════════════
// 시각적 설명 다이어그램 (12개)
// ══════════════════════════════════════════════════════════════

// 1. 훅 배너: 12블록 → 1×12, 2×6, 3×4 직사각형 (색 구분, 블록 스타일)
function diagramHookRectangles() {
  const c = _svgColors();
  let svg = '';
  const bs = 18, gap = 2, stride = bs + gap;
  const colors = [c.blue, c.green, c.accent];
  const configs = [
    {r:1, cols:12, label:'1×12'},
    {r:2, cols:6,  label:'2×6'},
    {r:3, cols:4,  label:'3×4'},
  ];
  const labelW = 52, ox = labelW + 6;
  let y = 4;

  configs.forEach((cfg, idx) => {
    const h = cfg.r * stride - gap;
    const w = cfg.cols * stride - gap;
    const midY = y + h / 2 + 5;
    const col = colors[idx];
    // label
    svg += `<text x="${labelW}" y="${midY}" text-anchor="end" font-size="13" font-weight="700" fill="${col}" font-family="Noto Sans KR,sans-serif">${cfg.label}</text>`;
    // subtle background
    svg += `<rect x="${ox - 3}" y="${y - 3}" width="${w + 6}" height="${h + 6}" rx="6" fill="${col}" opacity=".08"/>`;
    // filled blocks
    for (let row = 0; row < cfg.r; row++) {
      for (let ci = 0; ci < cfg.cols; ci++) {
        svg += `<rect x="${ox + ci * stride}" y="${y + row * stride}" width="${bs}" height="${bs}" rx="3" fill="${col}" opacity=".65"/>`;
      }
    }
    y += h + 14;
  });

  // bottom text
  const centerX = ox + (12 * stride) / 2;
  svg += `<text x="${centerX}" y="${y + 2}" text-anchor="middle" font-size="11" fill="${c.accent}" font-weight="700" font-family="Noto Sans KR,sans-serif">뒤집으면 3가지 더 → 총 6가지 모양!</text>`;
  svg += `<text x="${centerX}" y="${y + 18}" text-anchor="middle" font-size="10" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">같은 12개 블록인데, 비밀이 뭘까?</text>`;
  const svgW = ox + 12 * stride + 4;
  return `<svg viewBox="0 0 ${svgW} ${y + 26}" width="100%" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
}

// 2. 왜 배울까: "12" 큰 원 → 화살표 → [2][2][3] 작은 원들
function diagramWhyAtom() {
  const c = _svgColors();
  let svg = '';
  // Big "12" circle
  svg += `<circle cx="60" cy="50" r="35" fill="${c.blue}22" stroke="${c.blue}" stroke-width="2"/>`;
  svg += `<text x="60" y="56" text-anchor="middle" font-size="20" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">12</text>`;
  // Arrow
  svg += `<line x1="100" y1="50" x2="150" y2="50" stroke="${c.muted}" stroke-width="2" marker-end="url(#arrowWhy)"/>`;
  svg += `<defs><marker id="arrowWhy" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="${c.muted}"/></marker></defs>`;
  // Small circles [2][2][3]
  const primes = [{v:'2',x:190,col:c.red},{v:'2',x:240,col:c.red},{v:'3',x:290,col:c.green}];
  primes.forEach(p => {
    svg += `<circle cx="${p.x}" cy="50" r="22" fill="${p.col}22" stroke="${p.col}" stroke-width="2"/>`;
    svg += `<text x="${p.x}" y="56" text-anchor="middle" font-size="16" font-weight="700" fill="${p.col}" font-family="Noto Sans KR,sans-serif">${p.v}</text>`;
  });
  svg += `<text x="240" y="88" text-anchor="middle" font-size="10" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">더 이상 쪼갤 수 없는 "소수 원자"!</text>`;
  return `<svg viewBox="0 0 360 100" width="100%" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
}

// 3. 쉽게 이해하기: 12=[2][2][3] 블록, 60=[2][2][3][5] 블록
function diagramAnalogyBlocks() {
  const c = _svgColors();
  let svg = '';
  function drawBlocks(label, primes, y) {
    svg += `<text x="10" y="${y+20}" font-size="14" font-weight="700" fill="${c.text}" font-family="Noto Sans KR,sans-serif">${label} =</text>`;
    primes.forEach((p, i) => {
      const x = 75 + i * 52;
      const col = p === 2 ? c.red : p === 3 ? c.green : p === 5 ? c.purple : c.blue;
      svg += `<rect x="${x}" y="${y+2}" width="42" height="28" rx="6" fill="${col}22" stroke="${col}" stroke-width="2"/>`;
      svg += `<text x="${x+21}" y="${y+21}" text-anchor="middle" font-size="14" font-weight="700" fill="${col}" font-family="Noto Sans KR,sans-serif">${p}</text>`;
    });
  }
  drawBlocks('12', [2,2,3], 10);
  drawBlocks('60', [2,2,3,5], 55);
  return `<svg viewBox="0 0 400 100" width="100%" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
}

// 4. 스토리: 레고 조립/분해 과정 도해
function diagramStoryLego() {
  const c = _svgColors();
  let svg = '';
  // "12" assembled block
  svg += `<rect x="10" y="20" width="70" height="40" rx="8" fill="${c.blue}22" stroke="${c.blue}" stroke-width="2"/>`;
  svg += `<text x="45" y="46" text-anchor="middle" font-size="18" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">12</text>`;
  svg += `<text x="45" y="72" text-anchor="middle" font-size="9" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">조립된 작품</text>`;
  // Arrow "분해!"
  svg += `<text x="120" y="38" text-anchor="middle" font-size="10" font-weight="700" fill="${c.accent}" font-family="Noto Sans KR,sans-serif">분해!</text>`;
  svg += `<line x1="90" y1="42" x2="150" y2="42" stroke="${c.accent}" stroke-width="2" marker-end="url(#arrowLego)"/>`;
  svg += `<defs><marker id="arrowLego" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="${c.accent}"/></marker></defs>`;
  // Blocks [2][2][3]
  const blocks = [{v:'2',x:165},{v:'2',x:210},{v:'3',x:255}];
  blocks.forEach(b => {
    const col = b.v === '2' ? c.red : c.green;
    svg += `<rect x="${b.x}" y="25" width="36" height="30" rx="6" fill="${col}22" stroke="${col}" stroke-width="2"/>`;
    svg += `<text x="${b.x+18}" y="46" text-anchor="middle" font-size="14" font-weight="700" fill="${col}" font-family="Noto Sans KR,sans-serif">${b.v}</text>`;
  });
  svg += `<text x="210" y="72" text-anchor="middle" font-size="9" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">기본 블록(소수)</text>`;
  // = sign and result
  svg += `<text x="308" y="46" text-anchor="middle" font-size="12" font-weight="700" fill="${c.text}" font-family="Noto Sans KR,sans-serif">= 2²×3</text>`;
  return `<svg viewBox="0 0 400 85" width="100%" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
}

// 5. 스토리: 과자 60개 나누기 시각화
function diagramStoryCookies() {
  const c = _svgColors();
  let svg = '';
  svg += `<text x="200" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="${c.accent}" font-family="Noto Sans KR,sans-serif">60개 과자 → 여러 인원으로 나누기!</text>`;
  const divs = [{n:2,each:30},{n:3,each:20},{n:4,each:15},{n:5,each:12},{n:6,each:10}];
  divs.forEach((d, i) => {
    const x = 15 + i * 78;
    svg += `<rect x="${x}" y="30" width="68" height="50" rx="8" fill="${c.light}" stroke="${c.border}" stroke-width="1"/>`;
    svg += `<text x="${x+34}" y="50" text-anchor="middle" font-size="12" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">${d.n}명</text>`;
    svg += `<text x="${x+34}" y="68" text-anchor="middle" font-size="10" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">각 ${d.each}개</text>`;
  });
  svg += `<text x="200" y="100" text-anchor="middle" font-size="10" fill="${c.green}" font-weight="600" font-family="Noto Sans KR,sans-serif">60 = 2² × 3 × 5 → 약수가 12개나 되니까 나눌 방법이 많아!</text>`;
  return `<svg viewBox="0 0 400 110" width="100%" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
}

// 6. 소수 개념: 7(소수) vs 6(합성수) 직사각형 비교
function diagramPrimeRectangle() {
  const c = _svgColors();
  let svg = '';
  const dotR = 5, gap = 14;
  // 7: only 1×7
  svg += `<text x="100" y="15" text-anchor="middle" font-size="12" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">7 (소수) → 직사각형 1가지만!</text>`;
  for (let i = 0; i < 7; i++) {
    svg += `<circle cx="${20 + i*gap + dotR}" cy="35" r="${dotR}" fill="${c.blue}" opacity=".8"/>`;
  }
  svg += `<rect x="16" y="26" width="${7*gap + 2}" height="18" rx="4" fill="none" stroke="${c.blue}" stroke-width="1.5" stroke-dasharray="3"/>`;
  svg += `<text x="140" y="40" font-size="10" fill="${c.blue}" font-weight="600" font-family="Noto Sans KR,sans-serif">1×7뿐!</text>`;

  // 6: 1×6, 2×3
  svg += `<text x="290" y="15" text-anchor="middle" font-size="12" font-weight="700" fill="${c.accent}" font-family="Noto Sans KR,sans-serif">6 (합성수) → 직사각형 여러 가지!</text>`;
  // 1×6
  for (let i = 0; i < 6; i++) {
    svg += `<circle cx="${220 + i*gap + dotR}" cy="35" r="${dotR}" fill="${c.accent}" opacity=".8"/>`;
  }
  svg += `<rect x="216" y="26" width="${6*gap + 2}" height="18" rx="4" fill="none" stroke="${c.accent}" stroke-width="1.5" stroke-dasharray="3"/>`;
  svg += `<text x="320" y="40" font-size="9" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">1×6</text>`;
  // 2×3
  for (let r = 0; r < 2; r++) {
    for (let col = 0; col < 3; col++) {
      svg += `<circle cx="${220 + col*gap + dotR}" cy="${60 + r*gap + dotR}" r="${dotR}" fill="${c.accent}" opacity=".8"/>`;
    }
  }
  svg += `<rect x="216" y="56" width="${3*gap + 2}" height="${2*gap + 2}" rx="4" fill="none" stroke="${c.accent}" stroke-width="1.5" stroke-dasharray="3"/>`;
  svg += `<text x="290" y="75" font-size="9" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">2×3</text>`;

  return `<svg viewBox="0 0 400 100" width="100%" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
}

// 7. 소인수분해: 12점 → 2묶음→2묶음→3묶음 그룹핑
function diagramFactorizationDots() {
  const c = _svgColors();
  let svg = '';
  const dotR = 5;
  // Step 1: 12 dots in a row
  svg += `<text x="10" y="15" font-size="10" font-weight="700" fill="${c.text}" font-family="Noto Sans KR,sans-serif">12개:</text>`;
  for (let i = 0; i < 12; i++) {
    svg += `<circle cx="${60 + i*15 + dotR}" cy="12" r="${dotR}" fill="${c.blue}" opacity=".6"/>`;
  }
  // Step 2: ÷2 → two groups of 6
  svg += `<text x="10" y="42" font-size="10" font-weight="700" fill="${c.red}" font-family="Noto Sans KR,sans-serif">÷2:</text>`;
  for (let g = 0; g < 2; g++) {
    const ox = 60 + g * 110;
    svg += `<rect x="${ox-4}" y="30" width="94" height="18" rx="6" fill="${c.red}11" stroke="${c.red}" stroke-width="1" stroke-dasharray="3"/>`;
    for (let i = 0; i < 6; i++) {
      svg += `<circle cx="${ox + i*15 + dotR}" cy="39" r="${dotR}" fill="${c.red}" opacity=".7"/>`;
    }
  }
  // Step 3: ÷2 → four groups of 3
  svg += `<text x="10" y="72" font-size="10" font-weight="700" fill="${c.red}" font-family="Noto Sans KR,sans-serif">÷2:</text>`;
  for (let g = 0; g < 4; g++) {
    const ox = 60 + g * 60;
    svg += `<rect x="${ox-4}" y="60" width="49" height="18" rx="6" fill="${c.red}11" stroke="${c.red}" stroke-width="1" stroke-dasharray="3"/>`;
    for (let i = 0; i < 3; i++) {
      svg += `<circle cx="${ox + i*15 + dotR}" cy="69" r="${dotR}" fill="${c.red}" opacity=".7"/>`;
    }
  }
  // Step 4: ÷3 → result: each dot is a unit → 3 is prime
  svg += `<text x="10" y="102" font-size="10" font-weight="700" fill="${c.green}" font-family="Noto Sans KR,sans-serif">÷3:</text>`;
  svg += `<text x="60" y="102" font-size="11" font-weight="700" fill="${c.green}" font-family="Noto Sans KR,sans-serif">각 묶음이 3개씩 = 소수! 끝!</text>`;
  svg += `<text x="200" y="125" text-anchor="middle" font-size="12" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">12 = 2 × 2 × 3</text>`;
  return `<svg viewBox="0 0 400 135" width="100%" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
}

// 8. 약수 개수: 선택지 조합 트리 (3×2=6)
function diagramDivisorChoice() {
  const c = _svgColors();
  let svg = '';
  svg += `<text x="190" y="15" text-anchor="middle" font-size="11" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">12 = 2² × 3¹ → 약수 고르기 (뷔페!)</text>`;
  // Row 1: 2의 선택지
  svg += `<text x="10" y="50" font-size="10" font-weight="700" fill="${c.red}" font-family="Noto Sans KR,sans-serif">2를 몇 번?</text>`;
  const choices2 = ['2⁰=1','2¹=2','2²=4'];
  choices2.forEach((ch, i) => {
    const x = 90 + i * 80;
    svg += `<rect x="${x}" y="35" width="65" height="24" rx="6" fill="${c.red}15" stroke="${c.red}" stroke-width="1"/>`;
    svg += `<text x="${x+32}" y="52" text-anchor="middle" font-size="10" font-weight="600" fill="${c.red}" font-family="Noto Sans KR,sans-serif">${ch}</text>`;
  });
  // Row 2: 3의 선택지
  svg += `<text x="10" y="86" font-size="10" font-weight="700" fill="${c.green}" font-family="Noto Sans KR,sans-serif">3을 몇 번?</text>`;
  const choices3 = ['3⁰=1','3¹=3'];
  choices3.forEach((ch, i) => {
    const x = 90 + i * 80;
    svg += `<rect x="${x}" y="72" width="65" height="24" rx="6" fill="${c.green}15" stroke="${c.green}" stroke-width="1"/>`;
    svg += `<text x="${x+32}" y="89" text-anchor="middle" font-size="10" font-weight="600" fill="${c.green}" font-family="Noto Sans KR,sans-serif">${ch}</text>`;
  });
  // Multiplication
  svg += `<text x="190" y="115" text-anchor="middle" font-size="12" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">3가지 × 2가지 = 6개 약수!</text>`;
  // List all 6 divisors
  const divs = [1,2,3,4,6,12];
  divs.forEach((d, i) => {
    const x = 55 + i * 48;
    svg += `<rect x="${x}" y="126" width="38" height="22" rx="6" fill="${c.light}" stroke="${c.border}" stroke-width="1"/>`;
    svg += `<text x="${x+19}" y="141" text-anchor="middle" font-size="11" font-weight="700" fill="${c.text}" font-family="Noto Sans KR,sans-serif">${d}</text>`;
  });
  return `<svg viewBox="0 0 380 155" width="100%" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
}

// 9. 최대공약수: 12·18 블록 비교 → 공통 [2][3]=6
function diagramGcdBlocks() {
  const c = _svgColors();
  let svg = '';
  function drawBlock(v, x, y, col) {
    svg += `<rect x="${x}" y="${y}" width="32" height="24" rx="5" fill="${col}22" stroke="${col}" stroke-width="1.5"/>`;
    svg += `<text x="${x+16}" y="${y+17}" text-anchor="middle" font-size="12" font-weight="700" fill="${col}" font-family="Noto Sans KR,sans-serif">${v}</text>`;
  }
  // 12 = [2][2][3]
  svg += `<text x="10" y="20" font-size="11" font-weight="700" fill="${c.text}" font-family="Noto Sans KR,sans-serif">12 =</text>`;
  drawBlock('2', 55, 6, c.red);
  drawBlock('2', 92, 6, c.red);
  drawBlock('3', 129, 6, c.green);
  // 18 = [2][3][3]
  svg += `<text x="10" y="56" font-size="11" font-weight="700" fill="${c.text}" font-family="Noto Sans KR,sans-serif">18 =</text>`;
  drawBlock('2', 55, 42, c.red);
  drawBlock('3', 92, 42, c.green);
  drawBlock('3', 129, 42, c.green);
  // Arrows to common
  svg += `<text x="190" y="15" font-size="10" font-weight="700" fill="${c.accent}" font-family="Noto Sans KR,sans-serif">공통!</text>`;
  svg += `<line x1="170" y1="18" x2="195" y2="37" stroke="${c.accent}" stroke-width="1.5"/>`;
  svg += `<line x1="170" y1="54" x2="195" y2="37" stroke="${c.accent}" stroke-width="1.5"/>`;
  // Common blocks
  svg += `<text x="210" y="28" font-size="10" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">→</text>`;
  drawBlock('2', 230, 25, c.accent);
  drawBlock('3', 267, 25, c.accent);
  svg += `<text x="310" y="42" font-size="12" font-weight="700" fill="${c.accent}" font-family="Noto Sans KR,sans-serif">= 6</text>`;
  svg += `<text x="190" y="82" text-anchor="middle" font-size="10" fill="${c.green}" font-weight="600" font-family="Noto Sans KR,sans-serif">공통 블록만 모으면 → 최대공약수!</text>`;
  return `<svg viewBox="0 0 380 95" width="100%" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
}

// 10. 최소공배수: 12·18 블록 합치기 → [2][2][3][3]=36
function diagramLcmBlocks() {
  const c = _svgColors();
  let svg = '';
  function drawBlock(v, x, y, col) {
    svg += `<rect x="${x}" y="${y}" width="32" height="24" rx="5" fill="${col}22" stroke="${col}" stroke-width="1.5"/>`;
    svg += `<text x="${x+16}" y="${y+17}" text-anchor="middle" font-size="12" font-weight="700" fill="${col}" font-family="Noto Sans KR,sans-serif">${v}</text>`;
  }
  // 12 = [2][2][3]
  svg += `<text x="10" y="20" font-size="11" font-weight="700" fill="${c.text}" font-family="Noto Sans KR,sans-serif">12 =</text>`;
  drawBlock('2', 55, 6, c.red);
  drawBlock('2', 92, 6, c.red);
  drawBlock('3', 129, 6, c.green);
  // 18 = [2][3][3]
  svg += `<text x="10" y="56" font-size="11" font-weight="700" fill="${c.text}" font-family="Noto Sans KR,sans-serif">18 =</text>`;
  drawBlock('2', 55, 42, c.red);
  drawBlock('3', 92, 42, c.green);
  drawBlock('3', 129, 42, c.green);
  // Arrow to merged
  svg += `<text x="185" y="15" font-size="10" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">합치기!</text>`;
  svg += `<text x="185" y="40" font-size="10" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">→</text>`;
  // Merged blocks [2][2][3][3]
  drawBlock('2', 210, 25, c.red);
  drawBlock('2', 247, 25, c.red);
  drawBlock('3', 284, 25, c.green);
  drawBlock('3', 321, 25, c.green);
  svg += `<text x="365" y="42" font-size="12" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">= 36</text>`;
  svg += `<text x="210" y="82" text-anchor="middle" font-size="10" fill="${c.green}" font-weight="600" font-family="Noto Sans KR,sans-serif">양쪽에서 큰 쪽으로 합치면 → 최소공배수!</text>`;
  return `<svg viewBox="0 0 420 95" width="100%" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
}

// 11. 실생활: 과자 12개 + 사탕 18개 → 6명 분배
function diagramCookieSharing() {
  const c = _svgColors();
  let svg = '';
  svg += `<text x="200" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="${c.accent}" font-family="Noto Sans KR,sans-serif">과자 12개 + 사탕 18개 → 몇 명에게?</text>`;
  // Top: 12 cookies
  svg += `<text x="20" y="42" font-size="10" font-weight="600" fill="${c.text}" font-family="Noto Sans KR,sans-serif">과자 12:</text>`;
  for (let i = 0; i < 12; i++) {
    svg += `<circle cx="${80 + i*18}" cy="38" r="6" fill="${c.accent}" opacity=".7"/>`;
  }
  // Middle: 18 candies
  svg += `<text x="20" y="65" font-size="10" font-weight="600" fill="${c.text}" font-family="Noto Sans KR,sans-serif">사탕 18:</text>`;
  for (let i = 0; i < 18; i++) {
    svg += `<rect x="${80 + i*14}" y="55" width="10" height="10" rx="2" fill="${c.purple}" opacity=".7"/>`;
  }
  // Arrow
  svg += `<text x="200" y="88" text-anchor="middle" font-size="10" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">최대공약수 = 6 → 6명에게 나누기!</text>`;
  // Bottom: 6 groups
  for (let g = 0; g < 6; g++) {
    const x = 20 + g * 64;
    svg += `<rect x="${x}" y="98" width="56" height="50" rx="8" fill="${c.light}" stroke="${c.border}" stroke-width="1"/>`;
    svg += `<text x="${x+28}" y="115" text-anchor="middle" font-size="9" font-weight="700" fill="${c.text}" font-family="Noto Sans KR,sans-serif">${g+1}번 친구</text>`;
    // 2 cookies + 3 candies
    svg += `<circle cx="${x+14}" cy="132" r="5" fill="${c.accent}" opacity=".7"/>`;
    svg += `<circle cx="${x+28}" cy="132" r="5" fill="${c.accent}" opacity=".7"/>`;
    svg += `<rect x="${x+36}" y="128" width="8" height="8" rx="1.5" fill="${c.purple}" opacity=".7"/>`;
    svg += `<text x="${x+28}" y="146" text-anchor="middle" font-size="7" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">2+3개</text>`;
  }
  svg += `<text x="200" y="168" text-anchor="middle" font-size="11" font-weight="700" fill="${c.green}" font-family="Noto Sans KR,sans-serif">6명이 공평하게! (최대공약수 = 6)</text>`;
  return `<svg viewBox="0 0 400 180" width="100%" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
}

// 12. 실생활: 6분/9분 버스 타임라인 → 18분 교차
function diagramBusSchedule() {
  const c = _svgColors();
  let svg = '';
  const ox = 30, lineY1 = 40, lineY2 = 75, lineW = 340, maxT = 24;
  svg += `<text x="200" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">버스 시간표 (6분 vs 9분)</text>`;
  // Timeline axis
  for (let t = 0; t <= maxT; t += 3) {
    const x = ox + (t / maxT) * lineW;
    svg += `<line x1="${x}" y1="28" x2="${x}" y2="95" stroke="${c.border}" stroke-width=".5"/>`;
    svg += `<text x="${x}" y="105" text-anchor="middle" font-size="8" fill="${c.muted}" font-family="Noto Sans KR,sans-serif">${t}분</text>`;
  }
  // Red bus: every 6 min
  svg += `<line x1="${ox}" y1="${lineY1}" x2="${ox+lineW}" y2="${lineY1}" stroke="${c.red}" stroke-width="2"/>`;
  svg += `<text x="10" y="${lineY1+4}" font-size="9" font-weight="700" fill="${c.red}" font-family="Noto Sans KR,sans-serif">6분</text>`;
  [0,6,12,18,24].forEach(t => {
    const x = ox + (t / maxT) * lineW;
    const isCommon = t === 0 || t === 18;
    svg += `<circle cx="${x}" cy="${lineY1}" r="${isCommon?7:5}" fill="${isCommon?c.accent:c.red}"/>`;
  });
  // Blue bus: every 9 min
  svg += `<line x1="${ox}" y1="${lineY2}" x2="${ox+lineW}" y2="${lineY2}" stroke="${c.blue}" stroke-width="2"/>`;
  svg += `<text x="10" y="${lineY2+4}" font-size="9" font-weight="700" fill="${c.blue}" font-family="Noto Sans KR,sans-serif">9분</text>`;
  [0,9,18].forEach(t => {
    const x = ox + (t / maxT) * lineW;
    const isCommon = t === 0 || t === 18;
    svg += `<circle cx="${x}" cy="${lineY2}" r="${isCommon?7:5}" fill="${isCommon?c.accent:c.blue}"/>`;
  });
  // Highlight 0 and 18
  [0,18].forEach(t => {
    const x = ox + (t / maxT) * lineW;
    svg += `<line x1="${x}" y1="${lineY1-8}" x2="${x}" y2="${lineY2+8}" stroke="${c.accent}" stroke-width="2" stroke-dasharray="4"/>`;
  });
  svg += `<text x="${ox + (18/maxT)*lineW}" y="${lineY2+25}" text-anchor="middle" font-size="10" font-weight="700" fill="${c.accent}" font-family="Noto Sans KR,sans-serif">18분 후 동시 출발!</text>`;
  svg += `<text x="200" y="125" text-anchor="middle" font-size="10" fill="${c.green}" font-weight="600" font-family="Noto Sans KR,sans-serif">최소공배수(6,9) = 18</text>`;
  return `<svg viewBox="0 0 400 135" width="100%" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
}

// ══════════════════════════════════════════════════════════════
// DIAGRAM_MAP 등록
// ══════════════════════════════════════════════════════════════
Object.assign(DIAGRAM_MAP, {
  // 기존
  diagramPrimeGrid, diagramDivLadder, diagramDivisorGrid,
  diagramGCD, diagramLCM,
  diagramProbU1P1, diagramProbU1P2, diagramProbU1P3, diagramProbU1P5,
  // 새로 추가 (12개)
  diagramHookRectangles, diagramWhyAtom, diagramAnalogyBlocks,
  diagramStoryLego, diagramStoryCookies,
  diagramPrimeRectangle, diagramFactorizationDots, diagramDivisorChoice,
  diagramGcdBlocks, diagramLcmBlocks,
  diagramCookieSharing, diagramBusSchedule,
});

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
  container.innerHTML = `<div class="demo-card">
    <h3>🔢 숫자 탐험 (1~50) <span class="demo-badge">클릭</span></h3>
    <p style="font-size:.85rem;color:var(--color-text-muted);margin-bottom:12px">숫자를 클릭해서 소수/합성수를 확인하고, 약수와 소인수분해 결과를 알아보세요!</p>
    <div class="explore-grid">${cells}</div>
    <div class="explore-info" id="explore-info">👆 위 숫자를 클릭해 보세요!</div>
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
  container.innerHTML = `<div class="demo-card">
    <h3>🔍 에라토스테네스의 체 <span class="demo-badge">인터랙티브</span></h3>
    <p style="font-size:.85rem;color:var(--color-text-muted);margin-bottom:12px">2부터 시작해서 배수를 제거하면 소수만 남아요!</p>
    <div class="sieve-controls">
      <button class="btn btn-unit1 btn-sm" id="sieveAutoBtn">자동 재생</button>
      <button class="btn btn-ghost btn-sm" id="sieveResetBtn">초기화</button>
    </div>
    <div class="sieve-grid" id="sieveGrid"></div>
    <div class="sieve-counter" id="sieveCounter">발견한 소수: 0개</div>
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
  container.innerHTML = `<div class="demo-card">
    <h3>📐 나눗셈 사다리 <span class="demo-badge">애니메이션</span></h3>
    <p style="font-size:.85rem;color:var(--color-text-muted);margin-bottom:12px">숫자를 소수로 차례차례 나눠가는 과정을 한 단계씩 봐요!</p>
    <div class="ladder-controls">
      <button class="btn btn-ghost btn-sm ladder-preset" data-val="12">12</button>
      <button class="btn btn-ghost btn-sm ladder-preset" data-val="36">36</button>
      <button class="btn btn-ghost btn-sm ladder-preset" data-val="60">60</button>
      <button class="btn btn-ghost btn-sm ladder-preset" data-val="120">120</button>
      <button class="btn btn-ghost btn-sm ladder-preset" data-val="360">360</button>
      <input type="number" id="ladderInput" value="60" min="2" max="9999" style="width:70px;padding:6px;border:2px solid var(--color-border);border-radius:var(--radius-md);text-align:center;font-weight:700;background:var(--color-bg);color:var(--color-text)">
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
  container.innerHTML = `<div class="demo-card">
    <h3>🎮 나누기 게임 <span class="demo-badge">게임</span></h3>
    <p style="font-size:.85rem;color:var(--color-text-muted);margin-bottom:12px">올바른 소수 버튼을 눌러 숫자를 1까지 나눠보세요!</p>
    <div class="ladder-controls" id="gamePresets">
      <button class="btn btn-ghost btn-sm game-preset" data-val="12">12 기초</button>
      <button class="btn btn-ghost btn-sm game-preset" data-val="36">36 기초</button>
      <button class="btn btn-ghost btn-sm game-preset" data-val="60">60 표준</button>
      <button class="btn btn-ghost btn-sm game-preset" data-val="84">84 표준</button>
      <button class="btn btn-ghost btn-sm game-preset" data-val="180">180 응용</button>
      <button class="btn btn-ghost btn-sm game-preset" data-val="360">360 응용</button>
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
  container.innerHTML = `<div class="demo-card"><h3>🌳 소인수분해 나무 <span class="demo-badge">인터랙티브</span></h3>
    <p style="font-size:.85rem;color:var(--color-text-muted);margin-bottom:12px">숫자를 입력하면 소인수분해 과정을 나무 형태로 보여줍니다.</p>
    <div class="factor-input-row">
      <input type="number" id="factorInput" value="72" min="2" max="1000">
      <button class="btn btn-unit1 btn-sm" onclick="drawFactorTree()">나무 그리기</button>
      <button class="btn btn-ghost btn-sm" onclick="document.getElementById('factorInput').value=36;drawFactorTree()">36</button>
      <button class="btn btn-ghost btn-sm" onclick="document.getElementById('factorInput').value=120;drawFactorTree()">120</button>
      <button class="btn btn-ghost btn-sm" onclick="document.getElementById('factorInput').value=504;drawFactorTree()">504</button>
    </div>
    <svg id="factorSVG" viewBox="0 0 540 280"></svg>
    <div class="factor-result" id="factorResult"></div></div>`;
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
  container.innerHTML = `<div class="demo-card">
    <h3>🔗 최대공약수/최소공배수 벤 다이어그램 <span class="demo-badge">인터랙티브</span></h3>
    <p style="font-size:.85rem;color:var(--color-text-muted);margin-bottom:12px">두 수를 입력하면 최대공약수와 최소공배수를 벤 다이어그램으로 보여줘요!</p>
    <div class="venn-inputs">
      <input type="number" class="venn-input" id="vennA" value="12" min="2" max="9999">
      <span style="font-weight:700">와</span>
      <input type="number" class="venn-input" id="vennB" value="18" min="2" max="9999">
      <button class="btn btn-unit1 btn-sm" id="vennCalcBtn">계산</button>
    </div>
    <div class="ladder-controls" style="margin-bottom:12px">
      <button class="btn btn-ghost btn-sm venn-preset" data-a="12" data-b="18">12 & 18</button>
      <button class="btn btn-ghost btn-sm venn-preset" data-a="24" data-b="36">24 & 36</button>
      <button class="btn btn-ghost btn-sm venn-preset" data-a="48" data-b="60">48 & 60</button>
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

// ══════════════════════════════════════════════════════════════
// 중간 체크포인트 시스템
// ══════════════════════════════════════════════════════════════
const CHECKPOINTS = [
  { afterConcept: 'c1_1', type: 'true-false',
    q: '✅ 체크! "1은 소수이다." 맞을까?', answer: false,
    options: ['⭕ 맞다', '❌ 틀리다'],
    right: '정답! 1은 약수가 1개뿐이라 소수가 아니야. 소수는 약수가 딱 2개!',
    wrong: '1의 약수는 {1}뿐이야. 소수는 약수가 딱 2개인 수! 그래서 1은 소수가 아니야.' },
  { afterConcept: 'c1_2', type: 'fill-in',
    q: '✅ 체크! 18 = 2 × ___', answer: '3²',
    acceptedAnswers: ['3²','3^2','9','3의제곱','3의 제곱'],
    right: '정확해! 18 = 2 × 3²  (18 ÷ 2 = 9, 그리고 9 = 3²)',
    wrong: '18 ÷ 2 = 9, 그리고 9 = 3²이니까 18 = 2 × 3²야!' },
  { afterConcept: 'c1_3', type: 'mcq',
    q: '✅ 체크! 12 = 2² × 3 의 약수는 몇 개?',
    choices: ['4개','6개','8개'], answer: 1,
    right: '맞아! (2+1)(1+1) = 3 × 2 = 6개!',
    wrong: '(지수+1)을 곱해봐: (2+1)(1+1) = 6개야!' },
  { afterConcept: 'c1_4', type: 'mcq',
    q: '✅ 체크! 12와 18의 최대공약수는?',
    choices: ['3','6','12'], answer: 1,
    right: '맞아! 공통 소인수의 작은 지수: 2¹×3¹ = 6!',
    wrong: '12 = 2²×3, 18 = 2×3² → 공통 소인수(2,3)의 작은 지수를 곱해봐: 2¹×3¹ = 6!' },
  { afterConcept: 'c1_5', type: 'mcq',
    q: '✅ 체크! 12와 18의 최소공배수는?',
    choices: ['18','36','72'], answer: 1,
    right: '정확해! 모든 소인수의 큰 지수: 2²×3² = 36!',
    wrong: '12 = 2²×3, 18 = 2×3² → 모든 소인수의 큰 지수를 곱해: 2²×3² = 36!' },
];

function renderCheckpoints() {
  CHECKPOINTS.forEach(cp => {
    const conceptCards = document.querySelectorAll('.concept-card');
    const concepts = UNIT_DATA[1].concepts;
    const idx = concepts.findIndex(c => c.id === cp.afterConcept);
    if (idx < 0 || idx >= conceptCards.length) return;
    const card = conceptCards[idx];

    // Don't insert twice
    if (card.nextElementSibling && card.nextElementSibling.classList.contains('checkpoint-card')) return;

    const div = document.createElement('div');
    div.className = 'checkpoint-card';
    const cpId = 'cp-' + cp.afterConcept;

    if (cp.type === 'true-false') {
      div.innerHTML = `<div class="checkpoint-q">${cp.q}</div>
        <div class="checkpoint-options">
          <button class="checkpoint-btn" data-val="true" onclick="handleCheckpoint('${cpId}',true,${cp.answer},'${encodeURIComponent(cp.right)}','${encodeURIComponent(cp.wrong)}')">⭕ 맞다</button>
          <button class="checkpoint-btn" data-val="false" onclick="handleCheckpoint('${cpId}',false,${cp.answer},'${encodeURIComponent(cp.right)}','${encodeURIComponent(cp.wrong)}')">❌ 틀리다</button>
        </div>
        <div class="checkpoint-feedback" id="${cpId}-fb"></div>`;
    } else if (cp.type === 'fill-in') {
      div.innerHTML = `<div class="checkpoint-q">${cp.q}</div>
        <div class="checkpoint-options">
          <input type="text" class="checkpoint-fill-input" id="${cpId}-input" placeholder="정답 입력">
          <button class="checkpoint-btn" onclick="handleFillCheckpoint('${cpId}')">확인</button>
        </div>
        <div class="checkpoint-feedback" id="${cpId}-fb"></div>`;
      div.dataset.accepted = JSON.stringify(cp.acceptedAnswers || [cp.answer]);
      div.dataset.right = cp.right;
      div.dataset.wrong = cp.wrong;
      div.id = cpId + '-card';
    } else if (cp.type === 'mcq') {
      const btns = cp.choices.map((ch, i) =>
        `<button class="checkpoint-btn" onclick="handleMcqCheckpoint('${cpId}',${i},${cp.answer},'${encodeURIComponent(cp.right)}','${encodeURIComponent(cp.wrong)}')">${ch}</button>`
      ).join('');
      div.innerHTML = `<div class="checkpoint-q">${cp.q}</div>
        <div class="checkpoint-options">${btns}</div>
        <div class="checkpoint-feedback" id="${cpId}-fb"></div>`;
    }

    card.parentNode.insertBefore(div, card.nextSibling);
  });
}

window.handleCheckpoint = function(cpId, chosen, answer, rightMsg, wrongMsg) {
  const fb = document.getElementById(cpId + '-fb');
  const isCorrect = chosen === answer;
  fb.className = `checkpoint-feedback show ${isCorrect ? 'right' : 'wrong-fb'}`;
  fb.textContent = decodeURIComponent(isCorrect ? rightMsg : wrongMsg);
  // Highlight button
  const card = fb.parentElement;
  card.querySelectorAll('.checkpoint-btn').forEach(btn => {
    const val = btn.dataset.val === 'true';
    if (val === answer) btn.classList.add('checkpoint-correct');
    else if (val === chosen && !isCorrect) btn.classList.add('checkpoint-wrong');
    btn.disabled = true;
  });
};

window.handleFillCheckpoint = function(cpId) {
  const card = document.getElementById(cpId + '-card');
  if (!card) return;
  const input = document.getElementById(cpId + '-input');
  const val = input.value.trim();
  const accepted = JSON.parse(card.dataset.accepted);
  const isCorrect = accepted.some(a => val === a);
  const fb = document.getElementById(cpId + '-fb');
  fb.className = `checkpoint-feedback show ${isCorrect ? 'right' : 'wrong-fb'}`;
  fb.textContent = isCorrect ? card.dataset.right : card.dataset.wrong;
  if (isCorrect) input.style.borderColor = 'var(--color-success)';
  else input.style.borderColor = 'var(--color-error)';
};

window.handleMcqCheckpoint = function(cpId, chosen, answer, rightMsg, wrongMsg) {
  const fb = document.getElementById(cpId + '-fb');
  const isCorrect = chosen === answer;
  fb.className = `checkpoint-feedback show ${isCorrect ? 'right' : 'wrong-fb'}`;
  fb.textContent = decodeURIComponent(isCorrect ? rightMsg : wrongMsg);
  const card = fb.parentElement;
  const btns = card.querySelectorAll('.checkpoint-btn');
  btns.forEach((btn, i) => {
    if (i === answer) btn.classList.add('checkpoint-correct');
    else if (i === chosen && !isCorrect) btn.classList.add('checkpoint-wrong');
    btn.disabled = true;
  });
};

// ══════════════════════════════════════════════════════════════
// 아코디언 풀이 예제
// ══════════════════════════════════════════════════════════════
function replaceWorkedExampleWithAccordion() {
  const examples = UNIT_DATA[1].workedExamples;
  if (!examples) return;
  const section = document.querySelector('.worked-example-section');
  if (!section) return;

  let html = '<h4 class="section-subtitle">📝 풀이 예제</h4>';
  examples.forEach((ex, i) => {
    const isOpen = i === 0;
    html += `<div class="progressive-section${isOpen ? ' open' : ''}" data-example="${i}">
      <div class="progressive-header" onclick="this.parentElement.classList.toggle('open')">
        <span>${ex.title}</span>
        <span class="progressive-badge ${ex.badgeClass}">${ex.badge}</span>
      </div>
      <div class="progressive-body">
        <div class="progressive-body-inner">
          ${ex.steps.map((s, si) => `<div class="progressive-step${isOpen ? ' visible' : ''}" data-step="${si}">
            <div class="progressive-step-num">${si+1}</div>
            <div>
              <div class="worked-step-expr">${s.expr}</div>
              <div class="worked-step-note">${s.note}</div>
            </div>
          </div>`).join('')}
          ${!isOpen ? `<button class="btn btn-ghost btn-sm" style="margin-top:8px" onclick="revealAccordionSteps(this)">단계별로 보기</button>` : ''}
        </div>
      </div>
    </div>`;
  });

  section.outerHTML = `<div class="worked-examples-accordion">${html}</div>`;
}

window.revealAccordionSteps = function(btn) {
  const body = btn.closest('.progressive-body-inner');
  const steps = body.querySelectorAll('.progressive-step');
  let delay = 0;
  steps.forEach(step => {
    setTimeout(() => step.classList.add('visible'), delay);
    delay += 300;
  });
  btn.style.display = 'none';
};

// ══════════════════════════════════════════════════════════════
// 데모 위임
// ══════════════════════════════════════════════════════════════
window._initUnitDemos = function(n) {
  if (n === 1) {
    // demoInserts가 있으면 인라인 컨테이너가 이미 DOM에 존재
    // 없으면 하단 demo-section에 생성 (하위 호환)
    if (!UNIT_DATA[1].demoInserts) {
      const c = document.getElementById(`demo-unit-1`);
      if (!c) return;
      c.innerHTML = [
        '<div id="number-explore-container"></div>',
        '<div id="sieve-container"></div>',
        '<div id="ladder-container"></div>',
        '<div id="factor-game-container"></div>',
        '<div id="factor-tree-container"></div>',
        '<div id="gcd-lcm-container"></div>'
      ].join('<div class="demo-section-divider"></div>');
    }
    // 컨테이너 ID로 데모 초기화 (인라인이든 하단이든 동일)
    const ne = document.getElementById('number-explore-container');
    if (ne) initNumberExploreDemo(ne);
    const si = document.getElementById('sieve-container');
    if (si) initSieveDemo(si);
    const la = document.getElementById('ladder-container');
    if (la) initDivisionLadderDemo(la);
    const fg = document.getElementById('factor-game-container');
    if (fg) initFactorGameDemo(fg);
    const ft = document.getElementById('factor-tree-container');
    if (ft) initFactorTreeDemo(ft);
    const gl = document.getElementById('gcd-lcm-container');
    if (gl) initGcdLcmDemo(gl);
  }
};

window._postRenderUnit = function(n) {
  if (n !== 1) return;
  renderCheckpoints();
  replaceWorkedExampleWithAccordion();
};

window._refreshUnitDemos = function() {
  if (document.getElementById('factorSVG')) drawFactorTree();
};
