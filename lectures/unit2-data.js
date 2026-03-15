// ══════════════════════════════════════════════════════════════
// unit2-data.js — 2단원: 정수와 유리수
// ══════════════════════════════════════════════════════════════

// ── UNIT_DATA ──
UNIT_DATA[2] = {
  title:'정수와 유리수', emoji:'🔢', color:'var(--color-unit2)', colorLight:'var(--color-unit2-light)',
  hook:'빚이 300만원인 사람이 빚을 2배로 늘리면? (−300) × 2 = −600… 그런데 빚이 사라지려면?',
  hookVisual:'diagramHookDebt',
  why:'영하 5도에서 3도가 올랐어. 지금 몇 도? 은행 잔고 -2만원에서 5만원을 입금하면? 음수를 모르면 세상 절반의 숫자를 못 쓰는 거야!',
  whyVisual:'diagramWhyThermometer',
  analogy:'수직선은 적도와 같습니다. 0을 기준으로 오른쪽(양수)은 가진 것, 왼쪽(음수)은 빚입니다. 절댓값은 0에서의 거리입니다.',
  analogyVisual:'diagramStoryElevator',
  prerequisite:{
    title:'먼저 알아야 할 것: 자연수의 사칙연산',
    body:'자연수: 1, 2, 3, 4, … (세는 수). 덧셈·뺄셈·곱셈·나눗셈을 할 수 있어.<br>여기에 <b>0</b>과 <b>음수</b>를 추가하면 수의 세계가 넓어져!'
  },
  introCards:[
    {icon:'➕➖',iconClass:'bl',title:'양수와 음수',desc:'0보다 크면 <strong>양수(+)</strong>, 작으면 <strong>음수(−)</strong>',tags:[{v:'+3',cls:'p'},{v:'−5',cls:'m'},{v:'+100',cls:'p'}]},
    {icon:'🔢',iconClass:'pu',title:'정수',desc:'…, −3, −2, −1, <strong>0</strong>, +1, +2, +3, … 소수점 없는 수!',tags:[{v:'−3',cls:'m'},{v:'0',cls:'p'},{v:'+7',cls:'p'}]},
    {icon:'📏',iconClass:'or',title:'절댓값',desc:'0에서 얼마나 떨어져 있나 (항상 ≥ 0)',tags:[{v:'|−5|=5',cls:'m'},{v:'|+3|=3',cls:'p'}]},
    {icon:'✖️',iconClass:'gr',title:'부호 규칙',desc:'같은 부호끼리 곱하면 <strong>+</strong>, 다른 부호면 <strong>−</strong>',tags:[{v:'(−)×(−)=+',cls:'p'},{v:'(+)×(−)=−',cls:'m'}]}
  ],
  analogySteps:[
    {label:'양수',text:'엘리베이터에서 <em>위로 올라가기</em>. 1층→2층→3층…'},
    {label:'음수',text:'<em>지하로 내려가기</em>. 지하1층(−1)→지하2층(−2)…'},
    {label:'절댓값',text:'1층(0층)에서 <em>몇 층이나 떨어져 있나?</em> 지하3층도, 3층도 거리는 3!'},
    {label:'부호 규칙',text:'"<em>적의 적은 아군!</em>" (−)×(−)=(+). 뒤로 가는 걸 다시 뒤집으면 앞으로!'}
  ],
  story:{title:'엘리베이터 수학자',body:'민준이가 탄 엘리베이터는 지하3층(−3)에서 출발해. 위로 5층 올라가면? (−3)+5=+2층!\n그런데 실수로 아래 버튼을 2번 눌렀어. 2−2=0층… 로비에 도착했네!',bodyVisual:'diagramStoryElevator',realExample:'해저 탐사선이 −200m에서 +50m 상승 → −200+50 = −150m (아직 해저!)',realExampleVisual:'diagramStorySubmarine'},
  concepts:[
    {id:'c2_1',title:'수의 체계',simple:'자연수(1, 2, 3…)에 0과 음수를 더하면 정수, 정수에 분수까지 합치면 유리수야. 마트료시카 인형처럼 안에서 밖으로 커져!',diagram:'diagramNumberSystem',formal:'자연수 ⊂ 정수 ⊂ 유리수',tip:'0은 자연수가 아니지만 정수야! 양수도 음수도 아닌 특별한 수.'},
    {id:'c2_2',title:'절댓값',simple:'절댓값은 수직선에서 0까지의 거리야. 거리니까 항상 0 이상이지! −5와 +5는 방향만 다르고 0에서의 거리는 같아.',diagram:'diagramAbsValue',visualExplain:'diagramNumberLineMove',formal:'|a| = 0까지의 거리 (항상 ≥ 0)',tip:'|−7| = |+7| = 7 → 부호만 다르면 절댓값은 같아!'},
    {id:'c2_3',title:'정수의 덧셈·뺄셈',simple:'수직선 이동으로 이해하자! 양수를 더하면 오른쪽, 음수를 더하면 왼쪽으로 이동해. <strong>빼기 음수 = 더하기!</strong> (−3)−(−5) = (−3)+5 = +2. 이중 부호가 나오면 빼기+음수 → 더하기로 바꿔!',diagram:'diagramAddSub',visualExplain:'diagramAddSubArrows',formal:'a−(−b) = a+b / 같은 부호→합, 다른 부호→차',tip:'"빼기 음수"가 나오면 무조건 "더하기"로 바꿔! 이것만 기억하면 절반은 해결!'},
    {id:'c2_4',title:'정수의 곱셈',simple:'"방향 × 방향" 비유로 이해하자! 앞(+)×앞(+)=앞(+), 뒤(−)×뒤(−)=앞(+), 앞×뒤=뒤(−). 패턴을 보자: 3×2=6, 3×1=3, 3×0=0, 3×(−1)=−3 → 결과가 3씩 줄어들어!',diagram:'diagramMultSign',visualExplain:'diagramMultPattern',formal:'(+)×(+)=+, (−)×(−)=+, (+)×(−)=−, (−)×(+)=−',tip:'"적의 적은 아군!" (−)×(−)=(+)를 외우면 곱셈 부호는 끝!'},
    {id:'c2_5',title:'정수의 나눗셈',simple:'나눗셈은 곱셈의 역연산이야. 부호 규칙도 곱셈과 똑같아! (−12)÷(−3) → 음수÷음수=양수 → +4. (−12)÷3 → 음수÷양수=음수 → −4.',diagram:'diagramDivSign',formal:'(+)÷(+)=+, (−)÷(−)=+, (+)÷(−)=−, (−)÷(+)=−',tip:'나눗셈 부호 = 곱셈 부호! 한 번 외우면 두 번 써먹어!'},
    {id:'c2_6',title:'음수 분수의 곱셈',simple:'분수 곱셈은 간단해: <strong>분자끼리, 분모끼리</strong> 곱하면 돼! 부호는 따로 판단해. (−2/3)×(3/4) → 부호: (−)×(+)=− → 크기: (2×3)/(3×4)=6/12=1/2 → 답: <strong>−1/2</strong>',diagram:'diagramFracMult',visualExplain:'diagramFracGrid',formal:'(a/b)×(c/d) = (a×c)/(b×d), 부호는 따로 판단',tip:'부호 먼저! 크기(분수)는 나중에! 이 순서를 지키면 실수 안 해!'},
    {id:'c2_7',title:'부호 규칙 총정리',simple:'곱셈과 나눗셈의 부호를 한 번에 정리! 같은 부호끼리 → 양수(+), 다른 부호끼리 → 음수(−). 더 쉬운 방법: <strong>음수 개수 세기!</strong> 음수가 짝수개면 결과는 +, 홀수개면 결과는 −.',diagram:'diagramSignTable',formal:'음수가 짝수개 → +, 홀수개 → −',tip:'(−1)×(−1)×(−1) → 음수 3개(홀수) → 결과 음수!'}
  ],
  workedExample:{title:'복합 계산: (−3) × (−4) ÷ (−2)',steps:[
    {expr:'(−3) × (−4) = ?',note:'음수 × 음수 = 양수 (적의 적은 아군!) → +12'},
    {expr:'(+12) ÷ (−2) = ?',note:'양수 ÷ 음수 = 음수 (다른 부호!) → −6'},
    {expr:'답: −6',note:'음수가 총 3개(홀수) → 결과는 음수!'}
  ]},
  workedExampleAfterConcept: 4,
  workedExamples:[
    {title:'(−5) + 3 을 수직선에서 풀어보자!',badge:'기초',badgeClass:'badge-easy',steps:[
      {expr:'수직선에서 −5 찾기',note:'0에서 왼쪽으로 5칸!'},
      {expr:'양수 +3을 더하기 → 오른쪽으로 3칸',note:'양수를 더하면 오른쪽으로 이동!'},
      {expr:'−5 + 3 = −2',note:'−5에서 오른쪽 3칸 → −2 도착!'}
    ]},
    {title:'(−7) − (−3) 을 변환해서 풀자!',badge:'기초',badgeClass:'badge-easy',steps:[
      {expr:'빼기 음수 = 더하기로 변환!',note:'(−7) − (−3) = (−7) + (+3)'},
      {expr:'수직선: −7에서 오른쪽 3칸',note:'다른 부호 → 큰 절댓값 − 작은 절댓값 = 7−3 = 4'},
      {expr:'답: −4',note:'절댓값이 큰 쪽(−7)의 부호 → 음수!'}
    ]},
    {title:'(−2/3) × (3/5) 분수 곱셈!',badge:'표준',badgeClass:'badge-medium',steps:[
      {expr:'① 부호 판단: (−) × (+) = −',note:'부호를 먼저 결정!'},
      {expr:'② 분자끼리: 2 × 3 = 6',note:'절댓값의 분자끼리 곱하기'},
      {expr:'③ 분모끼리: 3 × 5 = 15',note:'분모끼리 곱하기'},
      {expr:'④ 약분: 6/15 = 2/5',note:'3으로 약분!'},
      {expr:'답: −2/5',note:'부호(−) + 크기(2/5) = −2/5'}
    ]},
    {title:'(−2)³ × (−1/4) ÷ (−2) 도전!',badge:'도전!',badgeClass:'badge-hard',steps:[
      {expr:'(−2)³ = (−2)×(−2)×(−2)',note:'음수 3개 곱 → 홀수개 → 음수! = −8'},
      {expr:'(−8) × (−1/4)',note:'음수×음수 = 양수! 8 × 1/4 = 2 → +2'},
      {expr:'(+2) ÷ (−2)',note:'양수÷음수 = 음수! 2÷2 = 1 → −1'},
      {expr:'답: −1',note:'단계별로 차근차근 부호 판단!'}
    ]}
  ],
  realLifeExamples:[
    {title:'온도 변화',scenario:'어제 기온 −3℃, 오늘 +7도 상승했다면 지금 온도는?',visual:'diagramWhyThermometer',solution:'−3 + 7 = +4℃ → 영상 4도!'},
    {title:'은행 잔고',scenario:'잔고 −20,000원 + 입금 50,000원 − 출금 15,000원 = ?',visual:'diagramHookDebt',solution:'−20,000 + 50,000 − 15,000 = +15,000원!'}
  ],
  formulas:[
    {name:'수의 체계',eq:'자연수 ⊂ 정수 ⊂ 유리수',desc:'자연수는 정수의 일부, 정수는 유리수의 일부'},
    {name:'절댓값',eq:'|a| = 0까지의 거리',desc:'|−3| = 3, |+5| = 5 (항상 0 이상)'},
    {name:'덧셈·뺄셈',eq:'같은 부호→합, 다른 부호→차',desc:'부호 같으면 더하고 그대로, 다르면 빼고 큰 쪽 부호'},
    {name:'곱셈·나눗셈',eq:'(+)(+)=+, (+)(−)=−, (−)(−)=+',desc:'같은 부호끼리 → 양수, 다른 부호 → 음수'},
    {name:'분수의 곱셈',eq:'(a/b)×(c/d) = (a×c)/(b×d)',desc:'분자끼리, 분모끼리 곱하고 부호는 따로!'},
    {name:'음수 개수 규칙',eq:'짝수개→+, 홀수개→−',desc:'곱·나눗셈에서 음수 개수만 세면 부호 끝!'}
  ],
  mistakes:[
    '(−3)² = 9와 −3² = −9 혼동 → 괄호 유무 확인!',
    '(−2)−(−5) = (−2)+(+5) = +3 이중 부호 처리 주의',
    '0은 양수도 음수도 아닌 정수',
    '(−3)−(−5) = −3−5 = −8 (틀림) → 빼기 음수 = 더하기로 변환! −3+5 = +2',
    '(−2/3)×(3/4)에서 부호를 잊어버림 → 부호 먼저 판단! (−)×(+)=−'
  ],
  demoInserts:[
    {afterSection:'introCards',demoIds:['numberline-explore-container']},
    {afterConcept:2,demoIds:['addsub-demo-container']},
    {afterConcept:3,demoIds:['mult-pattern-container']},
    {afterConcept:5,demoIds:['frac-mult-container']}
  ],
  sections:[
    {id:'intro',title:'도입',icon:'💡'},
    {id:'number-system',title:'수의 체계',icon:'🔢',fromConcept:0,toConcept:1},
    {id:'operations',title:'사칙연산',icon:'➕',fromConcept:2,toConcept:4},
    {id:'fractions',title:'분수와 부호',icon:'🍕',fromConcept:5,toConcept:5},
    {id:'summary',title:'정리·연습',icon:'✏️',fromConcept:6,toConcept:6}
  ],
  reference:{
    title:'꼬마 거북이와 함께 배우는 마법의 반대로 버튼 놀이',
    subtitle:'거북이와 함께 배우는 쉽고 재미있는 곱셈 원리!',
    tag:'알고 있었나요?',
    sections:[
      {
        type:'warmUp',
        title:'준비 운동',
        icon:'🏃',
        iconBg:'rgba(37,99,235,.1)',
        desc:'우리 거북이는 어디로 갈까요? 버튼 색깔을 기억해요!',
        cards:[
          {num:'+5',label:'앞으로 (+)',direction:'forward',emoji:'<span class="ref-flip-x">🐢</span> ➡️'},
          {num:'-5',label:'뒤로 (-)',direction:'backward',emoji:'⬅️ 🐢'}
        ]
      },
      {
        type:'multiplication',
        title:'곱하기는 \'반복하기\'',
        icon:'🔑',
        iconBg:'rgba(234,179,8,.1)',
        desc:'',
        cases:[
          {
            expr:'2 × (+3) = <span style="color:#2563eb">+6</span>',
            badge:'앞으로',badgeClass:'forward',
            trackDir:'right',trackColor:'blue',
            turtleFlip:true,
            dirLabel:'진행 방향: 앞으로',
            quote:'"앞으로 3칸씩 2번!"'
          },
          {
            expr:'2 × (-3) = <span style="color:#dc2626">-6</span>',
            badge:'뒤로',badgeClass:'backward',
            trackDir:'left',trackColor:'red',
            turtleFlip:false,
            dirLabel:'진행 방향: 뒤로',
            quote:'"뒤로 3칸씩 2번!"'
          }
        ]
      },
      {
        type:'magicButton',
        title:'마법의 \'반대로\' 버튼',
        icon:'✨',
        iconBg:'rgba(124,58,237,.1)',
        text:'마이너스(-)는 <br><strong>\'반대로\'</strong> 버튼이에요.'
      },
      {
        type:'bossStage',
        title:'대망의 보스몹 Stage',
        icon:'🏅',
        iconBg:'rgba(234,88,12,.1)',
        subtitle:'"(-2) × (-3)" 마법 풀이!',
        steps:[
          {num:1,numClass:'step1',bodyClass:'',label:'(-3) : 먼저 뒤를 봐요!',emoji:'⬅️🐢',badge:'뒤쪽 방향',badgeClass:'red'},
          {num:2,numClass:'step2',bodyClass:'highlight',label:'(-2)의 \'-\' : "반대로!"',emoji:'<span style="opacity:.3">⬅️🐢</span> <span style="color:#dc2626;font-weight:900;font-size:1.1rem">↻</span> <span class="ref-flip-x">🐢➡️</span>',badge:'고개 휙!',badgeClass:'white-on-red'},
          {num:3,numClass:'step3',bodyClass:'result',label:'결과 : 이제 앞으로 슈웅~!',emoji:'<span class="ref-flip-x">🐢🚀</span>',quote:'앞으로 3칸씩 2번!'}
        ],
        keyMessage:{
          tag:'꼭 기억해요!',
          sub:'반대의 반대는 원래대로!',
          main:'마이너스(-) × 마이너스(-) = <br><span class="yellow">플러스(+)</span>',
          result:'(-2) × (-3) = <span class="yellow">+6</span>'
        }
      }
    ]
  },
};
