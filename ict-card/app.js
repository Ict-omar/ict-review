(function(){
const W=1080,H=1350, CX=540, CY=540, R=330;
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

function draw(){
  ctx.clearRect(0,0,W,H);
  const g=ctx.createLinearGradient(0,0,W,H); g.addColorStop(0,'#0b1f4a'); g.addColorStop(1,'#1c4a8f');
  ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
  ctx.fillStyle='rgba(245,180,0,.10)'; ctx.beginPath(); ctx.arc(960,120,260,0,7); ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.06)'; ctx.beginPath(); ctx.arc(80,1000,300,0,7); ctx.fill();

  ctx.textAlign='center'; ctx.textBaseline='alphabetic'; ctx.direction='ltr';
  ctx.fillStyle='#fff'; ctx.font='700 64px CardSans, sans-serif'; ctx.fillText('ICT ACADEMY',CX,110);
  ctx.fillStyle='#f5b400'; ctx.fillRect(CX-60,132,120,6);

  // photo ring
  ctx.beginPath(); ctx.arc(CX,CY,R+26,0,7); ctx.fillStyle='#f5b400'; ctx.fill();
  ctx.beginPath(); ctx.arc(CX,CY,R+12,0,7); ctx.fillStyle='#fff'; ctx.fill();
  if(photo){ drawCover(photo,CX,CY,R,zoom,offX,offY); }
  else{
    ctx.beginPath(); ctx.arc(CX,CY,R,0,7); ctx.fillStyle='#12356e'; ctx.fill();
    ctx.fillStyle='rgba(255,255,255,.55)'; ctx.font='400 36px CardKufi'; ctx.direction='rtl';
    ctx.fillText('صورتك هنا',CX,CY+12); ctx.direction='ltr';
  }

  // name + caption
  let y=980;
  if(studentName){
    setDir(studentName); ctx.fillStyle='#fff'; ctx.font='700 64px CardKufi, CardSans';
    let fs=64; while(ctx.measureText(studentName).width>W-120 && fs>32){fs-=2;ctx.font='700 '+fs+'px CardKufi, CardSans'}
    ctx.fillText(studentName,CX,y); y+=30;
  }
  const cap=window.CARD_CAPTION||'';
  setDir(cap); ctx.fillStyle='#f5b400'; ctx.font='700 46px CardKufi, CardSans';
  const lines=wrap(cap,W-160,2); let ly=y+56;
  for(const l of lines){ctx.fillText(l,CX,ly);ly+=68}

  // footer
  ctx.fillStyle='rgba(0,0,0,.28)'; ctx.fillRect(0,1190,W,160);
  const B=window.CARD_BRAND||{};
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

function loadImg(src){return new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=src})}

async function start(){
  try{
    await Promise.all(['700 40px CardKufi','400 36px CardKufi','700 40px CardSans'].map(f=>document.fonts.load(f,'ابتث ICT')));
  }catch(e){}
  try{tamer=await loadImg('assets/tamer.jpg')}catch(e){}
  draw();
}

function toBlob(){return new Promise(r=>cv.toBlob(r,'image/png'))}
function fileName(){return 'ict-academy-card.png'}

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
  if(!drag)return; const k=W/cv.getBoundingClientRect().width;
  offX=drag.ox+(e.clientX-drag.x)*k; offY=drag.oy+(e.clientY-drag.y)*k; clampOff(); draw();
});
cv.addEventListener('pointerup',()=>{drag=null}); cv.addEventListener('pointercancel',()=>{drag=null});
function clampOff(){
  const s=Math.max(2*R/photo.width,2*R/photo.height)*zoom;
  const mx=Math.max(0,(photo.width*s-2*R)/2), my=Math.max(0,(photo.height*s-2*R)/2);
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
