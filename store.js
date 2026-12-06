// Holat va saqlash. XP mahalliy profilga yoziladi, Telegram ichida serverga ham yuboriladi.
import {V} from './data.js?v=3';
import {recordXp, getMe} from './api.js';
const KEY = 'dp6';
const DEF = {xp:0, streak:0, best:0, last:'', freeze:1, level:'A1', goal:50, hist:{}, known:{}, mist:{}, quest:{day:'', p:{}, got:{}}, pending:[], exam:'', theme:''};
const dstr = (ago = 0) => { const parts = new Intl.DateTimeFormat('en-CA', {timeZone:'Asia/Tashkent',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date(Date.now() - ago * 864e5)); const p = Object.fromEntries(parts.map(x => [x.type,x.value])); return `${p.year}-${p.month}-${p.day}`; };
export const dateAt = (ago = 0) => dstr(ago);
export const today = () => dateAt(0);
export const QUESTS = [
  {id:'words', ic:'📚', t:'5 ta so‘z o‘rgan', n:5},
  {id:'quiz', ic:'🎮', t:'1 ta quiz yech', n:1},
  {id:'rev', ic:'🔁', t:'3 ta so‘z takrorla', n:3},
];
export const RANKS = [[0,'🌱 Anfänger'],[100,'🔍 Entdecker'],[500,'⚡ Profi'],[1500,'👑 Meister']];
export const rank = x => RANKS.filter(r => x >= r[0]).pop()[1];
let S;
try {
  const current = localStorage.getItem(KEY);
  const legacy = current === null ? localStorage.getItem('dp5') : null;
  S = Object.assign({}, DEF, JSON.parse(current ?? legacy ?? '{}'));
  // Keep existing dp5 progress and create dp6 only when no newer state exists.
  if (current === null && legacy !== null) localStorage.setItem(KEY, JSON.stringify(S));
} catch (e) {
  S = Object.assign({}, DEF);
}
export {S};
if (!Array.isArray(S.pending)) S.pending = [];
if (!S.hist || typeof S.hist !== 'object') S.hist = {};
export const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
export const words = () => V[S.level] || V.A1;
export const dxp = () => S.hist[today()] || 0;
export const due = () => Object.values(S.mist).filter(m => m.due <= today()).length;
(function rollover() {
  const t = today();
  if (S.last && S.last !== t) {
    const gap = Math.round((Date.parse(t) - Date.parse(S.last)) / 864e5);
    if (gap === 2 && S.freeze > 0) { S.freeze--; S.last = dstr(1); }
    else if (gap > 1) { S.best = Math.max(S.best || 0, S.streak); S.streak = 0; }
  }
  if (S.quest.day !== t) S.quest = {day:t,p:{},got:{}};
  save();
})();
// Turn on only after the existing SQLite XP has been migrated into D1 and Worker is deployed.
const SERVER_SYNC_ENABLED = false;
let syncPromise = null;
function applyServerUser(user) {
  if (!user) return;
  S.xp = Math.max(0, Number(user.xp) || 0);
  S.streak = Math.max(0, Number(user.streak) || 0);
  S.best = Math.max(0, Number(user.best) || 0);
  S.freeze = Math.max(0, Number(user.freeze) || 0);
  S.last = user.last_day || '';
  if (['A1','A2','B1','B2','C1','C2'].includes(user.level)) S.level = user.level;
}
function applyServerSnapshot(snapshot) {
  applyServerUser(snapshot.user);
  for (const item of snapshot.activity || []) {
    if (item.day) S.hist[item.day] = Math.max(0, Number(item.xp) || 0);
  }
  save();
}

// Server D1 is authoritative when Telegram authentication is available.
// Pending events survive offline periods and are replayed with the same idempotency ref.
export function syncServer() {
  if (syncPromise) return syncPromise;
  syncPromise = (async () => {
    try {
      applyServerSnapshot(await getMe());
      while (true) {
        while (S.pending.length) {
          const event = S.pending[0];
          let result;
          try { result = await recordXp(event.kind, event.ref, event.level); }
          catch { return; }
          S.pending.shift();
          applyServerUser(result.user);
          if (result.reason === 'ok' && result.day) {
            S.hist[result.day] = (S.hist[result.day] || 0) + (Number(result.gained) || 0);
          }
          save();
        }
        applyServerSnapshot(await getMe());
        if (!S.pending.length) break;
      }
    } catch {
      // Offline/browser preview: local progress remains available; pending events retry next time.
    }
  })().finally(() => { syncPromise = null; });
  return syncPromise;
}

export function addXp(n, kind = 'quiz_correct') {
  n = Math.max(0, Math.floor(Number(n) || 0));
  if (!n) return {first:false, goalHit:false};
  const t = today(), before = dxp();
  S.xp += n;
  S.hist[t] = before + n;
  let first = false;
  if (S.last !== t) {
    S.last = t;
    S.streak++;
    S.best = Math.max(S.best || 0, S.streak);
    first = true;
    if (S.streak % 7 === 0) S.freeze++;
  }
  if (SERVER_SYNC_ENABLED) {
    const ref = `${kind}:${Date.now()}:${Math.random().toString(36).slice(2,12)}`;
    S.pending.push({kind, ref, level:S.level, day:t, optimistic:n});
    syncServer();
  }
  save();
  return {first, goalHit:before < S.goal && S.hist[t] >= S.goal};
}
export function bump(id,by=1) {
  const q=QUESTS.find(x=>x.id===id); if(!q) return 0;
  const p=S.quest.p; p[id]=Math.min((p[id]||0)+by,q.n);
  let bonus=0;
  if(p[id]>=q.n&&!S.quest.got[id]){S.quest.got[id]=1;bonus=10;addXp(10,'quest_bonus');}
  save(); return bonus;
}
export function week(){const labels={Sun:'Ya',Mon:'Du',Tue:'Se',Wed:'Ch',Thu:'Pa',Fri:'Ju',Sat:'Sh'};return [6,5,4,3,2,1,0].map(a=>{const k=dstr(a),wd=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Tashkent',weekday:'short'}).format(new Date(Date.now()-a*864e5));return{k,l:labels[wd],xp:S.hist[k]||0,today:a===0};});}
export const dueList=()=>Object.entries(S.mist).filter(([,m])=>m.due<=today()).map(([de,m])=>({de,uz:m.uz,ex:m.ex}));
export function mistake([de,uz,ex]){S.mist[de]={uz,ex,box:0,due:today()};save();}
export function reviewAns(de,ok){const m=S.mist[de];if(!m)return;if(!ok){m.box=0;m.due=today();}else if(++m.box>=3)delete S.mist[de];else m.due=dstr(-[1,3][m.box-1]);save();}
export const stepDone=(lv,l,k)=>!!(S.steps&&S.steps[`${lv}:${l}:${k}`]);
export function markStep([lv,l,k]){S.steps=S.steps||{};S.steps[`${lv}:${l}:${k}`]=1;save();}
