(function(){
const $=id=>document.getElementById(id);
const GROUPS=window.STUDIO_GROUPS, B=window.CARD_BRAND||{};
let G=GROUPS[0], photo=null, tamer=null, zoom=1, nx=0, ny=0, studentName='';
const cards={card:{cv:$('card'),R:300},cert:{cv:$('cert'),R:220}};
const hasAr=s=>/[\u0600-\u06FF]/.test(s);

function mk(c){c.ctx=c.cv.getContext('2d');c.W=c.cv.width;c.H=c.cv.height}
mk(cards.card);mk(cards.cert);

function wrap(ctx,text,maxW,maxLines){
  const words=text.split(/\s+/).filter(Boolean),lines=[];let cur='';
  for(const w of words){const t=cur?cur+' '+w:w; if(ctx.measureText(t).width>maxW&&cur){lines.push(cur);cur=w}else cur=t}
  if(cur)lines.push(cur);return lines.slice(0,maxLines);
}
function dir(ctx,s){ctx.direction=hasAr(s)?'rtl':'ltr'}
function fitLine(ctx,t,x,y,col,start,min,wt,maxW){
  dir(ctx,t);ctx.fillStyle=col;let fs=start;ctx.font=wt+' '+fs+'px CardKufi, CardSans';
  while(ctx.measureText(t).width>maxW&&fs>min){fs-=2;ctx.font=wt+' '+fs+'px CardKufi, CardSans'}
  ctx.fillText(t,x,y);
}
function wrapLines(ctx,t,x,y,col,size,wt,maxW,maxLines,lh){
  dir(ctx,t);ctx.fillStyle=col;ctx.font=wt+' '+size+'px CardKufi, CardSans';
  wrap(ctx,t,maxW,maxLines).forEach((l,i)=>ctx.fillText(l,x,y+i*lh));
}
function cover(ctx,img,cx,cy,r,z,ox,oy){
  const s=Math.max(2*r/img.width,2*r/img.height)*z,w=img.width*s,h=img.height*s;
  const mx=Math.max(0,(w-2*r)/2),my=Math.max(0,(h-2*r)/2);
  ox=Math.max(-mx,Math.min(mx,ox));oy=Math.max(-my,Math.min(my,oy));
  ctx.save();ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.clip();ctx.drawImage(img,cx-w/2+ox,cy-h/2+oy,w,h);ctx.restore();
}
function ring(c,cx,cy,ringCol,gapCol){
  const ctx=c.ctx,r=c.R;
  ctx.beginPath();ctx.arc(cx,cy,r+26,0,7);ctx.fillStyle=ringCol;ctx.fill();
  ctx.beginPath();ctx.arc(cx,cy,r+12,0,7);ctx.fillStyle=gapCol;ctx.fill();
  if(photo)cover(ctx,photo,cx,cy,r,zoom,nx*r,ny*r);
  else{ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.fillStyle='#12356e';ctx.fill();
    ctx.fillStyle='rgba(255,255,255,.55)';ctx.font='400 36px CardKufi';ctx.direction='rtl';ctx.fillText('صورتك هنا',cx,cy+12);ctx.direction='ltr'}
}

function drawCard(){
  const c=cards.card,ctx=c.ctx,W=c.W,H=c.H;
  const g=ctx.createLinearGradient(0,0,W,H);g.addColorStop(0,'#0b1f4a');g.addColorStop(1,'#1c4a8f');
  ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  ctx.fillStyle='rgba(245,180,0,.10)';ctx.beginPath();ctx.arc(960,120,260,0,7);ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.06)';ctx.beginPath();ctx.arc(80,1000,300,0,7);ctx.fill();
  ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.direction='ltr';
  ctx.fillStyle='#fff';ctx.font='700 50px CardSans, sans-serif';ctx.fillText('ICT ACADEMY',W/2,84);
  ctx.fillStyle='#f5b400';ctx.fillRect(W/2-50,102,100,5);
  fitLine(ctx,G.cardTitle,W/2,205,'#f5b400',60,34,'700',W-110);
  ring(c,W/2,610,'#f5b400','#fff');
  let y=1038;
  if(studentName){fitLine(ctx,studentName,W/2,y,'#fff',58,30,'700',W-120);y+=24}
  if(G.cardLine)wrapLines(ctx,G.cardLine,W/2,y+52,'#e8eefc',38,'400',W-160,2,56);
  ctx.fillStyle='rgba(0,0,0,.28)';ctx.fillRect(0,1190,W,160);
  if(tamer){ctx.beginPath();ctx.arc(150,1270,62,0,7);ctx.fillStyle='#f5b400';ctx.fill();cover(ctx,tamer,150,1270,56,1,0,0)}
  ctx.direction='ltr';ctx.textAlign='left';ctx.fillStyle='#fff';ctx.font='700 40px CardSans, sans-serif';ctx.fillText(B.academy||'',240,1250);
  ctx.fillStyle='#c9d6f2';ctx.font='700 30px CardSans, sans-serif';ctx.fillText(B.teacher||'',240,1292);
  ctx.fillStyle='#f5b400';ctx.font='700 26px CardSans, sans-serif';ctx.fillText(B.page||'',240,1330);
  ctx.textAlign='center';
}
function drawCert(){
  const c=cards.cert,ctx=c.ctx,W=c.W,H=c.H,NAVY='#0b1f4a',GOLD='#c9971a';
  ctx.fillStyle='#fffaf0';ctx.fillRect(0,0,W,H);
  ctx.strokeStyle=NAVY;ctx.lineWidth=14;ctx.strokeRect(50,50,W-100,H-100);
  ctx.strokeStyle=GOLD;ctx.lineWidth=5;ctx.strokeRect(80,80,W-160,H-160);
  ctx.lineWidth=2;ctx.strokeRect(96,96,W-192,H-192);
  [[96,96],[W-96,96],[96,H-96],[W-96,H-96]].forEach(([x,y])=>{ctx.fillStyle=GOLD;ctx.beginPath();ctx.arc(x,y,16,0,7);ctx.fill()});
  ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.direction='ltr';
  ctx.fillStyle=NAVY;ctx.font='700 56px CardSans, sans-serif';ctx.fillText('ICT ACADEMY',W/2,210);
  ctx.fillStyle=GOLD;ctx.fillRect(W/2-60,232,120,5);
  fitLine(ctx,window.STUDIO_CERT_TITLE||'شهادة تقدير',W/2,380,NAVY,130,70,'700',W-260);
  fitLine(ctx,'تُمنح هذه الشهادة إلى',W/2,470,'#555',40,28,'400',W-300);
  ring(c,W/2,760,GOLD,'#fffaf0');
  if(studentName)fitLine(ctx,studentName,W/2,1145,NAVY,86,40,'700',W-260);
  ctx.fillStyle=GOLD;ctx.fillRect(W/2-320,1170,640,4);
  if(G.certAward)fitLine(ctx,G.certAward,W/2,1262,'#333',46,26,'400',W-300);
  if(G.certLine)wrapLines(ctx,G.certLine,W/2,1400,GOLD,40,'700',W-300,2,60);
  ctx.beginPath();ctx.arc(176,1572,62,0,7);ctx.fillStyle=GOLD;ctx.fill();if(tamer)cover(ctx,tamer,176,1572,56,1,0,0);
  ctx.strokeStyle=NAVY;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(290,1530);ctx.lineTo(650,1530);ctx.stroke();
  ctx.direction='ltr';ctx.textAlign='center';ctx.fillStyle=NAVY;ctx.font='700 36px CardSans, sans-serif';ctx.fillText(B.teacher||'',470,1578);
  ctx.fillStyle='#555';ctx.font='700 28px CardSans, sans-serif';ctx.fillText(B.academy||'',470,1616);
  ctx.fillStyle=GOLD;ctx.font='700 26px CardSans, sans-serif';ctx.fillText(B.page||'',W-330,1578);
}
function draw(){drawCard();drawCert()}

function clampN(){
  if(!photo)return;
  // normalized limits from the card ring (stricter of both rings would differ little: same photo aspect)
  const lim=Math.max(0,(Math.max(photo.width,photo.height)/Math.min(photo.width,photo.height)*zoom-1));
  const lx=photo.width>=photo.height?lim:Math.max(0,zoom-1), ly=photo.height>=photo.width?lim:Math.max(0,zoom-1);
  nx=Math.max(-lx,Math.min(lx,nx));ny=Math.max(-ly,Math.min(ly,ny));
}

// group selector
const seg=$('seg');
GROUPS.forEach((g,i)=>{const b=document.createElement('button');b.textContent=g.label;if(i===0)b.className='on';
  b.addEventListener('click',()=>{G=g;[...seg.children].forEach(x=>x.className='');b.className='on';draw()});seg.appendChild(b)});

function loadImg(src){return new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=src})}
async function start(){
  try{await Promise.all(['700 40px CardKufi','400 36px CardKufi','700 40px CardSans'].map(f=>document.fonts.load(f,'ابتث ICT')))}catch(e){}
  try{tamer=await loadImg('assets/tamer.jpg')}catch(e){}
  draw();
}
$('file').addEventListener('change',async e=>{
  const f=e.target.files&&e.target.files[0];if(!f)return;let img;
  try{img=await createImageBitmap(f,{imageOrientation:'from-image'})}
  catch(err){try{img=await loadImg(URL.createObjectURL(f))}catch(e2){alert('تعذر فتح الصورة · Could not open this image');return}}
  photo=img;zoom=1;nx=0;ny=0;$('zoom').value=1;
  ['zoom','dlcert','dlcard','both'].forEach(i=>$(i).disabled=false);draw();
});
$('name').addEventListener('input',e=>{studentName=e.target.value.trim();draw()});
$('zoom').addEventListener('input',e=>{zoom=parseFloat(e.target.value);clampN();draw()});

