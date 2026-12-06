// DeutschPower — premium learner profile
import {S, save, RANKS, rank, due, dateAt, week} from './store.js?v=2';
import {V} from './data.js?v=3';
import {esc, mascot, hap, toast, confetti} from './ui.js';

const tg = window.Telegram?.WebApp;
const ACH = [
  {id:'streak', icon:'🔥', title:'Olovli odat', desc:'Ketma-ket o‘rganish kunlari', value:()=>Math.max(S.best||0,S.streak||0), goals:[3,7,30]},
  {id:'words', icon:'📚', title:'So‘z bilimdoni', desc:'O‘zlashtirilgan so‘zlar', value:()=>Object.keys(S.known||{}).length, goals:[10,50,200]},
  {id:'xp', icon:'⚡', title:'XP kolleksioneri', desc:'To‘plangan tajriba', value:()=>S.xp||0, goals:[100,500,2000]},
  {id:'games', icon:'🎮', title:'O‘yinchi', desc:'O‘ynalgan mini-o‘yinlar', value:()=>S.games||0, goals:[1,10,50]},
  {id:'wins', icon:'🏆', title:'G‘olib', desc:'Yuqori natijali o‘yinlar', value:()=>S.wins||0, goals:[1,5,20]},
];
const OUTFITS = [
  {id:'',icon:'🥨',name:'Klassik',hint:'Boshlang‘ich ko‘rinish',unlock:()=>true,need:'Hamma uchun'},
  {id:'cap',icon:'🎓',name:'Bitiruvchi',hint:'100 XP to‘pla',unlock:()=>S.xp>=100,need:'100 XP'},
  {id:'glasses',icon:'🤓',name:'Bilimdon',hint:'50 ta so‘z o‘rgan',unlock:()=>Object.keys(S.known||{}).length>=50,need:'50 ta so‘z'},
  {id:'flame',icon:'🔥',name:'Olovli',hint:'7 kunlik streak qil',unlock:()=>Math.max(S.best||0,S.streak||0)>=7,need:'7 kun streak'},
  {id:'crown',icon:'👑',name:'DeutschPower qiroli',hint:'1500 XP to‘pla',unlock:()=>S.xp>=1500,need:'1500 XP'},
];
let activeTab='overview';
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const initials=name=>name.trim().split(/\s+/).slice(0,2).map(x=>x[0]||'').join('').toUpperCase()||'D';

