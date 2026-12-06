// Tarmoq qatlami: Firebase (do‘stlar bilan) yoki mahalliy (bot bilan).
import {FB} from './firebase-config.js';
export const online = !!(FB && FB.apiKey && FB.authDomain && FB.databaseURL && FB.projectId && FB.appId);
const V_ = '10.12.2', L = {}, subs = {};
let fb = null, initTask = null, off = 0, local = false;
export const setLocal = l => { local = !!l || !online; return local; };
export const now = () => Date.now() + off;

async function init() {
  if (fb) return fb;
  if (initTask) return initTask;
  if (!online) throw new Error('Firebase sozlamalari to‘liq emas.');
  initTask = (async () => {
    const [A, D, AU] = await Promise.all([
      import(`https://www.gstatic.com/firebasejs/${V_}/firebase-app.js`),
      import(`https://www.gstatic.com/firebasejs/${V_}/firebase-database.js`),
      import(`https://www.gstatic.com/firebasejs/${V_}/firebase-auth.js`)
    ]);
    // Authentication urinishidan keyin xato bo‘lsa ham Firebase app qayta yaratilmasin.
    const app = A.getApps().length ? A.getApp() : A.initializeApp(FB);
    const auth = AU.getAuth(app);
    if (!auth.currentUser) await AU.signInAnonymously(auth);
    const db = D.getDatabase(app);
    D.onValue(D.ref(db, '.info/serverTimeOffset'), s => { off = s.val() || 0; });
    return fb = {D, db, auth};
  })().catch(error => {
    initTask = null;
    throw error;
  });
  return initTask;
}
export async function identity() {
  const {auth} = await init();
  if (!auth.currentUser) throw new Error('Anonim hisobga kirib bo‘lmadi.');
  return auth.currentUser.uid;
}
const setPath = (o, p, v) => {
  const k = p.split('/'); let c = o;
  k.slice(0, -1).forEach(x => c = c[x] = c[x] || {});
  const last = k[k.length - 1];
  if (v === null) delete c[last]; else c[last] = v;
};
const newCode = () => Array.from({length: 6}, () => 'ABCDEFGHJKMNPQRSTUVWXYZ'[Math.random() * 23 | 0]).join('');

export async function create(room) {
  if (local) { const c = newCode(); L[c] = room; return c; }
  const {D, db} = await init();
  for (let i = 0; i < 8; i++) {
    const c = newCode(), r = D.ref(db, 'rooms/' + c);
    const result = await D.runTransaction(r, current => current === null ? room : undefined);
    if (result.committed) return c;
  }
  throw new Error('Xona yaratib bo‘lmadi. Qayta urinib ko‘ring.');
}

export async function join(c, me) {
  if (local) return;
  const {D, db} = await init(), roomRef = D.ref(db, 'rooms/' + c);
  const snap = await D.get(roomRef), room = snap.val();
  if (!room) throw new Error('Bunday xona topilmadi.');
  if (room.status !== 'lobby') throw new Error('O‘yin allaqachon boshlangan.');
  if (room.players && room.players[me.id]) return;
  if (Object.keys(room.players || {}).length >= 8) throw new Error('Xona to‘la (8/8).');
  try {
    await D.set(D.ref(db, 'rooms/' + c + '/players/' + me.id), me);
  } catch (e) {
    if (String(e && e.code).includes('PERMISSION')) throw new Error('Xonaga qo‘shilish ruxsati berilmadi. Xona yopilgan yoki to‘lgan bo‘lishi mumkin.');
    throw e;
  }
}

export function watch(c, cb) {
  if (local) { subs[c] = cb; cb(L[c]); return () => { delete subs[c]; }; }
  let un = () => {}, dead = false;
  init().then(({D, db}) => {
    if (!dead) un = D.onValue(D.ref(db, 'rooms/' + c), s => cb(s.val()));
  }).catch(() => cb(null));
  return () => { dead = true; un(); };
}

export async function patch(c, obj) {
  if (local) {
    for (const k in obj) setPath(L[c], k, obj[k]);
    subs[c] && subs[c](L[c]);
    return;
  }
  const {D, db} = await init();
  // Write each permitted leaf separately so RTDB evaluates the scoped child rules.
  // Apply t0 before status: the status rule only allows lobby -> play.
  const entries = Object.entries(obj).sort(([a], [b]) => {
    const rank = k => k === 't0' ? 0 : k === 'status' ? 2 : 1;
    return rank(a) - rank(b);
  });
  for (const [path, value] of entries) {
    await D.set(D.ref(db, 'rooms/' + c + '/' + path), value);
  }
}
