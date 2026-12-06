import {S, save, words, addXp, bump, due, dueList, mistake, reviewAns, markStep, stepDone} from './store.js?v=2';
import {V} from './data.js?v=3';
import {esc, mascot, speak, hap, confetti} from './ui.js';

const LS=50, ST=10;
let M=null;
const art=de=>{const m=/^(der|die|das) (.*)/i.exec(de);return m?'<span class="art-'+m[1].toLowerCase()+'">'+esc(m[1])+'</span> '+esc(m[2]):esc(de);};
const openPractice=()=>window.dispatchEvent(new CustomEvent('go',{detail:'practice'}));
export function render(el){M?session(el):path(el);}

function path(el){
 el.ontouchstart=el.ontouchend=null;
 const w=words(), n=Math.ceil(w.length/LS), dl=due(), levels=Object.keys(V).filter(l=>Array.isArray(V[l])&&V[l].length);
 let cur=false, html='', completed=0,total=0;
 for(let l=0;l<n;l++){
  const len=Math.min(LS,w.length-l*LS), st=Math.ceil(len/ST);
  html+='<div class="academy-unit-head"><div><span class="academy-eyebrow">LERNPFAD · '+String(l+1).padStart(2,'0')+'</span><b>Dars '+(l+1)+'</b><small>'+len+' ta so‘z · '+st+' bosqich</small></div><span class="academy-unit-badge">📚</span></div>';
  for(let k=0;k<st;k++){
   total++;const done=stepDone(S.level,l,k);if(done)completed++;
   const cls=done?'done':!cur?(cur=true,'cur'):'lock';
   html+='<div class="academy-node-wrap"><button class="node '+cls+'" style="--node-shift:'+[0,30,48,30,0][k%5]+'px" data-l="'+l+'" data-k="'+k+'" '+(cls==='lock'?'disabled':'')+' aria-label="Dars '+(l+1)+', bosqich '+(k+1)+'">'+(done?'✓':cls==='lock'?'🔒':'★')+(cls==='cur'?'<span class="go">BOSHLASH</span>':'')+'</button><span>'+(done?'Bajarildi':cls==='cur'?'Keyingi bosqich':'Qulflangan')+'</span></div>';
  }
 }
 const pct=total?Math.round(completed/total*100):0;
 el.innerHTML=[
 '<div class="pop academy-page">',
 '<header class="academy-top"><div><span class="academy-eyebrow">DEUTSCHPOWER ACADEMY</span><h1>O‘rganish</h1><p>Har kuni oz-ozdan — katta natijaga.</p></div><div class="academy-mascot">'+mascot('happy',76)+'</div></header>',
 '<section class="academy-hero"><div class="academy-hero-top"><span>HOZIRGI DARAJANG</span><b>🇩🇪 '+esc(S.level)+'</b></div><h2>Til o‘rganish yo‘ling<br>shu yerdan boshlanadi.</h2><p>'+w.length+' ta so‘z · 10 tadan bosqichlar · XP va kundalik rivojlanish</p><div class="academy-progress-line"><div><span>Umumiy dars jarayoni</span><b>'+completed+'/'+total+'</b></div><i><em style="width:'+pct+'%"></em></i></div><div class="academy-hero-bottom"><span>✨ '+pct+'% yakunlangan</span><span>⭐ '+S.xp+' XP</span></div></section>',
 '<div class="academy-level-row"><div><b>Darajani tanla</b><small>O‘zingga mos bosqichdan o‘rgan</small></div><div class="academy-level-chips">'+levels.map(l=>'<button class="chip '+(l===S.level?'on':'')+'" data-lv="'+esc(l)+'">'+esc(l)+'</button>').join('')+'</div></div>',
 '<section class="academy-quick-grid"><button class="academy-quick academy-quick-practice" data-practice><span>🧠</span><b>Mashqlar markazi</b><small>A1–C1 · 6 yo‘nalish</small><i>→</i></button><button class="academy-quick academy-quick-review" data-rev="1" '+(dl?'':'disabled')+'><span>🔁</span><b>Takrorlash</b><small>'+(dl?dl+' ta so‘z tayyor':'Hozircha yangi takrorlash yo‘q')+'</small><i>→</i></button></section>',
 '<div class="academy-section-heading"><div><span class="academy-eyebrow">DEIN LERNWEG</span><h2>Dars yo‘li</h2><p>Yulduzchani bosib, navbatdagi bosqichni boshlang.</p></div><span class="academy-section-count">'+completed+'/'+total+'</span></div>',
 '<section class="academy-path">'+(html||'<p class="mute">Bu darajada hozircha so‘zlar topilmadi.</p>')+'</section><div class="academy-footnote">🥨 Kichik qadamlar ham seni maqsadingga yaqinlashtiradi.</div></div>'
 ].join('');
 el.onclick=e=>{
  const lv=e.target.closest('[data-lv]'),nd=e.target.closest('.node:not(:disabled)'),rv=e.target.closest('[data-rev]:not(:disabled)'),pr=e.target.closest('[data-practice]');
  if(lv){S.level=lv.dataset.lv;save();path(el);}
  else if(nd){const l=+nd.dataset.l,k=+nd.dataset.k;begin(el,words().slice(l*LS+k*ST,l*LS+(k+1)*ST),false,[S.level,l,k]);}
  else if(rv)begin(el,dueList().slice(0,ST).map(m=>[m.de,m.uz,m.ex]),true);
  else if(pr)openPractice();
 };
}
function begin(el,list,rev,key){if(!list.length)return;M={q:list.map(w=>({w,tried:0})),i:0,total:list.length,done:0,first:0,xp:0,rev,key,flip:false,streak:false,t0:Date.now()};session(el);}
function session(el){
 const c=M.q[M.i];if(!c)return finish(el);const [de,uz,ex]=c.w;
 el.innerHTML='<div class="pop academy-session"><div class="academy-session-top"><button class="icon" data-x="1" aria-label="Chiqish">✕</button><div class="bar grow"><i style="width:'+(M.done/M.total*100)+'%"></i></div><span class="mute">'+M.done+'/'+M.total+'</span></div><div class="academy-session-label"><span>'+(M.rev?'🔁 TAKRORLASH':'📖 SO‘ZLARNI O‘RGANISH')+'</span><b>'+(M.i+1)+'-KARTOCHKA</b></div><div class="card fc academy-flashcard" data-f="1" role="button" tabindex="0"><span class="academy-card-hint">DEUTSCH</span><div class="fcde">'+art(de)+'</div>'+(M.flip?'<div class="academy-card-divider"></div><div class="fcuz">'+esc(uz)+'</div><div class="mute"><i>'+esc(ex||'')+'</i></div>'+(c.w[4]?'<div class="hint">💡 '+esc(c.w[4])+'</div>':''):'<div class="mute">Kartochkani bosib, tarjimani ko‘r</div>')+'<span class="academy-tap-hint">'+(M.flip?'Ma’nosini eslab qol!':'TARJIMANI KO‘R ↓')+'</span></div><button class="academy-speak" data-s="1">🔊 Talaffuzni tinglash</button><div class="row academy-answer-row"><button class="btn bad" data-a="0">↺ Takrorlayman</button><button class="btn ok" data-a="1">✓ Bilaman</button></div><p class="mute" style="text-align:center;margin-top:12px">Bilmasang ham xavotir olma — so‘z keyin yana chiqadi.</p></div>';
 el.onclick=e=>{const b=e.target.closest('[data-x],[data-s],[data-a],[data-f]');if(!b)return;if(b.dataset.x){M=null;path(el);}else if(b.dataset.s)speak(de);else if(b.dataset.f){M.flip=!M.flip;hap();session(el);}else answer(el,b.dataset.a==='1');};
 let x0=0;el.ontouchstart=e=>{x0=e.touches[0].clientX;};el.ontouchend=e=>{const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>70)answer(el,dx>0);};
}
function answer(el,ok){
 const c=M.q[M.i];hap(ok?'ok':'');
 if(ok){
  if(c.tried===0)M.first++;
  M.done++;
  const x=M.rev?5:3;
  M.xp+=x;
  if(addXp(x,M.rev?'review_word':'learn_word').first)M.streak=true;
  if(M.rev){
   bump('rev');
   reviewAns(c.w[0],true);
  }else{
   S.known=S.known||{};
   const isNew=!S.known[c.w[0]];
   S.known[c.w[0]]=1;
   save();
   if(isNew)bump('words');
  }
 }
 else{c.tried++;if(M.rev)reviewAns(c.w[0],false);else mistake(c.w);if(c.tried<2)M.q.push(c);else M.done++;}
 M.i++;M.flip=false;session(el);
}
function finish(el){
 const m=M,sec=Math.round((Date.now()-m.t0)/1000),acc=Math.round(m.first/m.total*100);if(!m.rev)markStep(m.key);m.streak?confetti():hap('ok');el.ontouchstart=el.ontouchend=null;
 el.innerHTML='<div class="pop card academy-finish" style="text-align:center;margin-top:16px">'+mascot('cheer',120)+'<h1 style="margin:8px 0">'+(m.rev?'Takrorlash tugadi!':'Bosqich tugadi!')+'</h1>'+(m.streak?'<p style="font-weight:800;color:var(--acc-d)">🔥 Streak: '+S.streak+' kun!</p>':'')+'<div class="row" style="margin:16px 0"><div class="card grow stat"><b>⭐ '+m.xp+'</b><span>XP</span></div><div class="card grow stat"><b>⏱ '+Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')+'</b><span>vaqt</span></div><div class="card grow stat"><b>🎯 '+acc+'%</b><span>aniqlik</span></div></div><button class="btn" data-c="1">DAVOM ETISH</button></div>';
 el.onclick=e=>{if(e.target.closest('[data-c]')){M=null;path(el);}};
}
