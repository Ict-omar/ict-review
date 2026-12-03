(function(){
let W=1080;
const cv=document.getElementById('c'), ctx=cv.getContext('2d');
const $=id=>document.getElementById(id);
let photo=null, tamer=null, zoom=1, offX=0, offY=0, studentName='';

function hasArabic(s){return /[\u0600-\u06FF]/.test(s)}
function setDir(s){ctx.direction=hasArabic(s)?'rtl':'ltr'}

function wrap(text,maxW,maxLines){
  const words=text.split(/\s+/).filter(Boolean), lines=[]; let cur='';
  for(const w of words){
    const t=cur?cur+' '+w:w;
    if(ctx.measureText(t).width>maxW && cur){lines.push(cur);cur=w}else cur=t;
  }
  if(cur)lines.push(cur);
  return lines.slice(0,maxLines);
}

function drawCover(img,cx,cy,r,z,ox,oy){
  const s=Math.max(2*r/img.width,2*r/img.height)*z;
  const w=img.width*s,h=img.height*s;
  // clamp so the circle is always filled
  const maxX=Math.max(0,(w-2*r)/2), maxY=Math.max(0,(h-2*r)/2);
  ox=Math.max(-maxX,Math.min(maxX,ox)); oy=Math.max(-maxY,Math.min(maxY,oy));
  ctx.save(); ctx.beginPath(); ctx.arc(cx,cy,r,0,Math.PI*2); ctx.clip();
  ctx.drawImage(img,cx-w/2+ox,cy-h/2+oy,w,h); ctx.restore();
  return {maxX,maxY};
}

const params=new URLSearchParams(location.search);
const key=(params.get('c')||'general').toLowerCase();
const V=(window.VARIANTS&&window.VARIANTS[key])||window.VARIANTS.general;
const vkey=window.VARIANTS[key]?key:'general';
if(params.get('for')&&V.layout==='cert') V.award=params.get('for').slice(0,120);
const CERT=V.layout==='cert';
const CW=CERT?1240:1080, CH=CERT?1754:1350;
cv.width=CW; cv.height=CH; cv.style.aspectRatio=CW+'/'+CH;
document.getElementById('h1').textContent=V.label;
document.title='ICT Academy | '+V.label;

function fit(text,maxW,start,min,weight){
  let fs=start; ctx.font=weight+' '+fs+'px CardKufi, CardSans';
  while(ctx.measureText(text).width>maxW && fs>min){fs-=2; ctx.font=weight+' '+fs+'px CardKufi, CardSans'}
  return fs;
}
function lineText(t,x,y,color,start,min,weight,maxW){
  setDir(t); ctx.fillStyle=color; fit(t,maxW,start,min,weight); ctx.fillText(t,x,y);
}
function wrapText(t,x,y,color,size,weight,maxW,maxLines,lh){
  setDir(t); ctx.fillStyle=color; ctx.font=weight+' '+size+'px CardKufi, CardSans';
  const ls=wrap(t,maxW,maxLines); ls.forEach((l,i)=>ctx.fillText(l,x,y+i*lh)); return y+ls.length*lh;
}
function photoRing(cx,cy,r,ringCol,gapCol){
  ctx.beginPath(); ctx.arc(cx,cy,r+26,0,7); ctx.fillStyle=ringCol; ctx.fill();
  ctx.beginPath(); ctx.arc(cx,cy,r+12,0,7); ctx.fillStyle=gapCol; ctx.fill();
  if(photo){ PR=r; drawCover(photo,cx,cy,r,zoom,offX,offY); }
  else{
    ctx.beginPath(); ctx.arc(cx,cy,r,0,7); ctx.fillStyle='#12356e'; ctx.fill();
    ctx.fillStyle='rgba(255,255,255,.55)'; ctx.font='400 36px CardKufi'; ctx.direction='rtl';
    ctx.fillText('صورتك هنا',cx,cy+12); ctx.direction='ltr';
  }
}
let PR=330;

function drawCard(){
  const B=window.CARD_BRAND||{};
  const g=ctx.createLinearGradient(0,0,CW,CH); g.addColorStop(0,'#0b1f4a'); g.addColorStop(1,'#1c4a8f');
  ctx.fillStyle=g; ctx.fillRect(0,0,CW,CH);
  ctx.fillStyle='rgba(245,180,0,.10)'; ctx.beginPath(); ctx.arc(960,120,260,0,7); ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.06)'; ctx.beginPath(); ctx.arc(80,1000,300,0,7); ctx.fill();
  ctx.textAlign='center'; ctx.textBaseline='alphabetic'; ctx.direction='ltr';
  ctx.fillStyle='#fff'; ctx.font='700 50px CardSans, sans-serif'; ctx.fillText('ICT ACADEMY',CW/2,84);
  ctx.fillStyle='#f5b400'; ctx.fillRect(CW/2-50,102,100,5);
  lineText(V.title,CW/2,205,'#f5b400',60,34,'700',CW-110);
  photoRing(CW/2,610,300,'#f5b400','#fff'); R_=300;
  let y=1038;
  if(studentName){ lineText(studentName,CW/2,y,'#fff',58,30,'700',CW-120); y+=24; }
  if(V.line) wrapText(V.line,CW/2,y+52,'#e8eefc',38,'400',CW-160,2,56);
  ctx.fillStyle='rgba(0,0,0,.28)'; ctx.fillRect(0,1190,CW,160);
  if(tamer){
    ctx.beginPath(); ctx.arc(150,1270,62,0,7); ctx.fillStyle='#f5b400'; ctx.fill();
    drawCover(tamer,150,1270,56,1,0,0);
  }
  ctx.direction='ltr'; ctx.textAlign='left'; ctx.fillStyle='#fff'; ctx.font='700 40px CardSans, sans-serif';
  ctx.fillText(B.academy||'',240,1250);
  ctx.fillStyle='#c9d6f2'; ctx.font='700 30px CardSans, sans-serif'; ctx.fillText(B.teacher||'',240,1292);
  ctx.fillStyle='#f5b400'; ctx.font='700 26px CardSans, sans-serif'; ctx.fillText(B.page||'',240,1330);
  ctx.textAlign='center';
}
var R_=330;

function drawCert(){
  const B=window.CARD_BRAND||{}, NAVY='#0b1f4a', GOLD='#c9971a';
  ctx.fillStyle='#fffaf0'; ctx.fillRect(0,0,CW,CH);
  ctx.strokeStyle=NAVY; ctx.lineWidth=14; ctx.strokeRect(50,50,CW-100,CH-100);
  ctx.strokeStyle=GOLD; ctx.lineWidth=5; ctx.strokeRect(80,80,CW-160,CH-160);
  ctx.strokeStyle=GOLD; ctx.lineWidth=2; ctx.strokeRect(96,96,CW-192,CH-192);
  [[96,96],[CW-96,96],[96,CH-96],[CW-96,CH-96]].forEach(([x,y])=>{ctx.fillStyle=GOLD;ctx.beginPath();ctx.arc(x,y,16,0,7);ctx.fill()});
  ctx.textAlign='center'; ctx.textBaseline='alphabetic'; ctx.direction='ltr';
  ctx.fillStyle=NAVY; ctx.font='700 56px CardSans, sans-serif'; ctx.fillText('ICT ACADEMY',CW/2,210);
  ctx.fillStyle=GOLD; ctx.fillRect(CW/2-60,232,120,5);
  lineText(V.title,CW/2,380,NAVY,130,70,'700',CW-260);
  lineText('تُمنح هذه الشهادة إلى',CW/2,470,'#555',40,28,'400',CW-300);
  photoRing(CW/2,760,220,GOLD,'#fffaf0'); R_=220;
  // name
  const nm=studentName||'';
  if(nm){ lineText(nm,CW/2,1145,NAVY,86,40,'700',CW-260); }
  ctx.fillStyle=GOLD; ctx.fillRect(CW/2-320,1170,640,4);
  if(V.award) wrapText(V.award,CW/2,1262,'#333',46,'400',CW-300,2,70);
  if(V.line) wrapText(V.line,CW/2,1410,GOLD,40,'700',CW-300,2,60);
  // signature block
  ctx.strokeStyle=NAVY; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(200,1530); ctx.lineTo(560,1530); ctx.stroke();
  ctx.direction='ltr'; ctx.textAlign='center'; ctx.fillStyle=NAVY; ctx.font='700 36px CardSans, sans-serif';
  ctx.fillText(B.teacher||'',380,1578);
  ctx.fillStyle='#555'; ctx.font='700 28px CardSans, sans-serif'; ctx.fillText(B.academy||'',380,1616);
  ctx.fillStyle=GOLD; ctx.font='700 26px CardSans, sans-serif'; ctx.fillText(B.page||'',CW-330,1578);
}

function draw(){
  ctx.clearRect(0,0,CW,CH);
  if(CERT) drawCert(); else drawCard();
}

function loadImg(src){return new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=src})}

