// The property gallery and the agency portfolio share the same media player.
(()=>{
'use strict';
const api=window.mfcTheatre, program=document.querySelector('#showing');
if(!api||!program)return;
const all=api.library, byId=n=>all.find(m=>m.id===Number(n));
const paths={
 play:'M7 4v16l13-8Z',back:'m15 5-7 7 7 7',forward:'m9 5 7 7-7 7',
 search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0Z M16 16l6 6',
 close:'m6 6 12 12M6 18 18 6',check:'m4 12 5 5L20 6',
 history:'M3 11a9 9 0 1 1 2 7M3 5v6h6m3-4v5l3 2',
 heart:'M12 21S2 15 2 8.5C2 3 9 1 12 6c3-5 10-3 10 2.5C22 15 12 21 12 21Z',
 film:'M4 3h16v18H4zM8 3v18m8-18v18M4 8h4m8 0h4M4 16h4m8 0h4M8 12h8',
 stack:'M3 5h18M3 11h9M3 17h8M16 10v10l6-5Z',
 phone:'M7 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1ZM11 18h2',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 clear:'M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7'
};
const ic=k=>'<svg viewBox="0 0 24 24" aria-hidden="true" class="ico22 symbol22-'+k+'"><path d="'+paths[k]+'"/></svg>';
const esc=t=>String(t??'').replace(/[&<>"']/g,x=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[x]));
const store=(k,d)=>{try{return JSON.parse(localStorage.getItem('mfc22:'+k))??d}catch{return d}};
function save(k,v){try{localStorage.setItem('mfc22:'+k,JSON.stringify(v));return true}catch{return false}}
const format=t=>Math.floor(Math.round(t)/60)+':'+String(Math.round(t)%60).padStart(2,'0');
const agency=()=>document.body.classList.contains('is-agency');
const newest=()=>api.feed().releases[0];
const catalog=()=>all.filter(x=>agency()||x.tower);
const panel=document.createElement('div');panel.id='cinema22';
const $=s=>panel.querySelector(s);
const screen=document.getElementById('screening'), video=screen.querySelector('.mw-stage video');
const labels={all:'전체',drama:'드라마',tour:'세대 투어',promo:'일반 홍보',saved:'찜한 작품',history:'업로드 기록'};
const series=[26,39,59,23,56,53,51,50,55];
const poster=m=>'media/cards23/'+m.id+'.jpg';
const backdrop=m=>'media/series/'+m.id+'.jpg';
const duration=m=>m.versions.wide?.sec??Object.values(m.versions)[0].sec;
const favorites=new Set([store('picks',[])].flat().filter(id=>byId(id)));
const marks=new Map();
for(const item of [store('watch',[])].flat())if(item&&byId(item.id)&&Number.isFinite(item.at)&&item.at>0&&Number.isFinite(item.total)&&item.total>item.at&&typeof item.cut==='string')marks.set(item.id,item);
let selected='all',word='',feature=0,notif,scrollFlag=null,pulse=0;
const cycle=[26,39,59,23];
const leads={
 26:['우리 집으로 와　·　제1화','와인 잔 두 개, 작은 상자 하나. 오늘은 오지 말라는 엄마의 집에 딸이 찾아간다.'],
 39:['두 번의 일곱 살','이삿날 계단 위에서 찾은 낡은 스케치북. 비어 있던 나무 한 그루에 일곱 살 딸이 색을 입힌다.'],
 59:['사과 두 개','“할머니, 하나는 먹으면 안 돼.” 아이가 사과 한 알을 스케치북 옆에 살며시 옮겨 놓는다.'],
 23:['칫솔 하나','새집 열쇠를 손에 쥔 할머니에게 손녀가 분홍 칫솔을 내민다. “이거 두고 가도 돼?”']
};
panel.innerHTML=`
 <div class="cin-top"><h2></h2><div class="cin-actions">
 <button class="history22" type="button" data-tab="history">${ic('history')}업로드 기록</button>
 <button class="open-search22" type="button" aria-expanded="false" aria-controls="lookup22" aria-label="작품 검색">${ic('search')}</button>
 </div></div>
 <div id="lookup22" hidden><label>${ic('search')}<input aria-label="작품 검색어" placeholder="제목, 장면, 장소로 검색" type="search" autocomplete="off"></label>
 <button type="button" class="close-lookup" aria-label="검색 닫기">${ic('close')}</button></div>
 <div class="cin-pills" role="group" aria-label="상영 목록">
 ${['all','drama','tour','promo','saved'].map(t=>'<button type="button" data-tab="'+t+'">'+(t==='saved'?ic('heart'):'')+labels[t]+'</button>').join('')}
 </div>
 <div class="cin-feature" aria-label="추천 드라마" role="region"></div>
 <div class="cin-list"></div>
 <div class="cin-note" role="status"></div>`;
program.prepend(panel);
const list=$('.cin-list'),hero=$('.cin-feature'),lookup=$('#lookup22'),input=$('#lookup22 input');
function notify(msg){
 const note=$('.cin-note');note.textContent=msg;note.classList.add('on');clearTimeout(notif);notif=setTimeout(()=>note.classList.remove('on'),1950)
}
function heart(m){
 return `<button type="button" class="mark22" data-save="${m.id}" aria-pressed="${favorites.has(m.id)}" aria-label="${esc(m.title)} 찜" title="찜하기">${ic('heart')}</button>`
}
function showFeature(){
 const id=cycle[feature],m=byId(id),r=newest(),main=id===26;
 hero.innerHTML=`<div class="bill22"><img src="${backdrop(m)}" alt="" loading="lazy" decoding="async"></div>
 <div class="cin-copy">
 <div class="cin-kicker"><i></i>${main?esc(leads[id][0]):'추천 단편 드라마'}${main?'<span>'+r.version+'차 공개</span>':''}</div>
 <h3>${esc(m.title)}</h3><p>${esc(leads[id][1])}</p>
 <div class="cin-btns"><button type="button" class="now22" data-watch="${id}" data-kind="wide">${ic('play')}본편 재생 <small>${format(duration(m))}</small></button>
 ${main?'<button type="button" class="preview22" data-watch="26" data-kind="reel">'+ic('phone')+'예고편 <small>0:40</small></button>':'<button type="button" class="preview22" data-binge="'+id+'">'+ic('stack')+'연속 재생</button>'}
 ${heart(m)}</div>
 </div>
 <div class="bill-navigation"><span class="disclose22">광고 · 생성형 AI 연출</span>
 <div class="pips22">${cycle.map((n,i)=>'<button type="button" data-slide="'+i+'" aria-label="'+esc(byId(n).title)+' 소개" aria-pressed="'+(i===feature)+'"><i></i></button>').join('')}</div>
 <button type="button" data-turn="-1" aria-label="이전 추천작">${ic('back')}</button><button type="button" data-turn="1" aria-label="다음 추천작">${ic('forward')}</button></div>`;
}
function tile(m,progress){
 const id=m.id,r=progress?marks.get(id):null;
 const sec=r?r.total:duration(m);
 return `<article class="poster22">
 <button class="cover22" type="button" data-watch="${id}" ${r?'data-resume="yes"':''} aria-label="${esc(m.title)} ${r?'이어서 보기':'재생'}">
 <span class="cin-image"><img loading="lazy" decoding="async" src="${esc(poster(m))}" alt="">
 ${id===26?'<b>'+(r?.rev==='0'?'최초':(Number(r?.rev)||newest().version)+'차')+'</b>':''}
 <i>${ic('play')}</i><time>${format(sec)}</time>${r?'<span class="pct22" style="width:'+Math.min(100,Math.round(r.at/r.total*100))+'%"></span>':''}</span>
 <span class="cin-name">${esc(m.title)}</span>
 ${r?'<span class="remaining22">'+format(sec-r.at)+' 남음</span>':''}</button>
 ${heart(m)}${r?'<button class="forget22" type="button" data-forget="'+id+'" aria-label="'+esc(m.title)+' 이어 보기에서 삭제">'+ic('close')+'</button>':''}</article>`
}
function lane(title,rows,group='',resume=false){
 if(!rows.length)return '';
 return `<section class="row22"><div class="row-caption"><h3>${esc(title)} <small>${rows.length}편</small></h3>
 <div>${group==='drama'&&!agency()?'<button type="button" class="binge22" data-binge="'+rows[0].id+'">'+ic('stack')+'연속 재생</button>':''}
 ${group?'<button type="button" data-tab="'+group+'">모두 보기</button>':''}
 <button type="button" data-shift="-1" aria-label="${esc(title)} 이전">${ic('back')}</button>
 <button type="button" data-shift="1" aria-label="${esc(title)} 다음">${ic('forward')}</button></div></div>
 <div class="row-track">${rows.map(m=>tile(m,resume)).join('')}</div></section>`
}
function edges(el){
 if(!el.isConnected)return;
 const track=el.querySelector('.row-track'),max=track.scrollWidth-track.clientWidth;
 el.querySelector('[data-shift="-1"]').disabled=track.scrollLeft<3;
 el.querySelector('[data-shift="1"]').disabled=max-track.scrollLeft<3;
}
const date=iso=>esc(iso).slice(0,10).replaceAll('-','.'),hm=iso=>esc(iso).slice(11,16);
function log(){
 const f=api.feed(),r=f.releases[0];
 const states={published:'반영 완료',unchanged:'점검 완료',incomplete:'미완료',pending:'점검 중'};
 const checks=f.checks.filter(q=>q&&typeof q.at==='string'&&Object.hasOwn(states,q.state)).slice().sort((a,b)=>b.at.localeCompare(a.at));
 const err=document.querySelector('#wide').dataset.feed==='offline';
 return `<div class="journal22">
 <div class="journal-title"><div><span>우리 집으로 와　·　제1화</span><h3>업로드 기록</h3><p>오늘은 집에 오지 마 <i>·</i> 본편과 예고편 ${f.releases.length}개 버전</p></div>
 <button type="button" data-refresh>새로고침</button></div>
 ${err?'<p class="warn22">최신 기록을 불러오지 못해 마지막으로 확인한 목록을 표시합니다.</p>':''}
 <details class="checks22"><summary>시간별 점검 ${checks.length?'<span>'+date(checks[0].at)+' '+hm(checks[0].at)+' 예약 · '+states[checks[0].state]+'</span>':''}</summary>
 <p>한국 시간 기준입니다. 아래는 예약 시각이며 영상에는 실제 업로드 시각을 표시합니다.</p>
 <div>${checks.map(q=>'<span class="'+q.state+'">'+date(q.at)+' '+hm(q.at)+'  <b>'+states[q.state]+(q.state==='published'&&Array.isArray(q.versions)?' · '+q.versions.filter(Number.isSafeInteger).join(', ')+'차':'')+'</b></span>').join('')}</div>
 </details>
 <ol>${f.releases.map(x=>`<li>
 <div class="stamp22"><b>${x.version}차</b>${x===r?'<em>최신</em>':''}
 <time datetime="${esc(x.at)}">${date(x.at)}　${hm(x.at)}</time></div>
 <div class="note22"><h4>${esc(x.title)}</h4><p>${esc(x.note)}</p></div>
 <div class="versions22"><button class="now22" type="button" data-watch="26" data-kind="wide" data-rev="${x.version}" aria-label="${x.version}차 본편 재생">${ic('play')}본편 <small>3:25</small></button>
 <button type="button" data-watch="26" data-kind="reel" data-rev="${x.version}" aria-label="${x.version}차 예고편 재생">${ic('phone')}예고편 <small>0:40</small></button></div></li>`).join('')}</ol>
 <button type="button" class="orig22" data-watch="26" data-rev="0" data-kind="wide">최초 상영본 재생 ${ic('forward')}</button></div>`
}
function normalize(x){return x.toLowerCase().replace(/\s+/g,'')}
let skim,hoverTimer;
function endSkim(){
 clearTimeout(hoverTimer);
 if(skim){skim.pause();skim.removeAttribute('src');skim.load();skim.remove();skim=null}
}
list.addEventListener('pointerover',e=>{
 const card=e.target.closest('.cover22');
 if(!card||card.contains(e.relatedTarget)||!series.includes(+card.dataset.watch)||card.dataset.resume||e.pointerType!=='mouse'||navigator.connection?.saveData||!matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches)return;
 endSkim();
 hoverTimer=setTimeout(()=>{
  if(!card.isConnected||screen.open||document.hidden||!card.matches(':hover'))return;
  const t=skim=document.createElement('video');
  t.muted=true;t.defaultMuted=true;t.playsInline=true;t.tabIndex=-1;t.setAttribute('aria-hidden','true');
  t.onplaying=()=>t.classList.add('playing22');
  t.onended=()=>{if(t===skim)endSkim()};
  t.src=card.dataset.watch==='59'?'media/story22/opening59.mp4':'media/series/'+card.dataset.watch+'.mp4';
  card.querySelector('.cin-image').append(t);t.play().catch(()=>{if(t===skim)endSkim()})
 },420)
});
list.addEventListener('pointerout',e=>{
 const card=e.target.closest('.cover22');if(card&&!card.contains(e.relatedTarget))endSkim()
});
list.addEventListener('click',endSkim);document.addEventListener('visibilitychange',endSkim);
function render(){
 endSkim();
 const src=catalog(),q=normalize(word);
 $('.cin-top h2').textContent=agency()?'광고 제작 사례':'마브러스 상영관';
 const hist=selected==='history';
 panel.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tab===selected)));
 const featured=selected==='all'&&!q;
 hero.hidden=!featured;
 if(featured)showFeature();else hero.replaceChildren();
 const dr=series.map(byId).concat(src.filter(x=>x.group==='drama'&&!series.includes(x.id)));
 if(hist){list.innerHTML=log();return}
 const rows=selected==='drama'?dr:src;
 const items=rows.filter(m=>(selected==='all'||selected===m.group||(selected==='saved'&&favorites.has(m.id)))&&(!q||normalize([m.title,m.aka,m.client,labels[m.group],m.id===26?'우리 집으로 와 1화 예고편 엄마':'',...Object.values(m.versions).flatMap(x=>[x.title,x.quote,x.desc])].join(' ')).includes(q)));
 if(featured){
  const watching=[...marks.values()].filter(x=>src.some(m=>m.id===x.id)).sort((a,b)=>b.seen-a.seen).map(x=>byId(x.id));
  list.innerHTML=lane('이어서 보기',watching,'',true)+lane('드라마',dr,'drama')+lane('세대 투어',src.filter(m=>m.group==='tour'),'tour')+lane('일반 홍보',src.filter(m=>m.group==='promo'),'promo');
  list.querySelectorAll('.row22').forEach(el=>{edges(el);el.querySelector('.row-track').addEventListener('scroll',()=>edges(el),{passive:true})})
 }else{
  const empty=selected==='saved'&&!q?'마음에 드는 작품의 하트를 눌러 담아 보세요.':'검색 결과가 없습니다. 다른 제목이나 장소를 입력해 보세요.';
  list.innerHTML=`<div class="row-caption results22"><h3>${q?'검색 결과':labels[selected]} <small>${items.length}편</small></h3><div>${selected==='drama'&&items.length>1&&!q&&!agency()?'<button type="button" class="binge22" data-binge="26">'+ic('stack')+'연속 재생</button>':''}<button type="button" data-tab="all">전체 보기 ${ic('forward')}</button></div></div>
  ${items.length?'<div class="tiles22">'+items.map(m=>tile(m,false)).join('')+'</div>':'<p class="empty22">'+empty+'</p>'}`
 }
}
function route(){
 const m=location.hash.match(/^#(showing|portfolio)(?:-(all|tour|drama|promo|saved|history))?$/);
 selected=m?.[2]||'all';word=input.value='';lookup.hidden=true;$('.open-search22').setAttribute('aria-expanded','false');feature=0;render()
}
function gotoTab(id){
 const prefix=agency()?'#portfolio':'#showing';
 const hash=prefix+(id==='all'?'':'-'+id);
 if(hash!==location.hash)history.pushState(null,'',hash);
 route();program.scrollIntoView({behavior:'instant',block:'start'})
}
function toggleSearch(open){
 lookup.hidden=!open;$('.open-search22').setAttribute('aria-expanded',String(open));
 if(open){
  if(selected==='history'){selected='all';history.replaceState(null,'',agency()?'#portfolio':'#showing');render()}
  input.focus({preventScroll:true})
 }else{input.value=word='';render();$('.open-search22').focus({preventScroll:true})}
}
function cycleTo(i){feature=(i+cycle.length)%cycle.length;showFeature()}
function remember(){
 const id=+video.dataset.playId,t=video.currentTime,total=video.duration;
 if(!id||!total||!Number.isFinite(total)||t<.3)return;
 if(video.ended||total-t<=2)marks.delete(id);
 else if(t>=4)marks.set(id,{id,at:t,total,cut:video.dataset.playCut,rev:video.dataset.release,seen:Date.now()});
 save('watch',[...marks.values()].sort((a,b)=>b.seen-a.seen).slice(0,25))
}
video.addEventListener('timeupdate',()=>{if(Date.now()-pulse>2200){pulse=Date.now();remember()}});
for(const event of ['pause','ended'])video.addEventListener(event,remember);
window.addEventListener('pagehide',remember);
screen.addEventListener('close',()=>{
 if(selected!=='all'||word||screen.open)return;
 const rows=[...list.querySelectorAll('.row22')].map(el=>[el.querySelector('h3').firstChild.textContent,el.querySelector('.row-track').scrollLeft]);
 const focus=document.activeElement?.closest('#cinema22 [data-watch]');const id=focus?.dataset.watch;
 render();
 for(const [key,pos] of rows){
  const target=[...list.querySelectorAll('.row22')].find(n=>n.querySelector('h3').firstChild.textContent===key);
  if(target)target.querySelector('.row-track').scrollLeft=pos
 }
 if(id)panel.querySelector('[data-watch="'+id+'"]')?.focus({preventScroll:true});
});
panel.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.tab){gotoTab(d.tab);if(d.tab==='history')api.refresh();return}
 if(b.matches('.open-search22,.close-lookup')){toggleSearch(lookup.hidden);return}
 if(d.turn||d.slide!=null){
  const key=d.turn?'[data-turn="'+d.turn+'"]':'[data-slide="'+d.slide+'"]';
  cycleTo(d.turn?feature+Number(d.turn):Number(d.slide));$(key)?.focus({preventScroll:true});return
 }
 if(d.save){
  const id=+d.save;favorites.has(id)?favorites.delete(id):favorites.add(id);
  const stored=save('picks',[...favorites]);
  panel.querySelectorAll('[data-save="'+id+'"]').forEach(el=>el.setAttribute('aria-pressed',String(favorites.has(id))));
  if(selected==='saved')render();
  notify(stored?(favorites.has(id)?'찜한 작품에 담았습니다.':'찜한 작품에서 뺐습니다.'):'현재 화면에서만 저장됩니다.');return
 }
 if(d.forget){marks.delete(+d.forget);save('watch',[...marks.values()]);render();return}
 if(d.shift){
  const row=b.closest('.row22').querySelector('.row-track');
  row.scrollBy({left:(row.clientWidth*.92)*Number(d.shift),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});return
 }
 if(d.watch){
  const r=d.resume?marks.get(+d.watch):null;
  const revision=d.rev!=null?+d.rev:r?.rev?+r.rev:undefined;
  api.watch(+d.watch,r?.cut||d.kind,revision,r?.at||0);return
 }
 if(d.binge){
  const id=+d.binge,i=series.indexOf(id);
  api.watch(id,undefined,null,0,series.slice(i).concat(series.slice(0,i)));return
 }
 if(b.matches('[data-refresh]')){
  b.disabled=true;b.textContent='확인 중…';
  const ok=await api.refresh();
  if(selected==='history')render();notify(ok?'최근 기록을 확인했습니다.':'연결을 확인해 주세요.');return
 }
});
let slideX=0,slideY=0;
hero.addEventListener('touchstart',e=>{slideX=e.touches[0].clientX;slideY=e.touches[0].clientY},{passive:true});
hero.addEventListener('touchend',e=>{
 const dx=e.changedTouches[0].clientX-slideX,dy=e.changedTouches[0].clientY-slideY;
 if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.7)cycleTo(feature+(dx<0?1:-1))
},{passive:true});
input.oninput=()=>{word=input.value;render()};
input.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();toggleSearch(false)}};
panel.onkeydown=e=>{
 const row=e.target.closest('.row-track');
 if(!row||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
 const nodes=[...row.querySelectorAll('.cover22')],i=nodes.indexOf(e.target);
 if(i<0)return;e.preventDefault();
 const go=e.key==='Home'?0:e.key==='End'?nodes.length-1:i+(e.key==='ArrowLeft'?-1:1);
 nodes[go]?.focus()
};
function updated(){
 const el=document.querySelector('.log22'),r=newest();
 el.innerHTML='<strong>'+r.version+'차 · '+date(r.at).slice(5)+' '+hm(r.at)+'</strong>업로드 기록 <span>↗</span>';
 if(!screen.open)render()
}
document.addEventListener('release22',updated);
window.addEventListener('resize',()=>{cancelAnimationFrame(scrollFlag);scrollFlag=requestAnimationFrame(()=>list.querySelectorAll('.row22').forEach(edges))});
window.addEventListener('hashchange',()=>{if(!screen.open)route()});
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');
 if(a&&/^#(showing|portfolio)/.test(a.hash)&&a.hash===location.hash)route()
});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)api.refresh()});
setInterval(()=>{if(!document.hidden&&!screen.open)api.refresh()},300000);
route();updated();program.classList.add('ready22');
if(/^#(showing|portfolio)/.test(location.hash))requestAnimationFrame(()=>program.scrollIntoView({block:'start',behavior:'instant'}))
})();
