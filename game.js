// DeutschPower — O'yin markazi: multiplayer duel + 6 ta solo mini-o'yin.
import {S, save, addXp, bump, mistake} from './store.js';
import {V} from './data.js';
import * as net from './net.js';
import {duel} from './duel.js';
import {esc, hap, toast, speak, confetti} from './ui.js';

const tg = window.Telegram && window.Telegram.WebApp;
const SOLO = [
  ['wortjagd','🔍','Wortjagd','Tarjimadan nemischa so‘zni top'],
  ['artikel','🧩','Artikl poygasi','der, die yoki das?'],
  ['paare','🃏','Juftlik jangi','To‘g‘ri tarjimani tanla'],
  ['scramble','🔀','Harflar aralashmasi','Aralash harflardan so‘z tuz'],
  ['listen','🎧','Eshitib top','Talaffuzni tinglab top'],
  ['chain','⛓️','So‘z zanjiri','Berilgan harf bilan so‘z yoz']
];
const uid = (() => { const u = tg && tg.initDataUnsafe && tg.initDataUnsafe.user; if (u) return 'tg' + u.id; try { let x = localStorage.getItem('dp_uid'); if (!x) localStorage.setItem('dp_uid', x = 'u' + Math.random().toString(36).slice(2, 10)); return x; } catch (e) { return 'u' + Math.random().toString(36).slice(2, 10); } })();
const me = {id: uid, name: ((tg && tg.initDataUnsafe && tg.initDataUnsafe.user && tg.initDataUnsafe.user.first_name) || 'O‘yinchi').slice(0, 14)};
let R = null, root = null, tmr = null, urlRoom = new URLSearchParams(location.search).get('room');
let soloGame = null;
const shuffle = a => { const x = a.slice(); for (let i=x.length-1;i>0;i--) { const j=Math.floor(Math.random()*(i+1)); [x[i],x[j]]=[x[j],x[i]]; } return x; };
const words = () => { const a = V[S.level] || V.A1 || []; return a.filter(w => Array.isArray(w) && w[0] && w[1]); };
const clean = s => String(s || '').toLocaleLowerCase('de-DE').replace(/^(der|die|das)\s+/i,'').trim();
const article = s => ((/^(der|die|das)\s+/i.exec(s || '') || [,''])[1]).toLowerCase();
const pick = (a, n=4) => shuffle(a).slice(0,n);

export function render(el) { root = el; if (urlRoom) { const c = urlRoom; urlRoom = null; return joinRoom(c); } if (soloGame) return drawSolo(); R ? view() : hub(); }

function hub() {
  clearInterval(tmr); root.onclick = null;
  root.innerHTML = `<div class="pop"><div class="top"><h1 class="grow" style="font-size:24px">O‘yin markazi</h1><div class="pill">🎓 ${esc(S.level)}</div></div>
  <div class="card hero"><h2 style="margin:0 0 4px">${duel.ic} ${duel.name}</h2><p class="mute" style="margin-bottom:12px">${duel.desc} 1–8 o‘yinchi</p>
  <button class="btn" data-a="create">➕ XONA YARATISH</button>
  <div class="row" style="margin-top:10px"><input class="date" id="rc" maxlength="4" placeholder="Xona kodi" style="text-transform:uppercase;text-align:center;letter-spacing:4px;font-weight:800"><button class="btn" style="width:auto;background:#fff;color:var(--pri-d)" data-a="join">KIRISH</button></div>
  <button class="btn" style="margin-top:10px;background:rgba(255,255,255,.2);box-shadow:none" data-a="solo-duel">🤖 Brezel bilan mashq</button></div>
  ${net.online ? '' : '<div class="card mute">ℹ️ Do‘stlar bilan o‘ynash uchun Firebase sozlanishi kerak (firebase-config.js). Yolg‘iz mashqlar ishlaydi.</div>'}
  <h2>Yolg‘iz mini-o‘yinlar</h2><div class="soon">${SOLO.map(s => `<button class="sg" data-solo="${s[0]}" style="border:0;text-align:left;color:inherit;cursor:pointer"><span>${s[1]}</span><b>${s[2]}</b><small>${s[3]}</small></button>`).join('')}</div></div>`;
  root.onclick = async e => { const solo = e.target.closest('[data-solo]'); if (solo) { hap(); startSolo(solo.dataset.solo); return; } const b = e.target.closest('[data-a]'); if (!b) return; hap();
    try { if (b.dataset.a === 'create') await createRoom(false); else if (b.dataset.a === 'solo-duel') await createRoom(true);
      else { const c = document.getElementById('rc').value.trim().toUpperCase(); if (c.length === 4) await joinRoom(c); else toast('4 harfli kodni yozing'); } } catch (er) { toast(er.message); } };
}

