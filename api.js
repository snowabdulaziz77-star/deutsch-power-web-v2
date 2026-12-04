// DeutschPower Cloudflare API — Telegram Mini App initData bilan autentifikatsiya.
const API = 'https://deutschpower-api.deutschpower.workers.dev';
function auth() {
  const data = window.Telegram?.WebApp?.initData || '';
  if (!data) throw new Error('Leaderboard uchun DeutschPower botini Telegram ichida oching.');
  return {Authorization: `tma ${data}`};
}
async function request(path, options = {}) {
  const headers = {...auth(), ...(options.headers || {})};
  const response = await fetch(API + path, {...options, headers});
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || `Server xatosi (${response.status})`);
  return data;
}
export function recordXp(kind, ref, level) {
  return request('/api/event', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({kind,ref,level})});
}
export function getLeaderboard() { return request('/api/leaderboard'); }
