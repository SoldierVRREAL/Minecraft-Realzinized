// ================= Waypoints =================
// Mark places (your home, a village, a portal...) and the game shows how far away each one is: a marker in the world with its
// name and distance, and an arrow at the edge of the screen when it is behind you or off to the side.
// Press B (or Waypoints in the game menu) to add, rename, hide or delete them. Where you last died is marked by itself.
// Your waypoints are yours: they are saved with your player (in your world, and on servers and Realms with your player data),
// so other players don't see them.
const WP_COLS=[['#ff5555','Red'],['#ffaa00','Orange'],['#ffff55','Yellow'],['#55ff55','Green'],['#55ffff','Aqua'],['#5588ff','Blue'],['#ff55ff','Pink'],['#ffffff','White']];
const WP={hud:true};
const WP_DIMN={overworld:'the Overworld',nether:'the Nether',end:'the End',pool:'the Poolrooms'};
function wpList(){if(!player)return [];if(!Array.isArray(player.wps))player.wps=[];return player.wps;}
// saved with the player
{const p0=playerSave;playerSave=function(p){const s=p0(p);if(s&&p&&Array.isArray(p.wps)&&p.wps.length)s.wps=p.wps.map(w=>({n:w.n,x:w.x,y:w.y,z:w.z,d:w.d,c:w.c,show:w.show!==false,auto:w.auto||undefined}));if(s&&p===player)s.wpHud=WP.hud;return s;};}
{const b0=beginSurvival;beginSurvival=function(o){const r=b0(o);try{const me=o&&o.me;if(player){player.wps=(me&&Array.isArray(me.wps))?me.wps.filter(w=>w&&typeof w.n==='string'&&isFinite(w.x)&&isFinite(w.y)&&isFinite(w.z)).slice(0,64).map(w=>({n:String(w.n).slice(0,24),x:Math.floor(w.x),y:Math.floor(w.y),z:Math.floor(w.z),d:w.d||'overworld',c:w.c||'#55ffff',show:w.show!==false,auto:w.auto})):[];
  WP.hud=!(me&&me.wpHud===false);}}catch(e){}return r;};}
// where you died
{const d0=onDeath;onDeath=function(m){try{const e=entById(m.id);if(e&&e===player&&e.alive&&INF&&MATCH.mode==='survival'){const L=wpList();const i=L.findIndex(w=>w.auto==='death');const w={n:'Last death',x:Math.floor(e.pos[0]),y:Math.floor(e.pos[1]),z:Math.floor(e.pos[2]),d:DIM,c:'#aaaaaa',show:true,auto:'death'};if(i>=0)L[i]=w;else L.push(w);}}catch(err){}return d0(m);};}
function wpAdd(name,col){const p=player;if(!p)return null;const L=wpList();if(L.length>=64){chatMsg('You have too many waypoints (64). Delete some first.','#ff5555',false);return null;}
  name=String(name||'').trim().slice(0,24)||('Waypoint '+(L.filter(w=>!w.auto).length+1));const w={n:name,x:Math.floor(p.pos[0]),y:Math.floor(p.pos[1]),z:Math.floor(p.pos[2]),d:DIM,c:col||WP_COLS[L.length%WP_COLS.length][0],show:true};
  const same=L.findIndex(q=>!q.auto&&q.n.toLowerCase()===name.toLowerCase());if(same>=0)L[same]=w;else L.push(w);return w;}
const wpDist=w=>player?Math.hypot(w.x+.5-player.pos[0],w.y-player.pos[1],w.z+.5-player.pos[2]):0;
const wpFmt=d=>d<1000?Math.round(d)+' m':(d/1000).toFixed(d<10000?2:1)+' km';

