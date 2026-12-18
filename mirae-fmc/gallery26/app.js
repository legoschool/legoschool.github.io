(()=>{
'use strict';
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],ic=id=>'<svg class="ico" aria-hidden="true"><use href="#'+id+'"/></svg>';
const watch=$('#screen'),film=$('#movie'),opening=$('#opening'),preview=$('#dramaFeature video'),first=$('#toggle'),second=$('#pauseDrama'),brief=$('#brief');
const touch=matchMedia('(max-width:740px)'),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const dur=n=>Math.floor(n/60)+':'+String(Math.round(n%60)).padStart(2,'0');
let peek,hold,peekTarget;
// 25판은 새 소리를 입혀 interior-media에 올렸다. releases.json에서는 26판부터 받는다.
let edition=25,current='',list=[],back='',fromBtn=null,activeShelf=null,tab=0,swipeY=0,swipeX=0,swipeT=0,pending=0,viewSession=false;
const portrait=k=>cut(k)?.vertical;
const item=k=>movies[String(k).split('.')[0]],cut=k=>item(k)?.v[String(k).split('.')[1]];
const key=(id,prefer)=>{let m=movies[id];if(!m)return null;return id+'.'+(m.v[prefer]?prefer:m.v.wide?'wide':Object.keys(m.v)[0])};
const campaignData=[{"id":67,"title":"집 보러 온 댕대리","quote":"햇볕을 따지던 손님이 갑자기 조용해졌다.","kind":"반려견 코미디","sec":40},{"id":68,"title":"딱 한 팀만 받는 카페","quote":"“여기 카페 어디야? 나도 예약할래.”","kind":"채팅 드라마","sec":48},{"id":69,"title":"우리 집 비트","quote":"잔을 놓고 계단을 밟고 책을 넘기면 한 곡이 된다.","kind":"뮤직비디오","sec":45},{"id":70,"title":"어디서 들릴까요?","quote":"역 안내 방송, 어묵 장수, 그리고 마지막 힌트.","kind":"라디오 퀴즈","sec":49},{"id":71,"title":"퇴근길 결승전","quote":"거실에 도착한 순간, 서재에 두고 온 게 생각났다.","kind":"스포츠 중계","sec":46.5},{"id":72,"title":"엄마는 어떻게 알았을까?","quote":"몰래 끓인 라면. 부엌 위 창문에 단서가 있다.","kind":"추리극","sec":46.5},{"id":73,"title":"가장 먼저 이사 온 건","quote":"짐도 풀기 전, 계단 끝에 먼저 온 손님이 있다.","kind":"건축 단편","sec":44},{"id":74,"title":"해운대 한 판","quote":"어묵과 파도를 모은 갈매기. 열쇠는 어디에?","kind":"레트로 아케이드","sec":48}];
const campaign=campaignData.map(({id,title,quote,kind,sec})=>{
 const url='gallery26/'+id;
 movies[id]={title,quote,group:'campaign',tower:true,tag:'해운대 하모니타워마브러스',
  v:{tall:{t:title,kind,sec,vertical:true,src:url+'.mp4',art:url+'.jpg'}}};
 return id+'.tall';
});
// 12월 18~19일에 만든 새 쇼츠 12편(143~154). 영상은 interior-media 브랜치에 있다.
const freshRoot='https://raw.githubusercontent.com/legoschool/legoschool.github.io/d624b28a74b3cb81a1e18c2220cfb162ad267d94/';
const freshData=[{"id":143,"title":"숨은 수납 찾기","kind":"수납 찾기 퀴즈","quote":"이 집에 수납이 몇 군데나 숨어 있을까요?","sec":40,"notes":["방문 옆 붙박이장부터","선반을 짜 둔 창고까지","숨은 수납은 다섯 곳."]},{"id":144,"title":"줄자의 면접","kind":"가구 면접 코미디","quote":"거실 공개 채용, 의자와 소파와 거실이 면접을 봅니다.","sec":36,"notes":["의자는 바른 자세,","소파는 누우면 잠들고,","거실은 층고가 4m래요."]},{"id":145,"title":"잔금 20%는 언제 내나요?","kind":"상담 대화","quote":"잔금 20%, 언제 내야 해요?","sec":42,"notes":["“잔금 20%, 언제 내요?”","“당장 안 내셔도 돼요.”","2년, 길게는 3년 유예."]},{"id":146,"title":"테라스 한 바퀴","kind":"초시계 테라스 투어","quote":"테라스 한 바퀴 도는 데, 몇 초 걸릴까요?","sec":48,"notes":["나무 데크와 긴 화단,","유리 난간 너머 바다까지.","한 바퀴에 36초."]},{"id":147,"title":"파란 봉지의 하루","kind":"장바구니 애니메이션","quote":"귤 손님 다섯을 태운 파란 봉지 택시.","sec":38,"notes":["귤 다섯에 덤까지 태운","파란 봉지 택시가","중동역 앞에 내려요."]},{"id":148,"title":"제일 작은 집의 세 공간","kind":"면적 영수증","quote":"마브러스에서 제일 작은 집, 계산해 드릴게요.","sec":35,"notes":["제일 작은 집에도","계단 위 중층과 테라스,","공간이 세 개예요."]},{"id":149,"title":"해운대시장 안쪽","kind":"시장 여행 잡지","quote":"저녁에 뭐 먹지, 싶을 때 들어가는 골목.","sec":35,"notes":["채소 한 봉지 사고","물고기 구경도 하고,","집까지는 한 정거장."]},{"id":150,"title":"사라진 슬리퍼","kind":"탐정 코미디","quote":"사건 번호 1번. 슬리퍼 한 짝이 사라졌다.","sec":43,"notes":["단서는 털 한 올.","주방도 중층도 뒤졌지만","범인은 지금 코를 곤다."]},{"id":151,"title":"욕실 구경","kind":"욕실 둘러보기","quote":"욕실 볼 때, 뭐부터 보세요?","sec":43,"notes":["샤워실 안쪽 창문,","둘이 서도 되는 세면대,","유리문 안 욕조까지."]},{"id":152,"title":"남향 라인 9개","kind":"승강기 안내 방송","quote":"올라갑니다. 남향 라인을 눌러 드릴게요.","sec":43,"notes":["101동 5~9호와","102동 14~17호,","거실 층고는 4m예요."]},{"id":153,"title":"현관에서 계단 위까지","kind":"집 단면 투어","quote":"어서 오세요. 신발은 오른쪽에 벗으시면 돼요.","sec":40,"notes":["유리문을 열면 계단,","층고 4m라 계단 위에","중층이 하나 더 있어요."]},{"id":154,"title":"엉뚱한 프러포즈","kind":"무성영화 코미디","quote":"어느 저녁, 한 사내가 무릎을 꿇었습니다.","sec":39,"notes":["반지 상자 속 수세미,","“설거지는 내가 하겠소!”","여인의 대답은 “좋아!”"]}];
const fresh=freshData.map(({id,title,quote,kind,sec})=>{
 movies[id]={title,quote,group:'fresh',tower:true,tag:'해운대 하모니타워마브러스',
  v:{tall:{t:title,kind,sec,vertical:true,src:freshRoot+id+'.tall.mp4',art:'gallery27/'+id+'.tall.jpg?v=39'}}};
 return id+'.tall';
});
const shorts=[...fresh,...campaign,
 '66.tall','65.trailer','36.tall','59.tall','60.tall','56.short-tall','64.tall','39.tall','62.tall','55.short-tall','23.tall','61.tall','63.tall','51.short-tall','53.short-tall','40.reel','52.ad-tall','50.ad-tall','57.ad-tall','58.ad-tall','54.ad-tall','51.ad-tall','55.ad-tall','56.ad-tall','53.ad-tall','35.tall','33.tall','34.tall','3.tall','4.tall','5.tall','26.trailer'];
const types=[['전체',shorts],['새 쇼츠',fresh],['광고 시리즈',campaign],['짧은 광고',['66.tall','36.tall','40.reel',...shorts.filter(x=>x.endsWith('.ad-tall'))]],['집과 동네',shorts.filter(x=>[3,4,5,33,34,35,60,61,62,63,64,143,146,148,149,151,152,153].includes(parseInt(x)))],['드라마',shorts.filter(x=>item(x).group==='drama'&&!x.endsWith('.ad-tall'))]];
const seriesTab=types.findIndex(t=>t[1]===campaign);
const dramas=[65,59,26,39,23,56,50,55,51,53,52,54,58,57].map(n=>key(n,'wide')).concat(['56.short-tall','55.short-tall','53.short-tall','51.short-tall']);
const rooms=[40,42,44,41,43,35,64,33,57,3,5,34].map(n=>key(n,'wide'));
const town=[60,61,62,63,4,1,2,36].map(n=>key(n,'wide'));
const brand=Object.keys(movies).filter(x=>!movies[x].tower).sort((a,b)=>Number(movies[b].group==='drama')-Number(movies[a].group==='drama')).map(n=>key(n,'wide'));
const system={shelfShort:shorts,shelfRoom:rooms,shelfDrama:dramas,shelfTown:town,shelfBrand:brand};
const descript=k=>{let m=item(k),v=cut(k),format=k.split('.')[1];if(m.group==='headline')return '메인 광고';if(m.group==='direct')return v.kind;if(m.group==='interior')return v.kind||'실내 투어';if(m.group==='campaign'||m.group==='fresh')return v.kind;if(format==='trailer')return '예고편';if(format.startsWith('ad'))return '짧은 광고';if(format.startsWith('short'))return '단편 드라마';if(!m.tower)return m.tag;if(m.group==='promo'&&['52','54','57','58'].includes(k.split('.')[0])&&format==='wide')return '라이프스타일';return({tour:'세대 투어',drama:'드라마',promo:parseInt(k)===66?'쇼츠':([60,61,62,63,4].includes(parseInt(k))?'집과 동네':'홍보 영상')})[m.group]};
const describe=k=>({'56.short':'책 한 권, 의자 두 개. 둘이 사는 집에서 각자 편한 자리를 찾습니다.','56.short-tall':'둘이 사는 집에서 각자 편한 자리를 찾습니다.','55.short-tall':'아침엔 각자의 속도로, 저녁엔 한 식탁에서 만납니다.','53.short-tall':'오랜만에 만나는 친구들과 이번에는 집에서 모이기로 했습니다.','51.short-tall':'퇴근하고 나면 계단 위에서 나만의 시간이 시작됩니다.','40.spot':'커피 한 잔을 들고 어디에 앉을까요?','40.reel':'창가, 중층, 테라스. 우리 집에서 좋아하는 자리 세 곳을 고릅니다.'}[k]||item(k).quote);
const cardNotes={"67.tall":["햇볕을 따지던 강아지가","집을 둘러보다 말고","갑자기 조용해졌어요."],"68.tall":["“여기 카페 어디야?”","예약하고 싶다는 친구.","사실은 우리 집이에요."],"69.tall":["잔을 탁, 계단을 톡톡.","책장을 넘기는 소리까지","모이면 한 곡이 돼요."],"70.tall":["역 안내와 어묵 장수.","세 가지 단서를 듣고","어느 동네인지 맞혀요."],"71.tall":["경기 중계 같은 퇴근길.","거실까지 다 왔는데","서재에 뭘 두고 왔죠?"],"72.tall":["몰래 라면을 끓였는데","엄마는 어떻게 알았죠?","단서는 부엌 위 창문에!"],"73.tall":["짐도 안 푼 새집 계단에","벌써 손님이 와 있어요.","누가 먼저 왔을까요?"],"74.tall":["시장 어묵과 파도,","두 가지 미션을 깨고","집 열쇠를 찾아보세요."],"66.tall":["거실과 중동역, 테라스,","그리고 아이의 귓속말.","한 집을 여는 네 장면."],"65.trailer":["다음 주에 온다던 딸은","엄마와 통화하는 지금,","어디쯤 와 있을까요?"],"36.tall":["거실 높이와 가까운 역,","H타입 분양가까지.","세 문제를 맞혀 보세요."],"59.tall":["할머니 댁에 가는 길에","아이가 산 사과 두 알.","한 알은 누구 몫일까요?"],"60.tall":["부산 2호선 중동역에서","센텀시티역까지 가는 길.","환승 없이 네 정거장!"],"56.short-tall":["선반을 찜한 두 사람.","가위바위보까지 하더니","화분과 레코드를 나란히!"],"64.tall":["거실에서 계단을 오르면","중층이 눈앞에 펼쳐져요.","유리문 너머엔 테라스가!"],"39.tall":["이삿날 계단 위에서 찾은","스케치북을 펼쳐 보니","나무 한 그루만 하얘요."],"62.tall":["해운대시장에선 간식을,","중동역 근처에선 저녁을","준비하는 장보기 코스."],"55.short-tall":["각자 아침을 보낸 부부가","함께 걸으며 찍은 사진을","저녁 식탁에서 봅니다."],"23.tall":["할머니 댁에 온 손녀가","분홍 칫솔을 꺼냅니다.","“이거 두고 가도 돼?”"],"61.tall":["문화관에서 조깅 트랙,","아이들의 키즈파크까지","세 곳을 둘러봅니다."],"63.tall":["해운대역에 내려 구남로로","접어들어 쭉 걸어가면","길 끝은 해수욕장이에요."],"51.short-tall":["퇴근 후 펼친 스케치북.","계단 위에서 빨간색으로","나무 한 그루를 그려요."],"53.short-tall":["친구들을 집에 불렀더니","찻잔 세 개를 놓고 앉아","다음 모임까지 정해요."],"40.reel":["창가와 중층, 테라스.","한집에 있는 세 자리 중","어디서 커피를 마실까요?"],"52.ad-tall":["주말 아침, 빵을 데우고","커피를 천천히 내립니다.","약속이 없는 날이니까요."],"50.ad-tall":["늘 사진을 찍어 주던","배우자를 불러 봅니다.","“여보, 같이 찍자.”"],"57.ad-tall":["거실에서 올려다본 창이","계단을 올라 중층에 서면","어떻게 달라 보일까요?"],"58.ad-tall":["해운대의 밤을 채우던","마지막 곡이 끝나자","창밖 빗소리가 들려요."],"54.ad-tall":["계단 위에서 듣던 음악이","어느새 끝나 갑니다.","딱 한 곡만 더 들을까?"],"51.ad-tall":["이삿짐 속 스케치북에","빨간 연필로 그려 볼 건","오늘 딱 나무 한 그루."],"55.ad-tall":["두 사람의 저녁을 위해","오늘은 한 정거장 먼저","내려 집으로 걸어가요."],"56.ad-tall":["창가에 화분을 놓을까,","턴테이블을 놓을까?","짐 풀기 전 가위바위보!"],"53.ad-tall":["귤만 부탁했는데 빵까지!","집에 놀러 온 친구들과","다음 약속을 잡아요."],"35.tall":["두 집의 거실과 중층,","테라스를 차례로 보며","공간의 차이를 살펴요."],"33.tall":["거실 문 너머 테라스로,", "계단을 따라 중층으로.", "세대 안을 둘러봅니다."],"34.tall":["타입별 분양가와 함께", "납부 일정까지 한 번에.", "숫자로 살펴봐요."],"3.tall":["면적이 비슷한 두 집.","테라스와 화단 크기를","도면으로 비교합니다."],"4.tall":["중동역에서 내려 집까지","퇴근길에 마주칠 풍경을","천천히 둘러봅니다."],"5.tall":["집을 보러 가면 창부터","직접 열고 닫아 보세요.","무엇을 살펴봐야 할까요?"],"26.trailer":["오지 말란 엄마의 전화.","집에 간 딸이 발견한 건","반지 상자와 빨간 봉투."],"40.wide":["주방에서 커피를 들고","거실과 중층을 지나","테라스에 나가 봅니다."],"42.wide":["퇴근 후 계단을 오르면","눈앞엔 중층의 낮은 창.","어떤 책상을 놓을까요?"],"44.wide":["밝은 마루와 짙은 마루.","두 집에 드는 햇빛과","간접조명을 비교합니다."],"41.wide":["일요일 아침 손님맞이 전","현관과 주방을 거쳐","거실 창가로 가 봅니다."],"43.wide":["선 하나로 그린 창틀에","햇빛이 들어옵니다.","어느새 환해진 거실."],"35.wide":["한 집에 세 장면씩,","거실과 중층, 테라스를","두 집에서 비교합니다."],"64.wide":["거실에서 갈리는 두 길.","계단을 오르면 중층,","문을 열면 테라스예요."],"57.wide":["거실과 중층에서 번갈아","같은 창을 바라봅니다.","눈높이에 따라 달라져요."],"65.wide":["다음 주에 보자던 딸이","엄마 몰래 잡은 약속은","이번 토요일에만 세 개!"],"59.wide":["중동역에서 산 사과 둘.","할머니 댁으로 가는 길에","왜 하나는 남겨 둘까요?"],"26.wide":["엄마가 결혼한다고?","딸은 연극 초대장에서","엄마 이름을 발견해요."],"39.wide":["새집 계단 위 스케치북.","그림 속 나무 한 그루만","왜 색을 안 칠했을까요?"],"23.wide":["할머니가 내민 열쇠 둘.","손녀가 놓고 간 칫솔은","또 오겠다는 약속이에요."],"56.wide":["신혼부부의 창가 쟁탈전.","화분이냐 턴테이블이냐,","가위바위보로 정합니다."],"50.wide":["카메라 뒤에 서느라","늘 사진에 없던 배우자.","이번엔 함께 찍자고요."],"55.wide":["둘이 먹을 저녁을 위해","한 정거장 일찍 내려","동네를 걸어 집에 가요."],"51.wide":["퇴근 뒤 이삿짐을 뒤져","스케치북을 찾았어요.","빨간 나무를 그릴 차례."],"53.wide":["귤과 빵을 든 친구들.","첫 잔을 채우자마자","다음 모임부터 정해요."],"52.wide":["약속 없는 토요일 아침.","데운 빵과 커피를 들고","테라스에 나가 봅니다."],"54.wide":["계단 위에 자리를 잡고","재즈 한 곡을 듣습니다.","마지막 음이 아쉬워요."],"58.wide":["밤이 깊어 음악이 멎자","창밖 소리가 들려와요.","비가 내리는 해운대예요."],"60.wide":["중동역에서 네 정거장.","해운대역을 거쳐 가면","어느새 센텀시티역이에요."],"61.wide":["지하 1층 문화관에서","2층 조깅 트랙을 거쳐","3층 키즈파크로 가요."],"62.wide":["해운대시장 간식 한입.","저녁 장을 보러 이번에는","중동역 근처로 향합니다."],"63.wide":["해운대역에서 해변까지","구남로를 따라 걷다 보면","눈앞에 바다가 펼쳐져요."],"1.wide":["여행 마지막 날의 상상.","해운대가 우리 동네라면","월요일 아침은 어떨까요?"],"2.wide":["집에서 일하는 사람은","어떻게 퇴근할까요?","일과 쉼을 나누는 하루."],"7.wide":["엄마의 환갑상 앞에서","딸은 엄마가 좋아하던","반찬을 떠올립니다."],"9.tall":["들기름에 구운 고등어.","마지막 한 점을 두고","서로를 챙기는 연인."],"11.wide":["손님이 뜸한 골목 빵집.","빵이 갓 나오는 시간이","첫 광고의 소재가 돼요."],"17.wide":["밤마다 사무실에 들리는","물소리의 원인을 찾아","사흘의 기록을 대조해요."],"6.wide":["첫 손님을 맞는 주방.","보리밥에 열두 나물을","올려 한 상을 차립니다."],"8.tall":["커피로 점심을 때우려던","직장인이 고등어추어탕","한 그릇에 한숨 돌려요."],"10.wide":["뚝배기가 보글보글 끓고","나물에 보리밥 비비는","소리가 리듬을 만들어요."],"12.tall":["문이 쾅! 쏟아진 커피.","관리팀이 신고를 받고","문을 고쳐 다시 살펴요."],"13.wide":["건물이 재채기를 하자","관리인이 단서를 찾아","옥상까지 올라갑니다."],"14.wide":["출근길 로비와 사무실,","비 오기 전 옥상까지.","층마다 다른 아침 점검."],"15.tall":["점심 손님을 찾는 가게가","세 정거장 안을 겨냥해","광고할 메뉴를 고릅니다."],"16.wide":["빵집의 첫 손님 찾기!","영상으로 빵을 알리고","검색과 지도로 길 안내."],"18.tall":["밥상을 찍은 사진이","신문과 릴스, 블로그와","지도에서 광고로 변해요."],"19.tall":["비 오는 날 로비에서","사람들의 발길을 살펴","우산꽂이 자리를 정해요."],"20.wide":["빵집부터 말하는 건물까지","아홉 편의 광고를 보고","어울리는 장르를 골라요."],"27.tall":["한동안 비어 있던 상가.","1층에 꽃집이 문을 열자","어떤 풍경이 펼쳐질까요?"],"28.tall":["처음 자취하는 세입자가","관리실에 수도 고장을","알리고 택배도 찾아가요."],"29.tall":["면접을 하루 앞둔 손님이","미용사와 길이를 정하고","머리를 다듬습니다."],"30.tall":["앉아 일하는 직장인이","첫 상담부터 4주 차까지","자기 속도로 운동해요."],"31.tall":["선생님과 책을 읽은 뒤","아이가 책을 덮자마자","부모님께 간 완독 알림."],"32.tall":["친구 결혼식 하루 전,","단추가 떨어진 정장을","고쳐 입고 식장에 가요."],"101.tall":["현관에서 문을 열면","높은 거실 창이 보여요.","그 너머엔 나무 데크가!"],"102.tall":["긴 조리대 끝에 난 문.","세탁 공간을 지나면","수납 선반이 나와요."],"103.tall":["나무 벽 옆 계단을","한 칸씩 올라가 봐요.","맨 위 오른쪽엔 창이!"],"104.tall":["바닥을 따라 난 긴 창.","중층 천장 가장자리엔","빛이 은은하게 번져요."],"105.tall":["중층 문을 열고 들어가","둥근 벽을 돌아보면","칸칸이 나뉜 선반이!"],"106.tall":["키 큰 수납장을 지나","싱크대 앞에 서 보니","거실과 테라스가 한눈에!"],"107.tall":["거실 유리문을 지나면","모서리를 감싼 유리창.","햇살이 발끝까지 와요."],"108.tall":["침실 창가에서 돌아서서","나무 벽 안을 들여다보니","거울과 서랍이 나란히!"],"109.tall":["유리 난간을 옆에 두고","긴 나무 데크를 걷다가","열린 문을 지나 거실로!"],"110.tall":["주방 위에 보이던 창을","중층에서 다시 만나요.","아래로 주방이 보여요."],"111.tall":["환한 바닥과 짙은 마루.","두 거실을 나란히 놓고","나뭇결을 비교해 봐요."],"112.tall":["한쪽은 벽 가득 수납장,","한쪽은 기다란 조리대.","두 주방을 같이 봐요."],"113.tall":["두 계단을 올라 보니","창문 위치가 달라요.","중층의 빛은 어떨까요?"],"114.tall":["거실 앞을 가로지르는","나무 데크를 따라가면","양옆 방이 이어져요."],"115.tall":["거실을 가운데 두고","양쪽에 방이 하나씩.","식탁에선 창이 한눈에!"],"116.tall":["조리대와 소파 사이에","식탁을 놓으면 어떨까요?","주방과 거실이 한 줄로!"],"117.tall":["거실 앞에는 테라스,","반대편엔 작은 화단.","집 앞뒤를 살펴봐요."],"118.tall":["거실 옆 식탁 뒤로","주방이 길게 이어져요.","밥상까지 몇 걸음일까요?"],"119.tall":["반듯한 거실 앞 데크가","모서리에서 꺾여요.","옆으로는 화단이 쭉!"],"120.tall":["테라스와 화단 넓이를","더하면 E1타입보다","약 10㎡ 더 넓어요."],"121.tall":["주방에서 거실 창까지","시선을 옮겨 보세요.","벽을 따라 계단이 쭉!"],"122.tall":["거실 창을 등지고 보면","주방 쪽 식탁 바로 옆에","중층 계단이 보여요."],"123.tall":["거실과 침실 창이 모두","동쪽을 향하고 있어요.","두 창 앞엔 긴 데크가!"],"124.tall":["한쪽은 거실 앞 데크,","한쪽은 침실 옆 데크.","ㄱ자 양 끝을 보세요."],"125.tall":["열일곱 타입 가운데","전용면적이 가장 넓어요.","거실 양옆으로 방이 쭉!"],"126.tall":["식탁과 거실을 잇는 창,","창 앞엔 긴 테라스.","중층은 얼마나 넓을까요?"],"127.tall":["거실에서 조금 떨어진","긴 복도 끝을 보세요.","방 하나가 따로 있어요."],"128.tall":["식탁 왼쪽엔 긴 별실,","오른쪽엔 침실과 거실.","어디서 쉬고 싶으세요?"],"129.tall":["거실과 식탁이 한가운데.","창 앞 테라스를 따라","양옆 방까지 시선이 쭉!"],"130.tall":["주방과 맞닿은 거실에서","모퉁이를 한 번 돌면","안쪽에 방이 또 있어요."],"131.tall":["입주축하금 5%에", "잔금 유예 2년·3년까지.", "혜택부터 시원하게!"],"132.tall":["중동역 앞으로 와 봐!", "해운대시장, 바다, 센텀까지", "하루 동선으로 둘러봐요."],"133.tall":["“천장부터 보세요!”", "층고 4m 거실과 중층,", "테라스에서 만나는 노을."],"134.tall":["“이사 망설이세요?”", "잔금 유예 2년·3년을", "두 사람이 풀어 드려요."],"135.tall":["해운대백병원 생활권,", "학원 147곳과 이마트.", "생활이 편한 자리예요."],"136.tall":["1층에 시외버스 매표소,", "중동역 환승센터 추진까지.", "교통 소식을 전합니다."],"137.tall":["지상 40층에서 보는", "도시와 해운대 바다.", "테라스로 나가 봐요."],"138.tall":["몇 정거장? 몇 년까지?", "축하금은 몇 퍼센트?", "세 문제를 맞혀 보세요."],"139.tall":["지상 40층, 주차 585대,", "중동역 앞 골인까지!", "캐스터가 중계합니다."],"140.tall":["역, 주차, 병원, 층고,", "잔금 유예까지 한 번에.", "궁금한 점에 답해 드려요."]};

function cardSummary(k){
 const lines=cardNotes[k]||[describe(k)];
 return '<span class="filmSummary">'+lines.map(line=>'<span>'+esc(line)+'</span>').join('')+'</span>';
}
const likeBadge=k=>'<span class="likeBadge" data-like="'+esc(k)+'" hidden></span>';
function tile(k){
 const v=cut(k),series=item(k).group==='campaign',kind=descript(k);
 const no=series?String(campaign.indexOf(k)+1).padStart(2,'0'):'';
 const label=series?no+'편 '+v.t+' · '+kind+' · '+dur(v.sec)+' 재생':v.t+' '+kind+' '+dur(v.sec)+' 재생';
 return '<button type="button" class="tile'+(series?' seriesTile':'')+'" data-key="'+k+'" aria-label="'+esc(label)+'" aria-description="'+esc(cardNotes[k]?.join(' ')||describe(k))+'">'+
  '<span class="art"><img loading="lazy" decoding="async" src="'+esc(v.art)+'" alt="" draggable="false">'+likeBadge(k)+'<time>'+dur(v.sec)+'</time><span class="playIcon">'+ic('play')+'</span></span>'+
  '<span class="filmCopy"><small>'+(series?no+' <span>·</span> ':'')+esc(kind)+'</small><strong>'+esc(v.t)+'</strong>'+cardSummary(k)+'</span></button>';
}
const cutLabels={wide:'가로 본편',tall:'세로 본편',short:'단편 가로','short-tall':'단편 세로',ad:'광고 가로','ad-tall':'광고 세로',trailer:'세로 예고편',reel:'세 자리',spot:'15초 광고'};
function downloadLink(k){
 const m=item(k),v=cut(k),format=k.split('.')[1];
 const label=format==='trailer'?cutLabels.trailer:shorts.includes(k)?'쇼츠':
  m.group==='headline'?'메인 광고':m.group==='direct'?'직접 광고':m.group==='interior'?'실내 쇼츠':cutLabels[format]||(v.vertical?'세로':'가로');
 const prefix=m.tower?'하모니타워마브러스':m.tag||'미래에프엠씨';
 const name=[prefix,v.t,label].join('_').replace(/[\\/:*?"<>|]/g,'').trim()+'.mp4';
 return '<a class="shortDownload" data-short="'+esc(k)+'" href="'+esc(mediaPath(v.src))+'" download="'+esc(name)+'" aria-label="'+esc(v.t+' '+label)+' 원본 다운로드 (MP4)">'+ic('download')+'<span aria-live="polite">원본 다운로드</span></a>';
}
function shortCard(k){
 return '<div class="shortCard">'+tile(k)+downloadLink(k)+'</div>';
}
// A remote file needs a same-origin blob URL for the download filename to apply.
async function fetchMP4(url,signal){
 const response=await fetch(url,{signal});
 if(response.status!==200)throw new Error('MP4 unavailable');
 const type=response.headers.get('content-type')?.split(';')[0].trim().toLowerCase();
 if(type!=='video/mp4'&&type!=='application/octet-stream')throw new Error('Unexpected media type');
 const blob=await response.blob();
 if(await blob.slice(4,8).text()!=='ftyp')throw new Error('Invalid MP4');
 return type==='video/mp4'?blob:blob.slice(0,blob.size,'video/mp4');
}
async function saveRemote(e){
 const link=e.target.closest('a.shortDownload');
 if(!link||link.origin===location.origin||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 e.preventDefault();
 if(link.hasAttribute('aria-busy'))return;
 const text=link.querySelector('span'),url=link.href,filename=link.download;
 const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),300000);
 link.setAttribute('aria-busy','true');
 link.removeAttribute('title');
 text.textContent='준비 중…';
 try{
  const blob=await fetchMP4(url,abort.signal);
  const save=document.createElement('a');
  save.href=URL.createObjectURL(blob);
  save.download=filename;
  (watch.open?watch:document.body).append(save);
  save.click();
  save.remove();
  setTimeout(()=>URL.revokeObjectURL(save.href),60000);
  text.textContent='원본 다운로드';
 }catch{
  link.title='파일을 가져오지 못했습니다. 다시 눌러 주세요.';
  text.textContent='다시 다운로드';
 }finally{
  clearTimeout(timer);
  link.removeAttribute('aria-busy');
 }
}
document.addEventListener('click',saveRemote);
const shortSave=$('#shortSave');
// 목록은 끝에서 처음으로 돌아오며 옆으로 흐른다. 마우스나 손가락으로 끌 수 있다.
const flowKey='mirae.flow.off';
let flowOff=false;
try{flowOff=sessionStorage.getItem(flowKey)==='1'}catch{}
const flows=new Set();
const pauseName=()=>flowOff?'자동 넘김 시작':'자동 넘김 정지';
const pauseLabel=()=>ic(flowOff?'play':'pause')+'<span>'+pauseName()+'</span>';
function flowShelf(shelf){
 const box=document.createElement('div');
 box.className='railBox';
 shelf.before(box);box.append(shelf);
 box.insertAdjacentHTML('beforeend','<button type="button" class="edge prevEdge" aria-label="이전 영상">'+ic('back')+'</button><button type="button" class="edge nextEdge" aria-label="다음 영상">'+ic('forward')+'</button><div class="railPos" aria-hidden="true"><i></i></div>');
 const [prev,next]=box.querySelectorAll('.edge'),pos=box.querySelector('.railPos'),thumb=pos.firstChild;
 let track,cards=[],copies='',pre=0,x=0,W=0,view=0,step=0,loop=false,raf=0,last=0,speed=0,tween=null,hover=false,visible=false,wait=0,drag=null,blockClick=0;
 const open=()=>shelf.classList.contains('expanded');
 const wrap=v=>loop?((v%W)+W)%W:Math.max(0,Math.min(v,Math.max(0,W-view)));
 function paint(){
  if(open())return;
  track.style.transform='translate3d('+-(x+pre*step)+'px,0,0)';
  const size=Math.max(.06,Math.min(1,view/W)),at=loop?x/W:x/Math.max(1,W-view);
  thumb.style.width=size*100+'%';
  thumb.style.left=Math.min(at,1)*(1-size)*100+'%';
 }
 // 곧 화면에 들어올 포스터를 미리 받는다.
 let warmed=-1;
 function warm(){
  if(!step)return;
  const from=Math.floor(x/step);
  if(from===warmed)return;
  warmed=from;
  const count=Math.ceil(view/step)+5,nodes=track.children;
  for(let i=-2;i<count;i++){
   const img=nodes[from+pre+i]?.querySelector('img[loading=lazy]');
   if(img)img.loading='eager';
  }
 }
 function measure(){
  if(!track||open())return;
  const css=getComputedStyle(shelf),left=parseFloat(css.paddingLeft);
  const inner=shelf.clientWidth-left*2;
  if(inner<=0)return;
  shelf.style.setProperty('--view',inner+'px');
  const gap=parseFloat(getComputedStyle(track).columnGap)||0;
  const old=step;
  step=cards[0]?cards[0].getBoundingClientRect().width+gap:0;
  W=step*cards.length;
  view=inner;
  loop=W-gap>inner+4;
  box.classList.toggle('still',!loop);
  // 양쪽 끝이 맞물리도록 앞뒤에 같은 카드를 덧댄다.
  pre=loop?Math.min(cards.length,Math.ceil(left/step)):0;
  const need=loop?Math.min(cards.length,Math.ceil((inner+left)/step)+1):0;
  if(copies!==pre+'/'+need){
   copies=pre+'/'+need;
   track.querySelectorAll('.copy').forEach(c=>c.remove());
   const twin=card=>{
    const copy=card.cloneNode(true);
    copy.classList.add('copy');copy.setAttribute('aria-hidden','true');
    copy.querySelectorAll('a,button').forEach(b=>b.tabIndex=-1);
    return copy;
   };
   if(pre)track.prepend(...cards.slice(-pre).map(twin));
   track.append(...cards.slice(0,need).map(twin));
  }
  if(old&&old!==step)x=x/old*step;
  x=wrap(x);warmed=-1;
  const art=cards[0]?.querySelector('.art');
  if(art){const r=art.getBoundingClientRect();box.style.setProperty('--mid',r.top-box.getBoundingClientRect().top+r.height/2+'px')}
  paint();if(visible)warm();
 }
 const resting=()=>hover||drag||tween||performance.now()<wait||watch.open||document.hidden||!!shelf.querySelector(':focus-visible');
 function tick(now){
  raf=0;
  if(!visible||open()||!W)return;
  const dt=Math.min(50,now-last||16);last=now;
  if(tween){
   const t=Math.min(1,(now-tween.t)/tween.d),e=1-Math.pow(1-t,3);
   x=wrap(tween.a+(tween.b-tween.a)*e);
   if(t>=1)tween=null;
  }else if(Math.abs(speed)>.02&&!drag){
   x=wrap(x+speed*dt);speed*=Math.exp(-dt/320);
  }else if(loop&&!flowOff&&!resting()){
   x=wrap(x+(touch.matches?.026:.042)*dt);
  }
  paint();warm();
  raf=requestAnimationFrame(tick);
 }
 const run=()=>{if(!raf&&visible){last=performance.now();raf=requestAnimationFrame(tick)}};
 const rest=ms=>{wait=performance.now()+ms};
 function move(to,d=520){speed=0;tween={a:x,b:to,t:performance.now(),d};rest(d+2600);run()}
 function jump(dir){
  if(!step)return;
  const n=Math.max(1,Math.floor(view/step)-1),base=dir>0?Math.floor(x/step+.02):Math.ceil(x/step-.02);
  let to=(base+dir*n)*step;
  if(!loop)to=wrap(to);
  move(to);
 }
 prev.onclick=()=>jump(-1);next.onclick=()=>jump(1);
 box.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hover=true});
 box.addEventListener('pointerleave',()=>{hover=false});
 shelf.addEventListener('dragstart',e=>e.preventDefault());
 shelf.addEventListener('pointerdown',e=>{
  if(open()||!W||e.button)return;
  tween=null;speed=0;
  drag={id:e.pointerId,sx:e.clientX,sy:e.clientY,x0:x,px:e.clientX,pt:e.timeStamp,on:false};
 });
 shelf.addEventListener('pointermove',e=>{
  if(!drag||drag.id!==e.pointerId)return;
  const dx=e.clientX-drag.sx;
  if(!drag.on){
   if(Math.abs(dx)<7)return;
   drag.on=true;shelf.setPointerCapture(e.pointerId);shelf.classList.add('dragging');stopPeek();
  }
  x=wrap(drag.x0-dx);
  const dt=e.timeStamp-drag.pt;
  if(dt>0){speed=.6*speed+.4*(drag.px-e.clientX)/dt;drag.px=e.clientX;drag.pt=e.timeStamp}
  paint();
 });
 function release(e){
  if(!drag||drag.id!==e.pointerId)return;
  if(drag.on){
   blockClick=performance.now()+350;
   if(e.timeStamp-drag.pt>90)speed=0;
   speed=Math.max(-3,Math.min(3,speed));
  }else speed=0;
  drag=null;shelf.classList.remove('dragging');rest(2600);run();
 }
 shelf.addEventListener('pointerup',release);shelf.addEventListener('pointercancel',release);
 shelf.addEventListener('click',e=>{if(performance.now()<blockClick){e.preventDefault();e.stopPropagation()}},true);
 shelf.addEventListener('wheel',e=>{
  if(open()||!W)return;
  const d=e.shiftKey&&!e.deltaX?e.deltaY:e.deltaX;
  if(!d||(!e.shiftKey&&Math.abs(e.deltaX)<=Math.abs(e.deltaY)))return;
  e.preventDefault();tween=null;speed=0;x=wrap(x+d);rest(2600);paint();
 },{passive:false});
 shelf.addEventListener('focusin',e=>{
  const card=e.target.closest('.shortCard');
  shelf.scrollLeft=0;
  if(open()||!card||!e.target.matches(':focus-visible'))return;
  const at=Math.max(0,cards.indexOf(card))*step;
  if(at<x||at+step>x+view+2)move(at<x?at:Math.max(0,at-view+step),260);
 });
 // 아래 막대도 잡아 끌 수 있다.
 let grab=null;
 const slide=e=>{const r=pos.getBoundingClientRect(),w=thumb.offsetWidth;x=wrap(Math.max(0,Math.min(1,(e.clientX-r.left-grab)/Math.max(1,r.width-w)))*(loop?W-1:W-view));rest(2600);paint();warm()};
 pos.addEventListener('pointerdown',e=>{const r=thumb.getBoundingClientRect();grab=e.clientX>=r.left&&e.clientX<=r.right?e.clientX-r.left:r.width/2;tween=null;speed=0;pos.setPointerCapture(e.pointerId);pos.classList.add('on');slide(e)});
 pos.addEventListener('pointermove',e=>{if(grab!==null)slide(e)});
 const drop=()=>{grab=null;pos.classList.remove('on')};
 pos.addEventListener('pointerup',drop);pos.addEventListener('pointercancel',drop);
 new ResizeObserver(measure).observe(shelf);
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible){measure();run()}},{rootMargin:'120px'}).observe(box);
 return {
  fill(html){
   shelf.innerHTML='<div class="track">'+html+'</div>';
   track=shelf.firstChild;cards=[...track.children];
   x=0;speed=0;tween=null;warmed=-1;copies='';
   measure();run();
  },
  measure,run,
  expanded(){if(track)track.style.transform='';measure();run()}
 };
}
function layout(name,items){
 const shelf=$('#'+name),nav=$('[data-shelf="'+name+'"]');system[name]=items;
 if(!shelf.flow){shelf.flow=flowShelf(shelf);flows.add(shelf.flow)}
 const flow=shelf.flow;
 nav.innerHTML='<button type="button" class="flowToggle" aria-label="'+pauseName()+'">'+pauseLabel()+'</button><button type="button" class="more" aria-expanded="false" aria-controls="'+name+'"></button>';
 const [toggle,expand]=nav.querySelectorAll('button');
 function state(){
  const open=shelf.classList.contains('expanded');
  shelf.parentElement.classList.toggle('open',open);
  toggle.hidden=open||shelf.parentElement.classList.contains('still');
  expand.setAttribute('aria-expanded',open);expand.innerHTML=ic('grid')+(open?'접기':'모두 보기');
 }
 toggle.onclick=()=>{
  flowOff=!flowOff;
  try{sessionStorage.setItem(flowKey,flowOff?'1':'0')}catch{}
  all('.flowToggle').forEach(b=>{b.innerHTML=pauseLabel();b.setAttribute('aria-label',pauseName())});
 };
 expand.onclick=()=>{shelf.classList.toggle('expanded');flow.expanded();state()};
 flow.fill(items.map(shortCard).join(''));
 shelf.update=()=>{flow.measure();state()};
 state();requestAnimationFrame(shelf.update);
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
  if(!watch.open&&(location.hash==='#campaign'||i===seriesTab))history.replaceState(history.state,'',i===seriesTab?'#campaign':'#shorts');
 }};
