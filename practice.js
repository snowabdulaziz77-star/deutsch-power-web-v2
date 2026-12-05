// DeutschPower — A1 mashqlar markazi (telc uslubidagi mustaqil mashqlar; rasmiy telc materiali emas).
import {S, addXp, bump} from './store.js';
import {esc, hap, confetti, speak} from './ui.js';

const SETS = {
  grammar: {
    title: 'Grammatika', icon: '🧩',
    intro: 'A1 darajasidagi asosiy grammatikani mashq qiling.',
    questions: [
      ['Ich ___ Abdulaziz.', ['bin','bist','ist'], 0, 'ich + sein → bin'],
      ['Du ___ sehr nett.', ['bin','bist','sind'], 1, 'du + sein → bist'],
      ['Wir ___ Deutsch.', ['lerne','lernt','lernen'], 2, 'wir bilan fe’l: lernen'],
      ['Er ___ aus Deutschland.', ['komme','kommst','kommt'], 2, 'er bilan fe’l oxiri ko‘pincha -t'],
      ['Ich habe ___ Bruder.', ['ein','einen','eine'], 1, 'der Bruder → Akkusativ: einen'],
      ['Das ist ___ Tasche.', ['ein','eine','einen'], 1, 'die Tasche → eine'],
      ['Ich ___ einen Apfel.', ['esse','isst','essen'], 0, 'ich esse'],
      ['___ heißt du?', ['Wie','Wo','Was'], 0, 'Ism so‘rash: Wie heißt du?'],
      ['Ich fahre ___ Bus.', ['mit dem','mit den','mit der'], 0, 'der Bus → Dativ: dem Bus'],
      ['Am Montag ___ ich keine Zeit.', ['habe','hat','haben'], 0, 'ich habe']
    ]
  },
  vocabulary: {
    title: 'Lug‘at', icon: '🔤',
    intro: 'Kundalik hayotga oid A1 so‘zlarini mustahkamlang.',
    questions: [
      ['das Fenster', ['Eshik','Deraza','Stol'], 1, 'das Fenster = deraza'],
      ['die Schwester', ['Opa yoki singil','Ona','Qiz farzand'], 0, 'die Schwester = opa yoki singil'],
      ['der Bahnhof', ['Aeroport','Bekat / vokzal','Shifoxona'], 1, 'der Bahnhof = vokzal'],
      ['das Frühstück', ['Tushlik','Kechki ovqat','Nonushta'], 2, 'das Frühstück = nonushta'],
      ['teuer', ['Arzon','Qimmat','Yangi'], 1, 'teuer = qimmat'],
      ['gestern', ['Bugun','Ertaga','Kecha'], 2, 'gestern = kecha'],
      ['die Rechnung', ['Hisob','Chipta','Savol'], 0, 'die Rechnung = hisob'],
      ['langsam', ['Tez','Sekin','Chiroyli'], 1, 'langsam = sekin'],
      ['der Schlüssel', ['Kalit','Sumka','Daftar'], 0, 'der Schlüssel = kalit'],
      ['Guten Appetit!', ['Xayrli tun!','Yoqimli ishtaha!','Xush kelibsiz!'], 1, 'Guten Appetit! = Yoqimli ishtaha!']
    ]
  },
  reading: {
    title: 'Lesen', icon: '📖',
    intro: 'Qisqa e’lon va xabarlarni o‘qib tushunishni mashq qiling.',
    passage: 'Hallo Sara,\nam Samstag mache ich eine kleine Geburtstagsfeier. Wir treffen uns um 16 Uhr bei mir zu Hause. Bitte bring etwas zu trinken mit. Viele Grüße, Anna',
    questions: [
      ['Wer schreibt die Nachricht?', ['Sara','Anna','Tom'], 1, 'Xabar oxirida Anna deb yozilgan.'],
      ['Wann ist die Feier?', ['Am Freitag','Am Samstag','Am Sonntag'], 1, 'am Samstag = shanba kuni'],
      ['Um wie viel Uhr treffen sie sich?', ['Um 15 Uhr','Um 16 Uhr','Um 17 Uhr'], 1, 'Uchrashuv soat 16:00 da.'],
      ['Wo treffen sie sich?', ['Im Café','In der Schule','Bei Anna zu Hause'], 2, 'bei mir zu Hause = mening uyimda'],
      ['Was soll Sara mitbringen?', ['Etwas zu trinken','Ein Buch','Einen Kuchen'], 0, 'etwas zu trinken = ichimlik']
    ]
  }
};

let active = '';
let index = 0;
let answers = [];
let finished = false;