// ---------- on the screen ----------
function wpDraw(){if(!WP.hud||!INF||MATCH.mode!=='survival'||MATCH.state!=='play'||!player||hideGui)return;const L=wpList();if(!L.length)return;
  const yaw=player.yaw,f=[-Math.sin(yaw),-Math.cos(yaw)],rt=[Math.cos(yaw),-Math.sin(yaw)];const eyeP=camPos||player.pos;hc.save();
  const items=[];for(const w of L){if(w.show===false||w.d!==DIM)continue;const t=[w.x+.5,w.y+1.2,w.z+.5];const d=wpDist(w);items.push({w,t,d});}
  items.sort((a,b)=>b.d-a.d);   // the nearest is drawn last, on top
  for(const {w,t,d} of items){let p=project(t);const m=24;let edge=false;
    if(!p||p[0]<m||p[0]>W-m||p[1]<m+20||p[1]>H-m-60){edge=true;const dx=t[0]-eyeP[0],dz=t[2]-eyeP[2];const a=Math.atan2(dx*rt[0]+dz*rt[1],dx*f[0]+dz*f[1]);p=[W/2+Math.sin(a)*W*.44,H/2-Math.cos(a)*H*.40];
      // an arrow pointing the way
      hc.save();hc.translate(p[0],p[1]);hc.rotate(a);hc.fillStyle=w.c;hc.strokeStyle='rgba(0,0,0,.85)';hc.lineWidth=2;hc.beginPath();hc.moveTo(0,-14);hc.lineTo(9,4);hc.lineTo(0,0);hc.lineTo(-9,4);hc.closePath();hc.fill();hc.stroke();hc.restore();}
    else{// a diamond on the spot, fading a little when far
      const s=d<16?9:7;hc.globalAlpha=1;hc.fillStyle=w.c;hc.strokeStyle='rgba(0,0,0,.85)';hc.lineWidth=2;hc.beginPath();hc.moveTo(p[0],p[1]-s);hc.lineTo(p[0]+s,p[1]);hc.lineTo(p[0],p[1]+s);hc.lineTo(p[0]-s,p[1]);hc.closePath();hc.fill();hc.stroke();}
    const ly=edge?p[1]+20:p[1]-14;const label=w.n+'  '+wpFmt(d);hc.font='15px '+HFONT;const tw=hc.measureText(label).width;
    hc.fillStyle='rgba(0,0,0,.45)';hc.fillRect(p[0]-tw/2-4,ly-13,tw+8,18);txt(label,p[0],ly,15,w.c,'center');}
  hc.restore();}
{const d0=drawHUD;drawHUD=function(){d0.apply(this,arguments);try{wpDraw();}catch(e){}};}

