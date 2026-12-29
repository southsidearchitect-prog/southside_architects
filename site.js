'use strict';
const $ = s => document.querySelector(s);
const projects = [
  {
    title:['仁武國小附設幼兒園','Renwu Elementary School Kindergarten'],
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
    title:['來義鄉立幼兒園','Laiyi Township Kindergarten'],
    place:['屏東','Pingtung'],
    type:['園舍與戶外空間改善','Building and courtyard improvements'],
    text:['兩翼園舍圍出一座面向街角的前庭。提案以橘紅色門扇標出入口，從這裡往內，彩色鋪面把球場、遊具和教室前的走廊連在一起。沿著外牆，直立格柵在走廊和街道之間留出一道半開放的邊界。','Two wings frame a courtyard facing the street corner. A rust-coloured gate marks the entrance. Beyond it, coloured paving connects the court, play equipment and classroom verandas. Vertical fins form a partly open screen between the corridor and the street.'],
    images:[
      ['court','園舍與前庭配置','School buildings and forecourt'],
      ['gate','街角入口與門扇','The gate at the street corner'],
      ['play','遊戲區與球場交界','Where the playground meets the court'],
      ['room','室內天花與照明配置','Ceiling and lighting layout'],
      ['screen','走廊外側的垂直格柵','Vertical fins along the corridor']
    ]
  }
];
const slides = [[0,1,'55%'],[1,1,'50%'],[0,2,'64%'],[1,3,'50%']];
let lang=0, current=0, active=0, request=0;
const tr = pair => pair[lang];
const src = item => 'assets/'+item[0]+'.webp';
const facts = p => [tr(p.place), '2026', tr(p.type),tr(['設計提案','Design proposal'])].join(' · ');
const header=$('header'), dialog=$('dialog'), stage=$('.stage');
const labels=[...document.querySelectorAll('[data-en]')];
labels.forEach(el=>el.dataset.zh=el.textContent);
function caption(){
  const [id,img]=slides[current], p=projects[id];
  $('#place').textContent=tr(p.place);
  $('h1').textContent=tr(p.title);
  $('#number').textContent=String(current+1).padStart(2,'0');
  $('.track b').style.width=(current+1)*100/slides.length+'%';
  stage.firstElementChild.alt=p.images[img][lang+1];
}
async function slide(step){
  const token=++request;
  current=(current+step+slides.length)%slides.length;
  const [id,img,pos]=slides[current], item=projects[id].images[img];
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
  $('.projects').replaceChildren(...projects.map((p,i)=>{
    const btn=document.createElement('button');
    btn.className='project';
    btn.innerHTML='<span class="frame"><img loading="lazy" alt="" src="'+src(p.images[0])+'"></span>'+
    '<span class="projectTitle">'+tr(p.title)+'<svg class="upRight"><use href="#arr"/></svg></span><p>'+facts(p)+'</p>';
    btn.onclick=()=>show(i);
    return btn;
  }));
}
function show(id){
  active=id;
  const p=projects[id];
  $('#projectName').textContent=tr(p.title);
  $('.facts').textContent=facts(p);
  $('.description').textContent=tr(p.text);
  $('.gallery').replaceChildren(...p.images.map(([key,zh,en],i)=>{
    const figure=document.createElement('figure'), image=new Image(), label=document.createElement('figcaption');
    image.loading=i?'lazy':'eager';
    image.src=src([key]); image.alt=label.textContent=tr([zh,en]);
    image.style.aspectRatio=id?'4960/3507':'16/9';
    figure.append(image,label);
    return figure;
  }));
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
  document.documentElement.lang=tr(['zh-Hant-TW','en']);
  $('.lang').textContent=tr(['EN','中文']);
  $('.lang').lang=tr(['en','zh-Hant-TW']);
  labels.forEach(el=>el.textContent=tr([el.dataset.zh,el.dataset.en]));
  cards();caption();
};
stage.firstElementChild.style.objectPosition=slides[0][2]+' center';
cards();caption();sticky();


