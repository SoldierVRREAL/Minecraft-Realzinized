// ================= Eight new creatures =================
//   Moss Golem         - a peaceful forest protector: an old stone golem overgrown with moss. It fights monsters near it, and
//                        only fights you if you hit it.
//   Cave Merchant      - a rare trader deep underground. Right click him to trade emeralds for useful things (and sell him what you dig up).
//   Void Stalker       - a purple shadow that hunts around ruins at night. It teleports behind you.
//   Crystal Beetle     - a harmless glowing beetle of the Crystal Fields with crystals growing on its back.
//   Ash Walker         - a charred walker of the Ashlands, still smouldering. Its hits set you on fire. It is out in the day too.
//   Deep Sea Guardian  - guards the sunken ruins of the Abyssal Reef. It charges up a beam and fires it at swimmers.
//   Dream Fox          - a lavender fox of the Dreamshroom Woods. Tame it with Sweet Berries and it follows you and fights for you.
//   Ancient Knight     - a knight in old armour who never left the ruins. Tough (its armour takes a lot of each hit) and strong.
// The models are the game's own (iron golem, villager, guardian, ocelot, enderman, zombie) with their pack textures recoloured;
// the beetle has its own model and skin.
Object.assign(MOB_T,{
  moss_golem:{name:'Moss Golem',hp:80,hw:.7,eh:2.7,model:'mgolem',kind:'neutral',spd:.3,chase:.55,dmg:9,drops:[['b'+B.VINE,1,3],['b'+B.MOSSY,1,3]],rare:[['b'+B.POPPY,.5]],xp:8,col:'#6a7a5a',noKB:true},
  cave_merchant:{name:'Cave Merchant',hp:20,hw:.3,eh:1.95,model:'villager3',kind:'passive',spd:.3,flee:.9,drops:[['emerald',0,2]],xp:0,col:'#5a4030',glow:.25},
  void_stalker:{name:'Void Stalker',hp:40,hw:.3,eh:2.9,model:'enderman',kind:'hostile',spd:.75,chase:1.3,dmg:7,hitFx:[['weakness',6,0]],drops:[['ender_pearl',0,1]],rare:[['ancient_relic',.04]],xp:8,col:'#2a1040',glow:.15},
  crystal_beetle:{name:'Crystal Beetle',hp:8,hw:.35,eh:.55,model:'beetle',kind:'passive',spd:.35,flee:1.1,drops:[['crystal_shard',1,2]],xp:2,col:'#3a7ad8',glow:.8},
  ash_walker:{name:'Ash Walker',hp:24,hw:.3,eh:1.95,model:'zombie',kind:'hostile',spd:.75,dmg:4,fireproof:true,hitFx:[['ignite',4,0]],drops:[['coal',0,2]],rare:[['blaze_powder',.05]],xp:6,snd:'zombie',col:'#3a2a24',glow:.35},
  deep_sea_guardian:{name:'Deep Sea Guardian',hp:40,hw:.6,eh:.9,model:'guardian3',kind:'hostile',spd:.4,dmg:6,drops:[['prismarine_shard',0,2],['raw_fish',0,1]],rare:[['prismarine_crystals',.4],['heart_of_the_sea',.03]],xp:10,col:'#5a8a80',sea:'guardian',fireproof:true},
  dream_fox:{name:'Dream Fox',hp:12,hw:.3,eh:.7,model:'ocelot3',kind:'passive',spd:.45,flee:1.4,chase:1.1,dmg:3,drops:[],rare:[['dreamshroom_spores',.5]],xp:3,col:'#b090e0',glow:.3,scale:1.1},
  ancient_knight:{name:'Ancient Knight',hp:40,hw:.3,eh:1.95,model:'zombie',kind:'hostile',spd:.7,chase:1.05,dmg:7,drops:[['iron_ingot',0,2],['bone',0,2]],rare:[['ancient_relic',.2],['iron_sword',.08]],xp:10,snd:'skeleton',col:'#8a8e98'}});