const interiorData=[{"no":1,"kind":"거실","title":"현관에서 어디까지 보일까?","code":"","group":"walk","quote":"중동역 2·4번 출구 앞, 해운대역 한 정거장.","sec":37},{"no":2,"kind":"주방","title":"조리대 뒤에 또 하나의 공간","code":"","group":"walk","quote":"층고 4m, 주차 585대, 빌트인 가전까지.","sec":35},{"no":3,"kind":"계단","title":"계단을 오르면 빛이 달라져요","code":"","group":"walk","quote":"입주축하금 5%와 잔금 유예 2년·3년.","sec":31},{"no":4,"kind":"중층","title":"낮은 창이 만드는 분위기","code":"","group":"walk","quote":"중동역 2·4번 출구 앞, 해운대역 한 정거장.","sec":30},{"no":5,"kind":"수납","title":"중층 벽 뒤에 숨은 수납","code":"","group":"walk","quote":"층고 4m, 주차 585대, 빌트인 가전까지.","sec":34},{"no":6,"kind":"주방","title":"주방에서 거실까지 한눈에","code":"","group":"walk","quote":"입주축하금 5%와 잔금 유예 2년·3년.","sec":30},{"no":7,"kind":"테라스","title":"거실 창을 한 겹 더 열면","code":"","group":"walk","quote":"중동역 2·4번 출구 앞, 해운대역 한 정거장.","sec":30},{"no":8,"kind":"침실","title":"침실 안쪽 문을 열어 보세요","code":"","group":"walk","quote":"층고 4m, 주차 585대, 빌트인 가전까지.","sec":32},{"no":9,"kind":"테라스","title":"데크를 따라 걸어볼까요?","code":"","group":"walk","quote":"입주축하금 5%와 잔금 유예 2년·3년.","sec":30},{"no":10,"kind":"중층","title":"아래에서 본 창, 위에서 본 거실","code":"","group":"walk","quote":"중동역 2·4번 출구 앞, 해운대역 한 정거장.","sec":36},{"no":11,"kind":"마감 비교","title":"같은 햇살, 다른 두 거실","code":"","group":"pair","quote":"층고 4m, 주차 585대, 빌트인 가전까지.","sec":31},{"no":12,"kind":"주방 비교","title":"나란히 놓고 보는 두 주방","code":"","group":"pair","quote":"입주축하금 5%와 잔금 유예 2년·3년.","sec":30},{"no":13,"kind":"중층 비교","title":"두 계단, 서로 다른 끝","code":"","group":"pair","quote":"중동역 2·4번 출구 앞, 해운대역 한 정거장.","sec":34},{"no":14,"kind":"타입별 구조","code":"A","title":"A타입 · 테라스의 양 끝","group":"plan","quote":"층고 4m, 주차 585대, 빌트인 가전까지.","sec":37},{"no":15,"kind":"타입별 구조","code":"B","title":"B타입 · 가운데가 거실인 집","group":"plan","quote":"입주축하금 5%와 잔금 유예 2년·3년.","sec":32},{"no":16,"kind":"타입별 구조","code":"C","title":"C타입 · 식탁은 어디에 놓을까?","group":"plan","quote":"중동역 2·4번 출구 앞, 해운대역 한 정거장.","sec":39},{"no":17,"kind":"타입별 구조","code":"D","title":"D타입 · 집 앞과 뒤, 두 바깥 공간","group":"plan","quote":"층고 4m, 주차 585대, 빌트인 가전까지.","sec":41},{"no":18,"kind":"타입별 구조","code":"E","title":"E타입 · 식탁 뒤로 이어지는 주방","group":"plan","quote":"입주축하금 5%와 잔금 유예 2년·3년.","sec":31},{"no":19,"kind":"타입별 구조","code":"E1","title":"E1타입 · 모서리를 도는 테라스","group":"plan","quote":"중동역 2·4번 출구 앞, 해운대역 한 정거장.","sec":30},{"no":20,"kind":"타입별 구조","code":"E2","title":"E2타입 · 거실 옆 화단의 크기","group":"plan","quote":"층고 4m, 주차 585대, 빌트인 가전까지.","sec":37},{"no":21,"kind":"타입별 구조","code":"F","title":"F타입 · 주방에서 창까지","group":"plan","quote":"입주축하금 5%와 잔금 유예 2년·3년.","sec":35},{"no":22,"kind":"타입별 구조","code":"F1","title":"F1타입 · 식탁 옆에 있는 계단","group":"plan","quote":"중동역 2·4번 출구 앞, 해운대역 한 정거장.","sec":37},{"no":23,"kind":"타입별 구조","code":"G","title":"G타입 · 나란히 아침을 맞는 두 창","group":"plan","quote":"층고 4m, 주차 585대, 빌트인 가전까지.","sec":34},{"no":24,"kind":"타입별 구조","code":"H","title":"H타입 · ㄱ자 모퉁이의 비밀","group":"plan","quote":"입주축하금 5%와 잔금 유예 2년·3년.","sec":35},{"no":25,"kind":"펜트하우스","code":"PH1","title":"PH1타입 · 넓은 거실의 중심","group":"pent","quote":"중동역 2·4번 출구 앞, 해운대역 한 정거장.","sec":33},{"no":26,"kind":"펜트하우스","code":"PH2","title":"PH2타입 · 펜트하우스의 중층","group":"pent","quote":"층고 4m, 주차 585대, 빌트인 가전까지.","sec":38},{"no":27,"kind":"펜트하우스","code":"PH3","title":"PH3타입 · 긴 통로 끝에는?","group":"pent","quote":"입주축하금 5%와 잔금 유예 2년·3년.","sec":33},{"no":28,"kind":"펜트하우스","code":"PH12","title":"PH12타입 · 식탁을 중심으로","group":"pent","quote":"중동역 2·4번 출구 앞, 해운대역 한 정거장.","sec":38},{"no":29,"kind":"펜트하우스","code":"PH13","title":"PH13타입 · 테라스 옆 자리","group":"pent","quote":"층고 4m, 주차 585대, 빌트인 가전까지.","sec":33},{"no":30,"kind":"펜트하우스","code":"PH14","title":"PH14타입 · 거실을 지나 한 번 더","group":"pent","quote":"입주축하금 5%와 잔금 유예 2년·3년.","sec":36}];
const interiorRoot='https://raw.githubusercontent.com/legoschool/legoschool.github.io/cf43ef8083337650f7e909f4f951b0d35ac6122a/';
const interior=interiorData.map(row=>{
 const id=100+row.no, file=String(row.no).padStart(2,'0');
 movies[id]={title:row.title,quote:row.quote,group:'interior',tower:true,code:row.code,section:row.group,tag:'해운대 하모니타워마브러스',v:{
 tall:{t:row.title,kind:row.kind,vertical:true,sec:row.sec,src:interiorRoot+file+'.mp4',art:'gallery27/'+file+'.jpg?v=33'}
 }};
 return id+'.tall';
});
const insideTypes=[['all','전체'],['walk','실내 투어'],['pair','두 집 비교'],['plan','일반형'],['pent','펜트하우스']];
const insideFilter=$('#insideFilter');
function showInside(section){
 stopPeek();
 const rows=interior.filter(k=>section==='all'||item(k).section===section);
 for(const b of insideFilter.children)b.setAttribute('aria-pressed',b.dataset.inside===section);
 $('#insideNum').textContent=rows.length+'편';
 layout('shelfInside',rows)
}
insideFilter.innerHTML=insideTypes.map(([id,label])=>'<button type="button" data-inside="'+id+'">'+label+'</button>').join('');
insideFilter.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(b)showInside(b.dataset.inside)
});
const directData=[{"id":131,"title":"입주축하금 5%","kind":"쇼호스트가 전하는 혜택","quote":"중동역 앞, 길 건너 이마트까지.","sec":32},{"id":132,"title":"중동역 앞으로 와 봐!","kind":"하루 동선으로 보는 입지","quote":"벡스코 세 정거장, 해운대역 한 정거장.","sec":37},{"id":133,"title":"천장부터 보세요!","kind":"층고 4m 실내 투어","quote":"중동역 2·4번 출구 앞.","sec":33},{"id":134,"title":"잔금 유예, 2년? 3년?","kind":"두 사람의 문답","quote":"입주축하금 5%도 드립니다.","sec":35},{"id":135,"title":"병원, 학원, 마트까지","kind":"생활 편의 소개","quote":"주변 병원 193곳.","sec":35},{"id":136,"title":"시외버스, 1층에서 바로!","kind":"교통 소식","quote":"벡스코까지 세 정거장.","sec":35},{"id":137,"title":"40층에서 보는 해운대","kind":"전망과 테라스","quote":"잔금 유예 2년·3년.","sec":34},{"id":138,"title":"세 문제, 맞혀 보세요!","kind":"혜택 퀴즈","quote":"입주축하금 5%, 잔금 유예 2년·3년.","sec":32},{"id":139,"title":"주차 585대, 중동역 골인!","kind":"건물 중계","quote":"입주축하금 5%도 드립니다.","sec":38},{"id":140,"title":"궁금한 점, 바로 답변","kind":"상담사의 안내","quote":"중동역 2·4번 출구 앞, 주차 585대.","sec":42}];

