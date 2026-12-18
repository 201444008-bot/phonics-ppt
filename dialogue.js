// 교재 '선생님과 함께 규칙 알아보기' 대화 장면 플레이어
(function(){
const $=s=>document.querySelector(s);
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

// ---------- 캐릭터 (SVG) ----------
const SLP=`<svg viewBox="0 0 300 380" class="fig">
 <path class="hairback" d="M78 150 C70 70 120 52 152 52 C196 52 236 78 228 160 C232 210 226 240 214 262 L92 262 C78 236 72 206 78 150Z" fill="#3a2a23"/>
 <path d="M30 380 C34 300 70 268 118 258 L182 258 C232 268 266 300 270 380Z" fill="#5fa8a0"/>
 <path d="M118 258 L150 322 L182 258Z" fill="#fbfaf6"/>
 <path d="M118 258 L136 300 L124 380 M182 258 L164 300 L176 380" stroke="#4c8f88" stroke-width="5" fill="none"/>
 <path d="M126 262 L150 336 L174 262" stroke="#3d6bb3" stroke-width="3.5" fill="none"/>
 <g transform="translate(130 334)"><rect width="40" height="30" rx="4" fill="#fff" stroke="#3d6bb3" stroke-width="2"/><rect x="5" y="6" width="10" height="12" rx="2" fill="#bcd3ee"/><rect x="18" y="8" width="17" height="3" fill="#3d6bb3"/><rect x="18" y="14" width="13" height="3" fill="#9ab"/></g>
 <rect x="132" y="214" width="36" height="48" rx="14" fill="#f2c7a8"/>
 <ellipse cx="152" cy="150" rx="64" ry="72" fill="#f7d6bd"/>
 <ellipse cx="90" cy="160" rx="10" ry="16" fill="#f2c7a8"/><ellipse cx="214" cy="160" rx="10" ry="16" fill="#f2c7a8"/>
 <path d="M86 140 C84 84 126 66 156 68 C196 70 222 96 218 140 C200 112 170 100 150 100 C128 110 104 118 86 140Z" fill="#3a2a23"/>
 <g class="eyes"><ellipse cx="126" cy="156" rx="7" ry="8" fill="#2b2b2b"/><ellipse cx="180" cy="156" rx="7" ry="8" fill="#2b2b2b"/><circle cx="128" cy="153" r="2.2" fill="#fff"/><circle cx="182" cy="153" r="2.2" fill="#fff"/></g>
 <path d="M112 138 Q126 130 140 137 M166 137 Q180 130 194 138" stroke="#3a2a23" stroke-width="3.5" fill="none" stroke-linecap="round"/>
 <g fill="none" stroke="#6b4f3f" stroke-width="2.6"><circle cx="126" cy="157" r="17"/><circle cx="180" cy="157" r="17"/><path d="M143 156 Q153 151 163 156"/></g>
 <ellipse cx="110" cy="184" rx="11" ry="6" fill="#f3a8a0" opacity=".55"/><ellipse cx="196" cy="184" rx="11" ry="6" fill="#f3a8a0" opacity=".55"/>
 <path d="M150 168 Q147 180 154 182" stroke="#d9a787" stroke-width="2.5" fill="none" stroke-linecap="round"/>
 <path class="m-closed" d="M136 196 Q153 210 170 196" stroke="#a2483f" stroke-width="4" fill="none" stroke-linecap="round"/>
 <g class="m-open"><ellipse cx="153" cy="200" rx="14" ry="10" fill="#8e3b35"/><ellipse cx="153" cy="205" rx="8" ry="4" fill="#e3787a"/></g>
</svg>`;
const KID=`<svg viewBox="0 0 300 380" class="fig">
 <path d="M58 380 C62 312 92 286 128 280 L172 280 C208 286 238 312 242 380Z" fill="#f6c844"/>
 <path d="M128 280 L150 304 L172 280" fill="none" stroke="#e0a91f" stroke-width="6" stroke-linejoin="round"/>
 <rect x="134" y="250" width="32" height="38" rx="12" fill="#f2c4a0"/>
 <ellipse cx="150" cy="176" rx="76" ry="80" fill="#f8d9bf"/>
 <ellipse cx="76" cy="186" rx="12" ry="17" fill="#f2c4a0"/><ellipse cx="224" cy="186" rx="12" ry="17" fill="#f2c4a0"/>
 <path d="M72 170 C64 96 112 84 150 86 C196 86 238 104 228 170 C222 140 206 126 190 120 C176 136 140 140 118 128 C106 140 84 148 72 170Z" fill="#26211f"/>
 <path d="M150 86 C160 70 178 70 182 82" stroke="#26211f" stroke-width="7" fill="none" stroke-linecap="round"/>
 <g class="eyes"><ellipse cx="122" cy="182" rx="9" ry="11" fill="#2b2b2b"/><ellipse cx="178" cy="182" rx="9" ry="11" fill="#2b2b2b"/><circle cx="125" cy="178" r="3" fill="#fff"/><circle cx="181" cy="178" r="3" fill="#fff"/></g>
 <path d="M108 160 Q122 154 134 160 M166 160 Q178 154 192 160" stroke="#26211f" stroke-width="3.5" fill="none" stroke-linecap="round"/>
 <ellipse cx="100" cy="212" rx="13" ry="8" fill="#f59a8c" opacity=".55"/><ellipse cx="200" cy="212" rx="13" ry="8" fill="#f59a8c" opacity=".55"/>
 <path d="M148 196 Q146 204 152 206" stroke="#dba785" stroke-width="2.5" fill="none" stroke-linecap="round"/>
 <path class="m-closed" d="M132 222 Q150 238 168 222" stroke="#a2483f" stroke-width="4" fill="none" stroke-linecap="round"/>
 <g class="m-open"><ellipse cx="150" cy="227" rx="15" ry="12" fill="#8e3b35"/><ellipse cx="150" cy="233" rx="9" ry="4.5" fill="#e3787a"/></g>
</svg>`;

// ---------- 그림 카드 이모지 ----------
const EMO=[['꽃 위','🌸'],['부엌','🍳'],['잎','🍃'],['팥','🫘'],['옷','👕'],['꽃','🌸'],['값','🏷️'],['삶','🌱'],['많다','🍎'],['좋다','👍'],['국화','🌼'],['좋아','👍'],['축구','⚽'],['참다','😣'],['넓게','🏞️'],['팔에 힘','💪'],['봄비','🌧️'],['식물','🪴'],['공룡','🦕'],['독립','🙌'],['칼날','🔪'],['첨성대','🏛️'],['같이','🤝'],['솜이불','🛏️'],['웃는','😄'],['닭','🐓'],['엄지','👍'],['학교','🏫'],['국이','🍲'],['손잡고','👫'],['이불','🛏️']];
const emoFor=a=>{for(const [k,e] of EMO) if(a.includes(k)) return e; return '🖼️';};

const ini=c=>{const n=c.charCodeAt(0)-0xAC00;return n>=0&&n<11172?Math.floor(n/588):-1;};
const cv=c=>{const n=c.charCodeAt(0)-0xAC00;return n>=0&&n<11172?Math.floor(n/28):-1;};
function speakable(s){
  s=s.replace(/\([^)]*\)/g,' ');
  s=s.replace(/((?:[가-힣]+\s+){0,2}[가-힣]+)\s*\[([가-힣\s]+)\]/g,(m,pre,p)=>{
    const w=pre.split(/\s+/), pc=p.replace(/\s/g,'');
    for(let k=Math.min(3,w.length);k>=1;k--){const x=w.slice(-k).join(''); if(x.length===pc.length&&cv(x)===cv(pc)) return w.slice(0,-k).concat([p]).join(' ');}
    return pre+' '+p;});
  s=s.replace(/\[([^\]]+)\]/g,(m,p)=>' '+p.replace(/·/g,', '));
  return s.replace(/[‘’'〈〉"“”]/g,'').replace(/\s+/g,' ').trim();
}
function fmt(s){
  return esc(s).replace(/\[([^\]]+)\]/g,'<b class="pr">[$1]</b>').replace(/\(([^)]*)\)/g,'<i class="gest">($1)</i>');
}
function cardWords(a){
  const out=[]; const re=/[‘'〈]([^’'〉]+)[’'〉]\s*(?:글자\s*)?카드/g; let m;
  while((m=re.exec(a))) out.push(m[1]);
  return out;
}