// ---------- the waypoint list ----------
function wpOpen(fromPause){if(!INF||MATCH.mode!=='survival'||!player)return;WP.relock=!fromPause&&locked;WP.open=true;if(!fromPause){ASKOPEN=true;document.exitPointerLock&&document.exitPointerLock();}
  const close=()=>dlgClose();
  const render=b=>{const L=wpList();const here=player.pos.map(v=>Math.floor(v));
    const rows=L.map((w,i)=>{const other=w.d!==DIM;const d=other?'in '+(WP_DIMN[w.d]||w.d):wpFmt(wpDist(w));
      return `<div class="row" style="justify-content:space-between;gap:8px;margin:3px 0;align-items:center">
        <span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"><b style="color:${w.c}">&#9670;</b> <b>${esc(w.n)}</b> <span class="note" style="display:inline">${d} &middot; ${w.x}, ${w.y}, ${w.z}</span></span>
        <button class="btn small" data-show="${i}">${w.show===false?'Show':'Hide'}</button>${player.gm==='creative'&&!other?`<button class="btn small" data-go="${i}">Go</button>`:''}<button class="btn small" data-ren="${i}">Rename</button><button class="btn small" data-del="${i}">Delete</button></div>`;}).join('');
    b.innerHTML=`<h3>Waypoints</h3><div class="note">You are at ${here.join(', ')} in ${WP_DIMN[DIM]||DIM}.</div>
      <div class="row" style="gap:6px;align-items:center"><input id="wp_name" type="text" maxlength="24" placeholder="Name, like Home" style="flex:1;min-width:0">
        <select id="wp_col">${WP_COLS.map(([c,n],i)=>`<option value="${c}"${i===(L.length%WP_COLS.length)?' selected':''}>${n}</option>`).join('')}</select><button class="btn small" id="wp_add">Add here</button></div>
      <div id="wp_rows" style="max-height:46vh;overflow:auto;margin:6px 0">${rows||'<div class="note">No waypoints yet. Type a name and press Add here to mark where you are standing.</div>'}</div>
      <div class="row"><button class="btn small" id="wp_hud">Show on screen: ${WP.hud?'On':'Off'}</button><button class="btn small" data-ok id="wp_ok">Done</button></div>`;
    const nm=b.querySelector('#wp_name');
    const add=()=>{const w=wpAdd(nm.value,b.querySelector('#wp_col').value);if(w){sfx('click');chatMsg('Waypoint "'+w.n+'" set at '+w.x+', '+w.y+', '+w.z+'.','#55ff55',false);render(b);}};
    b.querySelector('#wp_add').addEventListener('click',add);nm.addEventListener('keydown',e=>{if(e.code==='Enter'){e.preventDefault();add();}});
    b.querySelector('#wp_hud').addEventListener('click',()=>{WP.hud=!WP.hud;sfx('click');render(b);});
    b.querySelector('#wp_ok').addEventListener('click',()=>{sfx('click');close();});
    for(const x of b.querySelectorAll('[data-show]'))x.addEventListener('click',()=>{const w=L[+x.dataset.show];w.show=w.show===false;sfx('click');render(b);});
    for(const x of b.querySelectorAll('[data-del]'))x.addEventListener('click',()=>{L.splice(+x.dataset.del,1);sfx('click');render(b);});
    for(const x of b.querySelectorAll('[data-go]'))x.addEventListener('click',()=>{const w=L[+x.dataset.go];if(player.gm!=='creative')return;player.pos=[w.x+.5,w.y,w.z+.5];player.mot=[0,0,0];player.vel=[0,0,0];player.fallDist=0;GZ.tp=perfT;sfx('click');close();});
    for(const x of b.querySelectorAll('[data-ren]'))x.addEventListener('click',()=>{const i=+x.dataset.ren,w=L[i];const row=x.closest('.row');
      row.innerHTML=`<input type="text" maxlength="24" value="${esc(w.n)}" style="flex:1;min-width:0"><button class="btn small">Save</button>`;const inp=row.querySelector('input');inp.focus();inp.select();
      const save=()=>{const v=inp.value.trim().slice(0,24);if(v)w.n=v;if(w.auto)delete w.auto;sfx('click');render(b);};row.querySelector('button').addEventListener('click',save);inp.addEventListener('keydown',e=>{if(e.code==='Enter'){e.preventDefault();save();}});});};
  dlgShow('<div></div>',b=>render(b),true);}
// closing it (Done, Escape or anything else that closes the box) hands the mouse back to the game
{const c0=dlgClose;dlgClose=function(){const r=c0.apply(this,arguments);if(WP.open){WP.open=false;ASKOPEN=false;for(const k in keys)keys[k]=false;if(WP.relock&&!padActive&&!touchActive&&MATCH.state==='play')lockPointer();WP.relock=false;}return r;};}
document.addEventListener('keydown',e=>{if(e.code==='Escape'&&WP.open&&SRV.dlgOpen){e.preventDefault();dlgClose();}},true);
// B opens it
document.addEventListener('keydown',e=>{if(e.code!=='KeyB'||e.repeat)return;if(e.target&&(e.target.tagName==='INPUT'||e.target.tagName==='SELECT'||e.target.tagName==='TEXTAREA'))return;
  if(!INF||MATCH.mode!=='survival'||MATCH.state!=='play'||!player||chestOpen||chatUI||ASKOPEN||SRV.dlgOpen||!$('pause').classList.contains('hidden'))return;e.preventDefault();wpOpen(false);});
// ...and so does a button in the game menu
{const gm=$('gmBtn');if(gm){const b=document.createElement('button');b.className='lbtn hidden';b.id='wpBtn';b.textContent='Waypoints';gm.insertAdjacentElement('afterend',b);try{setLbtn(b,'Waypoints');}catch(e){}
  b.addEventListener('click',()=>{sfx('click');wpOpen(true);});}}
{const sh=show;show=function(id){if(id==='pause'){const b=$('wpBtn');if(b)b.classList.toggle('hidden',!(INF&&MATCH.mode==='survival'&&MATCH.state==='play'&&!!player));}sh(id);};}
