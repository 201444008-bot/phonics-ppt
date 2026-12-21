// 교재 활동지: 쪽 보기 + 화면에 쓰기 + 인쇄
(function(){
const $=s=>document.querySelector(s);
const KEY='wb:';
let id=null, pages=[], pi=0, tool='pen', color='#1d3557', size=4, strokes=[], undo=[], cur=null, penSeen=false, onBack=null;
const COLORS=[['#1d3557','검정'],['#d62828','빨강'],['#1971c2','파랑'],['#2b8a3e','초록']];

function load(p){ try{ return JSON.parse(localStorage.getItem(KEY+p)||'[]'); }catch(e){ return []; } }
function save(){ try{ localStorage.setItem(KEY+pages[pi][0], JSON.stringify(strokes)); }catch(e){} }

function build(){
  if($('#wb')) return;
  const w=document.createElement('div'); w.id='wb'; w.hidden=true;
  w.innerHTML=`<div id="wbBar">
    <button id="wbHome" title="목차">☰ 목차</button>
    <button id="wbBack" hidden>◀ PPT</button>
    <span id="wbTitle"></span>
    <div id="wbTabs"></div>
    <span class="sp"></span>
    <div class="grp" id="wbTools">
      ${COLORS.map(([c,n])=>`<button class="col" data-c="${c}" title="${n} 펜" style="--c:${c}"></button>`).join('')}
      <button class="tl" data-s="3" title="가는 펜">●</button><button class="tl" data-s="7" title="굵은 펜" style="font-size:20px">●</button>
      <button class="tl" id="wbEraser" title="지우개">🧽</button>
      <button class="tl" id="wbHand" title="손으로 넘기기(쓰기 끄기)">✋</button>
      <button class="tl" id="wbUndo" title="되돌리기">↶</button>
      <button class="tl" id="wbClear" title="이 쪽 모두 지우기">🗑</button>
    </div>
    <div class="grp">
      <button id="wbPrint1">🖨 이 쪽</button><button id="wbPrintAll">🖨 전체</button>
      <label class="blank"><input type="checkbox" id="wbBlank"> 빈 활동지로</label>
    </div>
  </div>
  <div id="wbScroll"><div id="wbPage"><img id="wbImg" alt=""><canvas id="wbCv"></canvas></div>
    <div id="wbNav"><button id="wbPrev">◀ 앞 쪽</button><span id="wbPg"></span><button id="wbNext">다음 쪽 ▶</button></div></div>`;
  document.body.appendChild(w);
  const pr=document.createElement('div'); pr.id='wbPrintArea'; document.body.appendChild(pr);

  $('#wbHome').onclick=close;
  $('#wbBack').onclick=()=>{ const f=onBack; close(true); f&&f(); };
  $('#wbPrev').onclick=()=>go(pi-1); $('#wbNext').onclick=()=>go(pi+1);
  w.querySelectorAll('.col').forEach(b=>b.onclick=()=>{ color=b.dataset.c; setTool('pen'); });
  w.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{ size=+b.dataset.s; if(tool!=='pen') setTool('pen'); mark(); });
  $('#wbEraser').onclick=()=>setTool('eraser'); $('#wbHand').onclick=()=>setTool('hand');
  $('#wbUndo').onclick=()=>{ if(strokes.length){ undo.push(strokes.pop()); save(); redraw(); } };
  $('#wbClear').onclick=()=>{ if(strokes.length && confirm('이 쪽에 쓴 것을 모두 지울까요?')){ strokes=[]; save(); redraw(); } };
  $('#wbPrint1').onclick=()=>print([pi]); $('#wbPrintAll').onclick=()=>print(pages.map((_,k)=>k));

  const cv=$('#wbCv');
  cv.addEventListener('pointerdown',down); cv.addEventListener('pointermove',move);
  ['pointerup','pointercancel','pointerleave'].forEach(e=>cv.addEventListener(e,up));
  $('#wbImg').addEventListener('load',fitCanvas);
  window.addEventListener('resize',fitCanvas);
  document.addEventListener('keydown',e=>{
    if($('#wb').hidden) return;
    if(e.key==='ArrowRight'||e.key==='PageDown'){e.preventDefault();go(pi+1);}
    else if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();go(pi-1);}
    else if(e.key==='Escape') close();
    else if((e.ctrlKey||e.metaKey)&&e.key==='z'){e.preventDefault();$('#wbUndo').click();}
  });
}
function setTool(t){ tool=t; $('#wbCv').style.touchAction=t==='hand'?'auto':'none'; $('#wbCv').style.pointerEvents=t==='hand'?'none':'auto'; mark(); }
function mark(){
  document.querySelectorAll('#wb .col').forEach(b=>b.classList.toggle('on',tool==='pen'&&b.dataset.c===color));
  document.querySelectorAll('#wb [data-s]').forEach(b=>b.classList.toggle('on',+b.dataset.s===size&&tool==='pen'));
  $('#wbEraser').classList.toggle('on',tool==='eraser'); $('#wbHand').classList.toggle('on',tool==='hand');
}

