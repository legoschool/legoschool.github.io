(()=>{
'use strict';
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],ic=id=>'<svg class="ico" aria-hidden="true"><use href="#'+id+'"/></svg>';
const watch=$('#screen'),film=$('#movie'),opening=$('#opening'),preview=$('#dramaFeature video'),first=$('#toggle'),second=$('#pauseDrama'),brief=$('#brief');
const touch=matchMedia('(max-width:740px)'),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const dur=n=>Math.floor(n/60)+':'+String(Math.round(n%60)).padStart(2,'0');
let peek,hold,peekTarget;
let edition=publicEdition,current='',list=[],back='',fromBtn=null,activeShelf=null,tab=0,swipeY=0,swipeX=0,swipeT=0,pending=0,viewSession=false;
const portrait=k=>cut(k)?.vertical;
const item=k=>movies[String(k).split('.')[0]],cut=k=>item(k)?.v[String(k).split('.')[1]];
const key=(id,prefer)=>{let m=movies[id];if(!m)return null;return id+'.'+(m.v[prefer]?prefer:m.v.wide?'wide':Object.keys(m.v)[0])};
const campaignData=[{"id":67,"title":"집 보러 온 댕대리","quote":"햇볕을 따지던 손님이 갑자기 조용해졌다.","kind":"반려견 코미디","sec":17},{"id":68,"title":"딱 한 팀만 받는 카페","quote":"“여기 카페 어디야? 나도 예약할래.”","kind":"채팅 드라마","sec":19},{"id":69,"title":"우리 집 비트","quote":"잔을 놓고 계단을 밟고 책을 넘기면 한 곡이 된다.","kind":"뮤직비디오","sec":18},{"id":70,"title":"어디서 들릴까요?","quote":"역 안내 방송, 어묵 장수, 그리고 마지막 힌트.","kind":"라디오 퀴즈","sec":21},{"id":71,"title":"퇴근길 결승전","quote":"거실에 도착한 순간, 서재에 두고 온 게 생각났다.","kind":"스포츠 중계","sec":18.5},{"id":72,"title":"엄마는 어떻게 알았을까?","quote":"몰래 끓인 라면. 부엌 위 창문에 단서가 있다.","kind":"추리극","sec":19.5},{"id":73,"title":"가장 먼저 이사 온 건","quote":"짐도 풀기 전, 계단 끝에 먼저 온 손님이 있다.","kind":"건축 단편","sec":20},{"id":74,"title":"해운대 한 판","quote":"어묵과 파도를 모은 갈매기. 열쇠는 어디에?","kind":"레트로 아케이드","sec":20}];
const campaign=campaignData.map(({id,title,quote,kind,sec})=>{
 const url='gallery26/'+id;
 movies[id]={title,quote,group:'campaign',tower:true,tag:'해운대 하모니타워마브러스',
  v:{tall:{t:title,kind,sec,vertical:true,src:url+'.mp4',art:url+'.jpg'}}};
 return id+'.tall';
});
const shorts=[...campaign,
 '66.tall','65.trailer','36.tall','59.tall','60.tall','56.short-tall','64.tall','39.tall','62.tall','55.short-tall','23.tall','61.tall','63.tall','51.short-tall','53.short-tall','40.reel','52.ad-tall','50.ad-tall','57.ad-tall','58.ad-tall','54.ad-tall','51.ad-tall','55.ad-tall','56.ad-tall','53.ad-tall','35.tall','33.tall','34.tall','3.tall','4.tall','5.tall','26.trailer'];
const types=[['전체',shorts],['광고 시리즈',campaign],['짧은 광고',['66.tall','36.tall','40.reel',...shorts.filter(x=>x.endsWith('.ad-tall'))]],['집과 동네',shorts.filter(x=>[3,4,5,33,34,35,60,61,62,63,64].includes(parseInt(x)))],['드라마',shorts.filter(x=>item(x).group==='drama'&&!x.endsWith('.ad-tall'))]];
const dramas=[65,59,26,39,23,56,50,55,51,53,52,54,58,57].map(n=>key(n,'wide')).concat(['56.short-tall','55.short-tall','53.short-tall','51.short-tall']);
const rooms=[40,42,44,41,43,35,64,33,57,3,5,34].map(n=>key(n,'wide'));
const town=[60,61,62,63,4,1,2,36].map(n=>key(n,'wide'));
const brand=Object.keys(movies).filter(x=>!movies[x].tower).sort((a,b)=>Number(movies[b].group==='drama')-Number(movies[a].group==='drama')).map(n=>key(n,'wide'));
const system={shelfShort:shorts,shelfRoom:rooms,shelfDrama:dramas,shelfTown:town,shelfBrand:brand};
const descript=k=>{let m=item(k),v=cut(k),format=k.split('.')[1];if(m.group==='campaign')return v.kind;if(format==='trailer')return '예고편';if(format.startsWith('ad'))return '짧은 광고';if(format.startsWith('short'))return '단편 드라마';if(!m.tower)return m.tag;if(m.group==='promo'&&['52','54','57','58'].includes(k.split('.')[0])&&format==='wide')return '라이프스타일';return({tour:'세대 투어',drama:'드라마',promo:parseInt(k)===66?'쇼츠':([60,61,62,63,4].includes(parseInt(k))?'집과 동네':'홍보 영상')})[m.group]};
const describe=k=>({'56.short':'책 한 권, 의자 두 개. 둘이 사는 집에서 각자 편한 자리를 찾습니다.','56.short-tall':'둘이 사는 집에서 각자 편한 자리를 찾습니다.','55.short-tall':'아침엔 각자의 속도로, 저녁엔 한 식탁에서 만납니다.','53.short-tall':'오랜만에 만나는 친구들과 이번에는 집에서 모이기로 했습니다.','51.short-tall':'퇴근하고 나면 계단 위에서 나만의 시간이 시작됩니다.','40.spot':'커피 한 잔을 들고 어디에 앉을까요?','40.reel':'창가, 중층, 테라스. 우리 집에서 좋아하는 자리 세 곳을 고릅니다.'}[k]||item(k).quote);
function tile(k){
 let v=cut(k);
 if(item(k).group==='campaign'){
  const no=String(campaign.indexOf(k)+1).padStart(2,'0');
  return '<button type="button" class="tile seriesTile" data-key="'+k+'" aria-label="'+esc(no+'편 '+v.t+' · '+v.kind+' · '+dur(v.sec)+' 재생')+'"><span class="art"><img loading="lazy" decoding="async" src="'+esc(v.art)+'" alt=""><time>'+dur(v.sec)+'</time><span class="playIcon">'+ic('play')+'</span></span><small>'+no+' <span>·</span> '+esc(v.kind)+'</small><strong>'+esc(v.t)+'</strong><span class="seriesQuote">'+esc(item(k).quote)+'</span></button>';
 }
 return '<button type="button" class="tile" data-key="'+k+'" aria-label="'+esc(v.t)+' '+descript(k)+' '+dur(v.sec)+' 재생"><span class="art"><img loading="lazy" decoding="async" src="'+esc(v.art)+'" alt=""><time>'+dur(v.sec)+'</time><span class="playIcon">'+ic('play')+'</span></span><strong>'+esc(v.t)+'</strong><small>'+esc(descript(k))+'</small></button>'
}
function downloadLink(k){
 const v=cut(k),label=k.endsWith('.trailer')?'세로 예고편':'쇼츠';
 const title=v.t.replace(/[\\/:*?"<>|]/g,'').trim();
 const name='하모니타워마브러스_'+title+'_'+label+'.mp4';
 return '<a class="shortDownload" data-short="'+esc(k)+'" href="'+esc(mediaPath(v.src))+'" download="'+esc(name)+'" aria-label="'+esc(v.t+' '+label)+' 원본 다운로드 (MP4)">'+ic('download')+'<span aria-live="polite">원본 다운로드</span></a>';
}
function shortCard(k){
 return '<div class="shortCard">'+tile(k)+downloadLink(k)+'</div>';
}
// The release feed can replace a local trailer with a cross-origin MP4.
async function saveRemote(e){
 const link=e.target.closest('a.shortDownload');
 if(!link||link.origin===location.origin||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 e.preventDefault();
 if(link.hasAttribute('aria-busy'))return;
 const text=link.querySelector('span'),url=link.href,filename=link.download;
 link.setAttribute('aria-busy','true');
 text.textContent='준비 중…';
 try{
  const response=await fetch(url,{signal:AbortSignal.timeout(120000)});
  if(!response.ok)throw new Error('MP4 unavailable');
  const blob=await response.blob();
  if(!blob.size||!blob.type.startsWith('video/mp4'))throw new Error('Invalid MP4');
  const save=document.createElement('a');
  save.href=URL.createObjectURL(blob);
  save.download=filename;
  (watch.open?watch:document.body).append(save);
  save.click();
  save.remove();
  setTimeout(()=>URL.revokeObjectURL(save.href),60000);
  text.textContent='원본 다운로드';
 }catch{
  text.textContent='다시 다운로드';
 }finally{
  link.removeAttribute('aria-busy');
 }
}
$('#shelfShort').addEventListener('click',saveRemote);
const shortSave=$('#shortSave');
shortSave?.addEventListener('click',saveRemote);
function layout(name,items){
 const shelf=$('#'+name);system[name]=items;shelf.innerHTML=items.map(name==='shelfShort'?shortCard:tile).join('');shelf.scrollLeft=0;
 let nav=$('[data-shelf="'+name+'"]');
 nav.innerHTML='<button class="more" aria-expanded="false" aria-controls="'+name+'"></button><button class="round" aria-label="목록 왼쪽">'+ic('back')+'</button><button class="round" aria-label="목록 오른쪽">'+ic('forward')+'</button>';
 let [expand,left,right]=nav.querySelectorAll('button');
 function state(){let open=shelf.classList.contains('expanded');left.hidden=right.hidden=open;left.disabled=shelf.scrollLeft<5;right.disabled=shelf.scrollLeft+shelf.clientWidth>shelf.scrollWidth-5;expand.setAttribute('aria-expanded',open);expand.innerHTML=ic('grid')+(open?'접기':'모두 보기')}
 expand.onclick=()=>{shelf.classList.toggle('expanded');shelf.scrollLeft=0;state()};
 left.onclick=()=>shelf.scrollBy({left:-.77*shelf.clientWidth,behavior:'smooth'});right.onclick=()=>shelf.scrollBy({left:.77*shelf.clientWidth,behavior:'smooth'});
 shelf.onscroll=state;shelf.update=state;requestAnimationFrame(state)
}
function filter(i){
 stopPeek();tab=i;
 const seriesFilter=types[i][1]===campaign;
 $('#seriesBar').hidden=!seriesFilter;
 $('#shelfShort').classList.toggle('seriesList',seriesFilter);$('#shortNum').textContent=types[i][1].length+'편';
 all('#shortFilter button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));layout('shelfShort',types[i][1])
}
$('#shortFilter').innerHTML=types.map(([s],i)=>'<button type="button" data-i="'+i+'">'+s+'</button>').join('');
$('#shortFilter').onclick=e=>{const b=e.target.closest('button');if(b){
  const i=+b.dataset.i;filter(i);
  if(!watch.open&&(location.hash==='#campaign'||i===1))history.replaceState(history.state,'',i===1?'#campaign':'#shorts');
 }};
filter(0);layout('shelfDrama',dramas);layout('shelfRoom',rooms);layout('shelfTown',town);layout('shelfBrand',brand);
$('#dramaNum').textContent=dramas.length+'편';
const dramaTabs=$('#dramaFilter');
dramaTabs.innerHTML='<button aria-pressed="true">마브러스</button><button aria-pressed="false">다른 브랜드 드라마</button>';
dramaTabs.onclick=e=>{if(!e.target.matches('button'))return;
 const other=e.target===dramaTabs.lastElementChild;
 for(let b of dramaTabs.children)b.setAttribute('aria-pressed',b===e.target);
 const films=other?brand.filter(k=>item(k).group==='drama'):dramas;$('#dramaNum').textContent=films.length+'편';
 $('#dramaFeature').hidden=other;layout('shelfDrama',films);sync()
};
const agencyBtn=$('#agencyToggle');
function portfolio(show){$('#archive').hidden=!show;agencyBtn.setAttribute('aria-expanded',show);agencyBtn.innerHTML=(show?'제작 사례 접기':'다른 제작 사례')+ic('forward');requestAnimationFrame(()=>$('#shelfBrand').update())}
agencyBtn.onclick=()=>portfolio($('#archive').hidden);
if(/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent))$('#road').href='https://m.map.kakao.com/actions/detailMapView?panoId=1202336738&pan=69&tilt=-30&fromAppLink=true&zoom=-2';
function head(){
 $('#topbar').classList.toggle('solid',scrollY>28);
 let which=all('[data-hall]').filter(a=>a.getBoundingClientRect().top<Math.min(innerHeight*.34,235)).pop()?.id;
 if($('#agency').getBoundingClientRect().top<innerHeight*.4)which=null;
 all('#topbar nav a').forEach(a=>a.hash==='#'+which?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))
}
addEventListener('scroll',head,{passive:true});addEventListener('resize',()=>{head();all('.rail').forEach(el=>el.update())});head();
function stop(v){v.pause();v.removeAttribute('src');v.load()}
const spotlights=new Map([[opening,first],[preview,second]]);
let paused=new Set(reduced?[opening,preview]:[]),onScreen=new Set();
function sync(){
 const busy=document.hidden||!!$('dialog[open]')||!!$('#units video:not([data-bg])')&&!$('#units video').paused;
 for(let [v,b] of spotlights){
  if(paused.has(v)||busy||!onScreen.has(v)){v.pause();continue}
  if(v.dataset.tease&&!v.src)v.src=v.dataset.tease;
  v.muted=true;v.play().catch(()=>{})
 }
}
for(let [v,b] of spotlights){
 const update=()=>{b.innerHTML=ic(v.paused?'play':'pause');b.setAttribute('aria-label',(v===opening?'배경 영상':'드라마 미리보기')+(v.paused?' 재생':' 일시정지'))};
 b.onclick=()=>{if(v.paused){paused.delete(v);onScreen.add(v)}else paused.add(v);sync()};
 v.onplay=v.onpause=update;update();
 new IntersectionObserver(([e])=>{if(e.isIntersecting)onScreen.add(v);else onScreen.delete(v);sync()},{threshold:0.04}).observe(v)
}
opening.ontimeupdate=()=>{$('.elapsed i').style.transform='scaleX('+(opening.currentTime/opening.duration||0)+')'};

function stopPeek(){clearTimeout(hold);peekTarget=null;if(peek){stop(peek);peek.remove();peek=null}}
function teaser(btn){
 if(!btn||reduced||watch.open||btn===peekTarget)return;stopPeek();peekTarget=btn;
 hold=setTimeout(()=>{
  if(!btn.isConnected||document.hidden)return;
  let v=peek=document.createElement('video');let k=btn.dataset.key;
  v.muted=v.defaultMuted=true;v.playsInline=true;v.disablePictureInPicture=true;v.tabIndex=-1;v.setAttribute('aria-hidden','true');
  v.src=mediaPath(cut(k).src);v.onloadedmetadata=()=>{if(Number.isFinite(v.duration))v.currentTime=Math.min(4,v.duration*.1)};
  v.ontimeupdate=()=>{if(v.currentTime>Math.min(4,v.duration*.1)+5)v.currentTime=Math.min(4,v.duration*.1)};
  v.onplaying=()=>v.classList.add('ready');btn.querySelector('.art').append(v);v.play().catch(()=>{})
 },340)
}
document.addEventListener('pointerover',e=>{if(e.pointerType==='mouse')teaser(e.target.closest('.tile'))});
document.addEventListener('pointerout',e=>{if(peekTarget&&!peekTarget.contains(e.relatedTarget))stopPeek()});
document.addEventListener('focusin',e=>{if(e.target.matches('.tile:focus-visible'))teaser(e.target);else stopPeek()});
document.addEventListener('scroll',stopPeek,{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{sync();if(document.hidden){stopPeek();if(!film.paused)film.pause()}else feed()});
$('#units').addEventListener('play',()=>{stopPeek();sync()},true);$('#units').addEventListener('pause',sync,true);
const sceneTimes={65:[[0,"엄마의 목소리"],[5.4,"커피 한 잔"],[13.75,"토요일의 약속"],[18.9,"아침 산책"],[23.15,"시장 어묵"],[27.4,"바다에서"],[31.9,"통화"],[40.7,"문 앞"],[47.35,"이번 주말"],[51.55,"테라스"]],60:[[0,'중동역'],[5,'해운대역'],[10,'센텀시티']],61:[[0,'문화관'],[5,'조깅트랙'],[10,'키즈파크']],66:[[3,'세대 투어'],[6,'입지'],[9,'테라스'],[12,'드라마']]};
const chooseList=k=>{if(!item(k).tower)return brand;if(k.endsWith('trailer')||shorts.includes(k))return shorts;if(dramas.some(i=>item(i)===item(k)))return dramas;return (item(k).group==='tour'?rooms:town)};
const selectedIndex=()=>{let i=list.indexOf(current);if(i<0)i=list.findIndex(c=>item(c)===item(current));return Math.max(0,i)};
const nextKey=inc=>list[(selectedIndex()+inc+list.length)%list.length];
function go(inc){
 if(seriesMode&&(selectedIndex()+inc<0||selectedIndex()+inc>=list.length))return;
 if(list.length)play(nextKey(inc))
}
function controls(k){
 const [id,kind]=k.split('.'),m=item(k),v=cut(k);
 watch.classList.toggle('vt',v.vertical);watch.classList.toggle('main26',id==='26');
 if(shortSave)shortSave.innerHTML=shorts.includes(k)?downloadLink(k):'';
 $('#title').textContent=v.t;$('#kind').textContent=descript(k)+'  ·  '+dur(v.sec);$('#story').textContent=describe(k);
 let labels={wide:'가로 본편',tall:'세로 본편',short:'단편 가로','short-tall':'단편 세로',ad:'광고 가로','ad-tall':'광고 세로',trailer:'세로 예고편',reel:'세 자리',spot:'15초 광고'};
 if(id==='65'||id==='26')labels.wide='본편';
 const variants=Object.entries(m.v);
 $('#cuts').innerHTML=variants.length>1?variants.map(([j,x])=>'<button data-cut="'+id+'.'+j+'" aria-pressed="'+(j===kind)+'">'+(labels[j]||esc(x.kind))+' '+dur(x.sec)+'</button>').join(''):'';
 $('#chapters').innerHTML=kind!=='trailer'&&sceneTimes[id]?sceneTimes[id].map(([sec,s])=>'<button data-seek="'+sec+'">'+s+'</button>').join(''):'';
 let n=nextKey(1),nx=cut(n);$('#upNext').innerHTML='<img alt="" src="'+esc(nx.art)+'"><span>'+esc(nx.t)+'</span>'+ic('play');
 $('#watchCall').hidden=!m.tower;
 $('.info').scrollTop=0;$('#issue').hidden=true;$('#unmute').hidden=true;
}
function runPlay(){
 let id=++pending;
 film.play().catch(err=>{if(id!==pending||err.name==='AbortError'||err.name==='NotSupportedError')return;film.muted=true;$('#unmute').hidden=false;film.play().catch(()=>{})})
}
function play(k,pool,hash=true){
 if(!cut(k))return;
 const stayMuted=seriesMode&&watch.open&&film.muted;
 cancelAdvance();
 if(!hash||!campaign.includes(k))seriesMode=false;
 stopPeek();all('#units video').forEach(v=>v.pause());
 if(!watch.open){
  fromBtn=document.activeElement;list=pool||chooseList(k);back=hash?location.hash:'';viewSession=hash;
  watch.showModal();sync()
 }
 if(pool)list=pool;current=k;controls(k);renderSeries();
 const dst='#'+k.replace('.', '/');
 if(hash&&location.hash!==dst){
  if(viewSession&&!history.state?.cinema)history.pushState({cinema:true},'',dst);else history.replaceState({cinema:true},'',dst)
 }
 film.pause();film.poster=cut(k).art;film.muted=stayMuted;if(stayMuted)$('#unmute').hidden=false;film.src=mediaPath(cut(k).src);film.load();runPlay()
}
function closeWatch(nav=false){
 if(!watch.open)return;
 cancelAdvance();seriesMode=false;renderSeries();pending++;film.pause();film.removeAttribute('src');film.removeAttribute('poster');film.load();watch.close();
 if(!nav&&/^#\d/.test(location.hash)){if(viewSession&&history.state?.cinema)history.back();else history.replaceState(null,'',back||location.pathname+location.search)}
 sync();if(fromBtn?.isConnected)fromBtn.focus({preventScroll:true});current='';list=[];viewSession=false;
}
film.onloadedmetadata=()=>{
 if(!current||!Number.isFinite(film.duration))return;
 cut(current).sec=Math.round(film.duration);$('#kind').textContent=descript(current)+'  ·  '+dur(cut(current).sec);
};
film.onerror=()=>{if(watch.open&&film.hasAttribute('src'))$('#issue').hidden=false};
$('#issue button').onclick=()=>play(current);$('#unmute').onclick=()=>{film.muted=false;$('#unmute').hidden=true;runPlay()};
$('#upNext').onclick=()=>go(1);$('.nxt').onclick=()=>go(1);$('.prev').onclick=()=>go(-1);
watch.oncancel=e=>{e.preventDefault();closeWatch()};$('.closer').onclick=()=>closeWatch();
watch.addEventListener('click',e=>{
 const v=e.target.closest('[data-cut]'),chapter=e.target.closest('[data-seek]');
 if(v)play(v.dataset.cut);if(chapter){film.currentTime=+chapter.dataset.seek;runPlay()}
 if(e.target.closest('a[href="#building"]'))closeWatch(true);
 if(e.target===watch){let r=watch.getBoundingClientRect();if(e.clientX<r.x||e.clientX>r.right||e.clientY<r.y||e.clientY>r.bottom)closeWatch()}
});
$('#brief .closer').onclick=()=>brief.close();brief.onclose=()=>sync();
document.addEventListener('click',e=>{
 const a=e.target.closest('[data-key]'),b=e.target.closest('[data-info]');
 if(a){e.preventDefault();let row=a.closest('.rail');activeShelf=row;play(a.dataset.key,row?system[row.id]:null)}
 if(b){e.preventDefault();window.showBrief?.(b.dataset.info);sync()}
});
$('.copyLink').onclick=async()=>{
 try{await navigator.clipboard.writeText(location.href);$('.copyLink span').textContent='복사됨';setTimeout(()=>$('.copyLink span').textContent='공유',1450)}catch{prompt('작품 주소',location.href)}
};
addEventListener('keydown',e=>{if(watch.open&&e.target!==film&&['ArrowDown','ArrowUp','ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();go(['ArrowDown','ArrowRight'].includes(e.key)?1:-1)}});
const view=$('.viewbox');
view.addEventListener('touchstart',e=>{let t=e.touches[0];swipeX=t.clientX;swipeY=t.clientY;swipeT=Date.now()},{passive:true});
view.addEventListener('touchend',e=>{
 if(!watch.open||swipeY>view.getBoundingClientRect().bottom-58||Date.now()-swipeT>800)return;
 let t=e.changedTouches[0],dy=t.clientY-swipeY,dx=t.clientX-swipeX;
 if(Math.abs(dy)>Math.max(62,Math.abs(dx)*1.6))go(dy<0?1:-1)
},{passive:true});


const anchors={
 afternoon:'#top',home:'#top',showing:'#shorts',screening:'#shorts',short:'#shorts',library:'#shorts',units:'#building',types:'#building',types14:'#building',rooms:'#shelfRoom',plans14:'#building',wide:'#building',neighborhood:'#shelfTown',address:'#visit',location:'#visit',films:'#drama',dramas:'#drama',portfolio:'#agency','agency-reel':'#agency','agency-info':'#agency','drama22':'#drama','modelhouse':'#shelfRoom'
};
const legacy={jungdong:60,'haeundae-market':62,'haeundae-beach':63,amenities:61,tour:40,living:40,terrace:52,study:42};
function route(){
 let k=location.hash.slice(1);const capture=k.match(/^(\d+)(?:[/.]([a-z-]+))?$/);
 if(capture||legacy[k]){
  let id=capture?+capture[1]:legacy[k];let sel=key(id,capture?.[2]||(touch.matches?'tall':'wide'));
  if(sel&&sel!==current)play(sel,chooseList(sel),false);return
 }
 if(watch.open)closeWatch(true);
 if(['plans','gfa','process','catalog','consult','contact'].includes(k)){
  if(window.showBrief)window.showBrief(k==='contact'?'consult':k);sync();return
 }
 if(brief.open)brief.close();
 if(k==='portfolio')portfolio(true);
 const unit=k.match(/^(?:unit|type)[/-]([a-z0-9]+)(?:[/-](plan|iso|photo|film|floors|overview))?$/i);
 if(unit){window.openUnit(unit[1],unit[2]);return}
 if(k==='campaign'){
  if(tab!==1)filter(1);
  $('#shorts').scrollIntoView({behavior:'instant',block:'start'});return
 }
 if(anchors[k])$(anchors[k])?.scrollIntoView({block:'start',behavior:'instant'});
 if(!k&&scrollY<100)scrollTo(0,0)
}
addEventListener('hashchange',route);
async function feed(){
 try{
 let r=await fetch('cinema22/releases.json?v='+Math.floor(Date.now()/180000),{cache:'no-store',signal:AbortSignal.timeout(9500)});
 if(!r.ok)return;
 const json=await r.json(),entry=json.releases?.sort((a,b)=>b.version-a.version)[0];
 if(watch.open||!entry||!Number.isSafeInteger(entry.version)||entry.version<=edition||![entry.main,entry.trailer].every(u=>/^https:\/\/d2ol7oe51mr4n9\.cloudfront\.net\/user_3JO0mNQmIlxubqZtDYL2LqMDDvt\/[a-f0-9-]{36}\.mp4$/.test(u)))return;
 movies[26].v.wide.src=entry.main;movies[26].v.trailer.src=entry.trailer;edition=entry.version;
 const trailer=$('#shelfShort [data-short="26.trailer"]');
 if(trailer)trailer.href=mediaPath(entry.trailer);
 }catch{}
}
const office=document.createElement('a');office.href='tel:0517530007';office.className='office';office.textContent='분양사무실 051-753-0007';office.hidden=true;view.append(office);
function endCard(){office.hidden=!(current.startsWith('26.')&&edition>publicEdition&&film.duration-film.currentTime<2.8)}
film.addEventListener('timeupdate',endCard);film.addEventListener('loadstart',endCard);
setInterval(()=>{if(!document.hidden&&!watch.open)feed()},300000);
// Inserted inside the existing player closure, before the first URL is resolved.
let seriesMode=false,autoNext=true,advanceTimer=0;
const seriesStart=$('#seriesPlay'),seriesButton=$('#seriesToggle');
const totalSeconds=Math.round(campaignData.reduce((sum,m)=>sum+m.sec,0));
$('#seriesLength').textContent='시즌 1 · '+dur(totalSeconds);
$('#seriesPlay span').textContent=campaign.length+'편 이어보기';
function cancelAdvance(){
 clearTimeout(advanceTimer);
 advanceTimer=0;
}
function renderSeries(ended=false){
 const i=seriesMode?selectedIndex():0,last=seriesMode&&i===campaign.length-1;
 $('#seriesState').hidden=!seriesMode;
 $('#seriesContact').hidden=!(seriesMode&&ended);
 watch.classList.toggle('seriesActive',seriesMode);
 watch.classList.toggle('seriesEnded',seriesMode&&ended);
 $('.flip .prev').disabled=seriesMode&&i===0;
 $('.flip .nxt').disabled=last;
 $('#screen .follow').hidden=last;
 $('#screen .follow>div').textContent=seriesMode?'다음 편':'이어 보기';
 if(!seriesMode)return;
 const done=last&&ended;
 const progress=(i+1)+' / '+campaign.length;
 $('#seriesStatus').textContent=done?'시즌 1 상영 완료':ended&&autoNext?'다음 편까지 3초':progress+' · '+(last?'마지막 편':autoNext?'이어보기':'자동 재생 꺼짐');
 seriesButton.textContent=done?'처음부터 보기':last?'마지막 편 다시 보기':autoNext?'자동 재생 끄기':'자동 재생 켜기';
 seriesButton.setAttribute('aria-label',seriesButton.textContent);
}
function seriesEnd(){
 cancelAdvance();
 if(!seriesMode||!watch.open)return;
 renderSeries(true);
 $('#screen .info').scrollTop=0;
 if(!autoNext||selectedIndex()===campaign.length-1||document.hidden)return;
 const key=current;
 // The embedded end card plays in full, followed by three seconds with a clickable number.
 advanceTimer=setTimeout(()=>{
  advanceTimer=0;
  if(seriesMode&&autoNext&&watch.open&&!document.hidden&&key===current&&film.ended)go(1);
 },3000);
}
seriesStart.addEventListener('click',()=>{
 if(types[tab][1]!==campaign)return;
 seriesMode=true;
 autoNext=true;
 play(campaign[0],campaign);
});
seriesButton.onclick=()=>{
 if(!seriesMode)return;
 if(selectedIndex()===campaign.length-1){
  if(film.ended){autoNext=true;play(campaign[0],campaign)}
  else play(current,campaign);
  return;
 }
 autoNext=!autoNext;
 cancelAdvance();
 if(film.ended)seriesEnd();else renderSeries();
};
film.addEventListener('ended',seriesEnd);
film.addEventListener('play',()=>{
 if(!seriesMode)return;
 cancelAdvance();
 renderSeries();
});
film.addEventListener('seeking',()=>{
 if(!seriesMode||film.ended)return;
 cancelAdvance();
 renderSeries();
});
document.addEventListener('visibilitychange',()=>{
 cancelAdvance();
 if(seriesMode&&!document.hidden&&film.ended)seriesEnd();
});

route();feed();
})()