function startSolo(id) {
  const pool = words();
  if (!pool.length) { toast('So‘zlar yuklanmoqda. Birozdan keyin urinib ko‘ring.'); return; }
  if (id === 'chain') {
    const starters = pool.map(w => clean(w[0])).filter(w => w.length);
    soloGame = {id, score:0, used:[], current:starters[Math.floor(Math.random()*starters.length)][0], finished:false, answered:false, total:8};
  } else {
    const source = id === 'artikel' ? pool.filter(w => article(w[0])) : pool;
    if (!source.length) { toast('Bu darajada artiklli so‘zlar topilmadi.'); return; }
    const selected = pick(source, Math.min(10, source.length));
    soloGame = {id, qs:selected.map(w => makeQuestion(id,w,pool)), index:0, score:0, answered:false, finished:false};
  }
  drawSolo();
}
function makeQuestion(id, w, pool) {
  let prompt = '', answer = '', options = [];
  if (id === 'wortjagd') { prompt = w[1]; answer = w[0]; }
  if (id === 'artikel') { prompt = clean(w[0]); answer = article(w[0]); options = ['der','die','das']; }
  if (id === 'paare' || id === 'listen') { prompt = w[0]; answer = w[1]; options = shuffle([w[1], ...pick(pool.filter(x=>x[1]!==w[1]),3).map(x=>x[1])]); }
  if (id === 'scramble') { prompt = w[1]; answer = clean(w[0]); options = []; }
  return {w,prompt,answer,options};
}
function drawSolo() {
  const g = soloGame; if (!g) return hub();
  if (g.finished) return soloResult();
  const names = Object.fromEntries(SOLO.map(x=>[x[0],x[2]]));
  if (g.id === 'chain') {
    root.innerHTML = `<div class="pop"><div class="row"><button class="btn sm" data-solo-back>← Orqaga</button><span class="grow"></span><span class="pill">⭐ ${g.score} XP</span></div><div class="card" style="text-align:center"><div class="mute">So‘z zanjiri · ${g.used.length}/${g.total}</div><h2>“${esc(g.current.toUpperCase())}” harfi bilan boshlanadigan nemischa so‘z yoz</h2><p class="mute">Bir so‘zni ikki marta ishlatma.</p><input class="date" id="chain-answer" placeholder="Nemischa so‘z" autocomplete="off"><button class="btn" data-chain-submit style="margin-top:10px">TEKSHIRISH</button><div class="mute" style="margin-top:12px">${g.used.map(esc).join(' → ')}</div></div></div>`;
  } else {
    const q = g.qs[g.index], id = g.id;
    const prompt = id === 'listen' ? 'Tingla va tarjimasini tanla' : id === 'wortjagd' ? 'Nemischa tarjimasini yoz' : id === 'scramble' ? 'Harflarni to‘g‘ri tartibga keltir' : id === 'artikel' ? 'To‘g‘ri artiklni tanla' : 'To‘g‘ri tarjimani tanla';
    const scrambled = id === 'scramble' ? shuffle([...q.answer.replace(/\s/g,'')]).join(' · ') : '';
    root.innerHTML = `<div class="pop"><div class="row"><button class="btn sm" data-solo-back>← Orqaga</button><span class="grow"></span><span class="pill">⭐ ${g.score} XP</span></div><div class="card"><div class="row"><span class="mute grow">${esc(names[id])}</span><b>${g.index+1}/${g.qs.length}</b></div><div class="timer"><i style="width:${(g.index/g.qs.length)*100}%"></i></div><h2 style="text-align:center;margin:22px 0">${esc(prompt)}</h2><div class="q" style="text-align:center">${id==='listen' ? '🔊 Tinglang' : id==='artikel' ? esc(q.prompt) : id==='scramble' ? `${esc(q.prompt)}<div class="mute" style="font-size:14px;margin-top:8px">${esc(scrambled)}</div>` : esc(q.prompt)}</div>
    ${id==='listen' ? '<button class="btn" data-speak style="margin-bottom:12px">🔊 QAYTA TINGLASH</button>' : ''}
    ${id==='wortjagd' || id==='scramble' ? `<input class="date" id="solo-answer" placeholder="Javobingiz..." autocomplete="off"><button class="btn" data-text-submit style="margin-top:10px">TEKSHIRISH</button>` : q.options.map(o=>`<button class="opt" data-answer="${esc(o)}">${esc(o)}</button>`).join('')}
    <div id="solo-feedback" class="mute" style="text-align:center;margin-top:12px"></div></div></div>`;
    if (id === 'listen') speak(q.w[0]);
  }
  root.onclick = e => {
    if (e.target.closest('[data-solo-back]')) { soloGame=null; hub(); return; }
    if (e.target.closest('[data-speak]')) { speak(g.qs[g.index].w[0]); return; }
    if (e.target.closest('[data-chain-submit]')) { submitChain(); return; }
    if (e.target.closest('[data-text-submit]')) { const v=document.getElementById('solo-answer')?.value || ''; answerSolo(v); return; }
    const b=e.target.closest('[data-answer]'); if (b) answerSolo(b.dataset.answer);
  };
}
function answerSolo(value) {
  const g=soloGame; if (!g || g.answered || g.finished) return;
  const q=g.qs[g.index], typed=String(value).trim().toLocaleLowerCase('de-DE');
  const correct = g.id==='wortjagd' ? typed===q.answer.toLocaleLowerCase('de-DE') : g.id==='scramble' ? clean(typed)===clean(q.answer) : typed===q.answer.toLocaleLowerCase('de-DE');
  g.answered=true;
  const feedback=document.getElementById('solo-feedback');
  if (correct) { g.score+=10; addXp(10, 'quiz_correct'); hap('ok'); if(feedback) feedback.textContent='✅ To‘g‘ri! +10 XP'; }
  else { mistake(q.w); hap(); if(feedback) feedback.textContent=`❌ To‘g‘ri javob: ${q.answer}`; }
  const buttons=root.querySelectorAll('[data-answer], [data-text-submit]'); buttons.forEach(b=>b.disabled=true);
  setTimeout(()=>{ if(!soloGame || soloGame!==g) return; g.index++; g.answered=false; if(g.index>=g.qs.length) g.finished=true; drawSolo(); },900);
}
function submitChain() {
  const g=soloGame; if(!g || g.answered) return;
  const input=document.getElementById('chain-answer'), raw=(input?.value||'').trim(), word=clean(raw).replace(/[^a-zäöüß]/gi,'');
  if(!word) return toast('Avval so‘z yozing.');
  const entry=words().find(w=>clean(w[0])===word);
  if(!entry) return toast('Bu so‘z lug‘atda topilmadi.');
  if(g.used.includes(word)) return toast('Bu so‘zni oldin ishlatgansiz.');
  if(word[0]!==g.current.toLocaleLowerCase('de-DE')) return toast(`So‘z “${g.current.toUpperCase()}” harfi bilan boshlanishi kerak.`);
  g.used.push(word); g.score+=10; addXp(10, 'quiz_correct'); hap('ok');
  const last=[...word].pop(); g.current=last; if(g.used.length>=g.total) g.finished=true; drawSolo();
}
function soloResult() {
  const g=soloGame; if(!g) return hub();
  root.innerHTML=`<div class="pop"><div class="card" style="text-align:center"><div style="font-size:52px">🏆</div><h2>Zo‘r bajardingiz!</h2><div class="mute">${g.id==='chain' ? `${g.used.length} ta so‘z` : `${g.qs.length} ta savol`}</div><div style="font-size:34px;font-weight:900;color:var(--pri);margin:12px">+${g.score} XP</div><p class="mute">Natijangiz profilingizga saqlandi.</p></div><button class="btn" data-solo-again>YANA O‘YNASH</button><button class="btn" data-solo-back style="margin-top:10px;background:var(--line);color:var(--ink);box-shadow:none">O‘YINLAR MENYUSI</button></div>`;
  if(!g.completed){g.completed=true; bump('quiz'); S.games=(S.games||0)+1; if(g.score>=50)S.wins=(S.wins||0)+1; save();}\n  if(!g.celebrated){g.celebrated=true; if(g.score>=50) confetti();}
  root.onclick=e=>{if(e.target.closest('[data-solo-again]')){const id=g.id;soloGame=null;startSolo(id);} if(e.target.closest('[data-solo-back]')){soloGame=null;hub();}};
}

