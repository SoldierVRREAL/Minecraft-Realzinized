// ================= Everything runs from Obesebaby =================
// A player whose name is Obesebaby (any capitals) scares every creature: anything that comes within 16 blocks of them turns
// and runs, faster than a sprint, until it is about 24 blocks away. While running it doesn't attack, shoot or explode.
// Flying creatures fly off and sea creatures swim off. Boats, minecarts, armour stands and the like don't move, and neither
// does an animal someone is riding or has on a lead.
// The host runs the creatures, so this works the same in single player, on servers and on Realms.
const SCARY_NAMES=new Set(['obesebaby']);
const isScary=q=>!!q&&q.kind==='player'&&q.alive&&!q.bat&&!q.spectator&&SCARY_NAMES.has(String(q.name||'').trim().toLowerCase());
function scaryNear(e){let best=null,bd=e.scaredOf?24:16;for(const q of ents){if(!isScary(q))continue;const d=dist(q.pos,e.pos);if(d<bd){bd=d;best=q;}}return best;}
{const u0=updateMob;updateMob=function(e,dt){const T=MOB_T[e.mob]||{};
  if(T.kind==='object'||e.riderId||e.leash||e.deathT!=null){e.scaredOf=null;return u0.apply(this,arguments);}
  const q=scaryNear(e);if(!q){if(e.scaredOf){e.scaredOf=null;e.target=null;if(e.ai)e.ai.goal=null;}return u0.apply(this,arguments);}
  e.scaredOf=q.id;runFrom(e,dt,q,T);};}
function runFrom(e,dt,q,T){
  if(!chunkReadyAt(e.pos[0],e.pos[2])){e.rpos=e.pos;return;}
  tickEffects(e,dt);
  if(T.fireproof||T.sea)e.fire=0;else{if(e.inLava){e.fire=15;hurt(e,4,null,'lava');}if(e.inWater)e.fire=0;}
  if(e.fire>0){e.fire-=dt;e.fireT=(e.fireT||0)+dt;if(e.fireT>=1){e.fireT=0;hurt(e,1,null,'fire');}}
  if(!e.alive)return;
  // too scared to fight
  e.target=null;e.fuse=0;e.angry=0;e.panic=1;e.fleeFrom=q;if(e.ai)e.ai.goal=null;
  let dx=e.pos[0]-q.pos[0],dz=e.pos[2]-q.pos[2];const L=Math.hypot(dx,dz);if(L<.05){const a=(e.id.length*1.7)%(Math.PI*2);dx=Math.cos(a);dz=Math.sin(a);}else{dx/=L;dz/=L;}
  const face=Math.atan2(-dx,-dz);
  const turn=s=>{e.bodyYaw=(e.bodyYaw||0)+angTo(e.bodyYaw||0,face)*Math.min(1,dt*s);e.headYaw=e.bodyYaw;e.yaw=e.bodyYaw;e.pitch=0;};
  // flying creatures (the Ghast, the Ender Dragon): straight off and a little upwards
  if(T.fly||e.mob==='dragon'){const sp=e.mob==='dragon'?16:7;const ty=clamp(q.pos[1]+12,e.mob==='dragon'?60:34,120);const vy=clamp((ty-e.pos[1])*.6,-4,4);
    const np=[e.pos[0]+dx*sp*dt,e.pos[1]+vy*dt,e.pos[2]+dz*sp*dt];const b=getB(Math.floor(np[0]),Math.floor(np[1]+1),Math.floor(np[2]));
    if(b&&BD[b].solid)np[1]=e.pos[1]+sp*dt;   // something in the way: go up over it
    e.vel=[dx*sp,vy,dz*sp];e.pos=np;e.rpos=e.pos;turn(6);return;}
  // sea creatures: swim off (they keep flopping as usual on land)
  if(T.sea){const inW=typeof seaWaterAt==='function'?seaWaterAt(e.pos[0],e.pos[1]+(e.eh||.5)*.5,e.pos[2]):e.inWater;e.inWater=inW;
    if(inW){const sp=T.sea==='fish'||T.sea==='squid'?5:7;const np=[e.pos[0]+dx*sp*dt,e.pos[1],e.pos[2]+dz*sp*dt];
      if(seaWaterAt(np[0],np[1]+(e.eh||.5)*.5,np[2])){e.pos=np;}
      else{// a wall or the shore: slide along it, or dive
        const side=[e.pos[0]-dz*sp*dt,e.pos[1],e.pos[2]+dx*sp*dt];if(seaWaterAt(side[0],side[1]+(e.eh||.5)*.5,side[2]))e.pos=side;else if(seaWaterAt(e.pos[0],e.pos[1]-.6,e.pos[2]))e.pos=[e.pos[0],e.pos[1]-sp*dt*.5,e.pos[2]];}
      if(e.sv)e.sv=[dx*sp,0,dz*sp];e.vel=[dx*sp,0,dz*sp];e.mot=[0,0,0];e.rpos=e.pos;turn(8);return;}
    e.scaredOf=null;return seaFallback(e,dt);}
  // everything else runs, a bit faster than a sprinting player
  let wx=dx,wz=dz;e.jump=false;
  // don't run straight into lava or off a big drop: try the sides first
  const bad=(x,z)=>{const ax=Math.floor(e.pos[0]+x*(e.hw+.6)),az=Math.floor(e.pos[2]+z*(e.hw+.6)),ay=Math.floor(e.pos[1]);let drop=0;while(drop<6&&!(getB(ax,ay-1-drop,az)&&BD[getB(ax,ay-1-drop,az)].solid))drop++;
    return drop>=6||getB(ax,ay,az)===B.LAVA||getB(ax,ay-1,az)===B.LAVA;};
  if(!T.fireproof&&bad(wx,wz)){const s=e.scSide||(e.scSide=(e.id.charCodeAt(e.id.length-1)&1)?1:-1);const L1=[-dz*s,dx*s],L2=[dz*s,-dx*s];
    if(!bad(...L1)){wx=L1[0];wz=L1[1];}else if(!bad(...L2)){wx=L2[0];wz=L2[1];}else{wx=wz=0;}}
  // blocked by a wall it can't jump: run along it
  if(e.collidedH&&e.onGround&&e.scStuck>.6){const s=e.scSide||1;wx=-dz*s;wz=dx*s;}
  e.scStuck=e.collidedH?(e.scStuck||0)+dt:0;if(e.scStuck>2.5){e.scStuck=0;e.scSide=-(e.scSide||1);}
  if((wx||wz)&&e.collidedH&&e.onGround&&!T.climb)e.jump=true;
  if(e.inWater||e.inLava)e.jump=true;
  e.spdK=Math.max(1.35,T.flee||0)*(e.baby?1.2:1);physics(e,dt,wx,wz);
  if(T.climb&&e.collidedH&&(wx||wz)){e.mot[1]=Math.max(e.mot[1],.2);e.fallDist=0;}
  if(T.slowFall&&!e.onGround&&e.mot[1]<-.1){e.mot[1]=-.1;e.fallDist=0;}
  turn(10);}
// a sea creature that has ended up on land: let its own code flop it about
function seaFallback(e,dt){try{if(typeof seaUpdate==='function')return seaUpdate(e,dt);}catch(err){}e.rpos=e.pos;}
