// Tarmoq qatlami: Firebase (do‘stlar bilan) yoki mahalliy (bot bilan).
import {FB} from './firebase-config.js';
export const online = !!(FB && FB.apiKey && FB.authDomain && FB.databaseURL && FB.projectId && FB.appId);
const V_ = '10.12.2', L = {}, subs = {};
let fb = null, off = 0, local = false;
export const setLocal = l => { local = !!l || !online; return local; };
export const now = () => Date.now() + off;

async function init() {
  if (fb) return fb;
  if (!online) throw new Error('Firebase sozlamalari to‘liq emas.');
  const [A, D, AU] = await Promise.all([
    import(`https://www.gstatic.com/firebasejs/${V_}/firebase-app.js`),
    import(`https://www.gstatic.com/firebasejs/${V_}/firebase-database.js`),
    import(`https://www.gstatic.com/firebasejs/${V_}/firebase-auth.js`)
  ]);
  const app = A.initializeApp(FB);
  const auth = AU.getAuth(app);
  if (!auth.currentUser) await AU.signInAnonymously(auth);
  const db = D.getDatabase(app);
  D.onValue(D.ref(db, '.info/serverTimeOffset'), s => { off = s.val() || 0; });
  return fb = {D, db, auth};
}
export async function identity() {
  const {auth} = await init();
  if (!auth.currentUser) throw new Error('Anonim hisobga kirib bo‘lmadi.');
  return auth.currentUser.uid;
}
const setPath = (o, p, v) => { const k = p.split('/'); let c = o; k.slice(0, -1).forEach(x => c = c[x] = c[x] || {}); v === null ? delete c[k.pop()] : c[k[k.length - 1]] = v; };
const newCode = () => Array.from({length: 4}, () => 'ABCDEFGHJKMNPQRSTUVWXYZ'[Math.random() * 23 | 0]).join('');
export async function create(room) {
  if (local) { const c = newCode(); L[c] = room; return c; }
  const {D, db} = await init();
  for (let i = 0; i < 6; i++) { const c = newCode(), r = D.ref(db, 'rooms/' + c); if (!(await D.get(r)).exists()) { await D.set(r, room); return c; } }
  throw new Error('Xona yaratib bo‘lmadi');
}
export async function join(c, me) {
  if (local) return;
  const {D, db} = await init(), roomRef = D.ref(db, 'rooms/' + c);
  const result = await D.runTransaction(roomRef, room => {
    if (!room || room.status !== 'lobby') return;
    room.players = room.players || {};
    if (room.players[me.id]) return room;
    if (Object.keys(room.players).length >= 8) return;
    room.players[me.id] = me;
    return room;
  });
  if (!result.committed) {
    const latest = await D.get(roomRef), room = latest.val();
    if (!room) throw new Error('Bunday xona topilmadi.');
    if (room.status !== 'lobby') throw new Error('O‘yin allaqachon boshlangan.');
    if (Object.keys(room.players || {}).length >= 8) throw new Error('Xona to‘la (8/8).');
    throw new Error('Xonaga qo‘shilib bo‘lmadi. Qayta urinib ko‘ring.');
  }
}
export function watch(c, cb) {
  if (local) { subs[c] = cb; cb(L[c]); return () => { delete subs[c]; }; }
  let un = () => {}, dead = false;
  init().then(({D, db}) => { if (!dead) un = D.onValue(D.ref(db, 'rooms/' + c), s => cb(s.val())); }).catch(() => cb(null));
  return () => { dead = true; un(); };
}
export async function patch(c, obj) {
  if (local) { for (const k in obj) setPath(L[c], k, obj[k]); subs[c] && subs[c](L[c]); return; }
  const {D, db} = await init(); await D.update(D.ref(db, 'rooms/' + c), obj);
}