export function render(el) {
  if (active) return quiz(el);
  el.innerHTML = `<div class="pop">
    <div class="top"><h1 class="grow" style="font-size:24px">📝 A1 mashqlar markazi</h1><span class="pill">A1</span></div>
    <p class="mute">Telc imtihoniga tayyorgarlik uchun A1 uslubidagi mashqlar. Bu hozircha rasmiy telc imtihoni emas.</p>
    ${Object.entries(SETS).map(([id,s]) => `<button class="card" data-set="${id}" style="width:100%;text-align:left;color:var(--ink);border:1px solid var(--line);cursor:pointer;margin-bottom:10px">
      <div class="row"><div style="font-size:28px">${s.icon}</div><div class="grow"><b>${s.title}</b><div class="mute">${s.intro}</div></div><span>›</span></div>
      <div class="mute" style="margin-top:8px">${s.questions.length} ta savol</div></button>`).join('')}
    <div class="card"><b>Keyingi bosqichlar</b><p class="mute">Hören, Schreiben, Sprechen va to‘liq vaqtli sinovlar keyingi yangilanishlarda qo‘shiladi.</p></div>
  </div>`;
  el.onclick = e => {
    const b = e.target.closest('[data-set]');
    if (!b) return;
    active = b.dataset.set; index = 0; answers = []; finished = false; quiz(el);
  };
}

function quiz(el) {
  const set = SETS[active];
  if (finished) return result(el);
  const q = set.questions[index];
  const progress = Math.round(index / set.questions.length * 100);
  el.innerHTML = `<div class="pop">
    <div class="row" style="margin-bottom:12px"><button class="btn sm" data-back>← Orqaga</button><span class="grow"></span><span class="pill">A1 · ${set.title}</span></div>
    ${active === 'reading' && index === 0 ? `<div class="card" style="white-space:pre-line;line-height:1.6;margin-bottom:14px"><b>Matn</b><p>${esc(set.passage)}</p></div>` : ''}
    <div class="row"><b class="grow">Savol ${index+1}/${set.questions.length}</b><span class="mute">${progress}%</span></div>
    <div class="bar" style="margin:8px 0 18px"><i style="width:${progress}%"></i></div>
    <div class="card"><h2 style="font-size:21px;line-height:1.4">${esc(q[0])}</h2>
      ${q[1].map((option,i)=>`<button class="opt" data-answer="${i}">${String.fromCharCode(65+i)}. ${esc(option)}</button>`).join('')}
      <div id="feedback" class="mute" style="margin-top:10px"></div>
    </div>
  </div>`;
  el.onclick = e => {
    if (e.target.closest('[data-back]')) { active=''; render(el); return; }
    const b=e.target.closest('[data-answer]');
    if (!b || b.disabled) return;
    const selected=Number(b.dataset.answer), correct=selected===q[2];
    answers.push({selected,correct});
    el.querySelectorAll('[data-answer]').forEach(x=>{x.disabled=true; if(Number(x.dataset.answer)===q[2])x.classList.add('right'); else if(x===b)x.classList.add('wrong');});
    const feedback=el.querySelector('#feedback');
    feedback.innerHTML=(correct?'✅ To‘g‘ri! ':'❌ To‘g‘ri javob: '+esc(q[1][q[2]])+'. ')+esc(q[3]);
    hap(correct?'ok':'');
    const next=document.createElement('button'); next.className='btn'; next.style.marginTop='12px'; next.textContent=index===set.questions.length-1?'NATIJANI KO‘RISH':'KEYINGI SAVOL'; next.dataset.next='1'; feedback.append(next);
  };
  el.addEventListener('click', function advance(e) {
    if (!e.target.closest('[data-next]')) return;
    el.removeEventListener('click',advance);
    index++;
    if(index>=set.questions.length) finished=true;
    quiz(el);
  });
}

function result(el) {
  const set=SETS[active], correct=answers.filter(a=>a.correct).length, total=set.questions.length, pct=Math.round(correct/total*100);
  if(!result.awarded){ result.awarded=true; if(pct>=60){addXp(20);bump('quiz');} if(pct===100)confetti(); }
  el.innerHTML=`<div class="pop"><div class="card" style="text-align:center"><div style="font-size:48px">${pct>=80?'🏆':pct>=60?'👏':'💪'}</div><h2>${set.title} tugadi!</h2><div style="font-size:34px;font-weight:900;color:var(--pri);margin:12px 0">${correct}/${total}</div><b>${pct}% natija</b><p class="mute">${pct>=60?'Yaxshi natija! 20 XP qo‘shildi.':'Yana mashq qiling. 60% dan boshlab XP beriladi.'}</p></div>
  <button class="btn" data-retry>QAYTA ISHLASH</button><button class="btn" data-home style="margin-top:10px;background:var(--line);color:var(--ink);box-shadow:none">MASHQLAR MENYUSI</button></div>`;
  el.onclick=e=>{if(e.target.closest('[data-retry]')){index=0;answers=[];finished=false;delete result.awarded;quiz(el);} if(e.target.closest('[data-home]')){active='';delete result.awarded;render(el);}};
}