async function createRoom(solo) {
  net.setLocal(solo); duel.reset();
  const room = {game: 'duel', level: S.level, status: 'lobby', host: me.id, ...duel.init(), players: {[me.id]: me}};
  if (solo) room.players.bot = {id: 'bot', name: 'Brezel 🥨'};
  const code = await net.create(room); enter(code, solo);
}
async function joinRoom(code) { net.setLocal(false); if (!net.online) return toast('Do‘stlar rejimi sozlanmagan'); duel.reset(); await net.join(code, me); enter(code, false); }
function enter(code, local) {
  R = {code, local, room: null};
  R.un = net.watch(code, r => { R.room = r; if (!r) { leave(); toast('Xona yopildi'); } else view(); });
  clearInterval(tmr); tmr = setInterval(() => { if (R && R.room && R.room.status === 'play') duel.draw(root, R.room, ctx()); }, 200);
}
const ctx = () => ({me, code: R.code, local: R.local});
function leave() { if (!R) return; try { R.un(); } catch (e) {} if (!R.local && R.room && R.room.status === 'lobby') net.patch(R.code, {['players/' + me.id]: null}); R = null; clearInterval(tmr); hub(); }
function view() {
  const r = R.room; if (!r) return;
  if (r.status === 'play') { duel.draw(root, r, ctx()); root.onclick = root.onclick || null; return wireExit(); }
  const pl = Object.values(r.players || {}), host = r.host === me.id;
  root.innerHTML = `<div class="pop"><div class="card" style="text-align:center"><div class="mute">Xona kodi</div><div class="code">${esc(R.code)}</div>${R.local ? '' : '<button class="btn sm" data-a="share">📨 Do‘stlarni taklif qilish</button>'}</div>
  <div class="card"><b>O‘yinchilar (${pl.length})</b>${pl.map(p => `<div class="q"><div class="ic" style="background:var(--pri);color:#fff;font-weight:800">${esc(p.name[0] || '?')}</div><div class="grow" style="font-weight:800">${esc(p.name)}${p.id === r.host ? ' 👑' : ''}</div></div>`).join('')}</div>
  ${host ? '<button class="btn ok" data-a="start">⚔️ BOSHLASH</button>' : '<p class="mute" style="text-align:center">Boshlovchi o‘yinni boshlashini kuting…</p>'}
  <button class="btn" style="margin-top:12px;background:var(--line);color:var(--ink);box-shadow:none" data-a="leave">Chiqish</button></div>`;
  root.onclick = e => { const b = e.target.closest('[data-a]'); if (!b) return; hap(); const a = b.dataset.a;
    if (a === 'start') net.patch(R.code, {status: 'play', t0: Math.round(net.now() + 4000)});
    if (a === 'leave') leave();
    if (a === 'share') { const url = location.origin + location.pathname + '?room=' + R.code, text = `Men bilan So‘z duyelida o‘yna! Kod: ${R.code}`;
      if (tg && tg.openTelegramLink) tg.openTelegramLink('https://t.me/share/url?url=' + encodeURIComponent(url) + '&text=' + encodeURIComponent(text));
      else if (navigator.share) navigator.share({title: 'DeutschPower', text, url}).catch(() => {}); else { try { navigator.clipboard.writeText(text + ' ' + url); toast('Havola nusxalandi'); } catch (er) {} } } };
}
function wireExit() { root.addEventListener('click', e => { if (e.target.closest('[data-exit]')) { if (R) { try { R.un(); } catch (er) {} R = null; } clearInterval(tmr); hub(); } }); }
