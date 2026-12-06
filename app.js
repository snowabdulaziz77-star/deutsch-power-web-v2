import {S} from './store.js';
import {ready} from './data.js';
import {render as home} from './home.js?v=2';
import {render as learn} from './learn.js?v=3';
import {render as game} from './game.js';
import {render as vocab} from './vocab.js';
import {render as profile} from './profile.js';
import {render as leaderboard} from './leaderboard.js';
import {render as practice} from './practice.js';
const tg=window.Telegram&&window.Telegram.WebApp;
if(tg){tg.ready();tg.expand();}
if(S.theme)document.documentElement.dataset.theme=S.theme;else if(tg&&tg.colorScheme)document.documentElement.dataset.theme=tg.colorScheme;
const TABS=[['home','🏠','Bosh',home],['learn','📚','O‘rganish',learn],['game','🎮','O‘yin',game],['rank','🏆','Reyting',leaderboard],['vocab','🔤','Lug‘at',vocab],['practice','📝','Mashq',practice],['me','👤','Profil',profile]];
let tab='home';
function go(t){tab=t;document.getElementById('nav').innerHTML=TABS.map(x=>`<button class="${x[0]===t?'on':''}" data-t="${x[0]}" aria-label="${x[2]}"><span>${x[1]}</span>${x[2]}</button>`).join('');TABS.find(x=>x[0]===t)[3](document.getElementById('view'));window.scrollTo(0,0);}
document.getElementById('nav').onclick=e=>{const b=e.target.closest('[data-t]');if(b)go(b.dataset.t);};
addEventListener('go',e=>go(e.detail));
go('home');ready.then(()=>{if(tab==='home')go('home');});