async function start(){
  try{
    await Promise.all(['700 40px CardKufi','400 36px CardKufi','700 40px CardSans'].map(f=>document.fonts.load(f,'ابتث ICT')));
  }catch(e){}
  try{tamer=await loadImg('assets/tamer.jpg')}catch(e){}
  draw();
}

function toBlob(){return new Promise(r=>cv.toBlob(r,'image/png'))}
function fileName(){return 'ict-'+vkey+'.png'}

$('file').addEventListener('change',async e=>{
  const f=e.target.files&&e.target.files[0]; if(!f)return;
  let img;
  try{
    // createImageBitmap honours EXIF rotation from phone cameras
    img=await createImageBitmap(f,{imageOrientation:'from-image'});
  }catch(err){
    try{const u=URL.createObjectURL(f); img=await loadImg(u);}catch(e2){alert('تعذر فتح الصورة · Could not open this image');return}
  }
  photo=img; zoom=1; offX=0; offY=0; $('zoom').value=1; $('zoom').disabled=false; $('dl').disabled=false; $('share').disabled=false;
  window.__photoLoaded=true; draw();
});
$('name').addEventListener('input',e=>{studentName=e.target.value.trim();draw()});
$('zoom').addEventListener('input',e=>{zoom=parseFloat(e.target.value);draw()});