// ---------- 음성 ----------
let voices=[];
function loadVoices(){ voices=(speechSynthesis.getVoices()||[]).filter(v=>/^ko/i.test(v.lang)); }
if('speechSynthesis' in window){ loadVoices(); speechSynthesis.onvoiceschanged=loadVoices; }
const pickVoice=()=>voices.find(v=>/SunHi|Heami|Yuna|Google|여/i.test(v.name))||voices[0]||null;

// ---------- 상태 ----------
let D=null,i=0,playing=false,sound=true,onPPT=null,timer=null,mouthT=null,token=0,cards=[];
function build(){
  if($('#dlg')) return;
  const el=document.createElement('div'); el.id='dlg'; el.hidden=true;
  el.innerHTML=`<div class="dbar"><button id="dHome">☰ 목차</button><span id="dTitle"></span>
   <button id="dSnd" title="소리 켜기/끄기">🔊</button><button id="dPrev">◀ 이전</button><button id="dPlay">⏸</button><button id="dNext">다음 ▶</button><button id="dPPT" class="go">PPT로 ▶</button></div>
   <div class="dwrap"><div class="dstage" id="dStage">
    <div class="wall"></div><div class="board"><div class="bhead">선생님과 함께 규칙 알아보기</div><div class="bcards" id="dCards"></div></div>
    <div class="chip" id="dChip"></div>
    <div class="ch slp" id="cSlp">${SLP}<div class="nm">언어재활사</div></div>
    <div class="ch kid" id="cKid">${KID}<div class="nm">학생</div></div>
    <div class="table"></div>
    <div class="bubble" id="dBub"><div class="who" id="dWho"></div><div class="act" id="dAct"></div><div class="say" id="dSay"></div></div>
    <div class="dcover" id="dCover"><div class="cbox"><div class="ct">선생님과 함께 규칙 알아보기</div><div class="cs" id="dSub"></div>
      <button id="dStart" class="big">▶ 대화 보기</button><button id="dSkip" class="ghost">PPT 바로 보기</button>
      <div class="cn">언어재활사와 학생이 교재 대화를 소리 내어 주고받아요. 화면을 누르면 다음 말로 넘어가요.</div></div></div>
   </div></div>`;
  document.body.appendChild(el);
  $('#dHome').onclick=close; $('#dPrev').onclick=()=>go(i-1); $('#dNext').onclick=()=>go(i+1);
  $('#dPlay').onclick=()=>{playing?pause():resume();};
  $('#dSnd').onclick=()=>{sound=!sound; $('#dSnd').textContent=sound?'🔊':'🔇'; if(!sound) speechSynthesis?.cancel(); go(i);};
  $('#dPPT').onclick=toPPT; $('#dSkip').onclick=toPPT;
  $('#dStart').onclick=()=>{ $('#dCover').hidden=true; playing=true; go(0); };
  $('#dStage').addEventListener('click',e=>{ if(e.target.closest('.dcover,.endbox')) return; go(i+1); });
  document.addEventListener('keydown',e=>{
    if($('#dlg').hidden) return;
    if(e.key===' '){e.preventDefault(); playing?pause():resume();}
    else if(e.key==='ArrowRight'){e.preventDefault(); go(i+1);}
    else if(e.key==='ArrowLeft'){e.preventDefault(); go(i-1);}
    else if(e.key==='Escape') close();
  },true);
}
function stopAll(){ token++; clearTimeout(timer); clearInterval(mouthT); try{speechSynthesis.cancel();}catch(e){} document.querySelectorAll('#dlg .ch').forEach(c=>c.classList.remove('talk','open')); }
function pause(){ playing=false; stopAll(); $('#dPlay').textContent='▶'; }
function resume(){ playing=true; $('#dPlay').textContent='⏸'; go(i>=D.l.length?0:i); }
function close(){ stopAll(); $('#dlg').hidden=true; $('#toc').hidden=false; if(document.fullscreenElement) document.exitFullscreen(); }
function toPPT(){ stopAll(); $('#dlg').hidden=true; if(onPPT) onPPT(); else close(); }

