(() => {
'use strict';
const dialog=document.getElementById('brief');
const box=document.getElementById('briefText');
if(!dialog||!box||box.dataset.agencyReady)return;
box.dataset.agencyReady='1';
dialog.setAttribute('aria-labelledby','ag-title');
const $=s=>box.querySelector(s);
const style=document.createElement('style');
style.textContent=`
#brief {--ag-gold:#e5c08b;--ag-border:#393e3b;--ag-muted:#c4c6c2;background:#151817;color:#faf6ee;max-width:96vw;max-height:94dvh;width:min(920px,96vw);padding:0;border:1px solid #444843;border-radius:15px;margin:auto;overscroll-behavior:contain;overflow:hidden}
#brief::backdrop {background:rgba(0,0,0,.81)}
#brief .closer {position:absolute;right:15px;top:13px;z-index:5}
#brief #briefText {font:400 16px/1.6 Pretendard,'Apple SD Gothic Neo',sans-serif;letter-spacing:-.024em;word-break:keep-all;display:flex;flex-direction:column;max-height:90vh;max-height:91dvh;padding:0;margin:0}
#brief #briefText :is(p,h2,h3,h4,dl,dd,ul,ol,figure) {margin:0}
#brief #briefText :is(a,button,select,input,textarea) {color:inherit;letter-spacing:inherit;line-height:1.4;font-family:inherit;font-size:15px}
#brief #briefText :is(a,button,select,summary) {cursor:pointer;touch-action:manipulation}
#brief #briefText :is(a,button) {display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:44px;text-decoration:none;font-weight:600;border:1px solid var(--ag-border);border-radius:7px;padding:8px 12px;background:transparent}
#brief #briefText :focus-visible {outline:2px solid var(--ag-gold);outline-offset:2px}
#brief #briefText h2 {font-size:clamp(22px,3vw,31px);font-weight:650;line-height:1.35;letter-spacing:-.045em}
#brief #briefText h3 {font-size:clamp(19px,2vw,24px);font-weight:650;letter-spacing:-.04em;line-height:1.4;margin-bottom:10px}
#brief #briefText h4 {font-size:17px;font-weight:600;color:var(--ag-gold)}
#brief #briefText p {font-size:16px;line-height:1.65;color:var(--ag-muted)}
#brief #briefText small,#brief #briefText .ag-note {color:var(--ag-muted);font-size:14px;line-height:1.55}
#brief .ag-head {padding:19px 65px 16px 24px;display:flex;align-items:baseline;gap:14px;flex-wrap:wrap;background:#111412}
#brief .ag-head span {color:var(--ag-gold);font-size:14px;letter-spacing:.03em}
#brief .ag-tabs {display:grid;grid-template-columns:repeat(5,minmax(0,1fr));padding:0 12px;background:#111412;border-bottom:1px solid var(--ag-border)}
#brief #briefText .ag-tabs button {min-height:47px;border-radius:0;border:0;border-bottom:2px solid transparent;color:var(--ag-muted);padding:8px 2px}
#brief #briefText .ag-tabs button[aria-pressed=true] {color:var(--ag-gold);border-bottom-color:var(--ag-gold)}
#brief .ag-body {flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:clamp(16px,3.3vw,32px)}
#brief .ag-actions {display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:16px}
#brief #briefText .ag-gold {background:var(--ag-gold);color:#151915;border-color:var(--ag-gold);min-height:46px}
#brief #briefText .ag-plain {color:var(--ag-gold);border:0;padding-inline:0}
#brief .ag-grid {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:18px 0}
#brief .ag-card {border-radius:10px;border:1px solid var(--ag-border);background:#1d211f;padding:17px}
#brief #briefText .ag-card p,#brief #briefText .ag-intro+p {margin-top:6px}
#brief #briefText .ag-list {margin:16px 0;display:grid;gap:0}
#brief .ag-list>div {padding:14px 0;border-bottom:1px solid var(--ag-border);display:grid;grid-template-columns:minmax(120px,27%) 1fr;gap:16px}
#brief .ag-list dt {font-weight:600;color:var(--ag-gold)}
#brief .ag-list dd {color:var(--ag-muted)}
#brief .ag-plans {display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:16px 0}
#brief #briefText .ag-plans button {display:flex;flex-direction:column;justify-content:start;align-items:start;text-align:left;padding:13px 12px;gap:4px;background:#1d211f}
#brief #briefText .ag-plans [aria-pressed=true] {border-color:var(--ag-gold);background:#312d25;color:var(--ag-gold)}
#brief .ag-plans strong {font-size:clamp(17px,2vw,21px);letter-spacing:-.04em}
#brief .ag-plans small {display:block}
#brief .ag-controls {display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:12px 0 16px}
#brief .ag-controls>span {color:var(--ag-muted);font-size:15px;margin-right:6px}
#brief #briefText .ag-controls [aria-pressed=true],#brief #briefText .ag-selected {background:var(--ag-gold);color:#151817}
#brief #briefText button:disabled {opacity:.35;cursor:default}
#brief .ag-calc {display:grid;grid-template-columns:1fr 1fr;gap:20px;align-items:start}
#brief .ag-calc details {padding:0;border:0;background:transparent}
#brief .ag-calc summary {padding:10px 0;color:var(--ag-gold);font-size:16px}
#brief .ag-calc label {display:flex;align-items:center;gap:8px;min-height:43px;font-size:15px;color:#eee;cursor:pointer}
#brief .ag-calc label span {margin-left:auto;color:var(--ag-muted);white-space:nowrap;font-size:14px}
#brief .ag-calc input[type=checkbox] {width:18px;height:18px;flex-shrink:0;margin:0;accent-color:var(--ag-gold)}
#brief .ag-calc input[type=number],#brief .ag-summary textarea {box-sizing:border-box;min-height:44px;max-width:100%;padding:7px;border-radius:6px;background:#141615;border:1px solid #646760}
#brief .ag-calc input[type=number] {width:94px;margin-left:auto;text-align:right}
#brief #briefText .ag-extra {margin:10px 0;flex-wrap:wrap}
#brief #briefText .ag-extra span {margin:0}
#brief .ag-summary textarea {display:block;width:100%;min-height:120px;margin:10px 0}
#brief .ag-summary textarea[hidden] {display:none}
#brief .ag-summary dl>div {display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px;padding:5px 0;font-size:15px;font-variant-numeric:tabular-nums}
#brief .ag-summary dd {margin-left:auto;font-weight:550;text-align:right}
#brief .ag-summary dl>div:nth-child(6) {border-top:1px solid #484d47;margin-top:6px;padding-top:11px}
#brief .ag-summary dl>div:nth-child(7) {font-size:18px;color:var(--ag-gold);font-weight:600}
#brief .ag-summary .ag-note {display:block;margin-top:10px}
#brief .ag-examples {margin:12px 0 0}
#brief .ag-examples button {width:100%;margin:5px 0;justify-content:flex-start}
#brief .ag-viewer {display:grid;grid-template-columns:1.7fr 1fr;gap:14px;align-items:start;margin:18px 0}
#brief .ag-viewer video {width:100%;max-height:48vh;display:block;object-fit:contain;border-radius:8px;background:#0b0c0b}
#brief .ag-viewer>div {display:grid;gap:6px}
#brief #briefText .ag-viewer button {justify-content:start;text-align:left;font-size:14px}
#brief #briefText .ag-viewer button span {margin-left:auto;font-size:13px}
#brief .ag-catalog {display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px;margin:20px 0}
#brief .ag-num {font-size:13px;color:var(--ag-muted);font-weight:500;margin-right:6px}
@media (hover:hover){#brief #briefText :is(button,a):not(:disabled):not([aria-pressed=true]):hover {border-color:var(--ag-gold)}}
@media (max-width:690px) {
 #brief .ag-head {padding:14px 56px 12px 16px;gap:8px}
 #brief .closer {right:10px;top:8px}
 #brief .ag-head span {font-size:12px}
 #brief .ag-tabs {padding:0 5px}
 #brief #briefText .ag-tabs button {font-size:13px;line-height:1.3;padding:5px 1px}
 #brief .ag-plans {grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
 #brief #briefText .ag-plans button {gap:2px;padding:9px 10px}
 #brief .ag-calc,#brief .ag-viewer,#brief .ag-grid,#brief .ag-catalog {grid-template-columns:minmax(0,1fr);gap:12px}
 #brief .ag-card {padding:13px}
 #brief .ag-list>div {grid-template-columns:1fr;gap:4px;padding:11px 0}
 #brief #briefText .ag-controls {gap:5px}
 #brief #briefText .ag-controls button {padding:7px 10px}
 #brief .ag-viewer>div {grid-template-columns:1fr 1fr}
 #brief #briefText .ag-viewer button {flex-wrap:wrap}
 #brief #briefText .ag-tabs button span {display:block}
 #brief #briefText .ag-tabs button {display:block}
}
@media(max-width:420px){#brief .ag-head span {display:none} #brief .ag-calc label {font-size:14px}}
`;
document.head.append(style);

// 기존 공개 상품표. 모든 계산 단위는 만 원이며 추가 제작은 첫 달 1회.
const plans=[['체험형',30,20,1,'월 1회 보고 · 첫 달 한정'],['기본형',50,30,2,'월 1회 보고 · 광고별 반응 비교'],['성장형',100,50,4,'격주 보고 · 예약 및 문의 분석'],['프리미엄',300,100,6,'매주 보고 · 상담 문의 분석']];
const extras=[['배너 디자인 1종',7,10],['기존 배너 크기 변경',1,2],['홍보영상 15초',20,30],['홍보영상 30초',30,50],['현장 사진 촬영',20,40],['현장 영상 촬영',40,80],['광고용 안내 페이지 제작',50,100],['상담 신청 및 전화 추적 설정',20,30]];
const chapters=[
  ['01_naver_invite','네이버 운영 관리 초대','0:28'],
  ['02_naver_ad','네이버 광고 등록','0:38'],
  ['03_meta_setup','메타 비즈니스 계정 개설','0:44'],
  ['04_meta_ad','메타 광고 등록','0:46']
];
const tabs={consult:'광고 상담',plans:'상품 견적',gfa:'네이버 GFA',process:'계정 연결',catalog:'회사 소개'};
const apply=`<a class="ag-gold" href="process/#apply" target="_blank" rel="noopener">광고주 접수 양식 열기 <span aria-hidden="true">↗</span></a>`;
const btn=(k,text,cl='')=>`<button type="button" data-ag-tab="${k}" class="${cl}">${text}</button>`;
const list=items=>`<dl class="ag-list">${items.map(([title,detail])=>`<div><dt>${title}</dt><dd>${detail}</dd></div>`).join('')}</dl>`;
const num=n=>n.toLocaleString('ko-KR',{maximumFractionDigits:3});
const won=n=>num(n)+'만 원';
const range=(a,b)=>a===b?won(a):num(a)+'~'+won(b);
let index=1, term=3, custom=0, picked=new Set(), note='', quote='', movie=0;
function calculate() {
  const [title,ad,ops]=plans[index];
  const months=index===0?1:term;
  const setup=months===3?0:20;
  const monthly=ad+ops;
  const items=[];
  let low=custom,high=custom;
  for(const key of picked){
    const [title,a,b]=extras[key];
    low+=a;high+=b;
    items.push(title+' '+range(a,b));
  }
  if(custom)items.push((note||'별도 제작비')+' '+won(custom));
  const first=monthly+setup;
  const sum=monthly*months+setup;
  const rows=[
    ['월 광고비',won(ad)],['월 제작·운영비',won(ops)],['월 합계',won(monthly)],
    ['초기 설정비',setup?won(setup):'3개월 계약 면제'],['추가 제작비',range(low,high)],
    ['첫 달 예상',range(first+low,first+high)],
    [months+'개월 합계',range(sum+low,sum+high)],
    ['부가세 10% 포함',range((sum+low)*1.1,(sum+high)*1.1)]
  ];
  const name=title+' · '+months+'개월';
  const text=['미래에프엠씨 네이버 GFA 예상 견적',name,...items,...rows.map(row=>row.join(' ')),'마지막 줄만 부가세를 포함합니다. 추가 촬영과 제작 범위에 따라 최종 금액이 달라질 수 있습니다.'].join('\n');
  return {name,rows,text};
}
function update(){
  const {name,rows,text}=calculate();
  quote=text;
  $('.ag-plan-title').textContent=name;
  $('.ag-result').innerHTML=rows.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
  $('.ag-custom-note').textContent=note;
  $('[data-ag-copy]').textContent='견적 복사';
  $('.ag-manual').hidden=true;
  for(const b of box.querySelectorAll('[data-ag-plan]'))b.setAttribute('aria-pressed',String(Number(b.dataset.agPlan)===index));
  for(const b of box.querySelectorAll('[data-ag-month]')) {
    b.disabled=!index&&Number(b.dataset.agMonth)>1;
    b.setAttribute('aria-pressed',String(Number(b.dataset.agMonth)===term));
  }
}
function costs(){
  return `<h3>네이버 GFA 월별 상품</h3>
  <p class="ag-note">월 광고비와 제작·운영비를 합친 금액입니다. 광고 문구 기획과 대상 설정을 포함합니다. 부가세 별도.</p>
  <div class="ag-plans" role="group" aria-label="월별 광고 상품">${plans.map(([name,a,b,n,r],i)=>
    `<button type="button" data-ag-plan="${i}">${name}<strong>월 ${won(a+b)}</strong><small>배너 ${n}종</small><small>${r}</small></button>`).join('')}</div>
  <div class="ag-controls" role="group" aria-label="계약 기간"><span>계약 기간</span>${[1,2,3].map(n=>`<button type="button" data-ag-month="${n}">${n}개월</button>`).join('')}</div>
  <div class="ag-calc">
    <div>
      <p class="ag-note">초기 설정비는 20만 원입니다. 3개월 계약 시 면제합니다. 체험형은 첫 달에만 이용할 수 있습니다.</p>
      <details ${picked.size?'open':''}><summary>추가 제작 선택 · 첫 달 1회</summary>
      ${extras.map(([name,a,b],i)=>`<label><input type="checkbox" data-ag-extra="${i}" ${picked.has(i)?'checked':''}>${name}<span>${range(a,b)}</span></label>`).join('')}</details>
      <label class="ag-extra">별도 협의한 제작비 <input type="number" value="${custom}" min="0" inputmode="decimal" step="any" data-ag-custom><span>만 원</span></label>
      <p class="ag-note ag-custom-note"></p>
      <details class="ag-examples"><summary>업종별 견적 불러오기</summary>
        <button type="button" data-ag-preset="1">음식점 · 기본형과 홍보영상</button>
        <button type="button" data-ag-preset="3">분양 · 프리미엄과 영상, 안내 페이지, 추적 설정</button>
      </details>
      <p class="ag-note">영상은 제공받은 자료를 기준으로 견적을 냅니다. 디자인 수정은 2회까지 포함하며 현장 촬영은 별도로 협의합니다.</p>
    </div>
    <div class="ag-card ag-summary">
      <div aria-live="polite" aria-atomic="true"><h4 class="ag-plan-title"></h4><dl class="ag-result"></dl></div>
      <small class="ag-note">마지막 줄만 부가세를 포함합니다. 인스타그램, 블로그, 신문 등 다른 매체 집행비는 별도입니다.</small>
      <div class="ag-actions"><button type="button" data-ag-copy>견적 복사</button><button type="button" data-ag-reset>초기화</button>${apply}</div>
      <textarea class="ag-manual" readonly hidden aria-label="복사할 견적"></textarea>
    </div>
  </div>`;
}
function consult() {
  return `<h3>어느 지역에서 어떤 일을 하시나요?</h3>
  <p class="ag-intro">광고를 보고 손님이 어디로 오면 좋을지 알려 주세요. 매장 예약을 늘릴 때와 분양 상담을 받을 때는 먼저 보여줄 장면도, 연결할 화면도 달라집니다.</p>
  <div class="ag-grid">
    <div class="ag-card"><h4>영상 제작</h4><p>사진과 영상이 있다면 먼저 활용합니다. 쇼츠와 가로 영상에 맞춰 장면의 순서와 길이, 자막을 달리합니다.</p></div>
    <div class="ag-card"><h4>매체 운영</h4><p>고객이 주로 찾는 지역을 정하고 월 예산에 맞춰 매체를 고릅니다. 광고를 본 뒤 실제로 들어온 예약과 문의를 구분해 보고합니다.</p></div>
  </div>
  <h4>광고주 상담 접수</h4>
  <p class="ag-intro">상호와 담당자 연락처, 업종과 지역을 접수 양식에 남겨 주세요. 담당자가 전화로 일정을 잡습니다.</p>
  <p class="ag-note">월 예산은 ‘상담 후 결정’을 고를 수 있습니다. 접수 비용은 없습니다.</p>
  <div class="ag-actions">${apply}${btn('plans','예상 견적 계산')}</div>`;
}
function gfa() {
  return `<h3>네이버 성과형 디스플레이 광고</h3>
  <p>GFA는 지역과 연령, 관심사를 고려해 네이버 메인과 피드 등에 사진이나 영상을 보여주는 광고입니다.</p>
  <div class="ag-grid">
    <div class="ag-card"><h4>평일 점심 손님을 늘리려면</h4><p>생면 파스타 한 접시를 먼저 보여주고 메뉴와 길찾기로 연결합니다. 점심시간에 들어온 문의와 예약을 따로 봅니다.</p></div>
    <div class="ag-card"><h4>주말 가족 모임을 늘리려면</h4><p>여럿이 한 상에 둘러앉은 사진에서 단체 예약 화면으로 연결합니다. 실제로 몇 팀이 예약했는지 확인합니다.</p></div>
  </div>
  ${list([['비용','월 예산을 정하면 설정에 따라 노출, 클릭 또는 영상 조회를 기준으로 광고비가 듭니다.'],['상담과 방문','분양 광고에서는 입지와 세대 정보를 먼저 보여주고 상담을 받습니다. 상담 신청과 방문을 나눠 집계합니다.'],['다음 달 운영','매체별 지출과 문의 한 건당 비용을 비교해 사진, 문구, 예산을 조정합니다.']])}
  <div class="ag-actions">${btn('plans','월별 상품과 예상 견적','ag-gold')}${btn('process','계정 연결 방법')}</div>`;
}
function processInfo() {
  return `<h3>고객 명의로 광고를 운영합니다</h3>
  <p>광고주는 본인 명의로 계정을 만들고 운영 권한을 위임합니다. 미래에프엠씨는 비밀번호를 받지 않습니다. 권한은 광고주가 언제든 회수할 수 있습니다.</p>
  <div class="ag-viewer"><video controls muted playsinline preload="metadata" aria-label="광고 계정 안내"></video>
    <div>${chapters.map(([,title,duration],i)=>`<button type="button" data-ag-movie="${i}">${title}<span>${duration}</span></button>`).join('')}</div></div>
  
  ${list([['광고주','계정 개설과 본인 인증을 마치고 담당자를 초대합니다.'],['미래에프엠씨','권한을 받은 뒤 광고를 등록합니다. 집행 비용과 예약, 문의 내역은 월간 보고서에 담습니다.']])}
  <div class="ag-actions">${btn('consult','광고 상담 안내','ag-gold')}${btn('plans','예상 견적 계산')}</div>`;
}
// 원본 6쪽에 개인 연락처가 있어 웹 소개서에는 기존 서비스와 상품 정보만 싣는다.
function catalog() {
  const sections=[
    ['네이버 검색·플레이스','매장을 찾은 손님이 위치를 확인하고 바로 예약할 수 있게 메뉴와 이용 방법을 정리합니다.'],
    ['네이버 GFA','상권과 생활권을 살펴 지역과 대상을 정하고 배너, 영상 광고를 운영합니다.'],
    ['인스타그램·페이스북','매장 분위기와 상품의 특징을 사진과 릴스로 소개합니다.'],
    ['홍보영상·쇼츠','기존 사진과 영상부터 살펴 촬영 범위를 정합니다. 게시할 화면에 맞춰 비율과 자막을 다듬습니다.'],
    ['블로그·광고용 안내 페이지','가격과 위치, 이용 방법을 한곳에 담고 예약이나 상담 신청으로 연결합니다.'],
    ['신문·지면 광고','독자층에 맞춰 매체를 고르고 문안과 디자인, 게재 협의까지 맡습니다.']
  ];
  return `<h3>부산에서 시작하는 지역 광고</h3>
    <p>미래에프엠씨는 부산을 기반으로 지역 매장과 전국 단위 브랜드의 광고를 기획하고 제작하는 종합광고대행사입니다.</p>
    <div class="ag-catalog">${sections.map(([title,copy],i)=>`<div class="ag-card"><h4><span class="ag-num">0${i+1}</span>${title}</h4><p>${copy}</p></div>`).join('')}</div>
    <p>광고가 나간 뒤에는 확인된 예약과 문의를 기준으로 다음 달 예산을 제안합니다.</p>
    <div class="ag-actions">${btn('plans','상품과 예상 견적','ag-gold')}${btn('consult','광고주 상담')}</div>`;
}

function showMovie(play) {
  const player=$('video');
  const [file,title]=chapters[movie];
  const path='process/media/'+file+'.mp4';
  player.setAttribute('aria-label',title);
  player.poster='process/media/'+file+'.jpg';
  player.src=typeof window.mediaPath==='function'?window.mediaPath(path):path;
  for (const b of box.querySelectorAll('[data-ag-movie]')){
    const on=Number(b.dataset.agMovie)===movie;
    b.classList.toggle('ag-selected',on);b.setAttribute('aria-pressed',String(on));
  }
  if(play)player.play()?.catch(()=>{});
}
function show(tab) {
  const current=Object.prototype.hasOwnProperty.call(tabs,tab)?tab:'consult';
  $('video')?.pause();
  box.innerHTML=`
    <div class="ag-head"><h2 id="ag-title">미래에프엠씨</h2><span>광고주 안내</span></div>
    <div class="ag-tabs" role="group" aria-label="광고주 안내 메뉴">${Object.entries(tabs).map(([key,label])=>`<button type="button" data-ag-tab="${key}" aria-label="${label}" aria-pressed="${current===key}">${label.split(' ').map(w=>`<span>${w}</span>`).join(' ')}</button>`).join('')}</div>
    <div class="ag-body" tabindex="0" aria-label="${tabs[current]}">${({plans:costs,gfa,process:processInfo,consult,catalog})[current]()}</div>`;
  if(current==='plans')update();
  if(current==='process')showMovie(false);
  if(!dialog.open)dialog.showModal();
  $('.ag-tabs button[aria-pressed=true]').focus({preventScroll:true});
}
dialog.addEventListener('close',()=>$('video')?.pause());
box.addEventListener('click',async e=>{
  const b=e.target.closest('button');
  if(!b||b.disabled)return;
  const d=b.dataset;
  if('agTab'in d)return show(d.agTab);
  if('agMovie'in d){movie=Number(d.agMovie);return showMovie(true);}
  if('agPlan'in d){
    index=Number(d.agPlan);term=index===0?1:term;
    update();
  }else if('agMonth'in d){
    term=Number(d.agMonth);update();
  }else if('agPreset'in d||'agReset'in d){
    const preset=Number(d.agPreset)||0;
    index=preset||1;term=3;custom=preset?(preset===1?30:150):0;
    note=preset?(preset===1?'홍보영상 1편 포함':'영상·안내 페이지·추적 설정 포함'):'';
    picked.clear();show('plans');
    if(preset) $('.ag-summary').scrollIntoView({block:'nearest',behavior:'instant'});
  }else if('agCopy'in d){
    const copy=quote;
    try{await navigator.clipboard.writeText(copy);if(copy===quote)b.textContent='복사 완료';}
    catch{
      if(!b.isConnected)return;
      const field=$('.ag-manual');field.value=copy;field.hidden=false;field.focus();field.select();b.textContent='선택한 견적을 복사하세요';
    }
  }
});
box.addEventListener('input',e=>{
  const d=e.target.dataset;
  if('agCustom'in d){
    const amount=Number(e.target.value);
    custom=Number.isFinite(amount)?Math.max(0,amount):0;
    note='';update();
  }else if('agExtra'in d){
    const id=Number(d.agExtra);
    if(e.target.checked)picked.add(id);else picked.delete(id);
    update();
  }
});
box.addEventListener('change',e=>{
  if('agCustom'in e.target.dataset)e.target.value=custom;
});
window.showBrief=show;
})();

