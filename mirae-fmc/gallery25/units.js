(() => {
'use strict';
const root = document.getElementById('units');
if (!root || root.dataset.unitReady) return;
root.dataset.unitReady = 'true';
const $ = s => root.querySelector(s);

// 시행사 타입별 면적표. 단위 ㎡, py는 분양 평형이고 n은 타입 전체 실 수.
const TYPES={
  A:{ex:122.4484,py:59.86,pz:57.8482,tr:45.3865,n:36,g:'l'}, B:{ex:81.52,py:39.85,pz:45.5725,tr:29.93,n:72,g:'l'},
  C:{ex:79.164,py:38.70,pz:45.5965,tr:31.075,n:72,g:'l'},   D:{ex:59.005,py:28.85,pz:43.5451,tr:30.18,n:70,g:'m'},
  E:{ex:54.6445,py:26.72,pz:45.2493,tr:23.22,n:72,g:'m'},   E1:{ex:52.948,py:25.89,pz:35.812,tr:19.78,n:72,g:'m'},
  E2:{ex:52.651,py:25.74,pz:35.551,tr:29.915,n:36,g:'m'},   F:{ex:48.936,py:23.92,pz:41.9385,tr:27.03,n:72,g:'s'},
  F1:{ex:46.6975,py:22.83,pz:29.8975,tr:16.225,n:36,g:'s'}, G:{ex:44.515,py:21.76,pz:30.5772,tr:18.018,n:36,g:'s'},
  H:{ex:36.5555,py:17.87,pz:21.9355,tr:26.81,n:36,g:'s'},
  PH1:{ex:247.257,py:120.88,pz:91.6485,tr:93.823,n:1,g:'ph'}, PH2:{ex:221.629,py:108.35,pz:107.9085,tr:73.26,n:1,g:'ph'},
  PH3:{ex:191.5851,py:93.66,pz:72.9374,tr:49.915,n:1,g:'ph'}, PH12:{ex:185.7208,py:90.80,pz:71.2654,tr:42.9425,n:1,g:'ph'},
  PH13:{ex:217.483,py:106.33,pz:49.117,tr:75.51,n:1,g:'ph'}, PH14:{ex:177.3627,py:86.71,pz:66.1404,tr:44.78,n:1,g:'ph'},
};
// 브리핑 4쪽 호수표. 3층의 11·12호는 없으며 16층은 설비층이다.
// 40층 도면명과 호수표의 일부 명칭이 달라 펜트하우스는 호수로 연결하지 않는다.
const towers = [
  { label:'101동', side:'동관', lines:[
    ['01','H','북동'],['02','G','동'],['03','E2','동'],['05','B','남'],['06','F1','남'],
    ['07','E','남'],['08','E','남'],['09','B','남'],['10','E1','남서'],['11','D','남서']
  ] },
  { label:'102동', side:'서관', lines:[
    ['12','D','남동'],['13','E1','남동'],['14','C','남'],['15','F','남'],
    ['16','F','남'],['17','C','남'],['18','A','남서']
  ] }
];
const codes = Object.keys(TYPES);
const groups = { all:'전체', s:'50㎡ 미만', m:'50㎡대', l:'일반 60㎡ 이상', ph:'펜트하우스' };
const views = { iso:'타입별 도면', overview:'건물 전체도', floors:'층별 호수', photo:'공간 사진', film:'세대 영상' };
const isDrawing = () => view === 'plan' || view === 'iso';
const inGroup = key => codes.filter(k => key === 'all' || TYPES[k].g === key);
const hasRoom = (f, c) => TYPES[c].g === 'ph' ? f === 40 : f >= (c === 'D' ? 4 : 3) && f < 40 && f !== 16;
const area = n => `${n}<span class="un-m">㎡</span>`;
const rooms = ['거실','주방','계단','중층','테라스'];
const finishes = ['밝은 목재','짙은 목재'];
const photos = [
  '밝은 마루에는 나무 벽이 이어지고, 짙은 마루에는 높은 창으로 빛이 길게 듭니다.',
  '조리대 앞에 서면 한쪽은 거실 창이, 다른 쪽은 키 큰 수납장이 눈에 들어옵니다.',
  '계단이 꺾이는 방향을 따라 시선을 옮겨 보세요. 두 집의 층계참이 서로 다릅니다.',
  '바닥 가까이 창이 열리고, 간접조명이 천장을 따라 번집니다.',
  '한 집은 유리창이 테라스를 감싸고, 다른 집은 거실을 따라 데크가 길게 이어집니다.'
];
// 두 세대 촬영본은 도면 코드와 무관하다. 시각은 각 투어 편집본 기준.
// 41·42·44번은 12월 17일에 새로 만든 목소리·음악 영상(interior-media 브랜치)을 쓴다.
// 40번은 main의 cinema/f40.mp4가 새 영상과 같은 파일이다.
const newSound = 'https://raw.githubusercontent.com/legoschool/legoschool.github.io/cf43ef8083337650f7e909f4f951b0d35ac6122a/';
const films = [
  {id:44, title:'밝은 마루, 짙은 마루', duration:'1:00', src:newSound+'44.wide.mp4',
    jumps:[[0,'두 세대'],[8,'밝은 목재'],[18,'간접조명'],[30,'짙은 목재'],[46,'테라스']]},
  {id:41, title:'일요일의 첫 손님', duration:'0:45', src:newSound+'41.wide.mp4',
    jumps:[[0,'거실'],[8,'현관'],[14,'주방'],[22,'거실 창가'],[28,'테라스'],[36.5,'중층 조명']]},
  {id:40, title:'해운대를 품은 하루', duration:'1:00',
    jumps:[[0,'조망'],[3,'주방'],[11,'거실'],[19,'계단'],[26,'중층'],[35,'테라스']]},
  {id:42, title:'계단 위 작은 서재', duration:'0:45', src:newSound+'42.wide.mp4',
    jumps:[[0,'퇴근길'],[4.75,'현관'],[6.83,'주방'],[12,'계단'],[20,'중층'],[26.5,'테라스']]}
];
const cuts = [
  [[1,22],[1,14],[0,14],[0,18],[1,28]],
  [[2,11],[0,36],[2,19],[2,26],[2,35]]
];
let view='iso', code='A', group='all', deck=0, floor=12, room=0, film=0, selectedLine='';
const svg = (d, size=20) => `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const next=svg('M9 5l7 7-7 7'), prev=svg('M15 5l-7 7 7 7');
const expand=svg('M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',18);
const go=svg('M5 12h14m-6-6 6 6-6 6',16);
const close=svg('M5 5l14 14M5 19 19 5');
const button = (action, value, text, on, label='') =>
  `<button type="button" data-un-${action}="${value}"${on==null?'':` aria-pressed="${on}"`}${label?` aria-label="${label}"`:''}>${text}</button>`;
const external = 'tel:0517530007';
const link = `<a class="un-call" href="${external}"><span>분양사무실</span>051-753-0007 ${go}</a>`;
const styles=document.createElement('style');
styles.textContent=`
#units {--un-gold:#e5c08b;--un-paper:#faf6ee;--un-dim:#c1c1bb;--un-line:#383b38;--un-surface:#191c1b;color:var(--un-paper);background:#101212;font:400 16px/1.5 Pretendard,'Apple SD Gothic Neo',sans-serif;letter-spacing:-.02em;word-break:keep-all;scroll-margin-top:78px}
#units *,#units *::before,#units *::after {box-sizing:border-box}
#units :where(h2,h3,h4,p,dl,dd,figure){margin:0}
#units [hidden]{display:none!important}
#units :is(button,a,select){font:inherit;letter-spacing:inherit;line-height:1.35;color:inherit;cursor:pointer;text-decoration:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
#units button,#units select {background:transparent;border:1px solid transparent;min-width:0;min-height:44px;border-radius:7px;padding:8px 12px;font-size:15px;font-weight:550;display:inline-flex;align-items:center;justify-content:center;gap:7px;transition:color .16s,background .16s,border-color .16s}
#units select {display:block;color-scheme:dark;background:var(--un-surface);border-color:var(--un-line);text-overflow:ellipsis}
#units button:disabled {opacity:.42;cursor:default}
#units :is(button,a,select,[tabindex]):focus-visible {outline:2px solid var(--un-paper);outline-offset:3px}
#units svg {flex:none;display:inline-block}
#units .un-wrap {max-width:1420px;padding:clamp(32px,5vw,78px) clamp(16px,4.6vw,70px);margin:auto}
#units .un-top {display:flex;gap:14px;align-items:end;justify-content:space-between;margin-bottom:20px}
#units h2 {font:650 clamp(27px,3.1vw,44px)/1.16 Pretendard,sans-serif;letter-spacing:-.045em;color:var(--un-paper);margin:0}
#units .un-top p,#units .un-lead {color:var(--un-dim);font-size:15px;margin:0}
#units .un-top p {text-align:right}
#units.un-inset .un-wrap {max-width:none;margin:0;padding:0 0 20px}
#units.un-inset .un-top {margin-bottom:10px}
#units.un-inset .un-top p {margin:0;text-align:left}
#units.un-inset .un-top h2 {position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden;white-space:nowrap}
#units .un-nav {display:grid;grid-template-columns:repeat(5,minmax(0,1fr));border-bottom:1px solid var(--un-line);margin-bottom:clamp(14px,2.2vw,28px)}
#units .un-nav button {position:relative;font-size:clamp(14px,1.35vw,18px);min-height:53px;color:var(--un-dim);padding:8px 2px;border-radius:0}
#units .un-nav button[aria-pressed=true]{color:var(--un-gold)}
#units .un-nav button[aria-pressed=true]::after {content:'';position:absolute;height:2px;bottom:-2px;left:0;right:0;background:currentColor}
#units .un-strip {display:flex;align-items:center;gap:4px;flex-wrap:wrap;min-width:0}
#units .un-strip button {color:var(--un-dim);background:var(--un-surface);flex:1 1 auto;white-space:nowrap}
#units .un-strip button[aria-pressed=true],#units .un-grid button[aria-pressed=true] {background:var(--un-gold);color:#151813}
#units .un-box {border:1px solid var(--un-line);border-radius:12px;background:var(--un-surface);overflow:hidden}
#units .un-layout {display:grid;gap:18px;grid-template-areas:'pick' 'drawing' 'facts';grid-template-columns:minmax(0,1fr)}
#units .un-pick {grid-area:pick;min-width:0}
#units .un-select {display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);gap:8px}
#units .un-select label {font-size:13px;display:block;color:var(--un-dim);min-width:0}
#units .un-select select {margin-top:5px;width:100%;padding:7px 6px;color:var(--un-paper)}
#units .un-types {display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin-top:14px}
#units .un-types button {padding:4px;font-size:16px}
#units .un-drawing {grid-area:drawing;display:flex;flex-direction:column}
#units .un-drawbar {display:flex;align-items:center;gap:12px;justify-content:space-between;padding:9px 12px}
#units .un-drawbar .un-strip {flex:1}
#units .un-drawbar .un-strip+.un-strip {border-left:1px solid #525551;padding-left:12px}
#units .un-drawbar button {padding:6px;font-size:14px}
#units .un-drawbar button[aria-pressed=true] {background:#343833;color:var(--un-gold)}
#units button.un-art {display:flex;flex:1;min-height:0;position:relative;padding:0;background:#fff;width:100%;cursor:zoom-in;overflow:hidden;border:0;border-radius:0;align-items:stretch}
#units .un-art img {display:block;object-fit:contain;object-position:center;width:100%;height:auto;max-height:550px;aspect-ratio:1100/935}
#units .un-art span {display:flex;gap:5px;align-items:center;justify-content:center;background:rgba(12,16,14,.85);color:#fff;position:absolute;bottom:12px;right:12px;border-radius:5px;padding:7px 10px;font-size:13px}
#units .un-foot {display:flex;justify-content:space-between;align-items:center;gap:6px;padding:3px 8px;text-align:center;font-size:14px}
#units .un-foot button {min-width:44px}
#units .un-facts {grid-area:facts;min-width:0;align-self:start}
#units .un-title {display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:6px;color:var(--un-dim);margin-bottom:12px;font-size:14px}
#units h3 {font:620 clamp(23px,2.4vw,32px)/1.25 Pretendard,sans-serif;letter-spacing:-.04em;color:var(--un-paper);margin:0}
#units .un-facts dl {display:grid;gap:10px;margin:0}
#units .un-facts dl>div {display:flex;align-items:baseline;justify-content:space-between;gap:12px}
#units .un-facts dl>div:first-child {padding:12px 0;border-block:1px solid var(--un-line)}
#units .un-facts dt {color:var(--un-dim);font-size:15px}
#units .un-facts dd {margin:0;font-size:17px;font-weight:550;font-variant-numeric:tabular-nums}
#units .un-facts dl>div:first-child dd {font-size:clamp(24px,2.2vw,32px);color:var(--un-gold);line-height:1.2}
#units .un-m {font-size:.85em;margin-left:3px}
#units .un-lines {border-top:1px solid var(--un-line);padding-top:12px;margin:16px 0;display:grid;gap:4px}
#units .un-lines p {margin:0;color:var(--un-dim);font-size:15px}
#units .un-lines button {padding:7px 0;justify-content:space-between;text-align:left;color:var(--un-gold)}
#units a.un-call {display:flex;gap:8px;align-items:center;justify-content:center;font-size:17px;min-height:50px;padding:10px 12px;border:1px solid #937f61;border-radius:8px;font-weight:650;color:var(--un-gold)}
#units .un-call span {font-size:15px}
#units .un-structure,#units .un-photos,#units .un-cinema {display:grid;gap:22px;align-items:start}
#units .un-structure h3,#units .un-photos h3,#units .un-cinema h3 {margin-bottom:12px}
#units .un-row {display:grid;align-items:center;gap:6px;padding:12px 14px;border-bottom:1px solid var(--un-line);font-size:15px;grid-template-columns:minmax(74px,21%) minmax(0,1fr) auto}
#units .un-row:last-child {border:0}
#units .un-row b {font-size:16px;font-weight:600;color:var(--un-gold)}
#units .un-row button {border:1px solid #555752;font-size:14px;padding:5px 10px}
#units .un-floorbar {display:flex;justify-content:space-between;align-items:center;gap:6px;padding-bottom:12px;border-bottom:1px solid var(--un-line);margin-bottom:18px}
#units .un-floorbar select {flex:1;font-size:17px;text-align:center}
#units .un-grid {display:grid;grid-template-columns:repeat(auto-fit,minmax(80px,1fr));gap:6px;margin:10px 0 18px}
#units .un-grid button {display:grid;justify-items:center;gap:2px;background:var(--un-surface);padding:10px 4px;border-color:var(--un-line)}
#units .un-grid strong {font-size:20px;line-height:1.35}
#units .un-grid small {color:inherit;font-size:13px;font-weight:400}
#units .un-grid button.un-matching {border-color:var(--un-gold);color:var(--un-gold)}
#units .un-tower h4 {margin:0;font-size:18px;font-weight:600}
#units .un-tower h4 span {color:var(--un-dim);font-size:14px;margin-left:7px;font-weight:450}
#units .un-floorlist {display:grid;gap:15px}
#units .un-pair {display:grid;grid-template-columns:1fr 1fr;gap:10px}
#units .un-pair .un-art {border-radius:9px;background:#20231f}
#units .un-pair .un-art img {aspect-ratio:9/16;max-height:none}
#units .un-pair .un-art span {bottom:7px;right:7px;padding:6px}
#units .un-pair figcaption {font-weight:600;padding:10px 0 0}
#units .un-pair figure {min-width:0;margin:0}
#units .un-pair figcaption button {font-size:14px;color:var(--un-gold);padding:6px 0;display:flex}
#units .un-rooms {margin:18px 0 12px}
#units .un-rooms button {padding-inline:9px}
#units .un-light {display:flex;align-items:center;padding:0;gap:8px}
#units .un-light button {color:var(--un-gold);padding-left:0;font-size:15px}
#units .un-screen {min-width:0}
#units .un-screen video {width:100%;height:auto;aspect-ratio:16/9;display:block;background:#070807;object-fit:contain;border-radius:10px}
#units .un-playlist {display:grid;gap:6px;margin-top:16px}
#units .un-playlist button {justify-content:flex-start;padding:7px;gap:12px;text-align:left}
#units .un-playlist button[aria-pressed=true] {background:var(--un-surface);border-color:#897655;color:var(--un-gold)}
#units .un-playlist img {width:31%;max-width:104px;aspect-ratio:16/9;object-fit:cover;border-radius:4px}
#units .un-playlist small {font-size:13px;display:block;color:var(--un-dim);margin-top:3px}
#units .un-cuts {margin-top:12px}
#units .un-cuts button {padding-inline:9px;font-size:14px}
#units .un-issue {padding:20px;background:var(--un-surface)}
#units .un-issue button {color:var(--un-gold);margin-left:8px}
#units dialog.un-zoom {padding:0;border:1px solid #4c504c;border-radius:12px;width:min(96vw,1460px);height:93vh;height:93dvh;max-width:96vw;max-height:95dvh;color:var(--un-paper);background:#101212;margin:auto;overscroll-behavior:contain;overflow:hidden}
#units .un-zoom[open] {display:flex;flex-direction:column}
#units .un-zoom::backdrop {background:rgba(0,0,0,.88)}
#units .un-zoom .un-foot {padding:6px 9px;flex-shrink:0}
#units .un-zoom .un-foot:last-child {justify-content:center}
#units .un-zoom button {font-size:18px}
#units .un-zoom output {min-width:56px}
#units .un-pan {min-height:0;flex:1;overflow:auto;background:#070807;overscroll-behavior:contain;touch-action:pan-x pan-y pinch-zoom}
#units .un-pan img {display:block;max-width:none;max-height:none;width:100%;height:100%;object-fit:contain}
#units .un-pan.un-white {background:white}
#units .un-sr {position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden;white-space:nowrap}
@media(hover:hover){
 #units button:not(:disabled):not([aria-pressed=true]):not(.un-art):hover {background:#303531;color:var(--un-paper)}
 #units a.un-call:hover {background:var(--un-gold);color:#101212}
}
@media(min-width:820px){
 #units .un-layout {grid-template-areas:'drawing pick' 'drawing facts';grid-template-columns:minmax(0,1.5fr) minmax(320px,1fr);grid-template-rows:auto 1fr;column-gap:clamp(24px,4vw,66px);row-gap:22px}
 #units .un-drawing {align-self:start;position:sticky;top:86px}
 #units .un-drawing .un-art img {max-height:min(56vw,64vh)}
 #units .un-structure {grid-template-columns:minmax(220px,1fr) minmax(0,2fr);gap:clamp(30px,5vw,78px)}
 #units .un-photos {grid-template-columns:minmax(250px,1fr) minmax(0,1.5fr);gap:clamp(30px,5vw,78px)}
 #units .un-pair {max-width:660px;width:100%;justify-self:end}
 #units .un-pair figcaption {display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:3px}
 #units .un-cinema {grid-template-columns:minmax(0,1.8fr) minmax(280px,1fr)}
 #units .un-row {padding:14px 20px;font-size:16px}
 #units .un-tower .un-grid {grid-template-columns:repeat(5,1fr)}
 #units .un-rooms {margin-top:28px}
}
@media(max-width:819px){
 #units .un-types {display:flex;overflow-x:auto;scrollbar-width:thin;padding:3px 0 5px;gap:5px;margin-top:8px}
 #units .un-types button {flex:0 0 auto;min-width:44px;padding-inline:10px;font-size:15px}
 #units .un-layout {gap:12px}
 #units .un-drawing .un-art img {max-height:480px}
 #units .un-facts {padding-top:4px}
 #units .un-top {display:block;margin-bottom:12px}
 #units .un-top p {text-align:left;margin-top:8px;font-size:14px}
 #units .un-pair {width:100%;max-width:580px;justify-self:center}
 #units .un-grid {grid-template-columns:repeat(4,minmax(0,1fr))}
 #units .un-cinema {gap:14px}
 #units .un-nav button {font-size:14px;line-height:1.4}
 #units .un-nav button span {display:block}
 #units .un-nav button {flex-direction:column;gap:0;padding:6px 1px 9px}
 #units .un-rooms button {padding:6px}
}
@media(max-width:399px){
 #units button,#units select {font-size:14px}
 #units .un-drawbar {padding:7px;gap:5px}
 #units .un-drawbar .un-strip+.un-strip {padding-left:5px}
 #units .un-drawbar button {font-size:13px;padding:4px 2px}
 #units .un-row {padding:9px 8px;font-size:14px;grid-template-columns:66px 1fr auto}
 #units .un-row b {font-size:14px}
 #units .un-nav button {font-size:13px}
 #units .un-grid {grid-template-columns:repeat(3,minmax(0,1fr))}
 #units .un-rooms button {padding:6px 4px;font-size:13px}
}
@media(prefers-reduced-motion:reduce){#units * {transition:none!important}}
`;
document.head.append(styles);

root.setAttribute('aria-labelledby','un-section-title');
root.classList.toggle('un-inset',Boolean(root.closest('#building')));
root.innerHTML=`
<div class="un-wrap">
  <div class="un-top">
    <h2 id="un-section-title">세대 둘러보기</h2>
    <p>오피스텔 616실 · 일반 11타입 · 펜트하우스 6타입</p>
  </div>
  <div class="un-nav" role="group" aria-label="세대 둘러보기 메뉴">${Object.entries(views).map(([k,t])=>button('mode',k,t.split(' ').map(w=>`<span>${w}</span>`).join(' '),false,t)).join('')}</div>
  <div class="un-stage"></div>
  <p class="un-sr" role="status"></p>
</div>
<dialog class="un-zoom" aria-labelledby="un-zoom-title">
  <div class="un-foot"><strong id="un-zoom-title"></strong>${button('close','',close,null,'닫기')}</div>
  <div class="un-pan" tabindex="0"><img alt=""></div>
  <div class="un-foot">${button('zoom',-1,'−',null,'축소')}<output>100%</output>${button('zoom',1,'+',null,'확대')}${button('zoom',0,'맞춤',null,'화면에 맞추기')}</div>
</dialog>`;
const stage=$('.un-stage'), nav=$('.un-nav'), dialog=$('.un-zoom'), pan=$('.un-pan');
const playBtn=(n,title)=>button('cut',n,`${title} ${go}`,null,`${title} 영상 보기`);
function picture(src,alt) {
  return `<button type="button" class="un-art" data-un-expand="1" aria-label="${alt} 크게 보기">
    <img loading="lazy" decoding="async" src="${src}" alt="${alt}"><span>${expand} 크게 보기</span>
    </button><div class="un-issue" hidden>사진을 불러오지 못했습니다.${button('retry',1,'다시 시도')}</div>`;
}
const roomNotes={"A": ["거실과 양옆 방 앞을 긴 테라스가 잇습니다. 일반형 중 전용면적이 가장 넓습니다.", 4], "B": ["남향 거실을 가운데 두고 양쪽으로 방이 나뉩니다. 주방 뒤쪽에도 바깥 공간이 있습니다.", 0], "C": ["주방과 거실 사이에 식탁을 놓고 창 쪽에 소파를 둡니다. 102동 14호와 17호 라인이 남향입니다.", 1], "D": ["집 앞뒤로 바깥 공간이 나뉩니다. 101동은 남서향, 102동은 남동향입니다.", 4], "E": ["긴 거실 한쪽에 식탁과 주방이 이어집니다. 중층 면적은 E1과 E2보다 넓습니다.", 3], "E1": ["거실 앞 모서리를 따라 테라스가 꺾입니다. 101동과 102동에서 방향을 고를 수 있습니다.", 4], "E2": ["거실 옆으로 화단이 길게 이어집니다. E1보다 테라스와 화단을 합친 면적이 약 10㎡ 넓습니다.", 4], "F": ["주방에서 거실까지 시선이 길게 이어집니다. 전용 50㎡ 미만 타입 중 중층이 가장 넓습니다.", 3], "F1": ["식탁 옆에 계단이 있습니다. 주방에서 바라보면 거실 끝으로 남향 테라스가 보입니다.", 2], "G": ["거실과 침실이 동향 창을 나란히 마주합니다. 두 공간 앞에 데크가 이어집니다.", 0], "H": ["평면이 ㄱ자로 꺾입니다. 거실과 침실 끝에 바깥 공간이 따로 있습니다.", 4], "PH1": ["넓은 거실을 중심으로 방들이 양쪽에 자리합니다. 17개 타입 중 전용면적이 가장 넓습니다.", 0], "PH2": ["거실과 식탁 옆으로 긴 테라스가 이어집니다. 여섯 펜트하우스 중 중층이 가장 넓습니다.", 3], "PH3": ["거실과 침실이 있는 쪽에서 긴 통로를 따라가면 별도의 방과 바깥 공간이 나옵니다.", 4], "PH12": ["거실과 식탁을 가운데 두고 한쪽에는 긴 방, 반대쪽에는 침실이 모여 있습니다.", 1], "PH13": ["집 가운데 거실과 식탁이 있습니다. 전면의 긴 테라스를 따라 양옆 방까지 이어집니다.", 0], "PH14": ["거실을 지나 평면이 꺾이는 지점에 별도의 공간이 있습니다. 주방과 거실은 넓게 맞닿습니다.", 0]};
function draw() {
  const d=TYPES[code], ph=d.g==='ph';
  const valid=inGroup(group);
  const index=(deck===0?4:2)-Number(view==='iso');
  const title=`${code}타입 · ${deck?'중층':'기본층'} ${view==='iso'?'입체도':'평면도'}`;
  const lines=towers.map(t=>{
    const match=t.lines.filter(line=>line[1]===code);
    if (!match.length) return '';
    const label=`${t.label} ${match.map(([no])=>no).join('·')}호 라인 · ${match[0][2]}향`;
    return button('mode','floors',`${label} ${go}`,null,`${label} 층별 호수 보기`);
  }).join('');
  const roomLabel=selectedLine?`${selectedLine} · ${code}타입`:`${code}타입`;
  return `<div class="un-layout">
    <div class="un-pick">
      <div class="un-select">
        <label>전용면적·구분<select data-un-group>${Object.entries(groups).map(([k,t])=>`<option value="${k}" ${k===group?'selected':''}>${t} (${inGroup(k).length})</option>`).join('')}</select></label>
        <label>타입 · 전용면적<select data-un-select>${valid.map(k=>`<option value="${k}" ${k===code?'selected':''}>${k} · ${TYPES[k].ex}㎡</option>`).join('')}</select></label>
      </div>
      <div class="un-strip un-types" role="group" aria-label="타입 선택">${valid.map(k=>button('code',k,k,k===code,`${k}타입 전용 ${TYPES[k].ex}㎡`)).join('')}</div>
    </div>
    <div class="un-drawing un-box">
      <div class="un-drawbar">
        <div class="un-strip" role="group" aria-label="층 선택">${button('deck',0,'기본층',!deck)}${button('deck',1,'중층',!!deck)}</div>
        <div class="un-strip" role="group" aria-label="도면 구분">${button('mode','iso','입체도',view==='iso')}${button('mode','plan','평면도',view==='plan')}</div>
      </div>
      ${picture(`property/type/${code.toLowerCase()}_${index}.webp`,title)}
      <div class="un-foot">${button('step',-1,prev,null,'이전 타입')}<span>${title}</span>${button('step',1,next,null,'다음 타입')}</div>
    </div>
    <div class="un-facts">
      <div class="un-title"><h3>${roomLabel}</h3><span>분양 ${d.py.toFixed(2)}평 · 총 ${d.n}실</span></div>
      <p class="layoutLine">${roomNotes[code][0]}</p><dl>${[['전용면적',d.ex],['중층',d.pz],['테라스·화단',d.tr]].map(([t,n])=>`<div><dt>${t}</dt><dd>${area(n)}</dd></div>`).join('')}</dl>
      <div class="un-lines">${ph?button('mode','floors',`40층 · 펜트하우스 ${go}`):`<p>${code==='D'?4:3}~15층 · 17~39층</p>${lines}`}</div>
      <div class="roomSamples"><button type="button" data-un-scene="photo"><img loading="lazy" alt="" src="cinema/a${roomNotes[code][1]}.webp"><span>모델하우스<br>${rooms[roomNotes[code][1]]} 사진</span></button><button type="button" data-un-scene="film"><img loading="lazy" alt="" src="cinema/b${roomNotes[code][1]}.webp"><span>모델하우스<br>${rooms[roomNotes[code][1]]} 영상 ▷</span></button></div>
      ${link}
    </div>
  </div>`;
}
function overview() {
  const bands=[
    ['옥상','수영장 · 골프 스윙장과 퍼팅장'],
    ['40층','펜트하우스 6실',40],
    ['17~39층','오피스텔 · 층마다 17실',17],
    ['16층','구조·설비층'],
    ['4~15층','오피스텔 · 층마다 17실',4],
    ['3층','오피스텔 15실',3],
    ['2층','구조·설비층'],
    ['1층·지하 1층','근린생활시설'],['지하 주차장','자주식 585대 계획']
  ];
  return `<div class="un-structure">
    <div><h3>지하 6층부터<br>지상 40층까지</h3><p class="un-lead">101동 동관과 102동 서관.<br>3층부터 39층까지 610실, 맨 위층에는 펜트하우스 6실이 있습니다.</p></div>
    <div class="un-box">${bands.map(([t,info,n])=>`<div class="un-row"><b>${t}</b><span>${info}</span>${n?button('level',n,`${n===40?'타입':'배치'} ${go}`,null,`${t} 배치 보기`):''}</div>`).join('')}</div>
  </div>`;
}
function floors() {
  const options=Array.from({length:38},(_,i)=>40-i);
  const list=towers.map(t=>{
    const lines=t.lines.filter(([,c])=>hasRoom(floor,c));
    const rooms=lines.map(([n,c,face])=>{
      const number=`${floor}${n}호`, match=c===code && (!selectedLine||selectedLine===number);
      return `<button type="button" data-un-unit="${c}" data-un-number="${number}" class="${match?'un-matching':''}" aria-label="${t.label} ${number} ${c}타입 ${face}향 도면 보기"><small>${number}</small><strong>${c}</strong><small>${face}향</small></button>`;
    }).join('');
    return `<div class="un-tower"><h4>${t.label} ${t.side}<span>${lines.length}실</span></h4><div class="un-grid">${rooms}</div></div>`;
  }).join('');
  const penthouses=`<div class="un-tower"><h4>펜트하우스 <span>6실</span></h4><div class="un-grid">${inGroup('ph').map(c=>button('unit',c,`<strong>${c}</strong><small>${TYPES[c].ex}㎡</small>`,c===code,`${c}타입 도면 보기`)).join('')}</div></div>`;
  return `<div class="un-structure"><div>
    <div class="un-floorbar">${button('up',-1,prev,null,'아래층')}
      <select aria-label="층 선택" data-un-floor>${options.map(n=>`<option value="${n}" ${n===floor?'selected':''}>${n}층${n===40?' · 펜트하우스':n===16?' · 설비층':''}</option>`).join('')}</select>${button('up',1,next,null,'위층')}</div>
    <p class="un-lead">${floor===16?'16층은 설비층입니다.':floor===40?'타입을 고르면 기본층과 중층 도면을 볼 수 있습니다.':'호수를 누르면 해당 타입의 입체도와 면적이 열립니다.'}</p>
    <div class="un-light">${button('mode','overview',`건물 전체도 ${go}`)}</div>
  </div><div>${floor===16?`<div class="un-strip">${button('level',15,'15층 배치')+button('level',17,'17층 배치')}</div>`:floor===40?penthouses:list}</div></div>`;
}
function photo() {
  return `<div class="un-photos"><div>
    <h3>두 세대의 마감과 조명</h3>
    <div class="un-strip un-rooms" role="group" aria-label="공간 선택">${rooms.map((r,i)=>button('room',i,r,room===i)).join('')}</div>
    <p class="un-lead">${photos[room]}</p>
    <div class="un-light">${playBtn('light','중층 간접조명 보기')}</div>
  </div>
  <div class="un-pair">${finishes.map((name,i)=>`<figure>${picture(`cinema/${i?'b':'a'}${room}.webp`,`${name} · ${rooms[room]}`)}<figcaption>${name}${playBtn(i,`${rooms[room]} 영상`)}</figcaption></figure>`).join('')}</div></div>`;
}
function cinema() {
  const f=films[film];
  return `<div class="un-cinema">
    <div class="un-screen">
      <video playsinline muted controls preload="metadata" aria-label="${f.title}" poster="media/cards23/${f.id}.jpg"></video>
      <div class="un-issue" hidden>영상을 불러오지 못했습니다.${button('film',film,'다시 재생')}</div>
      <a class="shortDownload" data-short="${f.id}.wide" download="하모니타워마브러스_${f.title}_가로 본편.mp4" aria-label="${f.title} 가로 본편 원본 다운로드 (MP4)">
        <svg class="ico" aria-hidden="true"><use href="#download"/></svg><span aria-live="polite">원본 다운로드</span>
      </a>
      <div class="un-strip un-cuts" role="group" aria-label="장면 바로 보기">${f.jumps.map(([t,title])=>button('seek',t,title,false,`${title} ${t}초부터 재생`)).join('')}</div>
      <div class="un-light">${button('mode','photo',`공간 사진 보기 ${go}`)}</div>
    </div>
    <div><h3>세대 투어</h3><div class="un-playlist">${films.map(({id,title,duration},i)=>
      button('film',i,`<img loading="lazy" src="media/cards23/${id}.jpg" alt=""><span>${title}<small>${duration}</small></span>`,i===film)).join('')}</div></div>
    </div>`;
}

let zoom=1;
function scale(nextScale) {
  const x=(pan.scrollLeft+pan.clientWidth/2)/pan.scrollWidth;
  const y=(pan.scrollTop+pan.clientHeight/2)/pan.scrollHeight;
  zoom=Math.max(1,Math.min(nextScale,4));
  const img=pan.querySelector('img');
  img.style.width=img.style.height=zoom*100+'%';
  pan.scrollLeft=pan.scrollWidth*x-pan.clientWidth/2;
  pan.scrollTop=pan.scrollHeight*y-pan.clientHeight/2;
  $('.un-zoom output').textContent=zoom*100+'%';
  $('[data-un-zoom="-1"]').disabled=zoom===1;
  $('[data-un-zoom="1"]').disabled=zoom===4;
}
function enlarge(b) {
  const image=b.querySelector('img'), big=pan.querySelector('img');
  if (typeof dialog.showModal!=='function') {window.open(image.src,'_blank','noopener');return;}
  $('#un-zoom-title').textContent=big.alt=image.alt;
  big.src=image.src;
  pan.classList.toggle('un-white',isDrawing());
  dialog.showModal();
  scale(1);
}
dialog.addEventListener('click',e=>{if (e.target===dialog)dialog.close();});
pan.addEventListener('dblclick',()=>scale(zoom===1?2:1));
function play(video,time) {
  video.currentTime=time;
  const promise=video.play();
  if (promise) promise.catch(()=>{ /* Native playback controls stay available. */ });
}
const playbackObserver='IntersectionObserver' in window?new IntersectionObserver(entries=>{
  for (const entry of entries) if(!entry.isIntersecting) entry.target.pause();
}, {threshold:0}):null;
function startVideo(time) {
  const v=$('video'), item=films[film];
  const path=item.src||`cinema/f${item.id}.mp4?v=arrival14`;
  v.muted=true;
  v.addEventListener('error',()=>{
    if(!v.isConnected)return;
    v.hidden=true;
    $('.un-screen .un-issue').hidden=false;
  },{once:true});
  v.addEventListener('timeupdate',()=>{
    const buttons=root.querySelectorAll('[data-un-seek]');
    buttons.forEach((b,i)=>{
      const active=v.currentTime>=item.jumps[i][0]&&(!item.jumps[i+1]||v.currentTime<item.jumps[i+1][0]);
      if (b.getAttribute('aria-pressed')!==String(active)) b.setAttribute('aria-pressed',String(active));
    });
  });
  v.src=typeof window.mediaPath==='function'?window.mediaPath(path):path;
  $('.un-screen .shortDownload').href=v.src;
  play(v,time);
  playbackObserver?.observe(v);
}
function choose(next,number='') {
  code=next;
  selectedLine=number;
  if(!inGroup(group).includes(code)) group='all';
  if(!hasRoom(floor,code)) floor=TYPES[code].g==='ph'?40:12;
}
function show(target,from=0) {
  const prior=$('video');
  if(prior) {
    playbackObserver?.unobserve(prior);
    prior.pause();
    prior.removeAttribute('src');
    prior.load();
  }
  const marked=isDrawing()?'iso':view;
  for(const b of nav.children) b.setAttribute('aria-pressed',String(b.dataset.unMode===marked));
  stage.innerHTML=isDrawing()?draw():({overview,floors,photo,film:cinema})[view]();
  if(view==='floors') {
    $('[data-un-up="-1"]').disabled=floor<=3;
    $('[data-un-up="1"]').disabled=floor>=40;
  }
  if(isDrawing()) {
    const strip=$('.un-types'), current=strip.querySelector('[aria-pressed=true]');
    strip.scrollLeft=current.getBoundingClientRect().left-strip.getBoundingClientRect().left+(current.offsetWidth-strip.clientWidth)/2;
  }
  if(view==='film') startVideo(from);
  const label=isDrawing()?$('.un-art img').alt:view==='floors'?floor+'층':view==='film'?films[film].title:view==='photo'?rooms[room]:views.overview;
  $('.un-sr').textContent=label;
  if(target) stage.querySelector(target)?.focus({preventScroll:true});
  root.dispatchEvent(new CustomEvent('units:change',{bubbles:true,detail:{code,view,deck:deck?'upper':'base',floor,number:selectedLine}}));
}
function scrollToSection() {
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.scrollIntoView({behavior:reduced?'instant':'smooth',block:'start'});
}
root.addEventListener('change',e=>{
  const s=e.target;
  if(s.hasAttribute('data-un-select')) {
    choose(s.value);
    show('[data-un-select]');
  }else if(s.hasAttribute('data-un-group')) {
    group=s.value;
    const active=inGroup(group);
    if(!active.includes(code)) choose(active[0]);
    show('[data-un-group]');
  }else if(s.hasAttribute('data-un-floor')) {
    floor=Number(s.value);selectedLine='';
    show('[data-un-floor]');
  }
});
root.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if (!b || b.disabled) return;
  const d=b.dataset;
  if ('unExpand'in d) return enlarge(b);
  if ('unClose'in d) return dialog.close();
  if ('unZoom'in d) return scale(+d.unZoom?zoom+Number(d.unZoom)*.5:1);
  if ('unRetry'in d) {
    const block=b.parentNode, art=block.previousElementSibling, img=art.querySelector('img');
    block.hidden=true;art.hidden=false;img.src=img.src;return;
  }
  if ('unSeek'in d) return play($('video'),Number(d.unSeek));
  let seek=0;
  let focus='', returnTop=false;
  if ('unScene'in d) {
    room=roomNotes[code][1];view=d.unScene;
    if(view==='film'){[film,seek]=cuts[1][room];focus='video';}
    returnTop=true;
  }else if ('unMode'in d) {
    if(view===d.unMode || (b.parentElement===nav && isDrawing() && d.unMode==='iso')) return;
    view=d.unMode;
    if(isDrawing() && !hasRoom(floor,code)) choose(code);
    if(!nav.contains(b)) {
      if(isDrawing()) focus=`[data-un-mode="${view}"]`;
      else {focus=view==='floors'?'[data-un-floor]':null;returnTop=true;}
    }
  }else if ('unCode'in d) {
    choose(d.unCode);
    focus=`[data-un-code="${code}"]`;
  }else if ('unStep'in d) {
    const keys=inGroup(group);
    choose(keys[(keys.indexOf(code)+Number(d.unStep)+keys.length)%keys.length]);
    focus=`[data-un-step="${d.unStep}"]`;
  }else if ('unDeck'in d) {
    deck=Number(d.unDeck);
    focus=`[data-un-deck="${deck}"]`;
  }else if ('unUnit'in d) {
    choose(d.unUnit,d.unNumber||'');deck=0;view='iso';
    focus='[data-un-select]';returnTop=true;
  }else if ('unLevel'in d || 'unUp'in d) {
    floor='unLevel'in d?Number(d.unLevel):Math.min(40,Math.max(3,floor+Number(d.unUp)));
    selectedLine='';view='floors';
    focus='unUp'in d?`[data-un-up="${d.unUp}"]:not(:disabled)`:'[data-un-floor]';
    returnTop='unLevel'in d;
  }else if ('unRoom'in d) {
    room=Number(d.unRoom);
    focus=`[data-un-room="${room}"]`;
  }else if ('unFilm'in d) {
    film=Number(d.unFilm);
    focus=`[data-un-film="${film}"]`;
    returnTop=true;
  }else if ('unCut'in d) {
    [film,seek]=d.unCut==='light'?[0,18]:cuts[Number(d.unCut)][room];
    view='film';focus='video';returnTop=true;
  }else return;
  show(focus,seek);
  if(returnTop && root.getBoundingClientRect().top<0) scrollToSection();
});
stage.addEventListener('error',e=>{
  const target=e.target;
  if (target.tagName!=='IMG')return;
  const art=target.closest('.un-art');
  if(art) {art.hidden=true;art.nextElementSibling.hidden=false;}
  else target.hidden=true;
},true);
window.openUnit=function(id,mode='iso'){
  const nextCode=String(id||code).toUpperCase().trim();
  if(!codes.includes(nextCode)) return false;
  if (dialog.open) dialog.close();
  group='all';deck=0;
  choose(nextCode);
  view=mode==='plan'||Object.prototype.hasOwnProperty.call(views,mode)?mode:'iso';
  show();
  scrollToSection();
  return true;
};
show();
})();