const direct=directData.map(({id,title,kind,quote,sec})=>{
 const file=String(id-100);
 movies[id]={title,quote,group:'direct',tower:true,tag:'해운대 하모니타워마브러스',v:{
  tall:{t:title,kind,vertical:true,sec,src:interiorRoot+file+'.mp4',art:'gallery27/'+file+'.jpg?v=33'}
 }};
 return id+'.tall';
});
const spotOrder=[131,134,132,136,133,135,137,139,138,140];
direct.sort((a,b)=>spotOrder.indexOf(parseInt(a))-spotOrder.indexOf(parseInt(b)));
for(const k of ["1.wide","2.wide","23.tall","23.wide","26.trailer","26.wide","3.tall","33.tall","34.tall","35.tall","35.wide","36.tall","39.tall","39.wide","4.tall","40.reel","40.spot","40.tall","40.wide","41.tall","41.wide","42.tall","42.wide","43.tall","43.wide","44.tall","44.wide","5.tall","50.ad","50.ad-tall","50.tall","50.wide","51.ad","51.ad-tall","51.short-tall","51.tall","51.wide","52.ad","52.ad-tall","52.tall","52.wide","53.ad","53.ad-tall","53.short-tall","53.tall","53.wide","54.ad","54.ad-tall","54.tall","54.wide","55.ad","55.ad-tall","55.short-tall","55.tall","55.wide","56.ad","56.ad-tall","56.short","56.short-tall","56.tall","56.wide","57.ad","57.ad-tall","57.tall","57.wide","58.ad","58.ad-tall","58.tall","58.wide","59.tall","59.wide","60.tall","60.wide","61.tall","61.wide","62.tall","62.wide","63.tall","63.wide","64.tall","64.wide","65.trailer","65.wide","66.tall","69.tall","70.tall","74.tall"]){
 const v=cut(k);
 if(!v)throw new Error('Unknown cut '+k);
 v.src=interiorRoot+k+'.mp4';
 if(["1.wide","2.wide","23.tall","23.wide","55.short-tall","56.ad-tall","56.ad","56.short-tall","56.short","56.tall","56.wide","59.tall","59.wide","69.tall","74.tall"].includes(k))v.art='gallery27/'+k+'.jpg';
}
// 12월 17일에 30초 이상으로 늘린 쇼츠
const longerRoot='https://raw.githubusercontent.com/legoschool/legoschool.github.io/cf43ef8083337650f7e909f4f951b0d35ac6122a/';
for(const [k,sec] of Object.entries({"60.tall":48,"67.tall":42,"68.tall":50,"69.tall":46,"70.tall":50,"71.tall":48,"72.tall":49,"73.tall":47,"74.tall":50,"61.tall":43,"62.tall":47,"63.tall":47,"64.tall":49,"3.tall":50,"4.tall":44,"5.tall":38,"51.short-tall":42,"53.short-tall":40,"55.short-tall":38,"56.short-tall":39,"51.ad-tall":46,"52.ad-tall":40,"54.ad-tall":41,"55.ad-tall":44,"57.ad-tall":45,"58.ad-tall":45,"65.trailer":37,"23.tall":39})){
 const v=cut(k);
 if(!v)throw new Error('Unknown cut '+k);
 v.src=longerRoot+k+'.mp4';v.sec=sec;
}
movies[142]={title:'중동역 앞, 좋은 점 여섯 가지',quote:'해운대 하모니타워마브러스, 전화 한 통이면 안내해 드려요.',group:'headline',tower:true,tag:'해운대 하모니타워마브러스',v:{tall:{t:'중동역 앞, 좋은 점 여섯 가지',kind:'메인 광고',vertical:true,sec:61,src:interiorRoot+'42.mp4',art:'gallery27/42.jpg'}}};
movies[141]={title:'해운대 중동역 앞, 평당 얼마?',quote:'층고 4m 거실과 중층, 테라스까지.',group:'headline',tower:true,tag:'해운대 하모니타워마브러스',v:{tall:{t:'해운대 중동역 앞, 평당 얼마?',kind:'메인 광고',vertical:true,sec:64,src:interiorRoot+'41.mp4',art:'gallery27/41.jpg?v=34'}}};
cardNotes['40.spot']=['커피를 마실 창가를 찾아','거실에서 테라스로 나가','해운대 전경을 바라봐요.'];
cardNotes['141.tall']=['중동역에서 해운대역까지 한 정거장.','층고 4m의 거실과 중층, 테라스.','입주축하금 5%, 잔금 유예 2년·3년.'];
cardNotes['142.tall']=['중동역 2·4번 출구 앞, 벡스코 3정거장.','층고 4m, 주차 585대, 주변 병원 193곳.','입주축하금 5%와 잔금 유예 2년·3년.'];
for(const r of freshData)cardNotes[r.id+'.tall']=r.notes;
for(const k of ['142.tall','141.tall']){
 const box=$('#main-ad [data-main="'+k+'"]');
 box.querySelector('.mainIntro').innerHTML=cardSummary(k);
 box.querySelector('.mainSave').innerHTML=downloadLink(k);
 box.querySelector('.headlinePoster').insertAdjacentHTML('beforeend',likeBadge(k));
}
layout('shelfDirect',direct);
$('#dramaFeature .featureText p').innerHTML=cardNotes['26.wide'].map(esc).join('<br>');
showInside('all');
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
const unitTimes={"114":[[0,"구조"],[7.4,"면적"],[17.0,"생활권"],[22.3,"입주 혜택"]],"115":[[0,"구조"],[7.2,"면적"],[16.8,"생활권"],[21.1,"입주 혜택"]],"116":[[0,"구조"],[8.6,"면적"],[17.7,"생활권"],[24.3,"입주 혜택"]],"117":[[0,"구조"],[8.4,"면적"],[18.2,"생활권"],[24.4,"입주 혜택"]],"118":[[0,"구조"],[7.2,"면적"],[16.8,"생활권"],[20.5,"입주 혜택"]],"119":[[0,"구조"],[6.4,"면적"],[14.5,"생활권"],[18.3,"입주 혜택"]],"120":[[0,"구조"],[8.0,"면적"],[19.4,"생활권"],[23.7,"입주 혜택"]],"121":[[0,"구조"],[8.0,"면적"],[18.4,"생활권"],[22.5,"입주 혜택"]],"122":[[0,"구조"],[6.2,"면적"],[18.8,"생활권"],[23.4,"입주 혜택"]],"123":[[0,"구조"],[7.4,"면적"],[15.4,"생활권"],[18.9,"입주 혜택"]],"124":[[0,"구조"],[8.6,"면적"],[18.6,"생활권"],[23.7,"입주 혜택"]],"125":[[0,"구조"],[8.6,"면적"],[17.0,"생활권"],[21.9,"입주 혜택"]],"126":[[0,"구조"],[7.2,"면적"],[18.4,"생활권"],[24.7,"입주 혜택"]],"127":[[0,"구조"],[8.2,"면적"],[16.8,"생활권"],[21.0,"입주 혜택"]],"128":[[0,"구조"],[10.2,"면적"],[20.4,"생활권"],[24.9,"입주 혜택"]],"129":[[0,"구조"],[6.6,"면적"],[16.5,"생활권"],[20.4,"입주 혜택"]],"130":[[0,"구조"],[10.2,"면적"],[18.8,"생활권"],[24.3,"입주 혜택"]]};
for(const k of interior){
 const m=item(k);
 if(m.code)sceneTimes[parseInt(k)]=unitTimes[parseInt(k)];
}
const chooseList=k=>{if(item(k).group==='headline')return ['142.tall','141.tall',...direct];if(item(k).group==='direct')return direct;if(item(k).group==='interior')return system.shelfInside?.includes(k)?system.shelfInside:interior;if(!item(k).tower)return brand;if(k.endsWith('trailer')||shorts.includes(k))return shorts;if(dramas.some(i=>item(i)===item(k)))return dramas;return (item(k).group==='tour'?rooms:town)};
const selectedIndex=()=>{let i=list.indexOf(current);if(i<0)i=list.findIndex(c=>item(c)===item(current));return Math.max(0,i)};
const nextKey=inc=>list[(selectedIndex()+inc+list.length)%list.length];
function go(inc){
 if(seriesMode&&(selectedIndex()+inc<0||selectedIndex()+inc>=list.length))return;
 if(list.length)play(nextKey(inc))
}
function controls(k){
 const [id,kind]=k.split('.'),m=item(k),v=cut(k);
 watch.classList.toggle('vt',v.vertical);watch.classList.toggle('main26',id==='26');
 if(shortSave)shortSave.innerHTML=downloadLink(k);
 $('#title').textContent=v.t;$('#kind').textContent=descript(k)+'  ·  '+dur(v.sec);const syn=cardNotes[k]||cardNotes[k.replace(/\.tall$/,'.wide').replace(/\.ad$/,'.ad-tall').replace(/\.short$/,'.short-tall')];
 const lines=syn||cardNotes[k.split('.')[0]+'.tall'];
 const detail=describe(k)||'';
 $('#story').innerHTML=lines?'<span class="filmSummary">'+lines.map(line=>'<span>'+esc(line)+'</span>').join('')+'</span>'+((m.group==='headline'||m.group==='direct')?esc(detail.replace(lines.join(' '),'').trim()):''):esc(detail);
 const labels=id==='65'||id==='26'?{...cutLabels,wide:'본편'}:cutLabels;
 const variants=Object.entries(m.v);
 $('#cuts').innerHTML=variants.length>1?variants.map(([j,x])=>'<button data-cut="'+id+'.'+j+'" aria-pressed="'+(j===kind)+'">'+(labels[j]||esc(x.kind))+' '+dur(x.sec)+'</button>').join(''):'';
 $('#chapters').innerHTML=kind!=='trailer'&&sceneTimes[id]?sceneTimes[id].map(([sec,s])=>'<button data-seek="'+sec+'">'+s+'</button>').join(''):'';
 let n=nextKey(1),nx=cut(n);$('#upNext').innerHTML='<img alt="" src="'+esc(nx.art)+'"><span>'+esc(nx.t)+'</span>'+ic('play');
 $('#watchCall').hidden=!m.tower;
 const tourLink=$('#watchCall a');
 tourLink.href=m.code?'#unit/'+m.code+'/iso':'#building';
 tourLink.textContent=m.code?m.code+'타입 도면 보기':'세대 둘러보기';
 $('.info').scrollTop=0;$('#issue').hidden=true;$('#unmute').hidden=true;
}
function runPlay(){
 let id=++pending;
 film.play().catch(err=>{if(id!==pending||err.name==='AbortError'||err.name==='NotSupportedError')return;film.muted=true;$('#unmute').hidden=false;film.play().catch(()=>{})})
}
let recovery=null,playbackBlob='';
function clearRecovery(){
 recovery?.abort();
 recovery=null;
 if(playbackBlob)URL.revokeObjectURL(playbackBlob);
 playbackBlob='';
}
function showPlaybackIssue(loading=false){
 $('#issue span').textContent=loading?'영상을 불러오는 중입니다.':'영상을 불러오지 못했습니다.';
 $('#issue button').hidden=loading;
 $('#issue').hidden=false;
}
// Some browsers reject GitHub's octet-stream response as a video source.
film.onerror=async()=>{
 if(!watch.open||!film.error||!film.hasAttribute('src')||recovery)return;
 const src=film.src,at=film.currentTime;
 if(new URL(src).origin!=='https://raw.githubusercontent.com')return showPlaybackIssue();
 const request=recovery=new AbortController(),timer=setTimeout(()=>request.abort(),120000);
 showPlaybackIssue(true);
 try{
  const blob=await fetchMP4(src,request.signal);
  if(recovery!==request||!watch.open)return;
  $('#issue').hidden=true;
  playbackBlob=URL.createObjectURL(blob);
  film.src=playbackBlob;
  film.load();
  if(at>0)film.currentTime=at;
  runPlay();
 }catch{
  if(recovery===request)showPlaybackIssue();
 }finally{
  clearTimeout(timer);
  if(recovery===request)recovery=null;
 }
};
function play(k,pool,hash=true){
 if(!cut(k))return;
 clearRecovery();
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
 clearRecovery();
 cancelAdvance();seriesMode=false;renderSeries();pending++;film.pause();film.removeAttribute('src');film.removeAttribute('poster');film.load();watch.close();
 if(!nav&&/^#\d/.test(location.hash)){if(viewSession&&history.state?.cinema)history.back();else history.replaceState(null,'',back||location.pathname+location.search)}
 sync();if(fromBtn?.isConnected)fromBtn.focus({preventScroll:true});current='';list=[];viewSession=false;
}
film.onloadedmetadata=()=>{
 if(!current||!Number.isFinite(film.duration))return;
 cut(current).sec=Math.round(film.duration);$('#kind').textContent=descript(current)+'  ·  '+dur(cut(current).sec);
};
$('#issue button').onclick=()=>play(current);$('#unmute').onclick=()=>{film.muted=false;$('#unmute').hidden=true;runPlay()};
$('#upNext').onclick=()=>go(1);$('.nxt').onclick=()=>go(1);$('.prev').onclick=()=>go(-1);
watch.oncancel=e=>{e.preventDefault();closeWatch()};$('.closer').onclick=()=>closeWatch();
watch.addEventListener('click',e=>{
 const v=e.target.closest('[data-cut]'),chapter=e.target.closest('[data-seek]');
 if(v)play(v.dataset.cut);if(chapter){film.currentTime=+chapter.dataset.seek;runPlay()}
 if(e.target.closest('#watchCall a[href^="#"]'))closeWatch(true);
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
 afternoon:'#top',home:'#top',showing:'#shorts',screening:'#shorts',short:'#shorts',library:'#shorts',units:'#units',types:'#units',types14:'#units',rooms:'#shelfRoom',plans14:'#units',wide:'#building',neighborhood:'#shelfTown',address:'#visit',location:'#visit',films:'#drama',dramas:'#drama',portfolio:'#agency','agency-reel':'#agency','agency-info':'#agency','drama22':'#drama','modelhouse':'#shelfRoom'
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
  if(tab!==seriesTab)filter(seriesTab);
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
 for(const link of all('a[data-short="26.wide"],a[data-short="26.trailer"]')){
  link.href=mediaPath(cut(link.dataset.short).src);
 }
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

const releasesReady=feed();
// Direct links to episode 26 should open the same edition as the shelf.
if(/^#26(?:$|[/.])/.test(location.hash))releasesReady.then(route);
else route();
})()


// All placements of a cut share one tally. This closure also follows new player/rail markup.
;(() => {
  'use strict';
  const url = 'https://oawbzsdjkzucxlcyhgdr.supabase.co/rest/v1/rpc/mirae_votes';
  const apiKey = 'sb_publishable_ZgTRFJinUZSekn_Uzn1REg_s7wFF_xg';
  const selector = 'a.shortDownload[data-short]';
  const storageKey = 'mirae.votes.visitor.v1';
  const changeKey = 'mirae.votes.changed';
  function visitor() {
    try {
      const id = localStorage.getItem(storageKey);
      if (/^[0-9a-f]{64}$/.test(id)) return id;
    } catch {}
    const bytes = crypto.getRandomValues(new Uint8Array(32));
    const id = Array.from(bytes, n => n.toString(16).padStart(2, '0')).join('');
    try { localStorage.setItem(storageKey, id); } catch {}
    return id;
  }
  const client = visitor();
  const actions = [[1, 'like', '좋아요'], [-1, 'dislike', '싫어요']];
  const thumb = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 10H3v11h4m0-11 5-8a3 3 0 0 1 3 3l-1 4h5a2.2 2.2 0 0 1 2.15 2.75l-1.8 7.5A2.3 2.3 0 0 1 17 21H7Z"/></svg>';
  const markup = actions.map(([value, , label]) =>
    '<button class="filmVote" type="button" data-vote="' + value + '">' + thumb +
    '<span class="voteLabel">' + label + '</span><span class="voteCount"></span></button>'
  ).join('') + '<button class="voteRetry" type="button" hidden></button>';
  const empty = {like: 0, dislike: 0, mine: 0};
  const pending = new Set(), failed = new Map();
  let totals = null, stale = false, reading = false, sequence = Promise.resolve();

  function paint(group) {
    const key = group.dataset.film;
    const score = totals?.[key] || empty;
    const saving = pending.has(key);
    group.setAttribute('aria-busy', String(saving || (!totals && reading)));
    for (const [value, name, label] of actions) {
      const b = group.querySelector('[data-vote="' + value + '"]');
      const selected = score.mine === value;
      const n = totals ? String(score[name]) : '–';
      const text = b.querySelector('.voteCount');
      if (text.textContent !== n) text.textContent = n;
      b.setAttribute('aria-pressed', String(selected));
      b.setAttribute('aria-disabled', String(saving || !totals));
      b.setAttribute('aria-label', label + (totals ? ' ' + n + '표' : ''));
      b.title = label + (selected ? ' 취소' : '') + (totals ? ' · ' + n + '표' : '');
    }
    const retry = group.querySelector('.voteRetry');
    retry.hidden = saving || (!failed.has(key) && !stale);
    if (!retry.hidden) {
      retry.disabled = !failed.has(key) && reading;
      const message = failed.has(key) ? '저장 확인 실패 · 다시 시도'
        : reading ? '평가 불러오는 중…' : '조회 실패 · 다시 시도';
      if (retry.textContent !== message) retry.textContent = message;
    }
  }
  const likeIcon = thumb.replace('fill="none"', 'fill="currentColor"');
  function badge(el) {
    const score = totals?.[el.dataset.like];
    const n = score?.like || 0;
    el.hidden = !n;
    if (!n) return;
    el.classList.toggle('mine', score.mine === 1);
    const html = likeIcon + '<b>' + n.toLocaleString('ko-KR') + '</b>';
    if (el.dataset.shown !== String(n)) { el.innerHTML = html; el.dataset.shown = String(n); }
    el.setAttribute('aria-label', '좋아요 ' + n + '개');
  }
  function repaint() {
    document.querySelectorAll('.filmVotes').forEach(paint);
    document.querySelectorAll('.likeBadge').forEach(badge);
  }
  function guess(key, vote) {
    const now = totals[key] || empty, next = {...now, mine: vote};
    if (now.mine === 1) next.like--;
    if (now.mine === -1) next.dislike--;
    if (vote === 1) next.like++;
    if (vote === -1) next.dislike++;
    totals = {...totals, [key]: next};
    return now;
  }

  // Each RPC returns a full snapshot. Serialize requests so an older read cannot undo a vote.
  function request(key = null, vote = null) {
    if (key === null) {
      if (reading || pending.size) return;
      reading = true;
    } else {
      if (pending.has(key)) return;
      pending.add(key);
      failed.delete(key);
    }
    const before = key === null || !totals ? null : guess(key, vote);
    repaint();
    sequence = sequence.then(async () => {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 10000);
      try {
        const response = await fetch(url, {
          method: 'POST',
          headers: {apikey: apiKey, 'Content-Type': 'application/json'},
          body: JSON.stringify({p_client: client, p_film: key, p_vote: vote}),
          signal: controller.signal
        });
        if (!response.ok) throw new Error('Rating service unavailable');
        const data = await response.json();
        if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('Invalid tally');
        totals = data;
        stale = false;
        // A timed-out write might have committed. Retrying always sets an absolute value.
        for (const [id, wanted] of failed) {
          if ((totals[id]?.mine ?? 0) === wanted) failed.delete(id);
        }
        if (key !== null) {
          try { localStorage.setItem(changeKey, String(Date.now())); } catch {}
        }
      } catch {
        if (key === null) stale = true;
        else {
          failed.set(key, vote);
          if (before && totals) totals = {...totals, [key]: before};
        }
      } finally {
        clearTimeout(timer);
        if (key === null) reading = false;
        else pending.delete(key);
        repaint();
      }
    });
  }

  function click(event) {
    const b = event.target.closest('button');
    if (!b || b.disabled || b.getAttribute('aria-disabled') === 'true') return;
    const key = event.currentTarget.dataset.film;
    if (b.classList.contains('voteRetry')) {
      if (failed.has(key)) request(key, failed.get(key));
      else request();
    } else {
      const value = Number(b.dataset.vote);
      request(key, totals[key]?.mine === value ? 0 : value);
    }
  }
  function attach(link) {
    let group = link.nextElementSibling;
    if (!group?.classList.contains('filmVotes')) group = null;
    if (!link.dataset.short) {
      group?.remove();
      return;
    }
    if (!group) {
      group = document.createElement('div');
      group.className = 'filmVotes';
      group.setAttribute('role', 'group');
      group.innerHTML = markup;
      link.after(group);
    }
    group.dataset.film = link.dataset.short;
    const title = (link.getAttribute('aria-label') || '영상').split(' 원본 다운로드')[0];
    group.setAttribute('aria-label', title + ' 평가');
    group.onclick = click;
    paint(group);
  }
  const observer = new MutationObserver(records => {
    for (const record of records) {
      if (record.type === 'attributes' && record.target.matches('a.shortDownload')) attach(record.target);
      for (const node of record.addedNodes) {
        if (node.nodeType !== 1) continue;
        if (node.matches(selector)) attach(node);
        node.querySelectorAll(selector).forEach(attach);
        node.querySelectorAll('.likeBadge').forEach(badge);
      }
    }
  });
  observer.observe(document.body, {subtree: true, childList: true, attributeFilter: ['data-short']});
  document.querySelectorAll(selector).forEach(attach);
  const refresh = () => { if (!document.hidden) request(); };
  window.addEventListener('focus', refresh);
  window.addEventListener('online', refresh);
  window.addEventListener('storage', e => { if (e.key === changeKey) refresh(); });
  document.addEventListener('visibilitychange', refresh);
  setInterval(refresh, 30000);
  request();
})();
