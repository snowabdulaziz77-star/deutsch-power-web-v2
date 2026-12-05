import {S, today, dxp, due, rank, week, words, save, QUESTS} from './store.js';
import {esc, mascot, speak, hap} from './ui.js';

const ROUTE = [
  {id:'words', title:'5 ta yangi so‘z', detail:'Lug‘atni boyit', icon:'📚', tab:'vocab', target:5},
  {id:'quiz', title:'1 ta bilim sinovi', detail:'Bilimingni tekshir', icon:'🧠', tab:'practice', target:1},
  {id:'rev', title:'3 ta so‘zni takrorla', detail:'Esdan chiqarmaslik uchun', icon:'🔁', tab:'learn', target:3}
];

export function render(el) {
  const d = dxp(), goal = Math.max(1, Number(S.goal) || 50), p = Math.min(d / goal, 1), w = words();
  const dw = w.length ? w[+today().replace(/-/g, '') % w.length] : ['Guten Tag','Xayrli kun','Guten Tag!'];
  const wk = week(), max = Math.max(goal, ...wk.map(x => x.xp));
  const left = S.exam ? Math.ceil((Date.parse(S.exam) - Date.parse(today())) / 864e5) : null;
  const mood = p >= 1 ? 'cheer' : d === 0 ? 'sleep' : 'happy';
  const msg = p >= 1 ? 'Bugungi maqsad bajarildi! 🎉' : d === 0 ? 'Bugun yangi bilimlar uchun ajoyib kun!' : `Yana ${Math.max(0, goal - d)} XP qoldi. Davom etamiz!`;
  const name = (window.Telegram?.WebApp?.initDataUnsafe?.user?.first_name) || 'Do‘st';
  const dark = document.documentElement.dataset.theme === 'dark' || (!document.documentElement.dataset.theme && matchMedia('(prefers-color-scheme: dark)').matches);
  const routeDone = ROUTE.filter(x => (S.quest?.p?.[x.id] || 0) >= x.target).length;
  const routePct = Math.round(routeDone / ROUTE.length * 100);
  const next = ROUTE.find(x => (S.quest?.p?.[x.id] || 0) < x.target) || ROUTE[0];
  const streak = Number(S.streak) || 0;

  el.innerHTML = `<div class="pop home-page">
  <div class="top home-top"><div class="grow"><div class="mute">Xush kelibsiz 👋</div><h1 style="font-size:23px">${esc(name)}</h1><div class="mute">${esc(S.level || 'A1')} · ${esc(rank(S.xp))}</div></div>
    <div class="pill" title="Kunlik seriya">🔥 ${streak}</div><div class="pill" title="Jami XP">⭐ ${S.xp}</div>
    <button class="icon" data-a="theme" aria-label="Rejim">${dark ? '☀️' : '🌙'}</button></div>

  <div class="hello home-hello">${mascot(mood, 88, S.outfit)}<div class="bubble">${msg}</div></div>

  <section class="card hero home-hero">
    <div class="home-hero-kicker">BUGUNGI O‘QUV REJANG</div>
    <div class="row home-hero-row"><div class="grow"><h2 style="margin:4px 0 6px">Har kuni oz-ozdan — katta natija!</h2><p class="mute">3 ta kichik vazifa bilan nemis tilingni rivojlantir.</p></div><div class="home-hero-icon">🎯</div></div>
    <div class="home-progress"><div class="row"><b>${routeDone}/3 vazifa</b><b>${routePct}%</b></div><div class="bar"><i style="width:${routePct}%"></i></div></div>
    <button class="btn" data-a="go" data-t="${next.tab}">${routeDone === 3 ? 'YANA MASHQ QILISH' : 'DAVOM ETISH'} →</button>
  </section>

  <div class="home-stats">
    <div class="card home-stat"><span>⭐</span><b>${S.xp}</b><small>Jami XP</small></div>
    <div class="card home-stat"><span>🔥</span><b>${streak}</b><small>Kunlik seriya</small></div>
    <div class="card home-stat"><span>🔁</span><b>${due()}</b><small>Takrorlash</small></div>
  </div>

  <div class="row home-section-head"><h2>Bugungi o‘quv yo‘li</h2><span class="mute">${routeDone}/3</span></div>
  <div class="card home-route">
    ${ROUTE.map((x,i) => { const v = Math.min(x.target, S.quest?.p?.[x.id] || 0), done = v >= x.target; return `<button class="home-route-item" data-a="go" data-t="${x.tab}">
      <span class="home-route-icon ${done ? 'complete' : ''}">${done ? '✓' : x.icon}</span>
      <span class="grow home-route-copy"><b>${x.title}</b><small>${done ? 'Bajarildi — ajoyib!' : x.detail}</small><span class="home-mini-bar"><i style="width:${v/x.target*100}%"></i></span></span>
      <span class="home-route-count">${v}/${x.target}</span><span class="home-route-arrow">›</span>
    </button>`; }).join('')}
  </div>

  <h2>Tezkor kirish</h2>
  <div class="home-shortcuts">
    <button class="card home-shortcut" data-a="go" data-t="learn"><span>🗺️</span><b>Dars yo‘li</b><small>Yangi mavzular</small></button>
    <button class="card home-shortcut" data-a="go" data-t="practice"><span>📝</span><b>Mashqlar</b><small>Bilimingni sinab ko‘r</small></button>
    <button class="card home-shortcut" data-a="go" data-t="game"><span>🎮</span><b>O‘yinlar</b><small>O‘ynab o‘rgan</small></button>
    <button class="card home-shortcut" data-a="go" data-t="vocab"><span>🔤</span><b>Lug‘at</b><small>So‘zlarni yodla</small></button>
  </div>

  <div class="row home-section-head"><h2>Kun so‘zi</h2><span class="mute">Wort des Tages</span></div>
  <div class="card row home-word"><div class="grow"><div class="home-word-de">${esc(dw[0])}</div><div class="home-word-uz">${esc(dw[1])}</div><div class="mute"><i>${esc(dw[2] || '')}</i></div></div><button class="icon" data-a="say" data-w="${esc(dw[0])}" aria-label="Talaffuz">🔊</button></div>

  <div class="row home-section-head"><h2>Haftalik faollik</h2><span class="mute">🔥 ${streak} kun</span></div>
  <div class="card"><div class="week">${wk.map(x => `<div class="day ${x.xp > 0 ? 'on' : ''} ${x.today ? 'today' : ''}"><i>${x.xp > 0 ? '✓' : ''}</i>${x.l}</div>`).join('')}</div>
    <div class="chart home-chart">${wk.map(x => `<div><b style="height:${x.xp / max * 100}%"></b>${x.xp}</div>`).join('')}</div></div>

  <div class="card home-goal"><div class="row"><b class="grow">Kunlik XP maqsadi</b><b>${Math.min(d, goal)} / ${goal}</b></div><div class="bar acc" style="margin:10px 0"><i style="width:${p * 100}%"></i></div>
    <div class="row">${[20,50,100].map(g => `<button class="chip ${g === goal ? 'on' : ''}" data-a="goal" data-g="${g}">${g} XP</button>`).join('')}</div></div>

  <div class="card home-exam"><div class="row"><div class="home-exam-icon">🎓</div><div class="grow"><b>Imtihon rejang</b><div class="mute">${left === null ? 'Imtihon sanasini belgilab qo‘y' : left > 0 ? `${left} kun qoldi` : left === 0 ? 'Bugun imtihon! Omad!' : 'Imtihon sanasi o‘tgan'}</div></div></div>
    ${left === null ? '<input class="date" type="date" data-a="exam" aria-label="Imtihon sanasi" style="margin-top:12px">' : ''}</div>
  </div>`;

  el.onclick = e => { const b = e.target.closest('[data-a]'); if (!b) return; hap(); const a = b.dataset.a;
    if (a === 'go') dispatchEvent(new CustomEvent('go', {detail: b.dataset.t}));
    if (a === 'say') speak(b.dataset.w);
    if (a === 'goal') { S.goal = +b.dataset.g; save(); render(el); }
    if (a === 'theme') { document.documentElement.dataset.theme = dark ? 'light' : 'dark'; S.theme = document.documentElement.dataset.theme; save(); render(el); }
  };
  el.onchange = e => { if (e.target.dataset.a === 'exam' && e.target.value) { S.exam = e.target.value; save(); render(el); } };
}