function go(k){
  if(k<0||k>=pages.length) return;
  pi=k; const [p,lab]=pages[k];
  strokes=load(p); undo=[];
  const img=$('#wbImg'); img.src=`workbook/p${String(p).padStart(3,'0')}.webp?v=12`;
  $('#wbPg').textContent=`${k+1} / ${pages.length} · ${lab}`;
  document.querySelectorAll('#wbTabs button').forEach((b,j)=>b.classList.toggle('on',j===k));
  $('#wbPrev').disabled=k===0; $('#wbNext').disabled=k===pages.length-1;
  $('#wbScroll').scrollTop=0;
  if(img.complete) fitCanvas();
  if(pages[k+1]){ const n=new Image(); n.src=`workbook/p${String(pages[k+1][0]).padStart(3,'0')}.webp?v=12`; }
}
function fitCanvas(){
  const img=$('#wbImg'), cv=$('#wbCv'); if(!img.naturalWidth) return;
  const r=img.getBoundingClientRect(), dpr=Math.min(window.devicePixelRatio||1,2);
  cv.width=Math.round(r.width*dpr); cv.height=Math.round(r.height*dpr);
  cv.style.width=r.width+'px'; cv.style.height=r.height+'px';
  redraw();
}
function drawStroke(ctx,s,W,H){
  ctx.save();
  ctx.globalCompositeOperation=s.e?'destination-out':'source-over';
  ctx.strokeStyle=s.c; ctx.lineWidth=s.w*W/1000; ctx.lineCap='round'; ctx.lineJoin='round';
  const P=s.p; ctx.beginPath();
  if(P.length===1){ ctx.arc(P[0][0]*W,P[0][1]*H,ctx.lineWidth/2,0,7); ctx.fillStyle=s.c; ctx.fill(); }
  else { ctx.moveTo(P[0][0]*W,P[0][1]*H);
    for(let j=1;j<P.length-1;j++){ const mx=(P[j][0]+P[j+1][0])/2, my=(P[j][1]+P[j+1][1])/2; ctx.quadraticCurveTo(P[j][0]*W,P[j][1]*H,mx*W,my*H); }
    const L=P[P.length-1]; ctx.lineTo(L[0]*W,L[1]*H); ctx.stroke(); }
  ctx.restore();
}
function redraw(){
  const cv=$('#wbCv'), ctx=cv.getContext('2d'); ctx.clearRect(0,0,cv.width,cv.height);
  strokes.forEach(s=>drawStroke(ctx,s,cv.width,cv.height)); if(cur) drawStroke(ctx,cur,cv.width,cv.height);
}
function pt(e){ const r=e.target.getBoundingClientRect(); return [ +((e.clientX-r.left)/r.width).toFixed(4), +((e.clientY-r.top)/r.height).toFixed(4) ]; }
function down(e){
  if(tool==='hand') return;
  if(e.pointerType==='pen') penSeen=true;
  if(penSeen && e.pointerType==='touch') return;       // 펜을 쓰면 손바닥 터치는 무시
  e.preventDefault(); e.target.setPointerCapture?.(e.pointerId);
  cur={c:color,w:tool==='eraser'?size*5:size,e:tool==='eraser'?1:0,p:[pt(e)]}; redraw();
}
function move(e){
  if(!cur) return; e.preventDefault();
  const evs=e.getCoalescedEvents?e.getCoalescedEvents():[e];
  evs.forEach(ev=>cur.p.push(pt({clientX:ev.clientX,clientY:ev.clientY,target:e.target})));
  redraw();
}
function up(){ if(!cur) return; strokes.push(cur); cur=null; undo=[]; save(); redraw(); }

function print(list){
  const blank=$('#wbBlank').checked, area=$('#wbPrintArea'); area.innerHTML='';
  let left=list.length;
  const done=()=>{ if(--left>0) return; setTimeout(()=>window.print(),150); };
  list.forEach(k=>{
    const [p]=pages[k], src=`workbook/p${String(p).padStart(3,'0')}.webp?v=12`, out=new Image();
    area.appendChild(out);
    const st=blank?[]:(k===pi?strokes:load(p));
    if(!st.length){ out.onload=done; out.onerror=done; out.src=src; return; }
    const im=new Image(); im.onload=()=>{
      const c=document.createElement('canvas'); c.width=im.naturalWidth; c.height=im.naturalHeight;
      const ink=document.createElement('canvas'); ink.width=c.width; ink.height=c.height;
      st.forEach(s=>drawStroke(ink.getContext('2d'),s,c.width,c.height));
      const x=c.getContext('2d'); x.drawImage(im,0,0); x.drawImage(ink,0,0);
      out.onload=done; out.src=c.toDataURL('image/jpeg',0.92);
    }; im.onerror=done; im.src=src;
  });
}

function close(keepFs){
  $('#wb').hidden=true; onBack=null;
  if(keepFs!==true){ $('#toc').hidden=false; if(document.fullscreenElement) document.exitFullscreen(); }
}
window.openWorkbook=function(wid,title,back){
  const W=window.WORKBOOK&&WORKBOOK[wid]; if(!W) return;
  build(); id=wid; pages=W; onBack=back||null;
  $('#wbTitle').textContent=title||'';
  $('#wbBack').hidden=!onBack;
  $('#wbTabs').innerHTML=pages.map(([p,l],j)=>`<button data-k="${j}">${l}</button>`).join('');
  document.querySelectorAll('#wbTabs button').forEach(b=>b.onclick=()=>go(+b.dataset.k));
  ['#toc','#player','#dlg'].forEach(s=>{ const el=$(s); if(el) el.hidden=true; });
  $('#wb').hidden=false; setTool('pen'); go(0);
};
window.hasWorkbook=wid=>!!(window.WORKBOOK&&WORKBOOK[wid]);
})();
