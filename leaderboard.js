// Global XP leaderboard
import {getLeaderboard} from './api.js';
import {esc} from './ui.js';

export function render(el) {
  el.innerHTML = `<div class="pop"><div class="top"><h1 class="grow" style="font-size:24px">🏆 Reyting</h1><span class="pill">Top 50</span></div>
    <p class="mute" style="margin-bottom:12px">DeutschPower foydalanuvchilari orasida XP bo‘yicha reyting.</p>
    <div id="leaderboard-data" class="card" style="text-align:center">⏳ Reyting yuklanmoqda...</div>
    <button class="btn" data-refresh style="margin-top:10px">↻ YANGILASH</button>
    <p class="mute" style="margin-top:12px">Reyting Telegram hisobingiz va serverda tasdiqlangan XP asosida tuziladi.</p></div>`;
  const load = async () => {
    const panel = el.querySelector('#leaderboard-data');
    if (!panel) return;
    panel.innerHTML = '⏳ Reyting yuklanmoqda...';
    try {
      const data = await getLeaderboard();
      if (!el.querySelector('#leaderboard-data')) return;
      const rows = (data.items || []).map(p => `<div class="row" style="padding:10px 0;border-bottom:1px solid var(--line)">
        <b style="width:34px">${p.rank===1?'🥇':p.rank===2?'🥈':p.rank===3?'🥉':'#'+p.rank}</b>
        <div class="grow" style="text-align:left"><b>${esc(p.name || 'O‘yinchi')}</b><div class="mute">${esc(p.level || 'A1')} · 🔥 ${Number(p.streak)||0} kun</div></div>
        <b>${Number(p.xp)||0} XP</b></div>`).join('');
      const mine = data.me || {};
      panel.innerHTML = `${rows || '<p class="mute">Hozircha reytingda foydalanuvchi yo‘q. Birinchi bo‘lib XP to‘plang!</p>'}
        <div style="margin-top:14px;padding:12px;border-radius:14px;background:var(--line);text-align:left">
          <b>📍 Sizning o‘rningiz: #${Number(mine.rank)||'—'}</b><div class="mute">${esc(mine.name || 'Siz')} · ${Number(mine.xp)||0} XP</div></div>`;
    } catch (err) {
      if (!el.querySelector('#leaderboard-data')) return;
      panel.innerHTML = `<div style="font-size:28px">⚠️</div><b>Reytingni yuklab bo‘lmadi</b><p class="mute" style="margin-top:6px">${esc(err.message || 'Server bilan aloqa yo‘q.')}</p>`;
    }
  };
  el.onclick = e => { if (e.target.closest('[data-refresh]')) load(); };
  load();
}
