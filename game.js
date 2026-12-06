// O'yin 1: So'z duyeli. Hamma o'yinchi bir xil savollarni (seed bo'yicha) bir vaqtda (server vaqti) ko'radi.
import {S, save, addXp, bump, mistake} from './store.js?v=2';
import {V} from './data.js?v=3';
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
const shuffle = a => { const x = a.slice(); for (let i=x.length-1;i>0;i--) { const j = Math.floor(Math.random()*(i+1)); [x[i],x[j]]=[x[j],x[i]]; } return x; };
const words = () => { const a = V[S.level] || V.A1 || []; return a.filter(w => Array.isArray(w) && w[0] && w[1]); };
const clean = s => String(s || '').toLocaleLowerCase('de-DE').replace(/^(der|die|das)\s+/i,'').trim();
const article = s => ((/^(der|die|das)\s+/i.exec(s || '') || [,''])[1]).toLowerCase();

const pick = (a, n=4) => shuffle(a).slice(0,n);

export function render(el) { root = el; if (urlRoom) { const c = urlRoom; urlRoom = null; return joinRoom(c); } if (soloGame) return drawSolo(); R ? view() : hub(); }

function hub() {
  clearInterval(tmr); root.onclick = null;
  root.innerHTML = `<div class="game-page">
    <section class="game-hero">
      <div class="game-hero-orbit"></div><div class="game-kicker">DEUTSCHPOWER ARCADE</div>
      <div class="game-hero-title"><div><h1>O‘yin markazi</h1><p>O‘yna, o‘rgan va do‘stlaring bilan bellash!</p></div><div class="game-mascot">🥨</div></div>
      <div class="game-hero-stats"><span>🎓 ${esc(S.level)}</span><span>🎮 6 mini-o‘yin</span><span>⚡ XP yig‘</span></div>
    </section>
    <section class="game-section">
      <div class="game-section-head"><div><span class="game-kicker">MULTIPLAYER</span><h2>Do‘stlar bilan o‘yna</h2></div><span class="game-live-pill ${net.online?'is-live':''}"><i></i>${net.online?'ONLINE':'SOZLASH KERAK'}</span></div>
      <div class="game-online-card">
        <div class="game-online-icon">⚔️</div><div class="game-online-copy"><b>So‘z dueli</b><p>1–8 o‘yinchi · Bir xil savollar · Jonli reyting</p></div>
        ${net.online ? '<div class="game-online-check">● Tayyor</div>' : ''}
        <button class="btn game-create-btn" data-a="create" ${net.online?'':'disabled'}>➕ XONA YARATISH</button>
        <div class="game-join-row"><input class="date" id="rc" maxlength="6" placeholder="6 HARFLI XONA KODI" aria-label="Xona kodi" ${net.online?'':'disabled'}><button class="btn game-join-btn" data-a="join" ${net.online?'':'disabled'}>KIRISH</button></div>
        ${net.online ? '<p class="game-hint">Xona yarating va havolani do‘stingizga yuboring. U kirgach, o‘yinni boshlang.</p>' : '<div class="game-config-note"><b>🌐 Do‘stlar rejimi hali ulanmagan</b><p>Firebase loyihasi sozlamalari `firebase-config.js` faylida bo‘sh. Ulangandan keyin xona yaratish, kod orqali qo‘shilish va jonli o‘yin ishlaydi.</p></div>'}
      </div>
      <button class="game-bot-card" data-a="solo-duel"><span class="game-bot-avatar">🥨</span><span><b>Brezel bilan mashq</b><small>Internet talab qilmaydi · 10 savolli duel</small></span><span class="game-arrow">›</span></button>
    </section>
    <section class="game-section">
      <div class="game-section-head"><div><span class="game-kicker">SOLO ARCADE</span><h2>Mini-o‘yinlar</h2></div><span class="game-count">06 MODE</span></div>
      <div class="game-mode-grid">${SOLO.map((s,i) => `<button class="game-mode-card game-mode-${i+1}" data-solo="${s[0]}"><span class="game-mode-icon">${s[1]}</span><b>${s[2]}</b><small>${s[3]}</small><span class="game-mode-arrow">↗</span></button>`).join('')}</div>
    </section>
    <div class="game-footer-note">Har bir mashq — yangi so‘zlar, yangi tajriba va XP! ✨</div>
  </div>`;
  root.onclick = async e => {
    const solo = e.target.closest('[data-solo]');
    if (solo) { hap(); startSolo(solo.dataset.solo); return; }
    const b = e.target.closest('[data-a]'); if (!b || b.disabled) return; hap();
    try {
      if (b.dataset.a === 'create') await createRoom(false);
      else if (b.dataset.a === 'solo-duel') await createRoom(true);
      else { const c = document.getElementById('rc').value.trim().toUpperCase(); if (c.length === 6) await joinRoom(c); else toast('6 harfli kodni yozing'); }
    } catch (er) { toast(er.message || 'Xatolik yuz berdi'); }
  };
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
  if(!g.completed){g.completed=true; bump('quiz'); S.games=(S.games||0)+1; if(g.score>=50)S.wins=(S.wins||0)+1; save();}
  if(!g.celebrated){g.celebrated=true; if(g.score>=50) confetti();}
  root.onclick=e=>{if(e.target.closest('[data-solo-again]')){const id=g.id;soloGame=null;startSolo(id);} if(e.target.closest('[data-solo-back]')){soloGame=null;hub();}};
}