function renderCards(){
  $('#dCards').innerHTML=cards.map(c=>c.rule?`<div class="card rule"><span>규칙 카드</span><div class="rt">${fmt(c.rule)}</div></div>`:
    c.pic?`<div class="card pic"><div class="emo">${c.emo}</div><div class="cap">그림</div></div>`:
    `<div class="card word${c.kid?' kid':''}"><div class="w">${esc(c.w)}</div>${c.p?`<div class="p">[${esc(c.p)}]</div>`:''}</div>`).join('');
}
function props(act,say,who){
  let changed=false;
  if(/그림/.test(act) && !/그림 아래/.test(act)){ cards=[{pic:1,emo:emoFor(act)}]; changed=true; }
  if(/규칙 카드/.test(act)){ const r=(say.split(/규칙은 이거예요\.?\s*/)[1]||say).trim(); cards=[{rule:r}]; changed=true; }
  const ws=cardWords(act);
  if(ws.length){
    const kid=/아동 앞/.test(act);
    if(/그림 아래/.test(act)){ cards=cards.filter(c=>c.pic); ws.forEach(w=>cards.push({w})); }
    else if(/옆에/.test(act)){ const old=cards; cards=ws.map(w=>old.find(c=>c.w===w)||{w}); }
    else cards=ws.map(w=>({w}));
    cards.forEach(c=>{ if(c.w && ws.includes(c.w)) c.kid=kid; });
    changed=true;
  }
  // 발음 표시: "[발음]"이 말해지면 해당 낱말 카드 아래에 보여 줌
  const re=/\[([가-힣\s]+)\]/g; let m;
  while((m=re.exec(say))){
    const P=m[1], pc=P.replace(/\s/g,''), pre=say.slice(0,m.index).replace(/[^가-힣\s]/g,' ').trim().split(/\s+/).filter(Boolean);
    const W=cards.filter(q=>q.w), nw=q=>q.w.replace(/\s/g,'');
    let c=null;
    for(let k=Math.min(3,pre.length);k>=1&&!c;k--){const x=pre.slice(-k).join(''); c=W.find(q=>nw(q)===x);}
    if(!c&&pre.length){const last=pre[pre.length-1]; c=W.find(q=>last.startsWith(nw(q))&&nw(q).length===pc.length);}
    if(!c){const cand=W.filter(q=>nw(q).length===pc.length&&cv(nw(q))===cv(pc)&&!q.p); if(cand.length===1) c=cand[0];}
    if(!c&&W.length===1&&nw(W[0]).length===pc.length) c=W[0];
    if(c && c.p!==P){ c.p=P; changed=true; }
  }
  if(changed) renderCards();
}
function rebuildTo(n){ cards=[]; for(let k=0;k<n;k++){ const [, who, act, say]=D.l[k]; props(act,say,who); } renderCards(); }

