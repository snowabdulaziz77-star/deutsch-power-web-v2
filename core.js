// DeutschPower shared backend rules. Used by Cloudflare Workers and Node tests.
const encoder = new TextEncoder();
const toHex = buffer => [...new Uint8Array(buffer)].map(value => value.toString(16).padStart(2, '0')).join('');

async function hmac(key, message) {
  const imported = await crypto.subtle.importKey(
    'raw',
    typeof key === 'string' ? encoder.encode(key) : key,
    {name: 'HMAC', hash: 'SHA-256'},
    false,
    ['sign']
  );
  return crypto.subtle.sign('HMAC', imported, encoder.encode(message));
}

function safeEqual(left, right) {
  if (left.length !== right.length) return false;
  let difference = 0;
  for (let i = 0; i < left.length; i++) difference |= left.charCodeAt(i) ^ right.charCodeAt(i);
  return difference === 0;
}

/**
 * Verify Telegram Mini App initData using Telegram's documented HMAC scheme.
 * The default one-hour lifetime limits replay of old launch data.
 */
export async function verifyInitData(initData, botToken, {
  maxAgeSec = 3600,
  nowSec = Math.floor(Date.now() / 1000)
} = {}) {
  if (typeof initData !== 'string' || initData.length === 0 || initData.length > 8192) {
    throw new Error('bad_init_data');
  }
  if (typeof botToken !== 'string' || botToken.length < 20) throw new Error('missing_bot_token');
  const params = new URLSearchParams(initData);
  const entries = [...params.entries()];
  if (entries.length !== new Set(entries.map(([key]) => key)).size) throw new Error('duplicate_parameter');

  const suppliedHash = params.get('hash') || '';
  if (!/^[a-f0-9]{64}$/i.test(suppliedHash)) throw new Error('no_hash');
  params.delete('hash');

  const dataCheckString = [...params.entries()]
    .sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0)
    .map(([key, value]) => `${key}=${value}`)
    .join('\n');

  const secret = await hmac('WebAppData', botToken);
  const expectedHash = toHex(await hmac(new Uint8Array(secret), dataCheckString));
  if (!safeEqual(expectedHash.toLowerCase(), suppliedHash.toLowerCase())) throw new Error('bad_hash');

  const authDate = Number(params.get('auth_date'));
  if (!Number.isSafeInteger(authDate)) throw new Error('bad_auth_date');
  const age = nowSec - authDate;
  if (age < -60 || age > maxAgeSec) throw new Error('expired');

  let user;
  try { user = JSON.parse(params.get('user') || 'null'); } catch { throw new Error('bad_user'); }
  if (!user || !Number.isSafeInteger(user.id) || user.id <= 0) throw new Error('no_user');
  return user;
}

// DeutschPower daily boundaries use Uzbekistan time (UTC+5), independent of server region.
export const tashkentDay = timestamp =>
  new Date(timestamp + 5 * 60 * 60 * 1000).toISOString().slice(0, 10);

const daysBetween = (from, to) => Math.round((Date.parse(to) - Date.parse(from)) / 86400000);

export function nextStreak(user, today) {
  if (user.last_day === today) {
    return {streak: user.streak, best: user.best, freeze: user.freeze, last_day: today, first: false};
  }

  let streak = user.streak;
  let freeze = user.freeze;
  const gap = user.last_day ? daysBetween(user.last_day, today) : null;

  if (gap === 1) streak += 1;
  else if (gap === 2 && freeze > 0) {
    freeze -= 1;
    streak += 1;
  } else streak = 1;

  if (streak > 1 && streak % 7 === 0) freeze += 1;
  return {
    streak,
    best: Math.max(user.best, streak),
    freeze,
    last_day: today,
    first: true
  };
}

export const RULES = Object.freeze({
  learn_word:   Object.freeze({xp: 3, dailyCap: 150}),
  review_word:  Object.freeze({xp: 5, dailyCap: 150}),
  quiz_correct: Object.freeze({xp: 10, dailyCap: 200}),
  game_finish:  Object.freeze({xp: 15, dailyCap: 90}),
  lesson_step:  Object.freeze({xp: 20, dailyCap: 200}),
  quest_bonus:  Object.freeze({xp: 10, dailyCap: 50})
});

export const grant = (rule, spentToday) =>
  Math.max(0, Math.min(rule.xp, rule.dailyCap - Math.max(0, spentToday)));