async function createRoom(solo) {
  if (!solo && !net.online) throw new Error('Do‘stlar rejimi uchun Firebase sozlamasini ulash kerak.');
  net.setLocal(solo); duel.reset();
  if (!solo) me.id = await net.identity();
  const room = {game: 'duel', level: S.level, status: 'lobby', host: me.id, ...duel.init(), players: {[me.id]: me}};
  if (solo) room.players.bot = {id: 'bot', name: 'Brezel 🥨'};
  const code = await net.create(room); enter(code, solo);
}
async function joinRoom(code) { if (!net.online) throw new Error('Do‘stlar rejimi hali sozlanmagan.'); net.setLocal(false); duel.reset(); me.id = await net.identity(); await net.join(code, me); enter(code, false); }
function enter(code, local) {
  R = {code, local, room: null};
  R.un = net.watch(code, r => { R.room = r; if (!r) { leave(); toast('Xona yopildi'); } else view(); });
  clearInterval(tmr); tmr = setInterval(() => { if (R && R.room && R.room.status === 'play') duel.draw(root, R.room, ctx()); }, 200);
}
const ctx = () => ({me, code: R.code, local: R.local});
function leave() { if (!R) return; const old=R; try { old.un(); } catch (e) {} if (!old.local && old.room && old.room.status === 'lobby') { const players=Object.values(old.room.players||{}).filter(p=>p.id!==me.id); const patch={['players/'+me.id]:null}; if(old.room.host===me.id && players.length) patch.host=players[0].id; net.patch(old.code,patch).catch(()=>{}); } R = null; clearInterval(tmr); hub(); }
function view() {
  const r = R && R.room; if (!r) return;
  if (r.status === 'play') { duel.draw(root, r, ctx()); return wireExit(); }
  const pl = Object.values(r.players || {}), host = r.host === me.id, full = pl.length >= 8;
  root.innerHTML = `<div class="game-page game-lobby">
    <section class="game-lobby-hero"><button class="game-back" data-a="leave">← Chiqish</button><div class="game-lobby-kicker">DO‘STLAR XONASI</div><h1>Jamoa yig‘ilmoqda</h1><p>Do‘stlaringiz qo‘shilishini kuting va duelni boshlang.</p>
      <div class="game-room-code-label">XONA KODI</div><div class="game-room-code">${esc(R.code)}</div>
      ${R.local ? '<span class="game-local-label">🤖 Bot bilan mahalliy o‘yin</span>' : '<button class="game-share-btn" data-a="share">📨 TAKLIF HAVOLASINI YUBORISH</button>'}
    </section>
    <section class="game-players-panel"><div class="game-section-head"><div><span class="game-kicker">LOBBY</span><h2>O‘yinchilar</h2></div><span class="game-count">${pl.length}/8</span></div>
      <div class="game-player-list">${pl.map((p,i) => `<div class="game-player"><div class="game-player-avatar">${esc((p.name||'?').slice(0,1).toUpperCase())}</div><div class="game-player-name"><b>${esc(p.name)}</b><small>${p.id===r.host?'Xona boshlovchisi':'Tayyor'}</small></div>${p.id===r.host?'<span class="game-crown">👑</span>':'<span class="game-ready">●</span>'}</div>`).join('')}</div>
      <p class="game-hint">${host ? (pl.length<2 && !R.local ? 'Kamida bitta do‘stingiz qo‘shilishini kuting.' : full ? 'Xona to‘ldi. O‘yinni boshlashingiz mumkin!' : 'Hamma tayyor bo‘lsa, boshlash tugmasini bosing.') : 'Xona boshlovchisi o‘yinni boshlashini kuting…'}</p>
    </section>
    ${host ? `<button class="btn game-start-btn" data-a="start" ${pl.length<2?'disabled':''}>⚔️ DUELNI BOSHLASH</button>` : '<div class="game-waiting"><span class="game-pulse"></span> Boshlovchini kutyapmiz…</div>'}
    <button class="game-leave-btn" data-a="leave">XONADAN CHIQISH</button>
  </div>`;
  root.onclick = e => { const b = e.target.closest('[data-a]'); if (!b) return; hap(); const a = b.dataset.a;
    if (a === 'start') { if (pl.length < 2) return toast('Do‘stingiz qo‘shilishini kuting.'); net.patch(R.code, {status: 'play', t0: Math.round(net.now() + 4000)}); }
    if (a === 'leave') leave();
    if (a === 'share') { const url = location.origin + location.pathname + '?room=' + R.code, text = `Men bilan DeutschPower’da So‘z duelini o‘yna! Xona kodi: ${R.code}`;
      if (tg && tg.openTelegramLink) tg.openTelegramLink('https://t.me/share/url?url=' + encodeURIComponent(url) + '&text=' + encodeURIComponent(text));
      else if (navigator.share) navigator.share({title: 'DeutschPower — So‘z dueli', text, url}).catch(() => {});
      else if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(()=>toast('Taklif havolasi nusxalandi')).catch(()=>toast('Havolani qo‘lda nusxalang'));
      else toast(url);
    }
  };
}

function wireExit() { if (root.dataset.exitWired) return; root.dataset.exitWired = '1'; root.addEventListener('click', e => { if (e.target.closest('[data-exit]')) { if (R) { try { R.un(); } catch (er) {} R = null; } clearInterval(tmr); hub(); } }); }
