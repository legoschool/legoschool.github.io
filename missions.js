(() => {
  const missions = [
    {id:'py-b1',lang:'python',level:'beginner',title:'내 이름으로 인사하기',focus:'변수 · 출력',desc:'name 변수에 이름을 저장하고 “안녕하세요, 이름!” 형식으로 출력하세요.',input:'name = "민준"',output:'안녕하세요, 민준!',hint:'문자열과 변수를 함께 출력할 때 f-string을 사용해 보세요.',starter:'name = "민준"\n\n# 아래에 코드를 작성하세요.\nprint()'},
    {id:'py-b2',lang:'python',level:'beginner',title:'두 수의 합 구하기',focus:'변수 · 연산',desc:'a와 b 두 변수의 값을 더해 결과를 출력하세요.',input:'a = 7\nb = 5',output:'12',hint:'덧셈 연산자 + 를 사용합니다.',starter:'a = 7\nb = 5\n\n# 두 수의 합을 출력하세요.\n'},
    {id:'py-b3',lang:'python',level:'beginner',title:'짝수만 골라내기',focus:'조건문 · 반복문',desc:'numbers 리스트에서 짝수만 찾아 새로운 리스트 evens에 저장하고 출력하세요.',input:'numbers = [1, 2, 3, 4, 5, 6]',output:'[2, 4, 6]',hint:'숫자를 2로 나눈 나머지가 0이면 짝수입니다.',starter:'numbers = [1, 2, 3, 4, 5, 6]\nevens = []\n\n# 반복문과 조건문을 사용하세요.\n\nprint(evens)'},
    {id:'py-b4',lang:'python',level:'beginner',title:'구구단 한 단 출력하기',focus:'반복문 · 문자열',desc:'n단을 1부터 9까지 출력하세요. 각 줄은 “3 x 1 = 3” 형식입니다.',input:'n = 3',output:'3 x 1 = 3\n3 x 2 = 6\n...\n3 x 9 = 27',hint:'range(1, 10)을 사용하면 1부터 9까지 반복할 수 있습니다.',starter:'n = 3\n\n# 1부터 9까지 반복하며 구구단을 출력하세요.\n'},
    {id:'py-i1',lang:'python',level:'intermediate',title:'평균과 등급 계산하기',focus:'리스트 · 조건문',desc:'점수의 평균을 구하고, 평균이 90 이상이면 A, 80 이상이면 B, 70 이상이면 C, 그 외는 D를 출력하세요.',input:'scores = [88, 92, 76, 95]',output:'평균: 87.75\n등급: B',hint:'sum(scores) / len(scores)로 평균을 구한 뒤 if-elif-else를 사용하세요.',starter:'scores = [88, 92, 76, 95]\n\n# 평균을 계산하세요.\naverage = 0\n\n# 등급을 판단하세요.\ngrade = ""\n\nprint("평균:", average)\nprint("등급:", grade)'},
    {id:'py-i2',lang:'python',level:'intermediate',title:'단어 빈도 세기',focus:'딕셔너리 · 문자열',desc:'문장을 공백으로 나누고 각 단어가 몇 번 등장하는지 딕셔너리로 세어 출력하세요.',input:'text = "apple banana apple orange banana apple"',output:"{'apple': 3, 'banana': 2, 'orange': 1}",hint:'split()으로 단어를 나눈 뒤 딕셔너리의 get()을 활용할 수 있습니다.',starter:'text = "apple banana apple orange banana apple"\nwords = text.split()\ncounts = {}\n\n# 각 단어의 등장 횟수를 세세요.\n\nprint(counts)'},
    {id:'py-i3',lang:'python',level:'intermediate',title:'20 이하의 소수 찾기',focus:'중첩 반복문 · 함수',desc:'2부터 n까지의 수 중 소수만 찾아 리스트로 출력하세요.',input:'n = 20',output:'[2, 3, 5, 7, 11, 13, 17, 19]',hint:'2부터 자기 자신 직전까지 나누어 떨어지는 수가 있는지 확인하거나, 별도의 is_prime 함수를 만들어 보세요.',starter:'n = 20\nprimes = []\n\n# 소수를 찾아 primes에 추가하세요.\n\nprint(primes)'},
    {id:'py-i4',lang:'python',level:'intermediate',title:'최고 점수 학생 찾기',focus:'딕셔너리 · 최댓값',desc:'students 목록에서 점수가 가장 높은 학생의 이름과 점수를 찾아 출력하세요.',input:'students = [{"name":"민준","score":82}, {"name":"서연","score":95}, {"name":"지우","score":89}]',output:'서연 95',hint:'max()의 key 매개변수에 lambda를 사용할 수 있습니다.',starter:'students = [\n    {"name": "민준", "score": 82},\n    {"name": "서연", "score": 95},\n    {"name": "지우", "score": 89}\n]\n\n# 최고 점수 학생을 찾으세요.\n\n'},

    {id:'js-b1',lang:'javascript',level:'beginner',title:'내 이름으로 인사하기',focus:'변수 · 출력',desc:'name 변수에 이름을 저장하고 “안녕하세요, 이름!” 형식으로 console.log()에 출력하세요.',input:'const name = "민준";',output:'안녕하세요, 민준!',hint:'템플릿 문자열 `안녕하세요, ${name}!`을 사용할 수 있습니다.',starter:'const name = "민준";\n\n// 아래에 코드를 작성하세요.\nconsole.log();'},
    {id:'js-b2',lang:'javascript',level:'beginner',title:'배열 숫자의 합 구하기',focus:'배열 · 반복문',desc:'numbers 배열의 모든 값을 더해 합계를 출력하세요.',input:'const numbers = [3, 5, 7, 9];',output:'24',hint:'for...of 반복문으로 배열 값을 하나씩 더해 보세요.',starter:'const numbers = [3, 5, 7, 9];\nlet total = 0;\n\n// 배열의 숫자를 모두 더하세요.\n\nconsole.log(total);'},
    {id:'js-b3',lang:'javascript',level:'beginner',title:'짝수만 골라내기',focus:'배열 · 조건식',desc:'numbers 배열에서 짝수만 골라 evens 배열에 저장하고 출력하세요.',input:'const numbers = [1, 2, 3, 4, 5, 6];',output:'[2,4,6]',hint:'filter()를 사용하면 조건에 맞는 값만 새로운 배열로 만들 수 있습니다.',starter:'const numbers = [1, 2, 3, 4, 5, 6];\n\n// filter()를 사용해 짝수만 고르세요.\nconst evens = [];\n\nconsole.log(evens);'},
    {id:'js-b4',lang:'javascript',level:'beginner',title:'별 계단 만들기',focus:'반복문 · 문자열',desc:'1개부터 n개까지 별표가 한 줄씩 늘어나는 계단을 출력하세요.',input:'const n = 4;',output:'*\n**\n***\n****',hint:'"*".repeat(i)를 사용하면 별을 i개 만들 수 있습니다.',starter:'const n = 4;\n\n// 별 계단을 출력하세요.\n'},
    {id:'js-i1',lang:'javascript',level:'intermediate',title:'평균과 합격 여부 판단',focus:'reduce · 조건문',desc:'점수 배열의 평균을 구하고 평균이 80 이상이면 “합격”, 아니면 “보충 학습”을 출력하세요.',input:'const scores = [90, 78, 85, 92];',output:'평균: 86.25\n결과: 합격',hint:'reduce()로 합계를 구한 뒤 scores.length로 나누세요.',starter:'const scores = [90, 78, 85, 92];\n\n// 평균을 계산하세요.\nconst average = 0;\nconst result = "";\n\nconsole.log("평균:", average);\nconsole.log("결과:", result);'},
    {id:'js-i2',lang:'javascript',level:'intermediate',title:'단어 빈도 객체 만들기',focus:'객체 · 문자열',desc:'문장을 공백으로 나누고 각 단어가 몇 번 등장하는지 객체에 저장해 출력하세요.',input:'const text = "red blue red green blue red";',output:'{"red":3,"blue":2,"green":1}',hint:'counts[word] = (counts[word] || 0) + 1 형태를 사용할 수 있습니다.',starter:'const text = "red blue red green blue red";\nconst words = text.split(" ");\nconst counts = {};\n\n// 각 단어의 등장 횟수를 세세요.\n\nconsole.log(counts);'},
    {id:'js-i3',lang:'javascript',level:'intermediate',title:'중복 없는 배열 만들기',focus:'Set · 배열',desc:'numbers 배열에서 중복을 제거하고 오름차순으로 정렬해 출력하세요.',input:'const numbers = [4, 2, 4, 1, 3, 2, 5];',output:'[1,2,3,4,5]',hint:'Set으로 중복을 없앤 뒤 전개 연산자와 sort((a,b)=>a-b)를 사용해 보세요.',starter:'const numbers = [4, 2, 4, 1, 3, 2, 5];\n\n// 중복 제거 후 오름차순 정렬하세요.\nconst uniqueSorted = [];\n\nconsole.log(uniqueSorted);'},
    {id:'js-i4',lang:'javascript',level:'intermediate',title:'최고 점수 학생 찾기',focus:'객체 배열 · reduce',desc:'students 배열에서 가장 높은 점수를 받은 학생의 이름과 점수를 출력하세요.',input:'const students = [{name:"민준",score:82}, {name:"서연",score:95}, {name:"지우",score:89}];',output:'서연 95',hint:'reduce()로 현재 최고 점수 학생과 다음 학생을 비교할 수 있습니다.',starter:'const students = [\n  { name: "민준", score: 82 },\n  { name: "서연", score: 95 },\n  { name: "지우", score: 89 }\n];\n\n// 최고 점수 학생을 찾으세요.\n\n'}
  ];

  const mount = document.getElementById('missionMount');
  if (!mount) return;

  let lang = 'python';
  let level = 'beginner';
  let selectedId = 'py-b1';

  const langName = {python:'Python', javascript:'JavaScript'};
  const langEmoji = {python:'🐍', javascript:'🟨'};
  const levelName = {beginner:'초급', intermediate:'중급'};

  mount.innerHTML = `
    <div class="missionPanel">
      <div class="missionHeader">
        <div class="missionHeaderTop">
          <div>
            <h3>🎯 단계별 코딩 미션</h3>
            <p>문제를 읽고 예시 입력·출력을 확인한 뒤, 시작 코드를 실습장으로 불러와 직접 해결해 보세요.</p>
          </div>
          <div class="missionBadges"><span class="missionBadge">Python 8개</span><span class="missionBadge">JavaScript 8개</span><span class="missionBadge">총 16개 미션</span></div>
        </div>
        <div class="missionFilters" id="missionFilters">
          <button class="missionFilter active" data-type="lang" data-value="python">🐍 Python</button>
          <button class="missionFilter" data-type="lang" data-value="javascript">🟨 JavaScript</button>
          <button class="missionFilter active" data-type="level" data-value="beginner">🌱 초급</button>
          <button class="missionFilter" data-type="level" data-value="intermediate">🚀 중급</button>
          <span class="missionCount" id="missionCount"></span>
        </div>
      </div>
      <div class="missionLayout">
        <div class="missionList" id="missionList"></div>
        <div class="missionDetail" id="missionDetail"></div>
      </div>
    </div>`;

  const listEl = document.getElementById('missionList');
  const detailEl = document.getElementById('missionDetail');
  const countEl = document.getElementById('missionCount');

  function filtered(){ return missions.filter(m => m.lang === lang && m.level === level); }

  function renderList(){
    const rows = filtered();
    if (!rows.some(m => m.id === selectedId)) selectedId = rows[0].id;
    countEl.textContent = `${langName[lang]} ${levelName[level]} · ${rows.length}개`;
    listEl.innerHTML = rows.map((m,i)=>`
      <button class="missionItem ${m.id===selectedId?'active':''}" data-id="${m.id}">
        <div class="missionItemTop"><span class="missionNo">MISSION ${i+1}</span><span class="levelChip ${m.level==='intermediate'?'mid':''}">${levelName[m.level]}</span></div>
        <b>${m.title}</b><small>${m.focus}</small>
      </button>`).join('');
    listEl.querySelectorAll('.missionItem').forEach(btn => btn.addEventListener('click',()=>{selectedId=btn.dataset.id;renderList();renderDetail();}));
  }

  function renderDetail(){
    const m = missions.find(x=>x.id===selectedId);
    detailEl.innerHTML = `
      <div class="missionTitleRow"><span class="missionTitle">${langEmoji[m.lang]} ${m.title}</span><span class="missionMeta">${levelName[m.level]}</span><span class="missionMeta">${m.focus}</span></div>
      <p class="missionDesc">${m.desc}</p>
      <div class="missionExamples">
        <div class="missionExample"><div class="missionExampleHead">예시 입력 · 코드의 변수 값</div><pre>${escapeText(m.input)}</pre></div>
        <div class="missionExample"><div class="missionExampleHead">예시 출력</div><pre>${escapeText(m.output)}</pre></div>
      </div>
      <div class="missionHint">💡 <b>힌트</b> · ${m.hint}</div>
      <div class="missionActions">
        <button class="btn missionLoad" id="missionLoadBtn">↗ 실습장에 시작 코드 불러오기</button>
        <button class="btn missionNext" id="missionNextBtn">다음 미션 →</button>
      </div>
      <div class="missionNote">※ 이 실습장에서는 키보드 입력 대신 예시 입력값을 코드의 변수에 넣어 연습합니다. 값을 바꾸어 다시 실행해 보세요.</div>`;
    document.getElementById('missionLoadBtn').addEventListener('click',()=>loadMission(m));
    document.getElementById('missionNextBtn').addEventListener('click',nextMission);
  }

  function escapeText(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}

  function loadMission(m){
    const tab = document.querySelector(`.tab[data-lang="${m.lang}"]`);
    if (tab) tab.click();
    const editorEl = document.getElementById('codeEditor');
    if (editorEl){
      editorEl.value = m.starter;
      editorEl.dispatchEvent(new Event('input',{bubbles:true}));
      editorEl.focus();
    }
    const outputEl = document.getElementById('output');
    if (outputEl) outputEl.textContent = `[미션] ${m.title}\n\n예시 출력:\n${m.output}\n\n코드를 완성한 뒤 ▶ 실행을 눌러 결과를 비교해 보세요.`;
    document.querySelector('#playground .playground')?.scrollIntoView({behavior:'smooth',block:'start'});
  }

  function nextMission(){
    const rows = filtered();
    const idx = rows.findIndex(m=>m.id===selectedId);
    if (idx < rows.length-1) selectedId = rows[idx+1].id;
    else {
      if (level === 'beginner') level = 'intermediate';
      else { lang = lang === 'python' ? 'javascript' : 'python'; level = 'beginner'; }
      selectedId = filtered()[0].id;
      syncFilters();
    }
    renderList(); renderDetail();
  }

  function syncFilters(){
    document.querySelectorAll('.missionFilter').forEach(btn=>{
      const active = btn.dataset.type==='lang' ? btn.dataset.value===lang : btn.dataset.value===level;
      btn.classList.toggle('active',active);
    });
  }

  document.getElementById('missionFilters').addEventListener('click',e=>{
    const btn = e.target.closest('.missionFilter'); if(!btn) return;
    if(btn.dataset.type==='lang') lang=btn.dataset.value; else level=btn.dataset.value;
    selectedId = filtered()[0].id;
    syncFilters(); renderList(); renderDetail();
  });

  renderList();
  renderDetail();
})();