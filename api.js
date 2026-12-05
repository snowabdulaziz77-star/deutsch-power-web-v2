// DeutschPower API client. Telegram initData is never stored or logged.
const API = 'https://deutschpower-api.deutschpower.workers.dev';

function auth() {
  const initData = window.Telegram?.WebApp?.initData || '';
  if (!initData) throw new Error('Server sinxronizatsiyasi uchun ilovani Telegram ichida oching.');
  return {Authorization: `tma ${initData}`};
}

async function request(path, options = {}) {
  const headers = {...auth(), ...(options.headers || {})};
  const response = await fetch(API + path, {
    ...options,
    headers,
    cache: 'no-store',
    credentials: 'omit'
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || `Server xatosi (${response.status})`);
  return data;
}

export function recordXp(kind, ref, level) {
  return request('/api/event', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({kind, ref, level})
  });
}

export function getMe() { return request('/api/me'); }
export function getLeaderboard() { return request('/api/leaderboard'); }
