'use strict';
const $ = s => document.querySelector(s);
const projects = [
  {
    slug:'renwu',overview:'aerial',title:['仁武國小附設幼兒園','Renwu Elementary School Kindergarten'],
    place:['高雄','Kaohsiung'],
    type:['外園地坪與圍牆改善','Playground and perimeter wall'],
    text:['從街道望向園內，圍牆的高度隨著曲線起伏。大小不一的圓孔開在不同高度，讓孩子能從自己的視線看出去。牆內側的地坪也跟著起伏，色帶一路延伸到遊具與樹下的座椅。','A gently undulating wall follows the street. Round openings at different heights give children their own views out. Inside, the ground echoes the rise and fall of the wall, with bands of colour leading to the playground and a shaded seat beneath the tree.'],
    images:[
      ['waves','遊戲地景與圍牆內側','The play surface inside the wall'],
      ['wall','沿街立面與彩色圓窗','Circular openings along the street'],
      ['courtyard','從洗手台望向遊戲場','Looking towards the play area'],
      ['tree','樹蔭下的曲面座椅','A curved seat beneath the tree'],
      ['aerial','園舍與街道的關係','The kindergarten and the street']
    ]
  },
  {
    slug:'laiyi',overview:'court',title:['來義鄉立幼兒園','Laiyi Township Kindergarten'],
    place:['屏東','Pingtung'],
    type:['園舍與戶外空間改善','Building and courtyard improvements'],
    text:['兩翼園舍圍出一座面向街角的前庭。提案以橘紅色門扇標出入口，從這裡往內，彩色鋪面把球場、遊具和教室前的走廊連在一起。南側走廊外，耐候鋼肋片的弧度逐片變化。沿牆走過，走廊裡的景象在縫隙間時隱時現。','Two wings frame a courtyard facing the street corner. A rust-coloured gate marks the entrance. Beyond it, coloured paving connects the court, play equipment and classroom verandas. Along the south corridor, the curve of each weathering steel fin varies slightly. Views into the corridor open and close as you walk past.'],
    images:[
      ['court','園舍與前庭配置','School buildings and forecourt'],
      ['gate','街角入口與門扇','The gate at the street corner'],
      ['play','遊戲區與球場交界','Where the playground meets the court'],
      ['room','室內天花與照明配置','Ceiling and lighting layout'],
      ['screen','南側走廊的耐候鋼肋片','Weathering steel fins along the south corridor']
    ]
  },
  {
    "slug": "horie",
    "result": ["第二名（未得標）", "Second place (not selected)"],
    "title": [
      "鹽埕堀江意象更新",
      "Horie Market, Yancheng"
    ],
    "place": [
      "高雄",
      "Kaohsiung"
    ],
    "type": [
      "商場入口與街區識別",
      "Market entrances and wayfinding"
    ],
    "competition": true,
    "text": [
      "在鹽埕的街角，堀江商場的入口夾在招牌與騎樓之間。提案從兩種距離來看入口。遠處可以讀到橫跨街口的商場名稱，走近後，柱側的直式燈箱則為沿街步行的人指路。圓角長牌和分格字箱是兩種不同的入口構想。",
      "The entrances to Horie Market sit among shop signs and arcades in Yancheng. An overhead sign identifies the market from a distance. At walking pace, vertical light boxes on the columns mark the turn into the lane. Two studies explore a single rounded panel and a series of individual letter boxes."
    ],
    "images": [
      [
        "market-1",
        "沿街店面與分格燈箱門架的夜景模擬",
        "Night view of the proposed illuminated gateway and adjacent shops"
      ],
      [
        "market-2",
        "從街角看圓角門架與行道樹",
        "Street trees and the curved sign seen from the corner"
      ],
      [
        "market-3",
        "入夜後的橫向招牌與柱側燈箱",
        "The overhead sign and column lights after dark"
      ]
    ]
  },
  {
    "slug": "community",
    "result": ["第二名（未得標）", "Second place (not selected)"],
    "cover": 1,
    "title": [
      "千歲、鳳南、千北、立德聯合里活動中心",
      "Joint Community Center, Sanmin"
    ],
    "short": [
      "三民區聯合里活動中心",
      "Sanmin Community Center"
    ],
    "place": [
      "高雄",
      "Kaohsiung"
    ],
    "type": [
      "屋頂與外牆修繕",
      "Roof and facade renovation"
    ],
    "competition": true,
    "text": [
      "沿著巷道走近活動中心，最先看見的是突出街屋的白色山牆。提案將既有窗戶以陶紅色框在一起，保留牆面轉折處的白色，讓整排窗戶從街角一路延伸到正面。屋頂小屋的紅色金屬斜面也呼應了立面的用色。",
      "A white gable rises above the neighbouring buildings on the approach to the community center. The proposal groups the existing windows within terracotta-coloured frames, leaving the corners white. Red metal roofing over the rooftop enclosure echoes the colour of the facade."
    ],
    "images": [
      [
        "hall-2",
        "巷道遠望白色山牆與兩側街屋",
        "White gables above the shops and homes along the lane"
      ],
      [
        "hall-1",
        "街角望向陶紅色外牆與入口",
        "The proposed terracotta facade and entrance from the street corner"
      ],
      [
        "hall-3",
        "黃昏時的入口與沿街立面模擬",
        "Dusk view of the proposed entrance and street frontage"
      ]
    ]
  },
  {
    "slug": "arts",
    "result": ["第二名（未得標）", "Second place (not selected)"],
    "title": [
      "國立高雄師範大學藝術學院空間改造",
      "College of the Arts, National Kaohsiung Normal University"
    ],
    "short": [
      "高師大藝術學院",
      "NKNU College of the Arts"
    ],
    "place": [
      "高雄",
      "Kaohsiung"
    ],
    "type": [
      "中央廣場與戶外展演舞台",
      "Central plaza and outdoor stage"
    ],
    "competition": true,
    "text": [
      "從藝術學院入口沿步道走進中央廣場，一座略微抬高的長方形舞台位在視線正前方。提案讓舞台四面都能被看見，觀眾可以依展演方式選擇觀看的位置。樹皮、透水碎石與草地依次圍繞平台，界定表演和停留的範圍。",
      "A path from the college entrance leads to a low rectangular stage in the central plaza. The platform is visible from all four sides, giving audiences a choice of viewpoints for each performance. Bands of bark, permeable gravel and grass define the edges of the stage and the space around it."
    ],
    "images": [
      [
        "arts-1",
        "從校舍走廊俯瞰舞台與中庭植栽",
        "The stage and courtyard planting seen from the upper corridor"
      ],
      [
        "arts-2",
        "遮陽棚下的舞台與兩側校舍",
        "The stage beneath the canopy, framed by the two classroom wings"
      ],
      [
        "arts-4",
        "中庭舞台與回廊的夜間照明模擬",
        "Proposed night lighting for the stage and surrounding galleries"
      ]
    ]
  }
];
const scopes=[["圍牆與地坪探索","Walls and play surfaces"],["入口與外園改善","Gates and outdoor spaces"],["商圈入口意象","Market gateways"],["外牆與屋頂修繕","Facade and roof renovation"],["中庭展演空間","Courtyard performance space"]];
const walking=p=>p.slug==='renwu'||p.slug==='laiyi';
const walkUrl=p=>'./'+p.slug+'.html?v=19'+(lang?'&lang=en':'');
let stopReel=()=>{};
function makeWalk(p){
 stopReel();
 const reel=document.querySelector('.walkCard'),go=document.querySelector('#tryWalk'),toggle=reel.querySelector('button');
 reel.hidden=!walking(p);go.hidden=reel.hidden;
 if(reel.hidden)return;
 go.href=walkUrl(p);
 const rw=p.slug==='renwu';
 const vid=document.createElement('video');vid.loop=true;vid.muted=true;vid.defaultMuted=true;vid.playsInline=true;vid.preload='none';
 vid.setAttribute('aria-hidden','true');vid.poster='assets/'+p.slug+'-walk.webp';vid.src='assets/'+p.slug+'-walk.mp4';
 go.innerHTML='<span class="walkTitle">'+tr(['3D 空間漫遊','3D walkthrough'])+'</span><span class="walkIcon" aria-hidden="true"><svg viewBox="0 0 32 32"><path d="M3 20v-9c0-6 26-6 26 0v9M3 20c0 6 26 6 26 0M3 20c0-3 7-5 12-5m8 1c3 1 6 2 6 4M11 11l5 4-5 4"/></svg></span><span class="walkCta">'+tr(rw?['從入口走進遊戲場','Walk into the playground']:['從前門走進球場','Walk into the schoolyard'])+'<svg class="upRight"><use href="#arr"/></svg></span>';
 go.prepend(vid);
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 let allowed=!motion.matches,shown=false;
 function button(){
  toggle.classList.toggle('still',vid.paused);
  toggle.title=tr(vid.paused?['播放漫遊預覽','Play walkthrough preview']:['暫停漫遊預覽','Pause walkthrough preview']);
  toggle.setAttribute('aria-label',toggle.title)
 }
 function run(){
  if(allowed&&shown&&!document.hidden&&dialog.open&&!document.querySelector('#film video:not([hidden])')){
   vid.play().catch(button);
  }else vid.pause()
 }
 function prefer(){allowed=!motion.matches;run()}
 toggle.hidden=false;toggle.onclick=()=>{allowed=vid.paused;run()};
 vid.onplay=vid.onpause=button;vid.onerror=()=>{if(vid.isConnected&&vid.hasAttribute('src'))toggle.hidden=true};
 const obs=new IntersectionObserver(entries=>{shown=entries[0].isIntersecting;run()},{threshold:.08});
 obs.observe(reel);button();motion.addEventListener('change',prefer);
 document.addEventListener('visibilitychange',run);
 window.addEventListener('pageshow',run);
 stopReel=()=>{
  obs.disconnect();motion.removeEventListener('change',prefer);document.removeEventListener('visibilitychange',run);
  window.removeEventListener('pageshow',run);vid.onplay=vid.onpause=vid.onerror=null;
  vid.pause();vid.removeAttribute('src');vid.load();go.replaceChildren();toggle.onclick=null;
  stopReel=()=>{}
 }
}