const MOBS3=['moss_golem','cave_merchant','void_stalker','crystal_beetle','ash_walker','deep_sea_guardian','dream_fox','ancient_knight'];
for(const k of MOBS3){MOB_TYPES.push(k);MOB_TEXKEYS.push(k);}
MOB_SND.moss_golem={say:[],hurt:['mob/irongolem/walk'],death:['mob/irongolem/walk']};MOB_SND.deep_sea_guardian={hurt:['entity/fish/hurt'],death:['ambient/underwater/additions/animal']};
for(const [k,a,b] of [['moss_golem','#56664a','#3f9a3c'],['cave_merchant','#5a4030','#30c060'],['void_stalker','#1a0a2a','#a040f0'],['crystal_beetle','#2a5ab0','#90e8ff'],
  ['ash_walker','#2a2020','#f07a20'],['deep_sea_guardian','#5a8a80','#f0a050'],['dream_fox','#b090e0','#f0e0ff'],['ancient_knight','#8a8e98','#d8a838']])
  item('spawn_egg_'+k,{name:'Spawn '+MOB_T[k].name,type:'mat',stack:64,color:a,color2:b,spawn:k,tip:['Right click the ground to spawn a '+MOB_T[k].name]});
Object.assign(PASSIVE_BY,{crystalf:['crystal_beetle','crystal_beetle','sheep','deer'],dream:['dream_fox']});PASSIVE_BY.crystal.push('crystal_beetle');
Object.assign(HOSTILE_BY,{ashlands:['ash_walker','ash_walker','magma'],crimson:['void_stalker','ancient_knight'],bone:['ancient_knight','void_stalker'],jungle:['void_stalker'],dream:['void_stalker'],hollow:['ice_wolf','void_stalker']});
HOSTILE_BY.ashen.push('ash_walker');

// ---------- models (vanilla 1.8 geometry) ----------
Object.assign(MOB_TEXSZ,{mgolem:[128,128],villager3:[64,64],guardian3:[64,64],ocelot3:[64,32],beetle:[64,32]});
MOB_MODELS.mgolem={head:{p:[0,-7,-2],b:[[-4,-12,-5.5,8,10,8,0,0],[-1,-5,-7.5,2,4,2,24,0]]},body:{p:[0,-7,0],b:[[-9,-2,-6,18,12,11,0,40],[-4.5,10,-3,9,5,6,0,70,.5]]},
  rarm:{p:[0,-7,0],b:[[-13,-2.5,-3,4,30,6,60,21]]},larm:{p:[0,-7,0],b:[[9,-2.5,-3,4,30,6,60,58]]},lleg:{p:[-4,11,0],b:[[-3.5,-3,-3,6,16,5,37,0]]},rleg:{p:[5,11,0],b:[[-3.5,-3,-3,6,16,5,60,0,0,true]]}};
MOB_MODELS.villager3={head:{p:[0,0,0],b:[[-4,-10,-4,8,10,8,0,0],[-1,-3,-6,2,4,2,24,0]]},body:{p:[0,0,0],b:[[-4,0,-3,8,12,6,16,20],[-4,0,-3,8,18,6,0,38,.5]]},
  arms:{p:[0,3,-1],r:[-.75,0,0],b:[[-8,-2,-2,4,8,4,44,22],[4,-2,-2,4,8,4,44,22,0,true],[-4,2,-2,8,4,4,40,38]]},rleg:{p:[-2,12,0],b:[[-2,0,-2,4,12,4,0,22]]},lleg:{p:[2,12,0],b:[[-2,0,-2,4,12,4,0,22,0,true]]}};
