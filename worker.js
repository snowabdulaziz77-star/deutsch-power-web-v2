// DeutschPower API (Cloudflare Worker + D1). Mijoz XP'ni o'zi belgilay olmaydi: faqat voqea yuboradi, server hisoblaydi.
import {verifyInitData, tashkentDay, nextStreak, RULES, grant} from './core.js';

const ORIGIN = 'https://snowabdulaziz77-star.github.io';   // faqat shu sayt brauzerdan murojaat qila oladi
const CORS = {'Access-Control-Allow-Origin': ORIGIN, 'Access-Control-Allow-Headers': 'Authorization, Content-Type, X-Bot-Key, X-Tg-Id, X-Tg-Name', 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Max-Age': '86400', 'Vary': 'Origin'};
class HttpError extends Error { constructor(status, msg) { super(msg); this.status = status; } }
const json = (obj, status = 200) => new Response(JSON.stringify(obj), {status, headers: {'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', ...CORS}});

async function identify(req, env) {
  const bk = req.headers.get('X-Bot-Key');                       // bot (serverdan) umumiy sir bilan kiradi
  if (bk && env.BOT_KEY && bk === env.BOT_KEY) { const id = Number(req.headers.get('X-Tg-Id')); if (Number.isInteger(id) && id > 0) return {id, name: req.headers.get('X-Tg-Name') || ''}; }
  const auth = req.headers.get('Authorization') || '';           // Mini App: "tma <initData>"
  if (!auth.startsWith('tma ')) throw new HttpError(401, 'no_auth');
  try { const u = await verifyInitData(auth.slice(4), env.BOT_TOKEN); return {id: u.id, name: u.first_name || ''}; }
  catch (e) { throw new HttpError(401, e.message); }
}
async function getUser(env, who) {
  const name = String(who.name || '').replace(/[\u0000-\u001f\u007f]/g, '').slice(0, 80);
  await env.DB.prepare("INSERT INTO users (tg_id, name) VALUES (?, ?) ON CONFLICT(tg_id) DO UPDATE SET name = CASE WHEN excluded.name <> '' THEN excluded.name ELSE users.name END").bind(who.id, name).run();
  return env.DB.prepare('SELECT * FROM users WHERE tg_id = ?').bind(who.id).first();
}
async function me(env, who) {
  const user = await getUser(env, who), today = tashkentDay(Date.now()), from = tashkentDay(Date.now() - 29 * 864e5);
  const {results} = await env.DB.prepare('SELECT day, xp FROM daily_activity WHERE tg_id = ? AND day >= ? ORDER BY day').bind(who.id, from).all();
  return {user, today, activity: results};
}
async function leaderboard(env, who) {
  const user = await getUser(env, who);
  const {results} = await env.DB.prepare(
    'SELECT name, level, xp, streak FROM users WHERE xp > 0 ORDER BY xp DESC, tg_id ASC LIMIT 50'
  ).all();
  const rank = await env.DB.prepare(
    'SELECT COUNT(*) + 1 AS position FROM users WHERE xp > ? OR (xp = ? AND tg_id < ?)'
  ).bind(user.xp, user.xp, who.id).first();
  return {
    items: results.map((u, i) => ({...u, rank: i + 1})),
    me: {name: user.name, level: user.level, xp: user.xp, streak: user.streak, rank: rank.position},
    updatedAt: new Date().toISOString()
  };
}

async function addEvent(env, who, body) {
  const rule = RULES[body && body.kind]; if (!rule) throw new HttpError(400, 'bad_kind');
  const ref = String((body && body.ref) || ''); if (!ref || ref.length > 80) throw new HttpError(400, 'bad_ref');
  const today = tashkentDay(Date.now()), user = await getUser(env, who);
  const levels = ['A1','A2','B1','B2','C1','C2'];
  if (levels.includes(body.level) && body.level !== user.level) {
    await env.DB.prepare('UPDATE users SET level = ? WHERE tg_id = ?').bind(body.level, who.id).run();
    user.level = body.level;
  }
  const spent = (await env.DB.prepare('SELECT COALESCE(SUM(xp), 0) AS s FROM xp_events WHERE tg_id = ? AND day = ? AND kind = ?').bind(who.id, today, body.kind).first()).s;
  const xp = grant(rule, spent);
  if (xp <= 0) return {gained: 0, reason: 'cap', user};
  const st = nextStreak(user, today);
  // Bitta tranzaksiya: voqea takror bo'lsa (changes()=0) keyingi ikki yozuv bajarilmaydi.
  const r = await env.DB.batch([
    env.DB.prepare('INSERT OR IGNORE INTO xp_events (tg_id, kind, ref, day, xp) VALUES (?, ?, ?, ?, ?)').bind(who.id, body.kind, ref, today, xp),
    env.DB.prepare('UPDATE users SET xp = xp + ?, streak = ?, best = ?, freeze = ?, last_day = ? WHERE tg_id = ? AND changes() > 0').bind(xp, st.streak, st.best, st.freeze, st.last_day, who.id),
    env.DB.prepare('INSERT INTO daily_activity (tg_id, day, xp) SELECT ?, ?, ? WHERE changes() > 0 ON CONFLICT (tg_id, day) DO UPDATE SET xp = xp + excluded.xp').bind(who.id, today, xp),
  ]);
  const applied = r[0].meta.changes > 0;
  return {gained: applied ? xp : 0, reason: applied ? 'ok' : 'duplicate', day: today, user: await getUser(env, who)};
}

export default {
  async fetch(req, env) {
    if (req.method === 'OPTIONS') return new Response(null, {status: 204, headers: CORS});
    try {
      const path = new URL(req.url).pathname;
      if (path === '/health' && req.method === 'GET') {
        await env.DB.prepare('SELECT 1 AS ok').first();
        return json({ok: true, service: 'DeutschPower API', timestamp: new Date().toISOString()});
      }
      const who = await identify(req, env);
      if (path === '/api/leaderboard' && req.method === 'GET') return json(await leaderboard(env, who));
      if (path === '/api/me' && req.method === 'GET') return json(await me(env, who));
      if (path === '/api/event' && req.method === 'POST') return json(await addEvent(env, who, await req.json().catch(() => null)));
      return json({error: 'not_found'}, 404);
    } catch (e) {
      if (e.status) return json({error: e.message}, e.status);
      console.error(e); return json({error: 'server_error'}, 500);
    }
  }
};
