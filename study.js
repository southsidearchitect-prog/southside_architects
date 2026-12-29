// Site context, wall studies and enlarged project views.
const studyMaps={
 horie:[
   ['從港邊走進堀江','From the waterfront to Horie'],
   ['從高雄流行音樂中心、駁二與蓬萊倉庫往第一公有市場走，堀江商場就在兩者之間。提案把沿途的三個轉折當作入口，讓從港邊來的人看得見通往商場的路。','Horie Market sits between the harbour attractions and the First Public Market. Three gateways mark the turns from the Kaohsiung Music Center, Pier-2 and the Penglai warehouses into the shopping streets.'],
   [['horie-urban','港區與商場之間的步行路徑','Walking routes from the harbour to the market',3000,1186],['horie-entries','瀨南街、必忠街與五福七賢路口','Senan Street, Bizhong Street and the Wufu–Qixian intersection',2000,813]]
 ],
 community:[
   ['四個里的街角地標','A landmark for four neighbourhoods'],
   ['千歲、鳳南、千北與立德四里的居民從不同街道抵達。外牆修繕從街角的視線開始，透過塔樓、牆面配色與入口標示，讓人從巷口就能辨認活動中心。','People arrive from four neighbourhoods along different streets. The proposal uses the tower, facade colours and entrance lettering to make the community centre easy to recognise from the surrounding lanes.'],
   [['community-district','千歲里、鳳南里、千北里與立德里的服務範圍','The four neighbourhoods served by the centre',2560,989]]
 ],
 arts:[
   ['從和平一路走進校園中庭','From Heping 1st Road to the courtyard'],
   ['高雄市文化中心與高師大隔著和平一路相望。沿街的 116 藝文中心是兩邊活動路徑的交會點。提案把這條路徑延伸到藝術學院的中央廣場，讓中庭也能容納戶外展演。','The Kaohsiung Cultural Center faces the campus across Heping 1st Road. At the street edge, the 116 Arts Center brings city and campus routes together. The proposal extends that route into the College of the Arts courtyard for open-air performances.'],
   [['arts-district','城市與校園的文化活動動線','Cultural routes through the city and campus',2700,1577]]
 ]
};
const wallDetails={
 renwu:[
  ['遊戲場的波浪牆','The playground wall','沿著跑道看，牆頂與地坪一高一低。用 Grasshopper 調整牆頂曲線，再對照圓窗和地坪的相對高度，檢視孩子在不同位置能看見的街景。','The wall and the play surface rise and fall along the track. Adjusting the profile in Grasshopper lets us compare the round openings with ground level and check the view at a child’s height.','wave','wave',1160,538],
  ['左側圍牆的穿孔鋼板','The perforated side wall','杉木模混凝土牆上方，耐候鋼板沿著通道延伸。調整圓孔的直徑與間距，從立面圖檢查開孔的疏密，再把孔位展開成雷射切割用的平面圖。','Weathering steel runs above the board-formed concrete wall. Varying the hole diameters and spacing reveals the pattern along the elevation. The openings are then laid out flat for laser cutting.','west','side',1270,552]
 ],
 laiyi:[
  ['前門的山形與葉脈','The ridgeline and leaves of the front gate','前門的耐候鋼板沿著山稜起伏。沿輪廓調整成對切口的大小和位置，讓葉脈順著門扇展開，從街道仍能看見園內的活動。','The weathering steel follows the outline of a mountain ridge. Pairs of cuts vary in size and position to form leaf veins, allowing views from the street into the schoolyard.','letters','front',1054,591],
  ['後門的樹幹與分枝','Trunks and branches at the rear gate','後門把樹幹和分枝之間的空隙留給視線。改變樹幹的間距、枝條的粗細與分岔高度，比較門扇下方的直線和上方逐漸聚攏的枝葉。','Voids between the trunks and branches allow glimpses through the rear gate. Varying spacing, branch width and fork height connects the vertical openings below to the denser canopy above.','back','back',1048,543]
 ]
};
function studyZoom(url,label,lang,still=null){
 const viewer=document.createElement('dialog');
 viewer.className='plateViewer';viewer.setAttribute('aria-label',label);
 viewer.innerHTML='<div class="viewerBar"><span></span><button type="button" class="zoomAction"></button><button type="button" class="exitZoom"></button></div><div class="sheetPan" tabindex="0"><img></div>';
 const pan=viewer.querySelector('.sheetPan'),img=still?document.createElement('canvas'):viewer.querySelector('img'),b=viewer.querySelector('.zoomAction'),quit=viewer.querySelector('.exitZoom');
 viewer.querySelector('span').textContent=img.alt=label;
 if(still){
  img.width=still.width;img.height=still.height;img.setAttribute('aria-label',label);img.setAttribute('role','img');
  img.getContext('2d').drawImage(still,0,0);pan.replaceChildren(img);
 }else img.src=url;
 quit.textContent=lang?'Close ×':'關閉 ×';
 function zoom(on){
  viewer.classList.toggle('magnified',on);
  b.textContent=on?(lang?'Fit to screen':'適合視窗'):(lang?'Zoom in ＋':'放大 ＋');
  b.setAttribute('aria-pressed',String(on));
  if(on){img.style.width=Math.max(pan.clientWidth*1.65,img.naturalWidth||img.width,1100)+'px'}
  else img.style.removeProperty('width');
 }
 b.onclick=()=>zoom(!viewer.classList.contains('magnified'));
 img.onclick=e=>{
  const box=img.getBoundingClientRect(),x=(e.clientX-box.x)/box.width,y=(e.clientY-box.y)/box.height;
  b.click();pan.scrollTo({left:x*img.clientWidth-pan.clientWidth/2,top:y*img.clientHeight-pan.clientHeight/2});
 };
 quit.onclick=()=>viewer.close();
 viewer.addEventListener('close',()=>viewer.remove(),{once:true});
 viewer.addEventListener('keydown',e=>{if(e.key==='+'||e.key==='=')zoom(true);if(e.key==='-')zoom(false)});
 document.body.append(viewer);zoom(false);viewer.showModal();
}
function studyPlate(file,label,w,h,lang){
 const fig=document.createElement('figure'),btn=document.createElement('button'),image=new Image(),cap=document.createElement('figcaption');
 btn.className='plateZoom';btn.type='button';btn.setAttribute('aria-label',(lang?'Enlarge ':'放大查看')+label);
 image.alt=cap.textContent=label;image.width=w;image.height=h;image.loading='lazy';image.src='assets/'+file+'.webp';
 btn.append(image);btn.onclick=()=>studyZoom(image.src,label,lang);fig.append(btn,cap);return fig;
}
function projectStudies(p,lang){
 const en=!!lang,key=p.slug,main=document.querySelector('.gallery'),compare=document.querySelector('.compare');
 document.querySelector('#study')?.remove();
 document.querySelector('.projectCrumb')?.remove();
 const crumb=document.createElement('button');crumb.className='projectCrumb';crumb.type='button';
 crumb.textContent=({renwu:['仁武幼兒園','Renwu'],laiyi:['來義幼兒園','Laiyi'],horie:['鹽埕堀江','Horie'],community:['聯合里活動中心','Community Centre'],arts:['高師大藝術學院','Arts College']})[key][lang]+' ↑';
 crumb.title=en?'Project overview':'回作品開頭';
 crumb.onclick=()=>document.querySelector('dialog').scrollTo({top:0,behavior:'instant'});
 document.querySelector('.dialogBar .close').before(crumb);
 document.querySelector('.jumpLinks')?.remove();
 const block=document.createElement('section');block.id='study';
 const anchor=compare||main;
 anchor.before(block);
 const go=document.createElement('div');go.className='jumpLinks';document.querySelector('.details').append(go);
 const jump=(t,el)=>{let a=document.createElement('button');a.type='button';a.textContent=t+' ↓';a.onclick=()=>el.scrollIntoView({behavior:'instant',block:'start'});go.append(a)};
 const marker=en?'Site context':'都市脈絡',wallLabel=en?'Walls and gates':'圍牆設計';
 const maps=studyMaps[key];
 if(maps){
  block.className='urbanStudy '+key;
  block.innerHTML='<div class="contextText"><div><small></small><h3></h3></div><p></p></div><div class="mapStrip"></div>';
  block.querySelector('small').textContent=marker;block.querySelector('h3').textContent=maps[0][lang];block.querySelector('p').textContent=maps[1][lang];
  const strip=block.querySelector('.mapStrip');
  maps[2].forEach(([f,z,e,w,h])=>strip.append(studyPlate(f,en?e:z,w,h,lang)));
  jump(marker,block);
 }else{
  block.className='wallStudy';
  block.innerHTML='<div class="wallLead"><h3></h3><small>Grasshopper</small></div>';
  block.querySelector('h3').textContent=en?'Wall and gate studies':key==='renwu'?'圍牆的起伏與開孔':'圍牆與門扇的切紋';
  wallDetails[key].forEach(([z,e,zh,eng,spot,study,w,h],idx)=>{
   const row=document.createElement('section');row.className='wallPart';
   row.innerHTML='<div class="wallNotes"><h4></h4><p></p><a></a></div><div class="wallPair"></div>';
   const title=en?e:z;
   row.querySelector('h4').textContent=title;row.querySelector('p').textContent=en?eng:zh;
   const a=row.querySelector('a');a.href='./'+key+'.html?v=17&panel='+(idx?'second':'study')+(en?'&lang=en':'')+'#'+spot;
   a.textContent=en?'View in 3D ↗':'進入此處漫遊 ↗';a.setAttribute('aria-label',a.textContent+' '+title);
   const pair=row.querySelector('.wallPair');
   pair.append(studyPlate(key+'-'+spot,title+(en?' · 3D view':'・空間模擬'),1440,760,lang),studyPlate(key+'-'+study+'-gh',en?'Grasshopper · '+['Profile and openings','Panel layout','Leaf openings','Branch spacing'][idx+(key==='laiyi'?2:0)]:['牆頂曲線與圓窗位置','開孔分布與鋼板展開','葉脈切口的尺度','枝條疏密與分岔高度'][idx+(key==='laiyi'?2:0)],w,h,lang));
   block.append(row);
  });
  jump(wallLabel,block);
  if(key==='laiyi')jump(en?'South facade':'南側外牆',document.querySelector('#southFacade'));
 }
 if(compare){
  compare.classList.add(key);compare.id='motion';
  compare.querySelectorAll('figure').forEach(fig=>{
   const im=fig.querySelector('img'),canvas=fig.querySelector('canvas'),btn=document.createElement('button'),label=fig.querySelector('figcaption').innerText;
   btn.className='motionZoom';btn.type='button';btn.setAttribute('aria-label',(en?'Enlarge ':'放大查看')+label);
   im.before(btn);btn.append(im,canvas);
   btn.onclick=()=>studyZoom(im.src,label,lang,im.hidden?canvas:null);
  });
  jump(en?'Before and after':'新舊對照',compare);
 }
 if(!projectStudies.opened){
  projectStudies.opened=true;
  const where=new URLSearchParams(location.search).get('view');
  const destination=where==='facade'?document.querySelector('#southFacade'):where==='motion'?compare:where==='study'?block:where==='second'?block.querySelector('.wallPart:last-child'):null;
  if(destination)requestAnimationFrame(()=>requestAnimationFrame(()=>{if(destination.isConnected){destination.tabIndex=-1;destination.focus({preventScroll:true});destination.scrollIntoView({behavior:'instant',block:'start'})}}));
 }
}

