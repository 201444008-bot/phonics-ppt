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
const EMO=[['꽃 위','🐝<br>🌸'],['부엌',`<svg viewBox="0 0 120 90" width="100%" height="100%"><rect x="4" y="8" width="112" height="22" rx="3" fill="#cfe3ea"/><rect x="10" y="12" width="30" height="14" rx="2" fill="#fff"/><rect x="45" y="12" width="30" height="14" rx="2" fill="#fff"/><rect x="80" y="12" width="30" height="14" rx="2" fill="#fff"/><rect x="4" y="44" width="112" height="42" rx="3" fill="#e9c99a"/><rect x="4" y="40" width="112" height="6" fill="#9aa7ad"/><rect x="12" y="52" width="28" height="28" rx="2" fill="#d9b483" stroke="#b88f5c"/><rect x="46" y="52" width="28" height="28" rx="2" fill="#555"/><circle cx="54" cy="44" r="0"/><ellipse cx="60" cy="40" rx="10" ry="2.5" fill="#333"/><rect x="51" y="30" width="18" height="10" rx="2" fill="#c0392b"/><path d="M53 27 Q56 22 55 18 M60 27 Q63 22 62 18 M67 27 Q70 22 69 18" stroke="#aaa" stroke-width="1.5" fill="none"/><rect x="80" y="52" width="28" height="28" rx="2" fill="#d9b483" stroke="#b88f5c"/><path d="M90 40 v-8 h8" stroke="#888" stroke-width="2.5" fill="none"/><circle cx="35" cy="66" r="1.5" fill="#7a5a33"/><circle cx="85" cy="66" r="1.5" fill="#7a5a33"/></svg>`],['잎','🍃'],['팥','🫘'],['옷','👕💧'],['꽃','🌸'],['값','🏷️'],['삶','👨‍👩‍👧'],['많다','🍎🍎🍎<br>🍎🍎🍎'],['좋다','👍'],['국화','🌼'],['좋아','👍'],['축구','⚽'],['참다','😣'],['넓게','🏞️'],['팔에 힘','💪'],['봄비','🌸<br>🌧️'],['식물','🪴'],['공룡','🦕'],['독립','🙌'],['칼날','🔪'],['첨성대','👑'],['같이','👫'],['솜이불','🛏️'],['웃는','😄'],['닭','🐓'],['엄지','👍'],['학교','🏫'],['국이','🍲'],['손잡고','👫'],['이불','🛏️'],['갈 곳','🗺️<br>📍'],['활동','🏃‍♀️🤸'],['연락','📞<br>📱'],['석류',`<svg viewBox="0 0 100 100" width="80%" height="80%"><circle cx="50" cy="58" r="34" fill="#c0392b"/><path d="M40 26 l4 -12 l6 9 l6 -9 l4 12 z" fill="#a93226"/><ellipse cx="38" cy="48" rx="7" ry="10" fill="#e57368" opacity=".6"/></svg>`]];
// 그림과 질문이 어울리도록 도입 질문을 바꿈 (교재 원문: "이게 뭐지요?")
const QFIX={yang:'여기는 어디일까요?',parksj:'무엇이 젖었을까요?',parksh:'벌이 어디에 있지요?',leesj:'가격표에 적힌 이것을 뭐라고 하지요?',
 leeys:'가족이 함께 살아가는 모습을 뭐라고 할까요?',kimsh:'사과가 어때요?',jeonsg:'엄지를 들면 무슨 뜻이지요?',u4:'엄지를 들면 무슨 뜻이지요?',
 baekhb:'엄지를 들면서 뭐라고 말할까요?',kimeb:'이 공으로 하는 운동은 뭐지요?',shinej:'이 친구는 아파도 울지 않아요. 어떻게 하고 있는 걸까요?',
 kimsj:'들판이 어떻게 펼쳐져 있나요?',parkhsu:'지도에 표시한 이곳은 어떤 곳일까요?',kimdw:'아이들이 몸을 움직여 하는 이것을 뭐라고 할까요?',parksh2:'무엇이 울고 있나요?',ohjy:'봄에 내리는 비를 뭐라고 할까요?',
 yoonyw:'칼에서 날카로운 이 부분을 뭐라고 할까요?',
 kimgy:'전화로 소식을 전하는 것을 뭐라고 할까요?',u7:'이 금관은 옛날 어느 나라 것일까요?',nohhj:'두 친구가 어떻게 걷고 있나요?',u8:'두 친구가 어떻게 걷고 있나요?',
 u2:'이 친구 얼굴에 무엇이 피었나요?',u6:'그릇에 담긴 이것은 뭐지요?'};