function mouth(on,who){
  clearInterval(mouthT);
  const els=who==='both'?['#cSlp','#cKid']:[who==='slp'?'#cSlp':'#cKid'];
  document.querySelectorAll('#dlg .ch').forEach(c=>c.classList.remove('talk','open'));
  if(!on) return;
  els.forEach(s=>$(s).classList.add('talk'));
  mouthT=setInterval(()=>els.forEach(s=>$(s).classList.toggle('open',Math.random()>.35)),110);
}
function go(n){
  if(!D) return;
  stopAll(); const my=token;
  if(n<0) n=0;
  if(n>=D.l.length){ return end(); }
  if(n!==i+1) rebuildTo(n);
  i=n; $('#dEnd')?.remove();
  const [stage,who,act,say]=D.l[n];
  $('#dChip').textContent=stage||'';
  props(act,say,who);
  const bub=$('#dBub'); bub.className='bubble '+who; bub.classList.remove('show'); void bub.offsetWidth; bub.classList.add('show');
  $('#dWho').textContent={slp:'언어재활사',child:'학생',both:'언어재활사 + 학생 (함께)'}[who];
  $('#dAct').innerHTML=act?'('+esc(act)+')':''; $('#dAct').hidden=!act;
  $('#dSay').innerHTML=fmt(say);
  document.querySelectorAll('#dlg .ch').forEach(c=>c.classList.remove('focus'));
  (who==='both'?['#cSlp','#cKid']:[who==='slp'?'#cSlp':'#cKid']).forEach(s=>$(s).classList.add('focus'));
  $('#dPlay').textContent=playing?'⏸':'▶';
  const lead=act?700:250;
  timer=setTimeout(()=>{
    if(my!==token) return;
    const text=speakable(say);
    const done=()=>{ if(my!==token) return; mouth(false); if(playing) timer=setTimeout(()=>{ if(my===token) go(i+1); },650); };
    if(!text){ done(); return; }
    mouth(true,who);
    const v=pickVoice();
    if(sound && 'speechSynthesis' in window && v){
      const u=new SpeechSynthesisUtterance(text); u.voice=v; u.lang=v.lang;
      if(who==='kid'||who==='child'){u.pitch=1.6;u.rate=1.08;} else if(who==='both'){u.pitch=1.3;u.rate=1.0;} else {u.pitch=1.05;u.rate=0.98;}
      const t0=performance.now(), est=700+text.length*95;
      const fin=()=>{ if(my!==token) return; const el=performance.now()-t0; if(el<est*0.4) timer=setTimeout(done,est-el); else done(); };
      u.onend=fin; u.onerror=fin;
      speechSynthesis.speak(u);
    }else{
      timer=setTimeout(done, 700+text.length*95);
    }
  },lead);
}
function end(){
  stopAll(); i=D.l.length; mouth(false);
  $('#dBub').classList.remove('show');
  const b=document.createElement('div'); b.className='endbox'; b.id='dEnd';
  b.innerHTML=`<div class="et">대화를 다 봤어요!</div>${onPPT?'<button class="big" id="dEndPPT">PPT로 계속 ▶</button>':''}<button class="ghost" id="dAgain">↺ 처음부터 다시</button><button class="ghost" id="dEndHome">☰ 목차</button>`;
  $('#dStage').appendChild(b);
  $('#dAgain').onclick=()=>{ b.remove(); playing=true; cards=[]; renderCards(); i=-1; go(0); };
  $('#dEndHome').onclick=close; if(onPPT) $('#dEndPPT').onclick=toPPT;
}
function fit(){ const st=$('#dStage'); if(st) st.style.width=`min(100vw, calc((100vh - 46px) * 16 / 9))`; }

window.openDialogue=function(id,title,ppt){
  build(); D=window.DIALOGUES&&DIALOGUES[id]; if(!D) return ppt&&ppt();
  onPPT=ppt||null; i=-1; cards=[]; renderCards(); playing=false;
  $('#dTitle').textContent=title; $('#dSub').textContent=title;
  $('#dPPT').hidden=!onPPT; $('#dSkip').hidden=!onPPT;
  $('#dBub').classList.remove('show'); $('#dChip').textContent=''; $('#dEnd')?.remove();
  $('#dCover').hidden=false; $('#toc').hidden=true; $('#dlg').hidden=false; fit();
  document.documentElement.requestFullscreen?.().catch(()=>{});
  loadVoices();
};
window.addEventListener('resize',fit);
})();