MOB_MODELS.ocelot3={head:{p:[0,15,-9],b:[[-2.5,-2,-3,5,4,5,0,0],[-1.5,0,-4,3,2,2,0,24],[-2,-3,0,1,1,2,0,10],[1,-3,0,1,1,2,6,10]]},body:{p:[0,12,-10],r:[HP2,0,0],b:[[-2,3,-8,4,16,6,20,0]]},
  tail1:{p:[0,15,8],r:[.9,0,0],b:[[-.5,0,0,1,8,1,0,15]]},tail2:{p:[0,20,14],r:[1.73,0,0],b:[[-.5,0,0,1,8,1,4,15]]},
  bl:{p:[1.1,18,5],b:[[-1,0,1,2,6,2,8,13]]},br:{p:[-1.1,18,5],b:[[-1,0,1,2,6,2,8,13]]},fl:{p:[1.2,13.8,-5],b:[[-1,0,0,2,10,2,40,0]]},fr:{p:[-1.2,13.8,-5],b:[[-1,0,0,2,10,2,40,0]]}};
{const G={body:{p:[0,0,0],b:[[-6,10,-8,12,12,16,0,0],[-8,10,-6,2,12,12,0,28],[6,10,-6,2,12,12,0,28,0,true],[-6,8,-6,12,2,12,16,40],[-6,22,-6,12,2,12,16,40]]},
    eye:{p:[0,0,-8.25],b:[[-1,15,0,2,2,1,8,0]]},tail:{p:[0,16,7],b:[[-2,-2,0,4,4,8,40,0],[-1.5,-1.5,7,3,3,7,0,54],[-1,-1,13,2,2,6,41,32],[0,-4.5,16,1,9,9,25,19]]}};
  const rx=[1.75,.25,0,0,.5,.5,.5,.5,1.25,.75,0,0],ry=[0,0,0,0,.25,1.75,1.25,.75,0,0,0,0],rz=[0,0,.25,1.75,0,0,0,0,0,0,.75,1.25],px=[0,0,8,-8,-8,8,8,-8,0,0,8,-8],py=[-8,-8,-8,-8,0,0,0,0,8,8,8,8],pz=[8,-8,0,0,-8,-8,8,8,8,-8,0,0];
  for(let i=0;i<12;i++)G['s'+i]={p:[px[i],16+py[i],pz[i]],r:[Math.PI*rx[i],Math.PI*ry[i],Math.PI*rz[i]],b:[[-1,-4.5,-1,2,9,2,0,0]]};MOB_MODELS.guardian3=G;}
{const L={};for(let i=0;i<6;i++){const s=i<3?1:-1,z=[-3,0,3][i%3];L['l'+i]={p:[4*s,20,z],r:[0,0,.45*s],b:[[s>0?0:-4,0,-.5,4,1,1,40,10]]};}
  MOB_MODELS.beetle=Object.assign({body:{p:[0,0,0],b:[[-4,16,-5,8,5,10,0,0]]},head:{p:[0,19,-5],b:[[-2.5,-2,-3,5,4,3,36,0],[-2.5,1,-4,1,1,1,52,0],[1.5,1,-4,1,1,1,52,0],[-2,-5,-3,1,3,1,56,0],[1,-5,-3,1,3,1,56,0]]},
    gems:{p:[0,0,0],b:[[-1,12,-2,2,4,2,0,20],[-3,14,1,2,2,2,8,20],[1.5,13,0,2,3,2,16,20],[-.5,14,2.5,1,2,1,24,20]]}},L);}
// the animation of each model, set just before it is drawn
const tri=(x,n)=>(Math.abs(x%n-n*.5)-n*.25)/(n*.25);
{const d0=drawMob;drawMob=function(e){const T=MOB_T[e.mob];if(!T||!MOBS3.includes(e.mob))return d0(e);
  const by=e.bodyYaw==null?e.yaw:e.bodyYaw,hY=-((e.headYaw==null?e.yaw:e.headYaw)-by),hX=-(e.pitch||0),ls=e.limbSwing||0,la=Math.min(1,e.limbAmt||0),C=Math.cos,sw=e.swing>0?Math.sin((1-e.swing)*Math.PI):0;
  const MD=MOB_MODELS[T.model];const rp=e.rpos||e.pos;
  if(T.model==='mgolem'){MD.head.r=[hX,hY,0];const t=tri(ls,13)*la;MD.rarm.r=[(-.2+1.5*t)*1-sw*1.6,0,0];MD.larm.r=[(-.2-1.5*t)-sw*1.6,0,0];MD.lleg.r=[-1.5*t,0,0];MD.rleg.r=[1.5*t,0,0];}
  else if(T.model==='villager3'){MD.head.r=[hX,hY,0];MD.rleg.r=[C(ls*.6662)*1.4*la*.5,0,0];MD.lleg.r=[C(ls*.6662+Math.PI)*1.4*la*.5,0,0];}
  else if(T.model==='ocelot3'){MD.head.r=[hX,hY,0];const a=ls*.6662;MD.bl.r=[C(a)*la,0,0];MD.br.r=[C(a+.3)*la,0,0];MD.fl.r=[C(a+Math.PI+.3)*la,0,0];MD.fr.r=[C(a+Math.PI)*la,0,0];
    MD.tail2.r=[1.73+Math.PI/4*C(ls)*la,0,0];MD.tail1.r=[.9+(e.owner?-.3:0),0,0];}
  else if(T.model==='beetle'){MD.head.r=[hX*.5,hY*.5,0];for(let i=0;i<6;i++){const s=i<3?1:-1;MD['l'+i].r=[0,C(ls*1.6+i*2.1)*.5*la,.45*s+Math.abs(Math.sin(ls*1.6+i))*.2*la*s];}}
  else if(T.model==='guardian3'){const t=perfT+e.id.length;MD.tail.r=[0,Math.sin(t*2)*.35,0];const ext=e.color>0?0:Math.sin(t*1.3)*.5+.5;
    const px=[0,0,8,-8,-8,8,8,-8,0,0,8,-8],py=[-8,-8,-8,-8,0,0,0,0,8,8,8,8],pz=[8,-8,0,0,-8,-8,8,8,8,-8,0,0];
    for(let i=0;i<12;i++){const f=1+Math.cos(t*1.5+i)*.01-ext*.35;MD['s'+i].p=[px[i]*f,16+py[i]*f,pz[i]*f];}}
  // embers rising off Ash Walkers; motes of purple round Void Stalkers
  if(e.deathT==null&&Math.random()<.25){if(e.mob==='ash_walker')spawnParticles(rp[0]+(Math.random()-.5)*.6,rp[1]+.4+Math.random()*1.4,rp[2]+(Math.random()-.5)*.6,1,[1,.45+Math.random()*.3,.1],.4);
    else if(e.mob==='void_stalker')spawnParticles(rp[0]+(Math.random()-.5)*.8,rp[1]+Math.random()*2.8,rp[2]+(Math.random()-.5)*.8,1,[.6,.2,.9],.5);}
  if(T.sea){const s=T.sea;T.sea=null;try{d0(e);}finally{T.sea=s;}guardBeamFx(e);return;}
  return d0(e);};}