function userInfo(){
  const u=tg?.initDataUnsafe?.user||{};
  const name=[u.first_name,u.last_name].filter(Boolean).join(' ')||'DeutschPower o‘quvchisi';
  return {name,username:u.username?('@'+u.username):'',photo:u.photo_url||''};
}
function achievementLevel(a){return a.goals.filter(x=>a.value()>=x).length;}
function render(el){
  const {name,username,photo}=userInfo();
  const xp=Math.max(0,Number(S.xp)||0), level=S.level||'A1';
  const current=[...RANKS].reverse().find(r=>xp>=r[0])||RANKS[0];
  const next=RANKS.find(r=>r[0]>xp);
  const progress=next?clamp((xp-current[0])/(next[0]-current[0])*100,0,100):100;
  const todayXP=Number(S.hist?.[dateAt(0)])||0, goal=Math.max(1,Number(S.goal)||50);
  const todayPct=clamp(todayXP/goal*100,0,100);
  const days=week(), maxXP=Math.max(1,...days.map(d=>d.xp));
  const activity=[];
  for(let i=27;i>=0;i--){const day=dateAt(i),n=Number(S.hist?.[day])||0;activity.push({day,n});}
  const totalActive=activity.filter(x=>x.n>0).length;
  const known=Object.keys(S.known||{}).length;
  const stats=[
    ['⭐',xp.toLocaleString(),'Jami XP','profile-stat-purple'],
    ['🔥',Math.max(S.best||0,S.streak||0),'Eng uzun streak','profile-stat-orange'],
    ['📚',known,'O‘rganilgan so‘z','profile-stat-blue'],
    ['🎮',S.games||0,'O‘yinlar','profile-stat-green'],
    ['🏆',S.wins||0,'G‘alabalar','profile-stat-gold'],
    ['🔁',due(),'Takrorlash kerak','profile-stat-pink'],
  ];
  const nav=[
    ['overview','▦','Umumiy'],
    ['achievements','🏅','Yutuqlar'],
    ['settings','⚙️','Sozlamalar'],
    ['backup','💾','Ma’lumotlar'],
  ];
  el.innerHTML=`<div class="profile-page pop">
    <section class="profile-cover">
      <div class="profile-cover-glow"></div>
      <div class="profile-topline"><span class="profile-eyebrow">DEUTSCHPOWER MEMBER CARD</span><span class="profile-online"><i></i> LEARNER</span></div>
      <div class="profile-identity">
        <div class="profile-avatar-wrap">
          <div class="profile-avatar">${photo?'<img src="'+esc(photo)+'" alt="Profil rasmi">':mascot('happy',86,S.outfit)}</div>
          <span class="profile-avatar-check">✓</span>
        </div>
        <div class="profile-name-wrap"><h1>${esc(name)}</h1><p>${esc(username||'Har kuni bir qadam oldinga')}</p><span class="profile-level-pill">🎓 ${esc(level)} · ${esc(rank(xp))}</span></div>
      </div>
      <div class="profile-xp-panel">
        <div class="profile-xp-head"><span>UMUMIY TAJRIBA</span><b>⚡ ${xp.toLocaleString()} XP</b></div>
        <div class="profile-xp-track"><i style="width:${progress}%"></i></div>
        <div class="profile-xp-foot"><span>${esc(current[1])}</span><span>${next?Math.max(0,next[0]-xp)+' XP keyingi darajagacha':'Maksimal daraja 👑'}</span></div>
      </div>
      <div class="profile-cover-bottom"><span>🥨 DeutschPower’da o‘sishda davom et!</span><span>LVL ${RANKS.filter(r=>xp>=r[0]).length}</span></div>
    </section>

    <div class="profile-nav" role="tablist">${nav.map(n=>`<button class="${activeTab===n[0]?'active':''}" data-tab="${n[0]}" role="tab" aria-selected="${activeTab===n[0]}"><span>${n[1]}</span>${n[2]}</button>`).join('')}</div>

    ${activeTab==='overview'?`
      <section class="profile-today card">
        <div class="profile-section-heading"><div><span class="profile-kicker">BUGUNGI NATIJA</span><h2>Har kuni oz-ozdan ✨</h2></div><span class="profile-date-chip">${new Intl.DateTimeFormat('uz-UZ',{day:'numeric',month:'short'}).format(new Date())}</span></div>
        <div class="profile-today-row"><div class="profile-ring" style="--ring:${todayPct}%"><div><b>${Math.round(todayPct)}%</b><small>maqsad</small></div></div><div class="profile-today-copy"><b>${todayXP} / ${goal} XP</b><p>${todayPct>=100?'Ajoyib! Bugungi maqsad bajarildi. 🎉':'Yana '+Math.max(0,goal-todayXP)+' XP — sen uddalaysan!'}</p></div></div>
      </section>
      <div class="profile-stat-grid">${stats.map(s=>`<article class="profile-stat-card ${s[3]}"><span class="profile-stat-icon">${s[0]}</span><b>${s[1]}</b><small>${s[2]}</small></article>`).join('')}</div>
      <section class="card profile-activity">
        <div class="profile-section-heading"><div><span class="profile-kicker">IZCHILLIK</span><h2>Faollik xaritasi</h2></div><span class="profile-active-count">${totalActive}/28 kun</span></div>
        <p class="profile-subtext">Oxirgi 4 haftada DeutschPower bilan o‘tgan kunlaring.</p>
        <div class="profile-heatmap">${activity.map(x=>`<i class="heat-${x.n===0?0:x.n<goal*.4?1:x.n<goal*.8?2:x.n<goal?3:4}" title="${x.day}: ${x.n} XP"></i>`).join('')}</div>
        <div class="profile-heat-legend"><span>Kam</span><i class="heat-0"></i><i class="heat-1"></i><i class="heat-2"></i><i class="heat-3"></i><i class="heat-4"></i><span>Ko‘p</span></div>
      </section>
      <section class="card profile-week">
        <div class="profile-section-heading"><div><span class="profile-kicker">SO‘NGGI 7 KUN</span><h2>Haftalik ritm</h2></div><span class="profile-week-total">⚡ ${days.reduce((a,d)=>a+d.xp,0)} XP</span></div>
        <div class="profile-bars">${days.map(d=>`<div class="profile-bar-col"><b>${d.xp||''}</b><i class="${d.today?'today':''}" style="height:${Math.max(5,d.xp/maxXP*82)}px"></i><small>${d.l}</small></div>`).join('')}</div>
      </section>
      <section class="profile-next card"><div class="profile-next-icon">🎯</div><div class="profile-next-copy"><b>Keyingi qadam</b><p>${next?'Yana '+(next[0]-xp)+' XP to‘pla va '+next[1]+' darajasiga chiq!':'Sen barcha XP darajalarini zabt etding!'}</p></div><span>›</span></section>
      <div class="profile-section-title"><div><span class="profile-kicker">SENING NATIJALARING</span><h2>Yutuqlardan lavha</h2></div><button data-tab="achievements">Barchasi →</button></div>
      <div class="profile-badge-preview">${ACH.map(a=>{const l=achievementLevel(a);return `<div class="profile-mini-badge ${l?'earned':''}"><span>${a.icon}</span><b>${a.title}</b><small>${l?['','Bronza','Kumush','Oltin'][l]:'Qulflangan'}</small></div>`;}).join('')}</div>
    `:''}

    ${activeTab==='achievements'?`
      <section class="profile-intro"><span class="profile-kicker">LEVEL UP YOURSELF</span><h2>Har bir qadam — yutuq! 🏆</h2><p>O‘rgan, mashq qil va yangi nishonlarni och. Barcha yutuqlar shu yerda jamlanadi.</p></section>
      <div class="profile-achievement-list">${ACH.map(a=>{const l=achievementLevel(a),v=a.value(),target=a.goals[l]||a.goals[a.goals.length-1],pct=l===3?100:clamp(v/target*100,0,100);return `<article class="profile-achievement card ${l?'unlocked':''}"><div class="profile-achievement-icon">${a.icon}</div><div class="profile-achievement-info"><div class="profile-achievement-title"><b>${a.title}</b><span>${l?['','🥉','🥈','🥇'][l]:'🔒'}</span></div><p>${a.desc}</p><div class="profile-achievement-progress"><i style="width:${pct}%"></i></div><small>${v.toLocaleString()} ${l===3?'· Maksimal bosqich': '/ '+target}</small></div></article>`;}).join('')}</div>
      <div class="profile-section-title"><div><span class="profile-kicker">BREZEL COLLECTION</span><h2>Maskot kiyimlari</h2></div></div>
      <div class="profile-outfit-grid">${OUTFITS.map(o=>{const ok=o.unlock();return `<button class="profile-outfit ${S.outfit===o.id?'selected':''} ${ok?'':'locked'}" data-outfit="${o.id}" ${ok?'':'disabled'}><span>${o.icon}</span><b>${o.name}</b><small>${ok?(S.outfit===o.id?'Tanlangan':'Tanlash'):o.need+' kerak'}</small>${S.outfit===o.id?'<i>✓</i>':''}</button>`;}).join('')}</div>
    `:''}

    ${activeTab==='settings'?`
      <section class="profile-intro"><span class="profile-kicker">YOUR LEARNING SPACE</span><h2>Profil sozlamalari ⚙️</h2><p>O‘rganish muhitingni o‘zingga moslab ol.</p></section>
      <section class="card profile-setting"><div><b>🎯 Kunlik XP maqsadi</b><p>Har kuni erishmoqchi bo‘lgan natijang.</p></div><div class="profile-choice-row">${[20,50,100].map(g=>`<button class="${goal===g?'chosen':''}" data-goal="${g}">${g} XP</button>`).join('')}</div></section>
      <section class="card profile-setting"><div><b>🇩🇪 Nemis tili darajasi</b><p>Mashqlar va so‘zlar shu darajaga moslanadi.</p></div><div class="profile-choice-row">${Object.keys(V).map(l=>`<button class="${level===l?'chosen':''}" data-level="${l}">${l}</button>`).join('')}</div></section>
      <section class="card profile-setting"><div><b>🌗 Tashqi ko‘rinish</b><p>Ko‘zingga qulay rang rejimini tanla.</p></div><div class="profile-choice-row">${[['','Auto'],['light','☀️ Yorug‘'],['dark','🌙 Qorong‘i']].map(t=>`<button class="${(S.theme||'')===t[0]?'chosen':''}" data-theme-choice="${t[0]}">${t[1]}</button>`).join('')}</div></section>
      <section class="card profile-setting"><div><b>🎓 Imtihon sanasi</b><p>Rejangni belgilab, tayyorgarlikni kuzat.</p></div><input class="profile-date-input" type="date" data-exam value="${esc(S.exam||'')}"></section>
      <section class="profile-setting-note">💡 O‘zgarishlar avtomatik saqlanadi. Telegram profilingdagi ism va rasm Telegram’dan olinadi.</section>
    `:''}

    ${activeTab==='backup'? `
      <section class="profile-intro"><span class="profile-kicker">YOUR PROGRESS, YOURS</span><h2>Ma’lumotlaring himoyada 💾</h2><p>O‘quv natijalaringni zaxiralab qo‘y. Yangi qurilmaga o‘tganda qayta tiklashing mumkin.</p></section>
      <section class="card profile-backup-card"><div class="profile-backup-illustration">☁️</div><b>Zaxira nusxa yaratish</b><p>XP, streak, so‘zlar va sozlamalaringni JSON fayl qilib saqla.</p><button class="profile-primary-btn" data-action="backup">⬇ Zaxira nusxani yuklab olish</button></section>
      <section class="card profile-backup-card"><div class="profile-backup-illustration">📥</div><b>Zaxira nusxani tiklash</b><p>Oldin yuklab olingan DeutschPower JSON faylini tanla.</p><input class="profile-file-input" type="file" accept="application/json,.json" data-restore-file><small class="profile-warning">Diqqat: tiklash joriy natijalarni zaxira faylidagi natijalar bilan almashtiradi.</small></section>
      <section class="card profile-danger-zone"><b>Hisob ma’lumotlari</b><p>Faqat ushbu brauzerda saqlangan mahalliy DeutschPower natijalarini tozalaydi.</p><button class="profile-danger-btn" data-action="reset">🗑 Mahalliy natijalarni tozalash</button></section>
    `:''}
  </div>`;

  el.onclick=e=>{
    const b=e.target.closest('[data-tab],[data-outfit],[data-goal],[data-level],[data-theme-choice],[data-action]');
    if(!b)return;hap();
    if(b.dataset.tab){activeTab=b.dataset.tab;return render(el);}
    if(b.dataset.outfit!==undefined){S.outfit=b.dataset.outfit;save();toast('Brezel kiyimi yangilandi!');return render(el);}
    if(b.dataset.goal){S.goal=Number(b.dataset.goal);save();return render(el);}
    if(b.dataset.level){S.level=b.dataset.level;save();toast('Daraja saqlandi');return render(el);}
    if(b.dataset.themeChoice!==undefined){S.theme=b.dataset.themeChoice;if(S.theme)document.documentElement.dataset.theme=S.theme;else delete document.documentElement.dataset.theme;save();return render(el);}
    if(b.dataset.action==='backup'){
      const data=JSON.stringify(S,null,2),blob=new Blob([data],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');
      a.href=url;a.download='deutschpower-backup-'+dateAt(0)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('Zaxira fayli tayyor ✅');
    }
    if(b.dataset.action==='reset'&&confirm('Faqat shu brauzerdagi DeutschPower natijalari o‘chadi. Avval zaxira nusxa olganingizga ishonch hosil qiling. Davom etasizmi?')){localStorage.removeItem('dp6');location.reload();}
  };
  el.onchange=e=>{
    if(e.target.matches('[data-exam]')){S.exam=e.target.value;save();toast('Imtihon sanasi saqlandi');}
    if(e.target.matches('[data-restore-file]')){
      const file=e.target.files?.[0];if(!file)return;
      const reader=new FileReader();reader.onload=()=>{
        try{
          const restored=JSON.parse(String(reader.result));
          if(!restored||typeof restored.xp!=='number'||!restored.known||typeof restored.known!=='object'||Array.isArray(restored.known))throw new Error('invalid');
          if(!confirm('Zaxira faylidagi natijalar hozirgi natijalaringizni almashtiradi. Davom etasizmi?'))return;
          const keys=Object.keys(S);keys.forEach(k=>delete S[k]);Object.assign(S,restored);save();toast('Natijalar tiklandi!');setTimeout(()=>location.reload(),650);
        }catch(err){toast('Zaxira fayli noto‘g‘ri yoki buzilgan.');}
      };reader.readAsText(file);
    }
  };
}

export {render};
