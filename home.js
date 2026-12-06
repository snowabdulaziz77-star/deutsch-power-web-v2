import {S, today, dxp, due, rank, week, words, save, RANKS} from './store.js?v=2';
import {esc, mascot, speak, hap, toast} from './ui.js';

const ROUTE = [
  {id:'words', title:'5 ta yangi so‘z', detail:'Lug‘atingni kengaytir', icon:'📚', tab:'vocab', target:5, color:'violet'},
  {id:'quiz', title:'1 ta bilim sinovi', detail:'Bilimingni tekshir', icon:'🧠', tab:'practice', target:1, color:'blue'},
  {id:'rev', title:'3 ta so‘zni takrorla', detail:'Bilimingni mustahkamla', icon:'🔁', tab:'learn', target:3, color:'orange'}
];

const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const go=tab=>dispatchEvent(new CustomEvent('go',{detail:tab}));

export function render(el) {
  const xp=Math.max(0,Number(S.xp)||0);
  const goal=Math.max(1,Number(S.goal)||50);
  const todayXp=dxp();
  const goalPct=clamp(todayXp/goal*100,0,100);
  const wk=week();
  const maxWeek=Math.max(1,...wk.map(x=>x.xp));
  const streak=Math.max(0,Number(S.streak)||0);
  const progress=ROUTE.map(x=>({...x,value:Math.min(x.target,Number(S.quest?.p?.[x.id])||0)}));
  const done=progress.filter(x=>x.value>=x.target).length;
  const percent=Math.round(done/ROUTE.length*100);
  const next=progress.find(x=>x.value<x.target);
  const user=window.Telegram?.WebApp?.initDataUnsafe?.user||{};
  const name=user.first_name||'Til o‘rganuvchi';
  const fullName=[user.first_name,user.last_name].filter(Boolean).join(' ');
  const photo=user.photo_url||'';
  const dark=document.documentElement.dataset.theme==='dark'||(!document.documentElement.dataset.theme&&matchMedia('(prefers-color-scheme: dark)').matches);
  const hour=Number(new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Tashkent',hour:'2-digit',hourCycle:'h23'}).format(new Date()));
  const greeting=hour<11?'Xayrli tong':hour<17?'Xayrli kun':'Xayrli kech';
  const current=[...RANKS].reverse().find(x=>xp>=x[0])||RANKS[0];
  const nextRank=RANKS.find(x=>x[0]>xp);
  const rankPct=nextRank?clamp((xp-current[0])/(nextRank[0]-current[0])*100,0,100):100;
  const left=S.exam?Math.ceil((Date.parse(S.exam+'T00:00:00')-Date.parse(today()+'T00:00:00'))/864e5):null;
  const list=words();
  const wordIndex=list.length?(Number(today().replace(/-/g,''))%list.length):0;
  const word=list[wordIndex]||['Guten Tag','Xayrli kun','Guten Tag!'];
  const dailyMessage=goalPct>=100?'Bugungi maqsad bajarildi. Sen zo‘rsan! 🎉':todayXp>0?'Ajoyib start! Yana ozgina harakat qil.':'Bugun yangi bilimlar uchun ajoyib kun!';
  const avatar=photo?'<img src="'+esc(photo)+'" alt="Profil rasmi">':mascot(goalPct>=100?'cheer':'happy',94,S.outfit);
  const activeDays=wk.filter(x=>x.xp>0).length;

  el.innerHTML=`<div class="pop home-page home-premium">
    <header class="home-welcome">
      <div class="home-welcome-copy">
        <span class="home-overline">DEUTSCHPOWER · DEIN LERNPLATZ</span>
        <p class="home-greeting">${greeting} 👋</p>
        <h1>${esc(name)}<span>!</span></h1>
        <p class="home-welcome-sub">Bugun ham nemis tilida bir qadam oldinga.</p>
      </div>
      <div class="home-header-actions"><button class="home-theme-button" data-a="theme" aria-label="Rang rejimini almashtirish">${dark ? "☀️" : "🌙"}</button>
      <button class="home-avatar-button" data-a="profile" aria-label="Profilni ochish">
        <span class="home-avatar">${avatar}</span><i></i>
      </button></div>
    </header>

    <section class="home-main-hero">
      <div class="home-hero-orbit home-orbit-one"></div><div class="home-hero-orbit home-orbit-two"></div>
      <div class="home-hero-spark home-spark-one">✦</div><div class="home-hero-spark home-spark-two">✧</div>
      <div class="home-hero-topline"><span><i></i> BUGUNGI MISSIYA</span><span class="home-hero-date">${new Intl.DateTimeFormat('uz-UZ',{day:'numeric',month:'long'}).format(new Date())}</span></div>
      <div class="home-hero-content">
        <div class="home-hero-copy">
          <span class="home-hero-tag">KLEINE SCHRITTE, GROSSE ZIELE</span>
          <h2>${goalPct>=100?'Fantastik natija!':'Bugun o‘zingni rivojlantir!'}</h2>
          <p>${esc(dailyMessage)}</p>
          <button class="home-hero-cta" data-a="go" data-t="${next?next.tab:'practice'}">${next?'Darsni boshlash':'Yana mashq qilish'} <span>↗</span></button>
        </div>
        <div class="home-mascot-stage"><div class="home-mascot-halo"></div><span class="home-float-star">⭐</span><span class="home-float-book">📖</span>${mascot(goalPct>=100?'cheer':'happy',142,S.outfit)}</div>
      </div>
      <div class="home-hero-bottom"><span>🎓 ${esc(S.level||'A1')} · ${esc(rank(xp))}</span><span>⚡ ${xp.toLocaleString()} XP</span></div>
    </section>

    <section class="home-progress-card">
      <div class="home-progress-heading"><div><span class="home-label">BUGUNGI NATIJA</span><h3>Kunlik maqsading</h3></div><span class="home-progress-percent">${Math.round(goalPct)}%</span></div>
      <div class="home-progress-line"><i style="width:${goalPct}%"></i></div>
      <div class="home-progress-foot"><span>${todayXp} / ${goal} XP</span><b>${goalPct>=100?'Maqsad bajarildi ✓':(goal-todayXp)+' XP qoldi'}</b></div>
      <div class="home-goal-choices">${[20,50,100].map(g=>`<button class="${g===goal?'chosen':''}" data-a="goal" data-g="${g}">${g} XP</button>`).join('')}</div>
    </section>

    <section class="home-metric-grid">
      <article class="home-metric home-metric-streak"><span class="home-metric-icon">🔥</span><div><b>${streak}</b><small>Kunlik streak</small></div><span class="home-metric-glow"></span></article>
      <article class="home-metric home-metric-xp"><span class="home-metric-icon">⚡</span><div><b>${xp.toLocaleString()}</b><small>Jami XP</small></div><span class="home-metric-glow"></span></article>
      <article class="home-metric home-metric-review"><span class="home-metric-icon">🔁</span><div><b>${due()}</b><small>Takrorlash</small></div><span class="home-metric-glow"></span></article>
    </section>

    <div class="home-section-heading"><div><span class="home-label">DEIN TAGESPLAN</span><h2>Bugungi o‘quv yo‘li</h2></div><span class="home-task-counter">${done}/3</span></div>
    <section class="home-quest-card">
      <div class="home-quest-head"><div><b>3 ta kichik vazifa</b><p>Har bir bajarilgan vazifa seni maqsadingga yaqinlashtiradi.</p></div><div class="home-quest-ring" style="--quest:${percent}%"><b>${percent}%</b></div></div>
      <div class="home-quest-list">${progress.map((x,i)=>{const complete=x.value>=x.target;return `<button class="home-quest-item ${complete?'is-done':''}" data-a="go" data-t="${x.tab}"><span class="home-quest-number">${complete?'✓':String(i+1).padStart(2,'0')}</span><span class="home-quest-symbol">${x.icon}</span><span class="home-quest-copy"><b>${x.title}</b><small>${complete?'Bajarildi — barakalla!':x.detail}</small><i><em style="width:${x.value/x.target*100}%"></em></i></span><span class="home-quest-value">${x.value}/${x.target}</span><span class="home-quest-arrow">›</span></button>`;}).join('')}</div>
      <div class="home-quest-footer"><span>🏅 Barcha vazifalarni bajarsang — bonus XP!</span><span>${done===3?'🎉':'✨'}</span></div>
    </section>

    <div class="home-section-heading"><div><span class="home-label">LOS GEHT'S</span><h2>Nimani o‘rganamiz?</h2></div><span class="home-heading-note">Tezkor kirish</span></div>
    <section class="home-launch-grid">
      <button class="home-launch home-launch-learn" data-a="go" data-t="learn"><span class="home-launch-icon">🗺️</span><span class="home-launch-arrow">↗</span><b>Dars yo‘li</b><small>Yangi mavzularni o‘rgan</small></button>
      <button class="home-launch home-launch-practice" data-a="go" data-t="practice"><span class="home-launch-icon">📝</span><span class="home-launch-arrow">↗</span><b>Imtihon mashqi</b><small>Bilimingni sinab ko‘r</small></button>
      <button class="home-launch home-launch-game" data-a="go" data-t="game"><span class="home-launch-icon">🎮</span><span class="home-launch-arrow">↗</span><b>O‘yin markazi</b><small>O‘ynab, oson o‘rgan</small></button>
      <button class="home-launch home-launch-vocab" data-a="go" data-t="vocab"><span class="home-launch-icon">🔤</span><span class="home-launch-arrow">↗</span><b>So‘z xazinasi</b><small>Yangi so‘zlarni yodla</small></button>
    </section>

    <section class="home-word-card">
      <div class="home-word-decoration">Ä</div>
      <div class="home-word-top"><span class="home-label">WORT DES TAGES</span><span class="home-word-chip">🇩🇪 Kun so‘zi</span></div>
      <div class="home-word-main"><div><h3>${esc(word[0])}</h3><b>${esc(word[1])}</b><p>${esc(word[2]||'Bugun ushbu so‘zni yodlab ol!')}</p></div><button class="home-speak-button" data-a="say" data-w="${esc(word[0])}" aria-label="So‘zni talaffuz qilish">🔊</button></div>
      <div class="home-word-footer"><span>Har kuni bitta yangi so‘z — katta lug‘at!</span><button data-a="go" data-t="vocab">Lug‘atga o‘tish →</button></div>
    </section>

    <section class="home-week-card">
      <div class="home-section-heading home-week-heading"><div><span class="home-label">DEINE KONTINUITÄT</span><h2>Haftalik faollik</h2></div><span class="home-week-total">⚡ ${wk.reduce((a,x)=>a+x.xp,0)} XP</span></div>
      <div class="home-week-bars">${wk.map(x=>`<div class="home-week-day"><b>${x.xp?x.xp:''}</b><i class="${x.today?'is-today':''} ${x.xp?'has-xp':''}" style="height:${Math.max(7,x.xp/maxWeek*68)}px"></i><small>${x.l}</small></div>`).join('')}</div>
      <div class="home-week-foot"><span>🔥 ${streak} kunlik streak</span><span>${activeDays}/7 faol kun</span></div>
    </section>

    <section class="home-rank-card">
      <div class="home-rank-icon">🏆</div><div class="home-rank-copy"><span class="home-label">KEYINGI BOSQICH</span><b>${nextRank?esc(nextRank[1]):'Sen Meister darajasidasan!'}</b><small>${nextRank?(nextRank[0]-xp)+' XP qoldi':'Barcha darajalarni zabt etding!'}</small><i><em style="width:${rankPct}%"></em></i></div><span class="home-rank-arrow">✦</span>
    </section>

    <section class="home-exam-card">
      <div class="home-exam-symbol">🎓</div><div class="home-exam-copy"><span class="home-label">DEIN ZIEL</span><b>Imtihon rejang</b><small>${left===null?'Maqsadingni sana bilan belgilab qo‘y':left>0?left+' kun qoldi':left===0?'Bugun imtihon! Omad!':Math.abs(left)+' kun oldin o‘tgan'}</small></div>
      ${left===null?'<input type="date" data-a="exam" aria-label="Imtihon sanasi">':'<span class="home-exam-check">✓</span>'}
    </section>
    <div class="home-bottom-note">🥨 <b>Brezel eslatadi:</b> Kichik qadamlar katta natijalarga olib boradi!</div>
  </div>`;

  el.onclick=e=>{
    const b=e.target.closest('[data-a]');if(!b)return;
    const a=b.dataset.a;hap();
    if(a==='go')go(b.dataset.t);
    if(a==='profile')go('me');
    if(a==='say')speak(b.dataset.w);
    if(a==='goal'){S.goal=Number(b.dataset.g);save();render(el);}
    if(a==='theme'){S.theme=dark?'light':'dark';document.documentElement.dataset.theme=S.theme;save();render(el);}
  };
  el.onchange=e=>{
    if(e.target.dataset.a==='exam'&&e.target.value){
      S.exam=e.target.value;save();toast('Imtihon sanasi saqlandi ✓');render(el);
    }
  };
}
