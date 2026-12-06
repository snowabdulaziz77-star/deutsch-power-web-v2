// So'zlar bazasi: vocab.json + words-extra.js. Har so'z: [nemischa, o'zbekcha, misol, mavzu]
import {X} from './words-extra.js?v=2';
export let V = {A1: [['das Wasser','Suv','Ich trinke Wasser.'],['das Brot','Non','Das Brot ist frisch.'],['das Haus','Uy','Das Haus ist groß.']]};
function merge() {
  for (const raw of X.trim().split('\n')) {
    const line = raw.trim();
    if (!line || line.startsWith('//') || line.startsWith('#')) continue;
    const [lv, th, items] = line.split('|');
    if (!lv || !th || !items) continue;
    V[lv] = V[lv] || [];
    const have = new Set(V[lv].map(w => w[0]));
    items.split(';').forEach(p => {
      const i = p.indexOf('='), de = p.slice(0, i).trim(), uz = p.slice(i + 1).trim();
      if (de && uz && !have.has(de)) {
        V[lv].push([de, uz, '', th]);
        have.add(de);
      }
    });
  }
}
export const ready = fetch('vocab.json?v=3', {cache: 'no-store'}).then(r => r.json()).then(j => { V = j; }).catch(() => {}).then(merge);
