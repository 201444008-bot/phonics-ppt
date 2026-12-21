// PPT-like player: layers + click steps + effects
(function(){
const $=s=>document.querySelector(s);
let L=null, si=0, step=0, busy=[], layers={}, offs={}, timers=[];

function pathPoints(p){
  // parse PowerPoint motion path (fractions of slide), return [[x,y],...]
  const t=p.replace(/-?\d*\.?\d+[eE][-+]?\d+/g,m=>Number(m).toFixed(6)).replace(/([MLCZEmlcze])/g,' $1 ').trim().split(/[\s,]+/);
  let pts=[], cur=[0,0], i=0, cmd='M';
  const num=()=>parseFloat(t[i++]);
  while(i<t.length){
    if(/[A-Za-z]/.test(t[i])){cmd=t[i++].toUpperCase(); if(cmd==='E'||cmd==='Z') continue;}
    if(cmd==='M'||cmd==='L'){cur=[num(),num()]; pts.push(cur);}
    else if(cmd==='C'){const a=[num(),num()],b=[num(),num()],c=[num(),num()],s=cur;
      for(let k=1;k<=12;k++){const u=k/12,v=1-u;
        pts.push([v*v*v*s[0]+3*v*v*u*a[0]+3*v*u*u*b[0]+u*u*u*c[0], v*v*v*s[1]+3*v*v*u*a[1]+3*v*u*u*b[1]+u*u*u*c[1]]);}
      cur=c;}
    else i++;
  }
  if(!pts.length) pts=[[0,0]];
  return pts;
}
function tf(id,extra){const o=offs[id]||[0,0];return `translate(${o[0]*100}cqw,${o[1]*100}cqh) ${extra||''}`;}

function run(e){
  const el=layers[e.s]; if(!el) return;
  const go=()=>{
    const u=Math.max(e.u,1), op={duration:u,fill:'forwards',easing:'ease-in-out'};
    if(e.c==='entr'){
      el.style.visibility='visible';
      if(e.p==='1'){el.style.opacity=1;}
      else {el.animate([{opacity:0},{opacity:1}],op).onfinish=()=>{el.style.opacity=1};}
    }else if(e.c==='exit'){
      if(e.p==='1'){el.style.visibility='hidden';}
      else {const a=el.animate([{opacity:1},{opacity:0}],op); a.onfinish=()=>{el.style.visibility='hidden';el.style.opacity=1;a.cancel();};}
    }else if(e.c==='path' && e.m){
      const pts=pathPoints(e.m), o=offs[e.s]||[0,0];
      const kf=pts.map(p=>({transform:`translate(${(o[0]+p[0])*100}cqw,${(o[1]+p[1])*100}cqh)`}));
      if(e.rv) kf.push(...kf.slice(0,-1).reverse());
      const end=e.rv?o:[o[0]+pts[pts.length-1][0],o[1]+pts[pts.length-1][1]];
      const a=el.animate(kf,{duration:u*(e.rv?2:1),fill:'forwards',easing:'ease-in-out'});
      offs[e.s]=end; a.onfinish=()=>{el.style.transform=tf(e.s);a.cancel();};
    }else if(e.c==='emph'){
      if(e.p==='6'){const k=e.k||[1.5,1.5];
        const kf=[{transform:tf(e.s,'scale(1,1)')},{transform:tf(e.s,`scale(${k[0]},${k[1]})`)}];
        if(e.rv) kf.push({transform:tf(e.s,'scale(1,1)')});
        el.animate(kf,{duration:u*(e.rv?2:1),fill:'forwards'});}
      else {el.animate([0,-6,6,-6,6,0].map(r=>({transform:tf(e.s,`rotate(${r}deg)`)})),{duration:Math.max(u,600)});}
    }
  };
  timers.push(setTimeout(go,e.d||0));
}
function playStep(st){ st.e.forEach(run); }

function show(n){
  timers.forEach(clearTimeout); timers=[];
  const S=L.slides[n]; si=n; step=0; offs={}; layers={};
  const box=$('#stage'); box.innerHTML='';
  const bg=new Image(); bg.src=`${L.dir}/s${n+1}.jpg?v=15`; bg.className='bg'; box.appendChild(bg);
  S.shapes.forEach(sh=>{
    const b=L.boxes[`${n}_${sh.id}`]; if(!b) return;
    const im=new Image(); im.src=`${L.dir}/s${n+1}_${sh.id}.webp?v=15`; im.className='ly';
    Object.assign(im.style,{left:b[0]+'%',top:b[1]+'%',width:b[2]+'%',height:b[3]+'%',visibility:sh.hide?'hidden':'visible'});
    if(S.trig && S.trig[sh.id]){im.classList.add('trig'); im.addEventListener('click',ev=>{ev.stopPropagation(); S.trig[sh.id].forEach(run);});}
    box.appendChild(im); layers[sh.id]=im;
  });
  $('#pg').textContent=`${n+1} / ${L.slides.length}`;
  autoRun();
  // preload next
  if(L.slides[n+1]){const p=new Image();p.src=`${L.dir}/s${n+2}.jpg?v=15`;}
}
function autoRun(){
  const S=L.slides[si];
  while(step<S.steps.length && S.steps[step].auto){playStep(S.steps[step]); step++;}
}
function next(){
  const S=L.slides[si];
  if(step<S.steps.length){playStep(S.steps[step]); step++; autoRun(); return;}
  if(si<L.slides.length-1) show(si+1);
  else if(window.hasWorkbook&&hasWorkbook(L.id)) toWB();
}
function toWB(){ openWorkbook(L.id, L.title+' · 교재 활동지', ()=>{ $('#player').hidden=false; }); }
function prev(){ if(si>0) show(si-1); else show(0); }

window.openLesson=function(data){
  L=data; $('#toc').hidden=true; $('#player').hidden=false;
  $('#ltitle').textContent=data.title; const wb=$('#wbOpen'); if(wb) wb.hidden=!(window.hasWorkbook&&hasWorkbook(data.id)); const ar=data.ar||16/9, st=$('#stage'); st.style.aspectRatio=ar; st.style.width=`min(100vw, calc((100vh - 46px) * ${ar}))`; show(0);
  document.documentElement.requestFullscreen?.().catch(()=>{});
};
window.closeLesson=function(){
  timers.forEach(clearTimeout); $('#player').hidden=true; $('#toc').hidden=false;
  if(document.fullscreenElement) document.exitFullscreen();
};
document.addEventListener('DOMContentLoaded',()=>{
  $('#stage').addEventListener('click',next);
  $('#nx').onclick=next; const wb=$('#wbOpen'); if(wb) wb.onclick=toWB; $('#pv').onclick=prev; $('#home').onclick=closeLesson;
  $('#fs').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();
  document.addEventListener('keydown',e=>{
    if($('#player').hidden) return;
    if(['ArrowRight','ArrowDown',' ','Enter','PageDown'].includes(e.key)){e.preventDefault();next();}
    else if(['ArrowLeft','ArrowUp','PageUp','Backspace'].includes(e.key)){e.preventDefault();prev();}
    else if(e.key==='Escape'||e.key==='Home') closeLesson();
  });
});
})();