// ---------- textures, from the pack's own creatures ----------
function mob3Raw(get,p){return get('textures/entity/'+p+'.png').then(i=>i?dvFull(i):null,()=>null);}
{const p0=packLoadMobs;packLoadMobs=async function(get){const n=await p0(get);try{const M=PACK.mobs=PACK.mobs||{};
    const golem=await mob3Raw(get,'iron_golem');if(golem){const c=dvPal(golem,'1a2416 34422c 506048 6c7c60 8e9c80',(r,g,b)=>!(g>r+14&&g>b+6)&&!(r>g+40));const g=c.getContext('2d'),w=c.width,px=w/128;
      for(let i=0;i<900;i++){const x=hash2(i,1,3601)*w|0,y=hash2(i,2,3602)*w|0;const v=hash2(i,3,3603);g.fillStyle=v<.5?'#3a7a2a':v<.8?'#4e9a36':'#2a5a20';g.fillRect(x,y,px*(1+(v*2|0)),px);}M.moss_golem=c;}
    const smith=await mob3Raw(get,'villager/smith');if(smith)M.cave_merchant=imgToCanvas(smith,64,64,0,0,smith.width,smith.height);
    const ender=await mob3Raw(get,'enderman/enderman');if(ender)M.void_stalker=imgToCanvas(dvPal(ender,'08020e 1c0830 34104e 52207a 7a3ab0'),64,32,0,0,ender.width,ender.width/2);
    const zombie=await mob3Raw(get,'zombie/zombie');
    if(zombie){const fit=c=>imgToCanvas(c,64,64,0,0,c.width,c.width);M.ash_walker=fit(dvPal(zombie,'0a0808 141010 1e1814 2a201a 3a2a20 6a3012 e8701c'));
      // the knight: a grey body under the pack's own iron armour, aged
      const base=fit(dvPal(zombie,'101012 26262c 3a3a42 50505a 6a6a74'));const g=base.getContext('2d');g.imageSmoothingEnabled=false;
      for(const L of ['iron_layer_2','iron_layer_1']){const a=await get('textures/models/armor/'+L+'.png');if(a)g.drawImage(a,0,0,a.width,a.height,0,0,64,32);}
      M.ancient_knight=tintCanvas(base,'#c8c4b8');}
    const guard=await mob3Raw(get,'guardian');if(guard)M.deep_sea_guardian=imgToCanvas(dvPal(guard,'0e2a30 1e4a50 3a7a74 6aa89a a8d8c4',(r,g,b)=>!(r>g+30)),64,64,0,0,guard.width,guard.width);
    const oc=await mob3Raw(get,'cat/ocelot');if(oc)M.dream_fox=imgToCanvas(dvPal(oc,'2a1440 5a3a8a 8a6ac0 b898e8 e8d8ff'),64,32,0,0,oc.width,oc.width/2);
    M.crystal_beetle=beetleTex();
  }catch(e){console.warn('mobs3 tex',e);}mobTexDirty=true;return n;};}