let drag=null;
cv.addEventListener('pointerdown',e=>{if(!photo)return;drag={x:e.clientX,y:e.clientY,ox:offX,oy:offY};cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{
  if(!drag)return; const k=CW/cv.getBoundingClientRect().width;
  offX=drag.ox+(e.clientX-drag.x)*k; offY=drag.oy+(e.clientY-drag.y)*k; clampOff(); draw();
});
cv.addEventListener('pointerup',()=>{drag=null}); cv.addEventListener('pointercancel',()=>{drag=null});
function clampOff(){
  const s=Math.max(2*R_/photo.width,2*R_/photo.height)*zoom;
  const mx=Math.max(0,(photo.width*s-2*R_)/2), my=Math.max(0,(photo.height*s-2*R_)/2);
  offX=Math.max(-mx,Math.min(mx,offX)); offY=Math.max(-my,Math.min(my,offY));
}

$('dl').addEventListener('click',async()=>{
  const b=await toBlob(), u=URL.createObjectURL(b), a=document.createElement('a');
  a.href=u; a.download=fileName(); document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(u),4000);
});
const probe=new File([new Blob()],'x.png',{type:'image/png'});
if(navigator.canShare&&navigator.canShare({files:[probe]})){
  $('share').style.display='block';
  $('share').addEventListener('click',async()=>{
    const b=await toBlob(); const f=new File([b],fileName(),{type:'image/png'});
    try{await navigator.share({files:[f]})}catch(e){}
  });
}
window.__exportPNG=()=>cv.toDataURL('image/png');
start();
})();