const emoFor=a=>{for(const [k,e] of EMO) if(a.includes(k)) return e; return '🖼️';};

const ini=c=>{const n=c.charCodeAt(0)-0xAC00;return n>=0&&n<11172?Math.floor(n/588):-1;};
const cv=c=>{const n=c.charCodeAt(0)-0xAC00;return n>=0&&n<11172?Math.floor(n/28):-1;};
// 자모를 글자 이름(기역·디귿…)이 아니라 소리로 읽기
// 받침 자리의 대표음 7개 → 윽 은 읃 을 음 읍 응, 첫소리 자리와 그 밖의 글자 → 그 느 드 르 …
const JCODA={'ㄱ':'윽','ㄴ':'은','ㄷ':'읃','ㄹ':'을','ㅁ':'음','ㅂ':'읍','ㅇ':'응'};
const JONSET={'ㄱ':'그','ㄲ':'끄','ㄴ':'느','ㄷ':'드','ㄸ':'뜨','ㄹ':'르','ㅁ':'므','ㅂ':'브','ㅃ':'쁘','ㅅ':'스','ㅆ':'쓰','ㅇ':'이응','ㅈ':'즈','ㅉ':'쯔','ㅊ':'츠','ㅋ':'크','ㅌ':'트','ㅍ':'프','ㅎ':'흐'};
const JNAME={'ㄱ':'기역','ㄲ':'쌍기역','ㄴ':'니은','ㄷ':'디귿','ㄸ':'쌍디귿','ㄹ':'리을','ㅁ':'미음','ㅂ':'비읍','ㅃ':'쌍비읍','ㅅ':'시옷','ㅆ':'쌍시옷','ㅇ':'이응','ㅈ':'지읒','ㅉ':'쌍지읒','ㅊ':'치읓','ㅋ':'키읔','ㅌ':'티읕','ㅍ':'피읖','ㅎ':'히읗'};
const JCLU={'ㄳ':'ㄱㅅ','ㄵ':'ㄴㅈ','ㄶ':'ㄴㅎ','ㄺ':'ㄹㄱ','ㄻ':'ㄹㅁ','ㄼ':'ㄹㅂ','ㄽ':'ㄹㅅ','ㄾ':'ㄹㅌ','ㄿ':'ㄹㅍ','ㅀ':'ㄹㅎ','ㅄ':'ㅂㅅ'};
const ONSET_CUE=/(첫소리|첫 소리|첫 자음|첫자음|초성|뒤에 오는|뒤 글자|뒤의|다음 글자|뒷글자|뒤 소리|뒷소리|뒤 첫소리|뒤에서 |뒤라서 |뒤에 [‘'〈⟪]?(?=[ㄱ-ㅎ]))/g;
const CODA_CUE=/(받침|앞 글자|앞의|끝소리|끝 소리|대표 소리|대표소리|대표음)/g;
const EMPTY_O=/^[’'〉⟫]?\s*(을 만나|은 호수|동굴|호수|에 빠|으로 퐁|에 퐁|으로 시작|자리|이 와|이 없|이 아니라| 이 없|으로 시작)/;
const PART=[['이에요','예요'],['이었','였'],['이라','라'],['이고','고'],['이나','나'],['이랑','랑'],['으로','로'],['은','는'],['을','를'],['과','와'],['이','가']];
const syl=c=>{const n=c.charCodeAt(0)-0xAC00;if(n<0||n>=11172)return null;return{on:'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'[Math.floor(n/588)],co:' ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ'[n%28]};};
// ⟪ ⟫ : 교재에서 [ ] 안에 쓴 자모(실제 소리)
function jamoMark(s){ return s.replace(/\[([ㄱ-ㅎ](?:\s*[·,]\s*[ㄱ-ㅎ])*)\]/g,'⟪$1⟫'); }
// 한 문장(절) 안의 각 자모가 받침(c)인지 첫소리(o)인지
function jamoRoles(cl){
  const cues=[]; let m;
  for(const [re,role] of [[ONSET_CUE,'o'],[CODA_CUE,'c']]){ re.lastIndex=0; while((m=re.exec(cl))) cues.push([m.index,role]); }
  const roles=[]; let inB=false;
  for(let pos=0;pos<cl.length;pos++){
    const j=cl[pos];
    if(j==='⟪'){inB=true;continue;} if(j==='⟫'){inB=false;continue;}
    if(!/[ㄱ-ㅎ]/.test(j)) continue;
    let role='c',best=-1; for(const [i,r] of cues) if(i<pos&&i>best){best=i;role=r;}
    // ‘랑’의 ㄹ / ‘명’의 ㅇ : 바로 앞 글자에서 그 자모가 첫소리인지 받침인지로 판단
    const sm=cl.slice(Math.max(0,pos-5),pos).match(/([가-힣])[’'〉]?의\s*[‘'〈]?$/);
    if(sm){ const S=syl(sm[1]); if(S&&S.on===j&&S.co!==j) role='o'; else if(S&&S.co===j) role='c'; }
    if(/^[’'〉]?\s*(받침|뒤에|뒤라서|뒤에서|앞에서)/.test(cl.slice(pos+1,pos+6))&&!sm) role='c';
    if(j==='ㅇ' && EMPTY_O.test(cl.slice(pos+1,pos+10)) && !inB) role='o';
    roles.push({pos,j,role,inB});
  }
  return roles;
}
function jamoSpeak(s,over){
  s=s.replace(/([ㄱ-ㅎ])\s*·\s*(?=[ㄱ-ㅎ])/g,'$1, ');
  let idx=0;
  s=s.split(/(?<=[.?!]|,(?![^⟪]*⟫))/).map(cl=>{
    const R=jamoRoles(cl); let out='', last=0;
    for(const r of R){
      let role=(over&&over[idx])||r.role; idx++;
      let snd;
      if(JCLU[r.j]){ const [a,b]=JCLU[r.j].split(''); snd=(JCODA[a]||JONSET[a])+JONSET[b]; }
      else if(role==='n') snd=JNAME[r.j];
      else snd=(role==='c'&&JCODA[r.j])?JCODA[r.j]:JONSET[r.j];
      // ‘받침 ㅊ은 [츠]로 읽지 않고’처럼 소리와 대비할 때는 글자 이름
      if(role!=='c'&&cl.includes('['+snd+']')) snd=JNAME[r.j];
      out+=cl.slice(last,r.pos)+snd+'\u2063'; last=r.pos+1;
    }
    return (out+cl.slice(last)).replace(/[⟪⟫]/g,'');
  }).join('');
  // 소리 뒤 조사를 그 소리의 끝(모음/받침/ㄹ)에 맞추기
  const PV={'이에요':'예요','이었':'였','이라':'라','이고':'고','이나':'나','이랑':'랑','으로':'로','은':'는','을':'를','과':'와','이':'가'};
  const PC={}; for(const k in PV) PC[PV[k]]=k;
  s=s.replace(/([가-힣])\u2063([’'〉]?)(\s?)(이에요|예요|이었|였|이라|라고|이고|이나|이랑|으로|로|은|는|을|를|과|와|이|가)(?![가-힣])|([가-힣])\u2063([’'〉]?)(이에요|예요|이었|였|이라|이고|이나|이랑|으로|로)/g,(m,a,q,sp,p,a2,q2,p2)=>{
    const ch=a||a2, qq=q||q2||'', pp=(p||p2); const fin=(ch.charCodeAt(0)-0xAC00)%28;
    let base=pp==='라고'?'라':pp;
    let out;
    if(fin===0) out=PC[base]?base:(PV[base]||base);
    else { out=PV[base]?base:(PC[base]||base); if(fin===8&&out==='으로') out='로'; }
    if(pp==='라고') out+= '고';
    if(sp&&!/^(이|가)$/.test(pp)) return m.replace(/\u2063/g,'');
    return ch+qq+out;
  });
  return s.replace(/\u2063/g,'');
}

// 문맥으로 정하기 어려운 곳은 직접 지정 (o: 첫소리, c: 받침, n: 글자 이름)
const JROLE={"parksj:2":{"1":"o"},"parksh2:6":{"0":"o"},"leeys:2":{"3":"o"},"leeys:5":{"0":"o"},"leeys:6":{"2":"o"},"leeys:8":{"0":"o"},"kimsh:3":{"7":"o"},"kimsh:5":{"2":"o"},"kimsh:7":{"1":"o"},"jeonsg:3":{"1":"o","2":"o"},"jeonsg:4":{"3":"o"},"jeonsg:8":{"1":"o"},"jeonsg:10":{"1":"o"},"kimeb:7":{"0":"o"},"shinej:3":{"3":"o"},"kimsj:2":{"1":"o"},"kimsj:3":{"2":"o","3":"o"},"kimsj:4":{"0":"o"},"kimsj:7":{"0":"o"},"parkhsu:3":{"2":"o","3":"o"},"kimdw:2":{"2":"o"},"hongks:2":{"1":"o"},"hongks:3":{"0":"o","1":"o"},"hongks:4":{"2":"o"},"hongks:7":{"0":"o"},"kimcy:2":{"2":"o"},"kimcy:5":{"0":"o"},"jeonghy:2":{"2":"o","3":"o"},"jeonghy:3":{"2":"o","5":"o","6":"o"},"jeonghy:4":{"0":"o","1":"o"},"jeonghy:7":{"2":"o","3":"o"},"jeonghy:8":{"1":"c","2":"c"},"jeonghy:10":{"1":"o","2":"o"},"yoonyw:3":{"1":"o","2":"o"},"yoonyw:5":{"0":"o"},"yoonyw:7":{"0":"o","1":"o"},"yoonyw:8":{"1":"o"},"yoonyw:10":{"1":"o"},"kimgy:2":{"3":"o"},"kimgy:3":{"1":"o"},"kimgy:4":{"1":"o"},"kimgy:7":{"1":"o"},"u2:2":{"1":"o"},"u2:3":{"2":"o"},"u2:4":{"1":"o"},"u4:2":{"1":"o","2":"o","3":"o"},"u4:3":{"3":"o"},"u4:4":{"2":"o"},"u5:2":{"4":"o","5":"o"},"u5:4":{"4":"o","5":"o"},"u6:2":{"3":"o","4":"o"},"u6:3":{"2":"o"},"u6:4":{"3":"o","4":"o"},"u6:8":{"1":"o"},"u7:2":{"1":"o","3":"o"},"u7:3":{"3":"o"},"u7:4":{"1":"o","3":"c"},"u7:8":{"1":"o"},"kimjy:2":{"1":"o"},"kimjy:3":{"0":"o"},"kimjy:4":{"0":"o"},"kimjy:6":{"0":"o"},"kimjy:7":{"0":"o"},"kimjy:8":{"0":"o"},"kimjy:10":{"0":"o"},"u9:2":{"0":"o"},"u9:3":{"0":"o"},"u9:4":{"0":"o","1":"o"},"u9:5":{"0":"o"},"u9:6":{"0":"o"},"u9:8":{"0":"o"},"parksk:10":{"0":"n"}};

function speakable(s,key){
  s=jamoMark(s.replace(/\([^)]*\)/g,' '));
  s=s.replace(/((?:[가-힣]+\s+){0,2}[가-힣]+)\s*\[([가-힣\s]+)\]/g,(m,pre,p)=>{
    const w=pre.split(/\s+/), pc=p.replace(/\s/g,'');
    for(let k=Math.min(3,w.length);k>=1;k--){const x=w.slice(-k).join(''); if(x.length===pc.length&&cv(x)===cv(pc)) return w.slice(0,-k).concat(['«'+p+'»']).join(' ');}
    return pre+' «'+p+'»';});
  s=s.replace(/\[([^\]]+)\]/g,(m,p)=>' '+p.replace(/·/g,', '));
  s=s.replace(/«([^»]+)»(?=[가-힣])/g,'$1|').replace(/[«»]/g,'');
  return jamoSpeak(s,JROLE[key]).replace(/[‘’'〈〉"“”]/g,'').replace(/\s+/g,' ').trim();
}
function fmt(s){
  return esc(s).replace(/\[([^\]]+)\]/g,'<b class="pr">[$1]</b>').replace(/\(([^)]*)\)/g,'<i class="gest">($1)</i>');
}
function cardWords(a){
  if(!/카드/.test(a)||/규칙 카드/.test(a)) return [];
  const out=[]; const re=/[‘'〈]([^’'〉]+)[’'〉]/g; let m;
  while((m=re.exec(a))) if(!out.includes(m[1])) out.push(m[1]);
  return out;
}

// ---------- 음성 ----------
let voices=[];
function loadVoices(){ voices=(speechSynthesis.getVoices()||[]).filter(v=>/^ko/i.test(v.lang)); }
if('speechSynthesis' in window){ loadVoices(); speechSynthesis.onvoiceschanged=loadVoices; }
const vscore=v=>(/Natural|Online|Neural/i.test(v.name)?100:0)+(/Google/i.test(v.name)?60:0)+(/SunHi|Yuna|SeoHyeon|JiMin/i.test(v.name)?10:0)+(/Heami/i.test(v.name)?5:0)-(/InJoon|BongJin|GookMin|Hyunsu|남/i.test(v.name)?30:0);
const pickVoice=()=>voices.slice().sort((a,b)=>vscore(b)-vscore(a))[0]||null;
const natural=v=>v&&vscore(v)>=60;

// ---------- 상태 ----------
let curId=null,D=null,i=0,playing=false,sound=true,onPPT=null,timer=null,mouthT=null,token=0,cards=[];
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
      <div class="cn">언어재활사와 학생이 교재 대화를 소리 내어 주고받아요. 화면을 누르면 다음 말로 넘어가요.</div><div class="cn" id="dVoice"></div></div></div>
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
  let [stage,who,act,say]=D.l[n];
  if(QFIX[curId] && /그림/.test(act) && /^이게 뭐지요\?$/.test(say)) say=QFIX[curId];
  $('#dChip').textContent=stage||'';
  props(act,say,who);
  const bub=$('#dBub'); bub.className='bubble '+who; bub.classList.remove('show'); void bub.offsetWidth; bub.classList.add('show');
  $('#dWho').textContent={slp:'언어재활사',child:'학생',both:'언어재활사 + 학생 (함께)'}[who];
  const actShow=/그림을 보여/.test(act)&&!/그림 아래/.test(act)?'그림 카드를 보여 주며':act;
  $('#dAct').innerHTML=actShow?'('+esc(actShow)+')':''; $('#dAct').hidden=!act;
  $('#dSay').innerHTML=fmt(say);
  document.querySelectorAll('#dlg .ch').forEach(c=>c.classList.remove('focus'));
  (who==='both'?['#cSlp','#cKid']:[who==='slp'?'#cSlp':'#cKid']).forEach(s=>$(s).classList.add('focus'));
  $('#dPlay').textContent=playing?'⏸':'▶';
  const lead=act?700:250;
  timer=setTimeout(()=>{
    if(my!==token) return;
    const text=speakable(say,curId+':'+n);
    const done=()=>{ if(my!==token) return; mouth(false); if(playing) timer=setTimeout(()=>{ if(my===token) go(i+1); },650); };
    if(!text){ done(); return; }
    mouth(true,who);
    const v=pickVoice();
    if(sound && 'speechSynthesis' in window && v){
      const parts=[]; text.split(/(?<=[.?!])\s+/).forEach(sn=>{ const q=sn.split('|'); q.forEach((x,ix)=>{ if(x.trim()) parts.push({t:x.trim(),gap:ix<q.length-1?140:320}); }); });
      const t0=performance.now(), est=700+text.length*95;
      const fin=()=>{ if(my!==token) return; const el=performance.now()-t0; if(el<est*0.4) timer=setTimeout(done,est-el); else done(); };
      const say1=k=>{ if(my!==token) return; if(k>=parts.length) return fin();
        const u=new SpeechSynthesisUtterance(parts[k].t); u.voice=v; u.lang=v.lang;
        const nat=natural(v);
        if(who==='child'){u.pitch=nat?1.22:1.3;u.rate=nat?1.02:1.0;} else if(who==='both'){u.pitch=1.12;u.rate=0.97;} else {u.pitch=1.0;u.rate=nat?0.98:0.93;}
        u.onend=()=>{ timer=setTimeout(()=>say1(k+1),parts[k].gap); }; u.onerror=()=>say1(parts.length);
        speechSynthesis.speak(u); };
      say1(0);
    }else{
      timer=setTimeout(done, 700+text.length*95);
    }
  },lead);
}
function end(){
  stopAll(); i=D.l.length; mouth(false);
  $('#dBub').classList.remove('show');
  const b=document.createElement('div'); b.className='endbox'; b.id='dEnd';
  b.innerHTML=`<div class="et">대화를 다 봤어요!</div>${onPPT?'<button class="big" id="dEndPPT">PPT로 계속 ▶</button>':''}${window.hasWorkbook&&hasWorkbook(curId)?`<button class="${onPPT?'ghost':'big'} wbgo" id="dEndWB">📝 교재 활동지${onPPT?'로 바로':''}</button>`:''}<button class="ghost" id="dAgain">↺ 처음부터 다시</button><button class="ghost" id="dEndHome">☰ 목차</button>`;
  $('#dStage').appendChild(b);
  $('#dAgain').onclick=()=>{ b.remove(); playing=true; cards=[]; renderCards(); i=-1; go(0); };
  $('#dEndHome').onclick=close; if(onPPT) $('#dEndPPT').onclick=toPPT;
  const wbb=$('#dEndWB'); if(wbb) wbb.onclick=()=>{ const t=$('#dTitle').textContent; stopAll(); $('#dlg').hidden=true; openWorkbook(curId, t+' · 교재 활동지'); };
}
function fit(){ const st=$('#dStage'); if(st) st.style.width=`min(100vw, calc((100vh - 46px) * 16 / 9))`; }

window.openDialogue=function(id,title,ppt){
  build(); curId=id; D=window.DIALOGUES&&DIALOGUES[id]; if(!D) return ppt&&ppt();
  onPPT=ppt||null; i=-1; cards=[]; renderCards(); playing=false;
  $('#dTitle').textContent=title; $('#dSub').textContent=title;
  $('#dPPT').hidden=!onPPT; $('#dSkip').hidden=!onPPT;
  $('#dBub').classList.remove('show'); $('#dChip').textContent=''; $('#dEnd')?.remove();
  $('#dCover').hidden=false; $('#toc').hidden=true; $('#dlg').hidden=false; fit();
  document.documentElement.requestFullscreen?.().catch(()=>{});
  loadVoices(); showVoice(); setTimeout(showVoice,800);
};
function showVoice(){ const v=pickVoice(), el=$('#dVoice'); if(!el) return;
  el.textContent=!v?'이 브라우저에는 한국어 음성이 없어 소리 없이 진행돼요.':natural(v)?'음성: '+v.name.replace(/ - .*/,''):'음성: '+v.name.replace(/ - .*/,'')+' · 더 자연스러운 목소리는 Microsoft Edge 또는 Chrome에서 열어 주세요.'; }
window.addEventListener('resize',fit);
})();