// the beetle's skin: a shiny blue shell, a dark head and pale crystals
function beetleTex(){const c=mkCanvas(64,32);const sh=(n,x,y,w,h)=>{const k=sN(x,y,3610,.2)*(n==='top'?1.1:n==='bottom'?.55:.85);const hl=n==='top'&&(x===Math.floor(w/2)||x===Math.floor(w/2)-1)?.7:1;
    const sp=hash2(x,y,3611)>.9?1.35:1;return sC([40,90,210],k*sp/hl*(n==='top'&&y<2?.9:1));};
  seaPaint(c,0,0,8,5,10,sh);seaPaint(c,36,0,5,4,3,(n,x,y)=>sC([24,28,52],sN(x,y,3612,.2)));seaPaint(c,52,0,1,1,1,()=>[30,30,30]);seaPaint(c,56,0,1,3,1,()=>[20,24,40]);
  seaPaint(c,36,0,5,4,3,(n,x,y,w,h)=>n==='front'&&y===1&&(x===1||x===w-2)?[120,230,255]:null);
  const gem=(n,x,y)=>sC([150,225,255],sN(x,y,3613,.3)*(n==='top'?1.1:.9));for(const u of [0,8,16,24])seaPaint(c,u,20,2,4,2,gem);seaPaint(c,40,10,4,1,1,()=>[18,22,40]);return c;}
// without a pack, simple coloured skins
{const p0=procMobTex;procMobTex=function(k){if(k==='crystal_beetle')return beetleTex();const c=p0(k);if(MOB_TEXSZ[MOB_T[k]&&MOB_T[k].model]){const S=MOB_TEXSZ[MOB_T[k].model];if(c.width!==S[0]||c.height!==S[1]){const o=mkCanvas(S[0],S[1]);const g=o.getContext('2d');g.drawImage(c,0,0,S[0],S[1]);return o;}}return c;};}

// ---------- behaviour ----------
{const u0=updateMob;updateMob=function(e,dt){const k=e.mob;
  if(k==='moss_golem'&&e.alive&&!e.owner){if(e.target&&e.target.kind==='mob'&&(!e.target.alive||!mobs.includes(e.target))){e.target=null;e.angry=0;}e.gT=(e.gT||0)-dt;if(e.gT<=0){e.gT=.5;if(!(e.target&&e.target.alive&&e.angry>0)){let best=null,bd=16;for(const m of mobs){if(!m.alive||m===e||MOB_T[m.mob].kind!=='hostile'||MOB_T[m.mob].sea)continue;const d=dist(m.pos,e.pos);if(d<bd){bd=d;best=m;}}if(best){e.target=best;e.angry=20;}}}}
  const cd0=e.atkCD||0;const r=u0(e,dt);
  if(!e.alive)return r;
  // a Moss Golem's blow throws what it hits into the air
  if(k==='moss_golem'&&e.atkCD===1&&cd0!==1&&e.target&&e.target.kind==='mob'&&e.target.mot){e.target.mot[1]=.6;}
  if(k==='void_stalker')stalkerAI(e,dt);
  if(k==='cave_merchant'){const q=nearestPlayer(e,4);if(q){e.mot[0]*=.5;e.mot[2]*=.5;const want=Math.atan2(-(q.pos[0]-e.pos[0]),-(q.pos[2]-e.pos[2]));e.bodyYaw+=angTo(e.bodyYaw,want)*Math.min(1,dt*4);e.headYaw=e.yaw=e.bodyYaw;}}
  return r;};}
function stalkerTP(e,x,y,z){const from=e.pos.slice();spawnParticles(from[0],from[1]+1.4,from[2],24,[.55,.15,.85],1.6);e.pos=[x,y,z];e.mot=[0,0,0];e.prev=null;spawnParticles(x,y+1.4,z,24,[.55,.15,.85],1.6);
  mobSndRaw(e,['mob/endermen/portal','mob/enderman/portal']);}
