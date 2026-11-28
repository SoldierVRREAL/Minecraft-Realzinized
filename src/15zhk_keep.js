// ================= Keeping your things when you leave and come back =================
// Your saved player now holds everything: inventory, armour, the item in your off hand, XP, health, hunger, where you are and in
// which dimension. Before, the off hand and (on servers) your XP and dimension were lost when you left.
// Realms: everyone's latest player data is shared with everyone on the Realm every few seconds, and the host sends theirs when it
// leaves. So whoever takes over hosting (or opens the Realm again later from their copy) has your things, not an old copy, and
// leaving and joining back puts you where you were with what you had.
{const p0=playerSave;playerSave=function(p){const s=p0(p);if(!s)return s;if(p.off)s.off=p.off;
  if(p===player){s.xp=XP.total;s.dim=DIM;}s.t=Date.now();return s;};}
{const b0=beginSurvival;beginSurvival=function(o){const r=b0(o);try{const me=o&&o.me;if(me&&player){player.off=me.off||null;if(me.xp!=null&&!XP.total){XP.total=me.xp;xpRecalc();}}}catch(e){}return r;};}
// the off hand isn't cleared by the battle-mode start code when it's a survival world we are loading
{const a0=applyStart;applyStart=function(){const keep=MATCH.mode==='survival'&&player?player.off:null;const r=a0.apply(this,arguments);if(keep&&player&&!player.off)player.off=keep;return r;};}

// ---------- Realms: everyone keeps everyone's latest player data ----------
REALM.others={};REALM.othersT=0;
const realmNewer=(a,b)=>!b||!a?!!a:(a.t||0)>=(b.t||0);
function realmMerge(into,from){for(const k in from||{}){const v=from[k];if(v&&typeof v==='object'&&realmNewer(v,into[k]))into[k]=v;}return into;}
// all players the host knows about, with itself
function realmRoster(){const r=Object.assign({},SRV.players||{});if(player)r[realmMe()]=mySave();return r;}
{const o0=onNetEvent;onNetEvent=function(code,d,from){
  if(code===N.REALM&&d&&net&&(d.k==='pl'||d.k==='bye')&&from===net.hostId()&&!isHost()){if(d.p&&typeof d.p==='object'){realmMerge(REALM.others,d.p);REALM.othersT=Date.now();}if(d.k==='pl')return;}
  // the host notes when each player's data came in, so newer always wins
  if(code===N.PSAVE&&d&&d.d&&typeof d.d==='object'&&!d.d.t)d.d.t=Date.now();
  return o0(code,d,from);};}
// the host shares the roster every 8 seconds (and soon after someone joins)
{let t=4;const t0=survTick;survTick=function(dt){t0(dt);try{if(realmHosting()&&net&&net.list().length>1){t-=dt;if(t<=0){t=8;netSend(N.REALM,{k:'pl',p:realmRoster()});}}}catch(e){}};
  const o1=onNetEvent;onNetEvent=function(code,d,from){const r=o1(code,d,from);if(code===N.HELLO&&realmHosting())t=Math.min(t,3);return r;};}
// leaving as host: the goodbye carries everyone's latest data, so the next host has it
{const s0=netSend;netSend=function(code,data,to){if(code===N.REALM&&data&&data.k==='bye'&&!data.p&&realmHosting())data=Object.assign({},data,{p:realmRoster()});return s0(code,data,to);};}
// my copy and every copy I take over or open from: the newest data for each player
{const l0=realmLiveCopy;realmLiveCopy=function(){const d=l0();if(!d)return d;const mine=d.others&&d.others[realmMe()];d.others=realmMerge(Object.assign({},d.others||{}),REALM.others);if(mine)d.others[realmMe()]=mine;return d;};}
{const k0=realmKeep;realmKeep=function(d){if(d&&d.others)realmMerge(d.others,REALM.others);else if(d)d.others=Object.assign({},REALM.others);return k0(d);};}
// taking over: the players' data comes from the copy (now up to date); merge in anything newer that arrived meanwhile
{const b0=realmBecomeHost;realmBecomeHost=function(n,a,d,why){if(d){d.others=realmMerge(Object.assign({},d.others||{}),REALM.others);}const r=b0(n,a,d,why);
  try{realmMerge(SRV.players,REALM.others);delete SRV.players[realmMe()];}catch(e){}return r;};}
// leaving a Realm: forget other players' data (it is in the copy now)
{const t0=toMenu;toMenu=function(){const r=t0.apply(this,arguments);REALM.others={};REALM.othersT=0;return r;};}

// ---------- signing in, from the title screen ----------
// The account system (15za_accounts.js) was only in Options. Now the title screen has a Sign In button that shows who you are,
// and hosting a server asks you to sign in too, so your name is yours on your own servers and Realms as well.
{const dr=$('dressBtn');if(dr){const b=document.createElement('button');b.className='sbtn';b.id='accMenuBtn';b.textContent='Sign In';dr.insertAdjacentElement('afterend',b);
  b.addEventListener('click',()=>{sfx('click');if(!ACC.name){dlgSignIn(null);return;}
    dlgShow(`<h3>Account</h3><div class="note" style="font-size:1.15em">Signed in as <b>${esc(ACC.name)}</b></div>
      <div class="note">Your name and password are your account on every device. Servers and Realms remember you by it: your things are kept under it, and nobody else can join as you.</div>
      <div class="row"><button class="btn small" data-ok id="acm_ok">Done</button><button class="btn small" id="acm_out">Sign Out</button></div>`,box=>{
      box.querySelector('#acm_ok').addEventListener('click',()=>{sfx('click');dlgClose();});
      box.querySelector('#acm_out').addEventListener('click',()=>{sfx('click');accSignOut();dlgClose();});});});}}
function accMenuLabel(){const b=$('accMenuBtn');if(!b)return;const t=ACC.name?'Signed in: '+ACC.name:'Sign In';if(b.dataset.t===t&&b.firstChild)return;b.dataset.t=t;try{pxSet(b,t,'#404040',false);}catch(e){b.textContent=t;}b.setAttribute('aria-label',t);}
{const a0=accShowName;accShowName=function(){a0();accMenuLabel();};}
accMenuLabel();
// hosting a server (or opening a Realm) needs an account too
{const h0=dlgHost;dlgHost=function(where){if(!ACC.d){dlgSignIn(()=>dlgHost(where));return;}return h0(where);};}