const slides = [[0,1,'55%'],[1,1,'50%'],[2,0,'44%'],[3,1,'50%'],[4,0,'42%']];
const tallView=matchMedia('(max-aspect-ratio: 2/3)');
function currentSlide(){
  const slide=slides[current];
  return slide[0]===2 && tallView.matches ? [2,2,'34%'] : slide;
}
tallView.addEventListener('change',()=>{if(slides[current][0]===2)slide(0)});
let lang=0, current=0, active=0, request=0;
const tr = pair => pair[lang];
const src = ([key]) => 'assets/'+key+'.webp'+(/^(market|hall|arts)-/.test(key)?'?v=11':'');
const statusText = (p,compact=false) => {
  if(!p.competition)return tr(['執行中','In progress']);
  const result=tr(p.result || ['未得標','Not selected']);
  return compact ? result : tr(['競圖提案','Competition entry'])+' · '+result;
};
const facts = p => [tr(p.place), '2026', tr(p.type),statusText(p)].join(' · ');
const header=$('header'), dialog=$('dialog'), stage=$('.stage');
const labels=[...document.querySelectorAll('[data-en]')];
labels.forEach(el=>el.dataset.zh=el.textContent);
function caption(){
  const [id,img]=currentSlide(), p=projects[id];
  $('#place').textContent=tr(p.place);
  $('h1').textContent=tr(p.short||p.title);
  const scope=document.createElement('span');scope.className='scope';scope.textContent=tr(scopes[id]);$('h1').append(scope);
  $('#stageLabel').textContent=statusText(p);
  $('.homeWalk').hidden=!walking(p); $('.homeWalk').href=walkUrl(p);
  $('#number').textContent=String(current+1).padStart(2,'0');
  $('.track b').style.width=(current+1)*100/slides.length+'%';
  stage.firstElementChild.alt=p.images[img][lang+1];
}
async function slide(step){
  const token=++request;
  current=(current+step+slides.length)%slides.length;
  const [id,img,pos]=currentSlide(), item=projects[id].images[img];
  const incoming=new Image();
  incoming.src=src(item);
  try{await incoming.decode()}catch{return}
  if(token!==request)return;
  const old=stage.firstElementChild;
  old.getAnimations().forEach(a=>a.cancel());
  old.setAttribute('aria-hidden','true');
  incoming.style.objectPosition=pos+' center';
  stage.replaceChildren(incoming,old);
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
    old.animate([{opacity:1},{opacity:0}],{duration:540,easing:'ease-out'});
  }
  caption();
}
$('.prev').onclick=()=>slide(-1);
$('.next').onclick=()=>slide(1);
$('.open').onclick=()=>show(slides[current][0]);
let start;
$('#home').addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
$('#home').addEventListener('touchend',e=>{
  if(!start)return;
  const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
  if(Math.abs(dx)>48 && Math.abs(dx)>Math.abs(dy)*1.5)slide(dx<0?1:-1);
  start=null;
},{passive:true});
function cards(){
  $('#ongoing').replaceChildren();
  $('#entries').replaceChildren();
  projects.forEach((p,i)=>{
    const btn=document.createElement('a');
    btn.className='project';
    btn.href='#project-'+p.slug;
    btn.innerHTML='<span class="frame"><img loading="lazy" alt="" src="'+src(p.images[p.cover||0])+'"></span>'+
      '<span class="projectTitle">'+tr(p.short||p.title)+'<svg class="upRight"><use href="#arr"/></svg></span>'+
      '<span class="summary">'+[tr(p.place),'2026',tr(p.type)].join(' · ')+'</span>'+
      '<span class="state">'+statusText(p,true)+'</span>';
    btn.onclick=e=>{
      if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
      e.preventDefault();show(i);
    };
    $(p.competition?'#entries':'#ongoing').append(btn);
  });
}
const projectHash=id=>'#project-'+projects[id].slug;
function syncProject(){
  const i=projects.findIndex((p,id)=>location.hash===projectHash(id));
  if(i>=0)show(i);
  else if(dialog.open)dialog.close();
}
function restoreHash(){
  if(location.hash===projectHash(active)){
    const currentURL=new URL(location.href);
    if(currentURL.protocol!=='file:')currentURL.searchParams.delete('view');
    currentURL.hash=openedViaLink?'work':returnHash;
    history.replaceState(null,'',currentURL);
    if(openedViaLink)$('#work').scrollIntoView({behavior:'instant'});
    openedViaLink=false;
  }
}
let returnHash='',shareTimer,openedViaLink=false;
async function copyProject(){
  const canonical=new URL('./',location.href);
  if(lang)canonical.searchParams.set('lang','en');
  canonical.hash=projectHash(active);
  const permalink=canonical.href;
  try{
    await navigator.clipboard.writeText(permalink);
    $('#copyLink').textContent=tr(['已複製','Copied']);
  }catch{
    window.prompt(tr(['複製作品連結','Copy project link']),permalink);
  }
  clearTimeout(shareTimer);
  shareTimer=setTimeout(()=>$('#copyLink').textContent=tr(['複製作品連結','Copy project link']),2200);
}
$('#copyLink').onclick=copyProject;
window.addEventListener('hashchange',syncProject);
dialog.addEventListener('close',restoreHash);
const filmDurations=['1:08','1:39','1:39','1:20','1:24'];
function stopFilm(){
  const film=$('#film video');
  if(film){
    film.pause();
    film.removeAttribute('src');
    film.load();
  }
  $('#film').replaceChildren();
}
function buildFilm(p,id){
  stopFilm();
  const mount=$('#film');
  const start=document.createElement('button');
  start.className='poster';
  const still=src(p.images[[2,1,2,2,2][id]]);
  start.setAttribute('aria-label',tr(['播放作品影片','Play project film'])+' '+tr(p.title));
  start.innerHTML='<img alt="" src="'+still+'"><span class="playIcon" aria-hidden="true"></span><span class="filmLabel">'+tr(['作品影片','Project film'])+'　'+filmDurations[id]+'</span>';
  start.onclick=()=>{
    const video=document.createElement('video');
    video.playsInline=true;
    video.controls=true;
    video.poster=still;
    video.preload='none';
    video.setAttribute('aria-label',tr(p.title));
    video.src='assets/'+p.slug+'.mp4'+(p.slug==='arts'?'?v=18':p.slug==='laiyi'?'?v=17':'');
    video.addEventListener('error',()=>{
      if(!video.isConnected||!video.hasAttribute('src'))return;
      const a=document.createElement('a');
      a.className='filmLink';
      a.href=video.src;
      a.textContent=tr(['直接開啟影片','Open video']);
      mount.replaceChildren(a);
    });
    document.querySelector('.walkCard video')?.pause();
    mount.replaceChildren(video);
    const dismiss=document.createElement('button');
    dismiss.type='button';dismiss.className='stopMovie';dismiss.textContent=tr(['收起影片　×','Close film　×']);
    const done=()=>{if(!video.isConnected)return;buildFilm(p,id);makeWalk(p);mount.querySelector('button').focus({preventScroll:true})};
    dismiss.onclick=done;video.onended=done;
    mount.append(dismiss);
    video.focus({preventScroll:true});
    video.play().catch(()=>{ /* A manual play button remains available. */ });
  };
  mount.replaceChildren(start);
}
dialog.addEventListener('close',()=>{if(dialog.open)return;stopReel();stopFilm();document.querySelector('.compare')?.remove()});
const compareSets={"community": ["hall", "現況與修繕提案", "Existing and proposed finishes", [[4, "街角外牆配色", "Colour scheme at the street corner"], [3, "白色高塔與側牆", "White tower and side elevation"], [5, "正面入口與窗框", "Entrance and window surrounds"], [6, "從巷道看山牆", "Gable seen from the lane"], [7, "屋頂小屋的斜屋面", "Rooftop shed roof"], [8, "女兒牆頂面", "Parapet coping"]]], "horie": ["market", "入口新舊與日夜對照", "Gateways by day and night", [[1, "瀨南街入口・方塊燈箱", "Senan Street · illuminated letter boxes"], [2, "必忠街入口・膠囊光廊", "Bizhong Street · rounded lightbox"], [3, "五福七賢路口・堀江之鑰", "Wufu–Qixian intersection · vertical marker"]]], "arts": ["arts", "中庭改造前後模擬", "Courtyard design studies", [[3, "從回廊俯瞰中央廣場", "Courtyard from the upper walkway"], [5, "從側廊看舞台與遮陽棚", "Stage and canopy from the side gallery"], [7, "正對舞台的觀眾視角", "The audience view of the stage"], [6, "站在舞台上回望校舍", "Looking back at the buildings from the stage"], [4, "塔樓旁的遮陽範圍", "Shade beside the tower"], [8, "舞台邊緣與廣場鋪面", "The platform edge and the courtyard paving"], [9, "從步道走向舞台", "Approach to the stage"], [10, "磚牆旁的植栽與地坪", "Planting and ground cover beside the brick wall"]]]};
function comparisons(p){
  const old=document.querySelector('.compare');
  if(old)old.remove();
  const data=compareSets[p.slug];
  if(!data)return;
  const [prefix,zh,en,items]=data;
  const section=document.createElement('section');
  section.className='compare';
  section.innerHTML='<div class="compareHead"><h3></h3><button type="button"></button></div><div class="compareGrid"></div>';
  section.querySelector('h3').textContent=tr([zh,en]);
  const toggle=section.querySelector('button'),grid=section.querySelector('.compareGrid');
  let still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const views=items.map(([id,cn,eng],i)=>{
    const fig=document.createElement('figure'),img=new Image(),canvas=document.createElement('canvas'),caption=document.createElement('figcaption');
    img.loading='lazy';img.alt=tr([cn+'，現況與設計提案交替顯示',eng+', alternating existing and proposed views']);
    img.width=canvas.width=852;img.height=canvas.height=480;
    canvas.setAttribute('role','img');canvas.setAttribute('aria-label',tr([cn+'現況',eng+', existing condition']));
    img.onload=()=>{canvas.getContext('2d').drawImage(img,0,0);img.hidden=still;canvas.hidden=!still};
    img.src='assets/'+prefix+'-compare-'+id+'.gif';
    const number=document.createElement('small');number.textContent=String(i+1).padStart(2,'0');
    caption.append(number,tr([cn,eng]));fig.append(img,canvas,caption);grid.append(fig);
    return {img,canvas};
  });
  function update(){
    toggle.classList.toggle('still',still);
    toggle.textContent=still?tr(['自動對照','Play comparison']):tr(['固定看現況','Show existing']);
    for(const {img,canvas}of views){
      canvas.hidden=!still;
      img.hidden=still;
      if(still)img.loading='eager';
    }
  }
  toggle.onclick=()=>{still=!still;update()};
  update();
  document.querySelector('.gallery').before(section);
}
function show(id){
  if(!dialog.open){
    openedViaLink=location.hash.startsWith('#project-');
    returnHash=openedViaLink?'':location.hash;
  }else if(location.protocol!=='file:'&&location.search.includes('view=')){
    const currentURL=new URL(location.href);
    currentURL.searchParams.delete('view');
    history.replaceState(null,'',currentURL);
  }
  if(location.hash!==projectHash(id))history.replaceState(null,'',projectHash(id));
  clearTimeout(shareTimer);
  $('#copyLink').textContent=tr(['複製作品連結','Copy project link']);
  active=id;
  buildFilm(projects[id],id);
  makeWalk(projects[id]);
  const p=projects[id];
  $('#projectName').textContent=tr(p.title);
  $('.facts').textContent=facts(p);
  $('.description').textContent=tr(p.text);
  $('.siteOverview')?.remove();
  const overview=p.images.find(([key])=>key===p.overview);
  if(overview){
    const [key,zh,en]=overview;
    const [width,height]=key==='aerial'?[1920,1080]:[2000,1414];
    const figure=studyPlate(key,tr([zh,en]),width,height,lang);
    figure.className='siteOverview';
    figure.querySelector('img').loading='eager';
    $('.mediaPair').after(figure);
  }
  $('.gallery').replaceChildren(...p.images.filter(item=>item!==overview).map(([key,zh,en],i)=>{
    const figure=document.createElement('figure'), image=new Image(), label=document.createElement('figcaption');
    image.loading=i?'lazy':'eager';
    image.src=key==='screen'?'assets/screen.webp?v=17':src([key]); image.alt=label.textContent=(p.competition && !i ? tr(['提案合成圖 ｜ ','Design visualization · ']) : '')+tr([zh,en]);
    image.style.aspectRatio='auto '+(['16/9','4960/3507','3/2','4/3','4/3'][id]);
    if(p.slug==='laiyi' && key==='screen'){
      figure.id='southFacade';
      figure.style.scrollMarginTop='96px';figure.style.outline='none';
      image.width=2300;image.height=1624;
      image.style.aspectRatio='auto 2300/1624';
      const zoom=document.createElement('button'),go=document.createElement('a');
      zoom.className='plateZoom';zoom.type='button';zoom.setAttribute('aria-label',tr(['放大查看','Enlarge '])+image.alt);
      zoom.append(image);
      zoom.onclick=()=>studyZoom(image.src,image.alt,lang);
      go.href='./laiyi.html?v=19&panel=facade'+(lang?'&lang=en':'')+'#screen';
      go.textContent=tr(['進入此處漫遊 ↗','View in 3D ↗']);
      go.style.cssText='padding:4px 0;border-bottom:1px solid #22242160;white-space:nowrap;color:#333b34';
      label.style.cssText='display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:5px 14px';
      label.append(go);figure.append(zoom,label);
    }else figure.append(image,label);
    return figure;
  }));
  comparisons(p);
  if(p.slug==='laiyi' && new URLSearchParams(location.search).get('view')==='facade'){
    const panel=document.querySelector('#southFacade');
    panel.style.cssText+=';width:min(100%,94vh);margin-inline:auto';
    document.querySelector('.gallery').prepend(panel);
  }
  projectStudies(p,lang);
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;
  $('.close').focus({preventScroll:true});
}
$('.close').onclick=()=>dialog.close();
$('.other').onclick=()=>show((active+1)%projects.length);
function menu(open){
  header.classList.toggle('expanded',open);
  $('.menu').setAttribute('aria-expanded',String(open));
}
$('.menu').onclick=()=>menu(!header.classList.contains('expanded'));
document.querySelectorAll('header a').forEach(a=>a.onclick=()=>menu(false));
const sticky=()=>header.classList.toggle('solid',scrollY>Math.min(90,innerHeight*0.12));
window.addEventListener('scroll',sticky,{passive:true});
window.addEventListener('resize',()=>{sticky(); if(innerWidth>710)menu(false)});
document.addEventListener('keydown',e=>{
  if(dialog.open)return;
  if(e.key==='Escape'){menu(false);return}
  if(header.classList.contains('expanded')||scrollY>innerHeight/2)return;
  if(e.key==='ArrowLeft')slide(-1);
  if(e.key==='ArrowRight')slide(1);
});
let timer;
$('#copy').onclick=async()=>{
  try{
    await navigator.clipboard.writeText($('.email').textContent.trim());
    $('#copy').textContent=tr(['已複製','Copied']);
  }catch{
    const range=document.createRange(); range.selectNodeContents($('.email'));
    getSelection().removeAllRanges(); getSelection().addRange(range);
    $('#copy').textContent=tr(['請手動複製','Select and copy']);
  }
  clearTimeout(timer);
  timer=setTimeout(()=>$('#copy').textContent=tr(['複製信箱','Copy email']),2600);
};
$('.lang').onclick=()=>{
  lang=1-lang;
  document.querySelectorAll('.architectLink').forEach(a=>a.href='./architect.html'+(lang?'?lang=en':''));
  document.documentElement.lang=tr(['zh-Hant-TW','en']);
  $('.lang').textContent=tr(['EN','中文']);
  $('.lang').lang=tr(['en','zh-Hant-TW']);
  labels.forEach(el=>el.textContent=tr([el.dataset.zh,el.dataset.en]));
  cards();caption();
};
stage.firstElementChild.style.objectPosition=slides[0][2]+' center';
cards();caption();sticky();if(new URLSearchParams(location.search).get('lang')==='en')$('.lang').click();syncProject();