function stalkerAI(e,dt){const t=e.target;e.tpT=(e.tpT==null?3+Math.random()*3:e.tpT)-dt;if(!t||!t.alive||e.tpT>0)return;const d=dist(t.pos,e.pos);if(d<5||d>28){e.tpT=1;return;}e.tpT=4+Math.random()*4;
  // appear behind them
  const yaw=t.yaw||0;for(const a of [0,.7,-.7,1.4,-1.4]){const bx=t.pos[0]+Math.sin(yaw+a)*2.6,bz=t.pos[2]+Math.cos(yaw+a)*2.6;for(let dy=1;dy>=-4;dy--){const y=Math.floor(t.pos[1])+dy;if(floorOk(Math.floor(bx),y,Math.floor(bz))&&openAt(Math.floor(bx),y+2,Math.floor(bz))){stalkerTP(e,Math.floor(bx)+.5,y,Math.floor(bz)+.5);return;}}}}
{const h0=mobHurt;mobHurt=function(e,src,cause){const r=h0(e,src,cause);if(e.mob==='void_stalker'&&e.alive&&Math.random()<.4){for(let k=0;k<8;k++){const x=Math.floor(e.pos[0]+(Math.random()-.5)*16),z=Math.floor(e.pos[2]+(Math.random()-.5)*16);
    for(let y=Math.floor(e.pos[1])+3;y>e.pos[1]-5;y--)if(floorOk(x,y,z)&&openAt(x,y+2,z)){stalkerTP(e,x+.5,y,z+.5);return r;}}}return r;};}
// armour: an Ancient Knight takes 40% less from every hit; the Moss Golem's stone body a quarter less
{const h0=hurt;hurt=function(e,amt,src,cause,kb,raw,ii){if(e&&e.mob==='ancient_knight'&&cause!=='void')amt*=.6;else if(e&&e.mob==='moss_golem'&&cause!=='void')amt*=.75;return h0(e,amt,src,cause,kb,raw,ii);};}
// the Deep Sea Guardian: keeps its distance from swimmers, charges its beam for two seconds and fires
{const s0=seaUpdate;seaUpdate=function(e,dt){if(MOB_T[e.mob]&&MOB_T[e.mob].sea==='guardian'){seaInit(e);if(chunkReadyAt(e.pos[0],e.pos[2])&&e.alive&&seaWaterAt(e.pos[0],e.pos[1]+e.eh*.5,e.pos[2]))guardAI(e,dt,e.sea);}return s0(e,dt);};}
function guardAI(e,dt,S){const t=seaPrey(e,20);S.beam=S.beam||0;
  if(t){const d=dist(t.pos,e.pos);const dir=[(e.pos[0]-t.pos[0])/(d||1),(e.pos[1]-t.pos[1])/(d||1),(e.pos[2]-t.pos[2])/(d||1)];const want=[t.pos[0]+dir[0]*8,t.pos[1]+1+dir[1]*3,t.pos[2]+dir[2]*8];
    seaSteer(e,dt,want,d>12?2.2:d<6?1.6:.4,2);const see=d<16&&canSee(e,t);
    if(S.beam<0)S.beam=Math.min(0,S.beam+dt);else if(see){S.beam+=dt;if(S.beam>=2){S.beam=-2.5;damage(t,Math.max(1,6*diffMul()),e,'magic',null,true);mobSndRaw(e,['random/orb']);}}else S.beam=0;
    e.color=S.beam>0?Math.ceil(S.beam*10):0;e.gtgt=t.id;}
  else{e.color=0;S.beam=0;if(!S.goal||S.t>S.next||dist(S.goal,e.pos)<.8){S.t=0;S.next=3+Math.random()*4;S.goal=seaGoal(S.home||e.pos,8,.8)||S.goal;}if(S.goal)seaSteer(e,dt,S.goal,1,1.5);}
  S.t+=dt;}
// the beam, drawn on every computer: from the guardian's eye to the nearest swimmer, purple turning yellow as it charges
function guardBeamFx(e){if(!(e.color>0)||e.deathT!=null)return;const rp=e.rpos||e.pos;let t=null,bd=17;for(const q of ents){if(q.kind!=='player'||!q.alive)continue;const d=dist(q.rpos||q.pos,rp);if(d<bd){bd=d;t=q;}}if(!t)return;
  const a=[rp[0],rp[1]+.5,rp[2]],tp=t.rpos||t.pos,b=[tp[0],tp[1]+1,tp[2]];const k=Math.min(1,e.color/20);const col=[.6+.4*k,.3+.6*k,1-.8*k];
  for(let i=0;i<3;i++){const f=Math.random();spawnParticles(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f,1,col,.05);}}