Object.values(cards).forEach(c=>{
  let d=null;const cv=c.cv;
  cv.addEventListener('pointerdown',e=>{if(!photo)return;d={x:e.clientX,y:e.clientY,a:nx,b:ny};cv.setPointerCapture(e.pointerId)});
  cv.addEventListener('pointermove',e=>{if(!d)return;const k=c.W/cv.getBoundingClientRect().width;
    nx=d.a+(e.clientX-d.x)*k/c.R;ny=d.b+(e.clientY-d.y)*k/c.R;clampN();draw()});
  cv.addEventListener('pointerup',()=>{d=null});cv.addEventListener('pointercancel',()=>{d=null});
});

const toBlob=c=>new Promise(r=>c.cv.toBlob(r,'image/png'));
async function save(c,name){
  const b=await toBlob(c),u=URL.createObjectURL(b),a=document.createElement('a');
  a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);
}
const nm=k=>'ict-'+k+'-'+G.key+'.png';
$('dlcert').addEventListener('click',()=>save(cards.cert,nm('certificate')));
$('dlcard').addEventListener('click',()=>save(cards.card,nm('champion')));
$('both').addEventListener('click',async()=>{await save(cards.cert,nm('certificate'));setTimeout(()=>save(cards.card,nm('champion')),700)});
window.__export=k=>cards[k].cv.toDataURL('image/png');
window.__setGroup=i=>seg.children[i].click();
start();
})();