// ---------- the Dream Fox: Sweet Berries tame it ----------
{const i0=mobInteract;mobInteract=function(p,s){if(!INF||!p.alive)return i0(p,s);const m=lookMob(p,3.5);
  if(m&&m.mob==='dream_fox'&&s&&s.id==='sweet_berries'&&!m.owner){consume(p,p.sel);if(isHost()||dimLocal())mobAct(m,'tame3',p);else netSend(N.MOBUSE,{id:m.id,a:'tame3',by:p.id},'host');p.swing=1;return true;}
  if(m&&m.mob==='cave_merchant'&&m.alive){p.swing=1;merchantOpen(m);return true;}
  return i0(p,s);};}
{const a0=mobAct;mobAct=function(e,a,by){if(a!=='tame3')return a0(e,a,by);if(e.mob!=='dream_fox'||e.owner||!by)return;
  if(Math.random()<.34){e.owner=by.id;e.maxHp=20;e.health=20;e.angry=0;e.target=null;spawnParticles(e.pos[0],e.pos[1]+.8,e.pos[2],14,[.8,.6,1],1.5);if(by===player)chatMsg('Your Dream Fox will follow you and fight for you.','#d0a8ff',false);}
  else spawnParticles(e.pos[0],e.pos[1]+.8,e.pos[2],8,[.6,.6,.6],1.2,'poof');};}

// ---------- the Cave Merchant's trades ----------
const MERCHANT_BUY=[['diamond',1,8],['golden_apple',1,6],['ender_pearl',1,4],['name_tag',1,5],['potion_night_vision',1,3],['iron_pickaxe',1,5],['b'+B.TORCH,16,2],['bread',6,1],
  ['b'+B.GLOW_LAMP,4,2],['frost_shard',4,3],['crystal_shard',6,2],['saddle',1,6],['heart_of_the_sea',1,20],['dreamshroom_spores',4,2]];
const MERCHANT_SELL=[['coal',12,1],['iron_ingot',4,1],['gold_ingot',3,1],['bone',10,1],['crystal_shard',6,2],['frost_shard',4,2],['rotten_flesh',20,1],['string',12,1]];
function merchantTrades(e){const h=i=>hash2(i,(e.id||'').length*7+(e.id||'').charCodeAt(1)|0,3620+i);const pick=(L,n,s)=>L.filter(t=>ITEMS[t[0]]).map((t,i)=>[h(i+s),t]).sort((a,b)=>a[0]-b[0]).slice(0,n).map(x=>x[1]);
  const out=[];for(const [id,n,em] of pick(MERCHANT_BUY,4,0))out.push({give:['emerald',em],get:[id,n]});for(const [id,n,em] of pick(MERCHANT_SELL,3,50))out.push({give:[id,n],get:['emerald',em]});
  out.push({give:['ancient_relic',1],get:['emerald',8]});return out;}
const mtCount=(p,id)=>p.inv.reduce((a,s)=>a+(s&&s.id===id?s.count:0),0);
function mtTake(p,id,n){for(let i=0;i<p.inv.length&&n>0;i++){const s=p.inv[i];if(!s||s.id!==id)continue;const k=Math.min(n,s.count);s.count-=k;n-=k;if(s.count<=0)p.inv[i]=null;}}
function merchantOpen(e){const p=player;const T=merchantTrades(e);const nm=id=>(ITEMS[id]&&ITEMS[id].name)||id;
  const row=(t,i)=>`<div class="row" style="justify-content:space-between;gap:10px;margin:4px 0"><span>${t.give[1]} ${esc(nm(t.give[0]))} &rarr; <b>${t.get[1]} ${esc(nm(t.get[0]))}</b></span><button class="btn small" data-tr="${i}">Trade</button></div>`;
  dlgShow(`<h3>Cave Merchant</h3><div class="note">"Not many come down this deep. What are you buying?"</div><div id="mt_rows">${T.map(row).join('')}</div><div class="note" id="mt_st" style="min-height:1.2em"></div>
    <div class="row"><button class="btn small" data-ok id="mt_ok">Done</button></div>`,b=>{
    const upd=()=>{for(const btn of b.querySelectorAll('[data-tr]')){const t=T[+btn.dataset.tr];btn.disabled=p.gm!=='creative'&&mtCount(p,t.give[0])<t.give[1];}};upd();
    for(const btn of b.querySelectorAll('[data-tr]'))btn.addEventListener('click',()=>{const t=T[+btn.dataset.tr];if(!e.alive){dlgClose();return;}if(p.gm!=='creative'&&mtCount(p,t.give[0])<t.give[1])return;
      if(p.gm!=='creative')mtTake(p,t.give[0],t.give[1]);giveOrDrop(p,t.get[0],t.get[1]);sfx('pick');b.querySelector('#mt_st').textContent='Traded '+t.give[1]+' '+nm(t.give[0])+' for '+t.get[1]+' '+nm(t.get[0])+'.';upd();});
    b.querySelector('#mt_ok').addEventListener('click',()=>{sfx('click');dlgClose();});});}

// ---------- where they turn up (whoever runs the creatures) ----------
let mob3SpawnT=3;
function mob3Near(type,p,r){return mobs.some(m=>m.alive&&m.mob===type&&dist(m.pos,p.pos)<r);}
function mob3Spawn(dt){mob3SpawnT-=dt;if(mob3SpawnT>0)return;mob3SpawnT=3;if(DIM!=='overworld'||!INF||mobs.length>=50)return;
  const players=ents.filter(e=>e.kind==='player'&&e.alive&&!e.spectator);if(!players.length)return;const p=players[Math.random()*players.length|0];
  const k=BIOMES[biomeAt(p.pos[0],p.pos[2])].k;const ring=(a,b)=>{const t=Math.random()*6.283,r=a+Math.random()*(b-a);return [Math.floor(p.pos[0]+Math.cos(t)*r),Math.floor(p.pos[2]+Math.sin(t)*r)];};
  // Moss Golems: now and then in woods, by day
  if(['forest','birch','dark','redwood','crimson','jungle','taiga'].includes(k)&&dayAmt()>.5&&!mob3Near('moss_golem',p,96)&&Math.random()<.05){const [x,z]=ring(22,40);
    if(chunkReadyAt(x,z)&&BIOMES[biomeAt(x,z)].k===k){const y=surfY(x,z)+1;if(floorOk(x,y,z)&&openAt(x,y+2,z)&&openAt(x+1,y,z))spawnMob('moss_golem',[x+.5,y,z+.5]);}}
  // the Cave Merchant: deep underground, rarely
  if(p.pos[1]<SEA-14&&!mob3Near('cave_merchant',p,120)&&Math.random()<.03){for(let t=0;t<6;t++){const [x,z]=ring(10,22);if(!chunkReadyAt(x,z))continue;let y=Math.floor(p.pos[1])+4;
      for(let s=0;s<10;s++,y--){if(y<4)break;if(floorOk(x,y,z)&&(lightAt(x,y,z)>>4)<4&&y<surfY(x,z)-6){spawnMob('cave_merchant',[x+.5,y,z+.5]);if(p===player)chatMsg('You hear someone humming in the dark...','#c8b080',false);return;}}}}
  if(sDiff()<=0)return;
  // Ash Walkers roam the Ashlands by day as well
  if(k==='ashlands'&&mobs.filter(m=>m.alive&&m.mob==='ash_walker'&&dist(m.pos,p.pos)<48).length<4&&Math.random()<.35){const [x,z]=ring(18,32);if(chunkReadyAt(x,z)){const y=surfY(x,z)+1;if(floorOk(x,y,z))spawnMob('ash_walker',[x+.5,y,z+.5]);}}
  // Deep Sea Guardians: in the Abyssal Reef, when you swim there
  if(k==='abyss'&&(p.inWater||seaWaterAt(p.pos[0],p.pos[1]+.5,p.pos[2]))&&mobs.filter(m=>m.alive&&m.mob==='deep_sea_guardian'&&dist(m.pos,p.pos)<48).length<3&&Math.random()<.4){
    for(let t=0;t<6;t++){const [x,z]=ring(14,30);if(!chunkReadyAt(x,z))continue;const y=Math.floor(p.pos[1])-4-(Math.random()*8|0);const c=seaCol(x+.5,z+.5,y);if(!c||c.top-c.bot<4)continue;spawnMob('deep_sea_guardian',[x+.5,Math.max(c.bot+2,Math.min(c.top-2,y)),z+.5]);break;}}}
{const s0=mobSpawnTick;mobSpawnTick=function(dt){s0(dt);try{if(MATCH.mode==='survival')mob3Spawn(dt);}catch(e){console.error(e);}};}
// tamed Dream Foxes are saved like other pets (they have an owner); Moss Golems and merchants are left alone by the despawner when near a player
