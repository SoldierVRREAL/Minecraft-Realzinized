// ================= PookieG PvP (part 1 of the PookieG update: the arena and the game modes) =================
// A new mini game on the Battle screen (Mini Games), offline with bots or online on a Battle server. Pick a game:
//   PookieG's Arena  - a huge cyan arena: a crater of stepped walls, a raised middle ringed by a void moat crossed by four
//                      bridges, towers to climb, cover to hide behind, a spectator platform overhead and a ranked duel pad.
//                      Free for all, 1v1 duel, 2v2 or Red vs Blue. Every kill gets a burst of cyan.
//   Training Area    - target dummies that show the damage of every hit, your combo and your damage per second.
//   Sumo             - fists only, no damage: knock everyone off the platform. Last one on it wins.
//   Box Fight        - a compact glass box with cover; a sword, a bow and blocks to build with. Last one standing.
//   Bridge Battles   - two islands over the void. Build across and jump into the other team's goal; first to 3 goals.
//   SkyWars          - an island each, with a chest; better loot in the middle. Bridge over and fight. Last one standing.
//   Bed Wars         - protect your bed, buy gear with the iron, gold and emeralds from the generators (right click
//                      the emerald block at your base), break the other beds. No bed: no respawn.
//   Build Fight      - a big open platform and stacks of blocks: build cover, edit it, fight.
//   Crystal Training - cyan crystals pop up around the arena; hit them (sword or bow) before they move. Combos score more.
//   Combo Duel       - no damage, every hit counts: first to 25 hits wins.
//   Parkour PvP      - a jump course over the void; you can punch the others off. First to the finish wins.
// The arenas are this game's own, generated in code (the pictures sent were only a guide to the look).
N.PVP=79;
MG_NAMES.pvp='PookieG PvP';
const PVP_GAMES=[
  {id:'arena',name:"PookieG's Arena",rule:'last',teams:'opt',kit:'arena',desc:"A huge cyan arena: bridges over a void moat, towers, places to hide, a spectator platform. Free for all, 1v1, 2v2 or Red vs Blue."},
  {id:'training',name:'Training Area',rule:'train',bots:'dummies',kit:'train',desc:'Target dummies that show the damage of every hit, your combo and your damage per second. Leave from the game menu when you are done.'},
  {id:'sumo',name:'Sumo',rule:'last',noDmg:true,kb:1.4,noDrops:true,kit:'none',desc:'Fists only and no damage: knock everyone off the platform. The last one on it wins.'},
  {id:'box',name:'Box Fight',rule:'last',protect:true,kit:'box',desc:'A compact glass box with cover. A sword, a bow and blocks to build with. The last one standing wins.'},
  {id:'bridge',name:'Bridge Battles',rule:'bridge',teams:2,protect:true,noDrops:true,respawn:'always',kit:'bridge',desc:"Two islands over the void. Build across and jump into the other team's goal. The first team to 3 goals wins."},
  {id:'skywars',name:'SkyWars',rule:'last',kit:'none',desc:'An island each with a chest, and better loot in the middle. Bridge over and fight. The last one standing wins.'},
  {id:'bedwars',name:'Bed Wars',rule:'bed',teams:'bed',protect:true,respawn:'bed',kit:'bedwars',desc:'Protect your bed. Buy gear with iron, gold and emeralds from the generators at the emerald block shop. Break the other beds: without one, nobody respawns.'},
  {id:'build',name:'Build Fight',rule:'last',kit:'build',desc:'A big open platform and stacks of blocks. Build cover, edit it, fight. The last one standing wins.'},
  {id:'crystal',name:'Crystal Training',rule:'targets',bots:0,noDmg:true,noDrops:true,kit:'crystal',desc:'Cyan crystals pop up around the arena. Hit them with your sword or bow before they move. Quick hits in a row score more. 90 seconds.'},
  {id:'combo',name:'Combo Duel',rule:'hits',noDmg:true,kb:1,noDrops:true,kit:'none',desc:'No damage: every hit counts. The first to land 25 hits wins.'},
  {id:'parkour',name:'Parkour PvP',rule:'race',bots:0,noDmg:true,noDrops:true,kit:'none',desc:'A jump course over the void. Punch the others off as you go. Falling puts you back at your last gold checkpoint. First to the diamond finish wins.'}];
const PVP_TEAMS=[['ffa','Free for All'],['duel','1v1 Duel'],['pairs','2v2'],['rvb','Red vs Blue']];
const TEAM_COL=[['Red','#ff5555','WOOL'],['Blue','#5588ff','WOOL_BLUE'],['Green','#55ff55','WOOL_LIME'],['Yellow','#ffff55','WOOL_YELLOW'],['Aqua','#55ffff','WOOL_CYAN'],['Pink','#ff77dd','WOOL_PINK'],['Orange','#ffaa33','WOOL_ORANGE'],['White','#ffffff','WOOL_W']];
if(SET.pvpGame==null)SET.pvpGame='arena';if(SET.pvpTeams==null)SET.pvpTeams='ffa';
const pvpGame=()=>PVP_GAMES.find(g=>g.id===(MATCH.mode==='pvp'&&MATCH.pvp?MATCH.pvp.game:SET.pvpGame))||PVP_GAMES[0];
const isPvp=()=>MATCH.mode==='pvp'&&!!MATCH.pvp;
const PVP_BREAK=new Set([...Object.keys(B).filter(k=>/^WOOL/.test(k)).map(k=>B[k]),B.PLANKS,B.END_STONE,B.GLASS,B.OBSIDIAN,B.LADDER].filter(Boolean));
const isBedBlock=b=>b===B.BED||(VB.bed||[]).includes(b);

// ================================== maps ==================================
const PVB={c:B.WOOL_CYAN||B.PRISMARINE,lb:B.WOOL_LIGHT_BLUE||B.PRISMARINE,bl:B.WOOL_BLUE||B.LAPIS_BLOCK,w:B.QUARTZ,g:B.SGLASS_CYAN||B.GLASS,gl:B.SGLASS_LIGHT_BLUE||B.GLASS,l:B.SEA_LANTERN||B.GLOW,
  p:B.PRISM_BRICKS||B.PRISMARINE,d:B.DARK_PRISM||B.PRISMARINE,pr:B.PRISMARINE,lap:B.LAPIS_BLOCK,ice:B.PACKED_ICE||B.ICE,snow:B.SNOW||B.QUARTZ,cr:B.CORAL_CYAN||B.SEA_LANTERN};
{const g0=generateMap;generateMap=function(id,seed,extra){if(!String(id).startsWith('pvp_'))return g0.apply(this,arguments);
  const gid=String(id).slice(4);rs=(seed|0)||7;const info=(PVP_GEN[gid]||PVP_GEN.arena)(seed|0);info.id=id;mapInfo=info;computeLight();
  if(info.allLit)for(let i=0;i<light.length;i++)light[i]=(light[i]&15)|0xF0;return info;};}
{const n0=nextMapId;nextMapId=function(){if(SET.mode==='pvp')return 'pvp_'+(SET.pvpGame||'arena');return n0.apply(this,arguments);};}
const disc=(cx,y,cz,r,f)=>{const n=Math.ceil(r);for(let dz=-n;dz<=n;dz++)for(let dx=-n;dx<=n;dx++){const d=Math.hypot(dx,dz);if(d<=r)f(cx+dx,y,cz+dz,d,dx,dz);}};
const boxB=(x0,y0,z0,x1,y1,z1,b)=>{for(let y=y0;y<=y1;y++)for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++)setB(x,y,z,typeof b==='function'?b(x,y,z):b);};
// an island hanging in the void: grass on top, dirt then stone, tapering underneath
function pvpIsland(cx,y,cz,r,top,seed){disc(cx,y,cz,r,(x,yy,z,d)=>{const dep=Math.max(1,Math.round((1-d/r)*r*1.1+hash2(x,z,seed)*2));for(let k=0;k<=dep;k++)setB(x,y-k,z,k===0?(top||B.GRASS):k<3?B.DIRT:B.STONE);});}
function teamSpawnsAround(cx,cz,r,n,y,per,off){const out=[];for(let t=0;t<n;t++){const a=t/n*Math.PI*2+(off==null?Math.PI:off);const tx=cx+Math.cos(a)*r,tz=cz+Math.sin(a)*r;const L=[];
  for(let k=0;k<per;k++){const o=(k-(per-1)/2)*1.6;L.push([tx-Math.sin(a)*o+.5,y,tz+Math.cos(a)*o+.5,Math.atan2(-(cx-tx),-(cz-tz))]);}out.push(L);}return out;}
const PVP_GEN={
  // ---- PookieG's Arena ----
  arena(seed){setDims(112,64,112);const F=22,S=seed;
    for(let z=0;z<WZ;z++)for(let x=0;x<WX;x++){const d=Math.hypot(x+.5-CX,z+.5-CZ);if(d>54)continue;setB(x,0,z,B.BEDROCK);
      if(d>=34){// the crater: stepped walls in bands of blue, cyan and white
        const h=F+Math.floor((d-34)*1.5+fbm(x*.09,z*.09,S)*4);for(let y=1;y<=h;y++){const band=y+Math.floor(fbm(x*.13,z*.13,S+5)*3);setB(x,y,z,y<F?B.STONE:band%9<3?PVB.bl:band%9<6?PVB.c:(band%9<8?PVB.w:PVB.lb));}}
      else if(d>=23){for(let y=1;y<F;y++)setB(x,y,z,y<F-3?B.STONE:PVB.d);const a=Math.atan2(z-CZ,x-CX);const ring=Math.floor(d)%4;setB(x,F-1,z,ring===0?PVB.w:(Math.floor(a*8/Math.PI)&1)?PVB.c:PVB.lb);}
      else if(d>=18.5){}   // the void moat
      else{for(let y=1;y<F+2;y++)setB(x,y,z,y<F?B.STONE:PVB.d);// the raised middle: rings round an eye
        const r=Math.floor(d);setB(x,F+2,z,d<2.5?PVB.l:d<5?PVB.bl:d<6?PVB.w:r%5===0?PVB.l:r%3===0?PVB.w:(Math.floor(Math.atan2(z-CZ,x-CX)*6/Math.PI)&1)?PVB.c:PVB.lb);}}
    // four bridges over the moat, with lantern rails
    for(let k=0;k<4;k++){const a=k*Math.PI/2+Math.PI/4;for(let r=17;r<=24;r+=.5){const x=Math.round(CX+Math.cos(a)*r),z=Math.round(CZ+Math.sin(a)*r);
      for(let w=-1;w<=1;w++){const bx=Math.round(x-Math.sin(a)*w),bz=Math.round(z+Math.cos(a)*w);setB(bx,F+(r<20?2:1),bz,PVB.w);setB(bx,F+(r<20?1:0),bz,PVB.p);}
      if(Math.round(r*2)%3===0)for(const w of [-2,2]){const bx=Math.round(x-Math.sin(a)*w),bz=Math.round(z+Math.cos(a)*w);setB(bx,F+(r<20?3:2),bz,PVB.g);}}}
    // towers to climb, broken walls and pillars to hide behind
    for(let k=0;k<4;k++){const a=k*Math.PI/2;const tx=Math.round(CX+Math.cos(a)*28),tz=Math.round(CZ+Math.sin(a)*28);
      for(let y=F;y<F+12;y++)disc(tx,y,tz,2.6,(x,yy,z,d)=>{if(d>1.6)setB(x,yy,z,y%4===0?PVB.l:PVB.p);else setB(x,yy,z,0);});
      for(let y=F;y<F+11;y++)setB(tx,y,tz-1,37);setB(tx,F,tz+2,0);setB(tx,F+1,tz+2,0);disc(tx,F+12,tz,3.4,(x,yy,z,d)=>setB(x,yy,z,d<1?37:PVB.w));disc(tx,F+13,tz,3.4,(x,yy,z,d)=>{if(d>2.6&&((x+z)&1))setB(x,yy,z,PVB.g);});setB(tx,F+12,tz-1,37);}
    for(let i=0;i<14;i++){const a=srand()*Math.PI*2,r=24+srand()*5,x=Math.round(CX+Math.cos(a)*r),z=Math.round(CZ+Math.sin(a)*r);if(Math.abs(((a+Math.PI/4)%(Math.PI/2))-Math.PI/4)<.12)continue;
      const h=2+(srand()*3|0),L=1+(srand()*3|0);for(let w=-L;w<=L;w++){const bx=Math.round(x-Math.sin(a)*w),bz=Math.round(z+Math.cos(a)*w);for(let y=F;y<F+h;y++)setB(bx,y,bz,y===F+h-1&&w%2?PVB.g:PVB.p);}}
    for(let k=0;k<6;k++){const a=k/6*Math.PI*2+.3;const x=Math.round(CX+Math.cos(a)*11),z=Math.round(CZ+Math.sin(a)*11);for(let y=F+3;y<F+6;y++)setB(x,y,z,y===F+5?PVB.l:PVB.pr);}
    // the spectator platform overhead: a glass ring with a lantern rim
    const SY=F+26;disc(CX,SY,CZ,16,(x,y,z,d)=>{if(d>=11)setB(x,y,z,d>15.2?PVB.l:PVB.g);if(d>15.2)setB(x,y+1,z,PVB.g);});
    // the ranked duel pad on the north wall: a gold-framed diamond square
    const RY=F+24,RZ=CZ-46;boxB(CX-5,RY,RZ-5,CX+5,RY,RZ+5,(x,y,z)=>(Math.abs(x-CX)===5||Math.abs(z-RZ)===5)?B.GOLDB:(x+z)&1?PVB.w:B.DIAMONDB);boxB(CX-5,RY+1,RZ-5,CX+5,RY+6,RZ+5,0);
    const sp=spawnRing(CX,CZ,32,16,F+4);
    return {sky:[.3,.6,.95],fog:[.55,.85,1],fogDist:150,skyLight:true,allLit:true,voidY:-8,central:sp,spawns:sp,center:[CX,F+3,CZ],noBeam:true,
      pvp:{spec:[CX+13.5,SY+1,CZ+.5],teamSp:(n,per)=>teamSpawnsAround(CX,CZ,32,n,F+1,per,Math.PI*1.25),duel:[[CX+.5,RY+1,RZ-3.5,0],[CX+.5,RY+1,RZ+3.5,Math.PI]]}};},
  // ---- the Training Area: the arena's middle, with dummies round it ----
  training(seed){const info=PVP_GEN.arena(seed);const F=22;const dm=[];for(let k=0;k<8;k++){const a=k/8*Math.PI*2;dm.push([CX+Math.cos(a)*8+.5,F+3,CZ+Math.sin(a)*8+.5,Math.atan2(Math.cos(a),Math.sin(a))]);}
    const sp=[[CX+.5,F+3,CZ+.5,0],[CX+2.5,F+3,CZ+.5,0],[CX-1.5,F+3,CZ+.5,0],[CX+.5,F+3,CZ+2.5,0]];info.spawns=info.central=sp;info.pvp.dummies=dm;return info;},
  // ---- Sumo ----
  sumo(seed){setDims(48,40,48);const Y=20;disc(CX,Y,CZ,7.5,(x,y,z,d)=>{setB(x,Y,z,d<1.5?PVB.l:d>6.6?PVB.bl:(Math.floor(d)%2?PVB.c:PVB.w));setB(x,Y-1,z,PVB.d);if(d<4)setB(x,Y-2,z,PVB.p);});
    for(let y=Y-12;y<Y-2;y++)disc(CX,y,CZ,1.5,(x,yy,z)=>setB(x,yy,z,PVB.pr));
    const sp=spawnRing(CX,CZ,5,8,Y+3);return {sky:[.3,.6,.95],fog:[.55,.85,1],fogDist:120,skyLight:true,allLit:true,voidY:-8,central:sp,spawns:sp,center:[CX,Y+1,CZ],noBeam:true,pvp:{teamSp:(n,per)=>teamSpawnsAround(CX,CZ,5,n,Y+1,per)}};},
  // ---- Box Fight ----
  box(seed){setDims(40,30,40);const Y=6,R=9;boxB(CX-R-1,1,CZ-R-1,CX+R+1,Y-1,CZ+R+1,(x,y,z)=>y===Y-1?((x+z)&1?PVB.w:PVB.c):PVB.d);
    for(let y=Y;y<Y+8;y++)for(let z=CZ-R-1;z<=CZ+R+1;z++)for(let x=CX-R-1;x<=CX+R+1;x++){const edge=Math.abs(x-CX)===R+1||Math.abs(z-CZ)===R+1;if(!edge)continue;const corner=Math.abs(x-CX)===R+1&&Math.abs(z-CZ)===R+1;setB(x,y,z,corner||y%4===0?PVB.p:PVB.g);}
    for(const [a,b] of [[-4,-4],[4,4],[-4,4],[4,-4],[0,0]])boxB(CX+a,Y,CZ+b,CX+a+1,Y+(a||b?1:2),CZ+b+1,PVB.pr);
    const sp=spawnRing(CX,CZ,7,8,Y+4);return {sky:[.3,.6,.95],fog:[.55,.85,1],fogDist:90,skyLight:true,allLit:true,voidY:-8,central:sp,spawns:sp,center:[CX,Y,CZ],noBeam:true,pvp:{teamSp:(n,per)=>teamSpawnsAround(CX,CZ,7,n,Y,per)}};},
  // ---- Bridge Battles ----
  bridge(seed){setDims(96,40,32);const Y=18,cz=CZ;const isl=[[CX-32,'red'],[CX+32,'blue']];const goals=[],sps=[];
    isl.forEach(([ix,t],ti)=>{const mat=ti===0?B.BRICK:PVB.lap,acc=ti===0?B.NETHER_BRICK:PVB.p;
      for(let x=ix-7;x<=ix+7;x++)for(let z=cz-7;z<=cz+7;z++){const edge=Math.abs(x-ix)===7||Math.abs(z-cz)===7;setB(x,Y,z,edge?acc:mat);setB(x,Y-1,z,PVB.d);if(Math.max(Math.abs(x-ix),Math.abs(z-cz))<5)setB(x,Y-2,z,B.STONE);}
      // the goal: a hole at the back of the island, lit underneath
      const gx=ix+(ti===0?-4:4);for(let x=gx-1;x<=gx+1;x++)for(let z=cz-1;z<=cz+1;z++){for(let y=Y-2;y<=Y;y++)setB(x,y,z,0);}for(let x=gx-2;x<=gx+2;x++)for(let z=cz-2;z<=cz+2;z++)if(Math.max(Math.abs(x-gx),Math.abs(z-cz))===2)setB(x,Y,z,PVB.l);
      goals.push([gx-1,Y-6,cz-1,gx+1,Y+.5,cz+1]);
      const L=[];for(let k=0;k<4;k++)L.push([ix+(ti===0?3:-3)+.5,Y+1,cz+(k-1.5)*2+.5,ti===0?-Math.PI/2:Math.PI/2]);sps.push(L);});
    // a broken bridge between them
    for(let x=CX-24;x<=CX+24;x++){if(Math.abs(x-CX)%6===3||(srand()<.18&&Math.abs(x-CX)>3))continue;setB(x,Y,cz,PVB.w);if(Math.abs(x-CX)<2){disc(CX,Y,cz,2.5,(bx,y,bz)=>setB(bx,Y,bz,PVB.c));}}
    const sp=sps.flat();return {sky:[.3,.6,.95],fog:[.55,.85,1],fogDist:120,skyLight:true,allLit:true,voidY:-6,central:sp,spawns:sp,center:[CX,Y+1,cz],noBeam:true,pvp:{goals,teamSp:()=>sps,buildMinY:Y-6}};},
  // ---- SkyWars ----
  skywars(seed){setDims(96,60,96);const Y=26,n=10,sp=[];
    for(let k=0;k<n;k++){const a=k/n*Math.PI*2,x=Math.round(CX+Math.cos(a)*34),z=Math.round(CZ+Math.sin(a)*34);pvpIsland(x,Y,z,4.2,B.GRASS,seed+k);
      chestAt(x+Math.round(Math.cos(a)*2),Y+1,z+Math.round(Math.sin(a)*2),false);if(k%2===0){const tx=x+Math.round(-Math.sin(a)*2.6),tz=z+Math.round(Math.cos(a)*2.6);for(let y=Y+1;y<Y+5;y++)setB(tx,y,tz,B.LOG);disc(tx,Y+5,tz,2.2,(bx,y,bz)=>{if(!getB(bx,y,bz))setB(bx,y,bz,B.LEAVES);});}
      sp.push([x+.5,Y+1,z+.5,Math.atan2(-(CX-x),-(CZ-z))]);}
    for(let k=0;k<5;k++){const a=k/5*Math.PI*2+.3,x=Math.round(CX+Math.cos(a)*18),z=Math.round(CZ+Math.sin(a)*18);pvpIsland(x,Y+2,z,2.6,PVB.pr,seed+50+k);}
    pvpIsland(CX,Y+4,CZ,8,B.GRASS,seed+99);for(const [a,b] of [[-3,0],[3,0],[0,3]])chestAt(CX+a,Y+5,CZ+b,true);setB(CX,Y+5,CZ-3,B.ENCHANT_TABLE||PVB.l);
    for(const [a,b] of [[-5,-5],[5,5],[-5,5],[5,-5]]){for(let y=Y+5;y<Y+9;y++)setB(CX+a,y,CZ+b,PVB.p);setB(CX+a,Y+9,CZ+b,PVB.l);}
    return {sky:[.4,.65,1],fog:[.72,.85,1],fogDist:140,skyLight:true,allLit:true,voidY:-8,central:sp,spawns:sp,center:[CX,Y+5,CZ],noBeam:true,pvp:{teamSp:(nt,per)=>{const L=[];for(let t=0;t<nt;t++)L.push(sp.filter((s,i)=>i%nt===t));return L;}}};},
  // ---- Bed Wars ----
  bedwars(seed){setDims(112,48,112);const Y=20,mats=[B.BRICK,PVB.lap,B.MOSSY,B.HAY||B.SANDSTONE];const bases=[];
    for(let t=0;t<4;t++){const a=t/4*Math.PI*2+Math.PI,dx=Math.round(Math.cos(a)),dz=Math.round(Math.sin(a));const bx=CX+dx*40,bz=CZ+dz*40;
      for(let x=bx-5;x<=bx+5;x++)for(let z=bz-5;z<=bz+5;z++){const e=Math.max(Math.abs(x-bx),Math.abs(z-bz))===5;setB(x,Y,z,e?PVB.d:mats[t]);setB(x,Y-1,z,B.STONE);if(Math.max(Math.abs(x-bx),Math.abs(z-bz))<4)setB(x,Y-2,z,B.STONE);}
      const back=[bx+dx*3,bz+dz*3];setB(back[0],Y+1,back[1],B.BED);setB(back[0]-dz,Y+1,back[1]+dx,PVB.p);setB(back[0]+dz,Y+1,back[1]-dx,PVB.p);
      const shop=[bx-dz*4,bz+dx*4];setB(shop[0],Y+1,shop[1],B.EMERALDB);const gen=[bx+dz*4,bz-dx*4];setB(gen[0],Y,gen[1],B.IRON_BLOCK);
      const L=[];for(let k=0;k<4;k++){const o=(k-1.5)*1.5;L.push([bx-dx*2-dz*o+.5,Y+1,bz-dz*2+dx*o+.5,Math.atan2(-(CX-bx),-(CZ-bz))]);}
      bases.push({team:t,bed:[back[0],Y+1,back[1]],shop,gen:[gen[0]+.5,Y+1,gen[1]+.5],sp:L});
      // a bridge stub towards the middle
      for(let i=6;i<10;i++)setB(bx-dx*i,Y,bz-dz*i,PVB.w);}
    disc(CX,Y,CZ,7,(x,y,z,d)=>{setB(x,y,z,d<2?B.DIAMONDB:d>6?PVB.d:PVB.w);setB(x,y-1,z,B.STONE);});for(const [a,b] of [[-4,-4],[4,4],[-4,4],[4,-4]]){for(let y=Y+1;y<Y+4;y++)setB(CX+a,y,CZ+b,PVB.p);setB(CX+a,Y+4,CZ+b,PVB.l);}
    const sp=bases.flatMap(b=>b.sp);return {sky:[.3,.6,.95],fog:[.6,.85,1],fogDist:150,skyLight:true,allLit:true,voidY:-8,central:sp,spawns:sp,center:[CX,Y+1,CZ],noBeam:true,
      pvp:{bases,mid:[CX+.5,Y+1,CZ+.5],teamSp:(nt)=>{const pick=nt===2?[0,2]:[0,1,2,3];return pick.map(i=>bases[i].sp);},baseFor:(nt,t)=>bases[(nt===2?[0,2]:[0,1,2,3])[t]]}};},
  // ---- Build Fight ----
  build(seed){setDims(72,48,72);const Y=12,R=20;boxB(CX-R,Y,CZ-R,CX+R,Y,CZ+R,(x,y,z)=>{const d=Math.max(Math.abs(x-CX),Math.abs(z-CZ));return d===R?PVB.l:(d%6===0?PVB.w:(x+z)&1?PVB.c:PVB.lb);});
    boxB(CX-R,Y-1,CZ-R,CX+R,Y-1,CZ+R,PVB.d);for(let i=0;i<10;i++){const x=CX-14+(srand()*28|0),z=CZ-14+(srand()*28|0);boxB(x,Y+1,z,x+1,Y+1+(srand()*2|0),z,PVB.pr);}
    const sp=spawnRing(CX,CZ,15,16,Y+4);return {sky:[.3,.6,.95],fog:[.55,.85,1],fogDist:120,skyLight:true,allLit:true,voidY:-8,central:sp,spawns:sp,center:[CX,Y+1,CZ],noBeam:true,pvp:{teamSp:(n,per)=>teamSpawnsAround(CX,CZ,15,n,Y+1,per)}};},
  // ---- Crystal Training ----
  crystal(seed){setDims(56,40,56);const Y=10,R=13;disc(CX,Y,CZ,R+.5,(x,y,z,d)=>{setB(x,Y,z,d>R-.6?PVB.l:Math.floor(d)%4===0?PVB.w:(x+z)&1?PVB.c:PVB.lb);setB(x,Y-1,z,PVB.d);if(d>R-.6){setB(x,Y+1,z,PVB.g);setB(x,Y+2,z,PVB.g);}});
    const sp=spawnRing(CX,CZ,3,8,Y+4);return {sky:[.06,.1,.2],fog:[.1,.25,.35],fogDist:90,skyLight:true,allLit:true,stars:true,voidY:-8,central:sp,spawns:sp,center:[CX,Y+1,CZ],noBeam:true,pvp:{floor:Y,R}};},
  // ---- Combo Duel ----
  combo(seed){setDims(40,30,40);const Y=6,R=10;boxB(CX-R,1,CZ-R,CX+R,Y-1,CZ+R,(x,y,z)=>y===Y-1?(Math.max(Math.abs(x-CX),Math.abs(z-CZ))%3===0?PVB.w:PVB.c):PVB.d);
    for(let z=CZ-R;z<=CZ+R;z++)for(let x=CX-R;x<=CX+R;x++)if(Math.abs(x-CX)===R||Math.abs(z-CZ)===R)for(let y=Y;y<Y+3;y++)setB(x,y,z,y===Y+2?PVB.l:PVB.g);
    const sp=spawnRing(CX,CZ,6,8,Y+4);return {sky:[.3,.6,.95],fog:[.55,.85,1],fogDist:90,skyLight:true,allLit:true,voidY:-8,central:sp,spawns:sp,center:[CX,Y,CZ],noBeam:true,pvp:{teamSp:(n,per)=>teamSpawnsAround(CX,CZ,6,n,Y,per)}};},
  // ---- Parkour PvP: a course along x, two lanes wide, checkpoints of gold, a diamond finish ----
  parkour(seed){setDims(176,64,36);let x=6,y=24,z=CZ;const cps=[];const pad=(px,py,pz,r,b)=>{for(let a=-r;a<=r;a++)for(let c=-r;c<=r;c++)setB(px+a,py,pz+c,b||PVB.w);};
    pad(x,y,z,3,PVB.c);cps.push([x+.5,y+1,z+.5]);x+=4;let since=0;
    while(x<160){const kind=srand();const gap=2+(srand()*2|0);since++;
      if(since>=7){x+=gap+1;pad(x,y,z,2,B.GOLDB);cps.push([x+.5,y+1,z+.5]);x+=3;since=0;continue;}
      if(kind<.35){x+=gap;y+=srand()<.5?1:0;z=clamp(z+(srand()*5|0)-2,CZ-5,CZ+5);setB(x,y,z,PVB.c);setB(x,y,z+1,PVB.lb);}
      else if(kind<.55){x+=gap;y=Math.max(14,y-(1+(srand()*2|0)));z=clamp(z+(srand()*5|0)-2,CZ-5,CZ+5);setB(x,y,z,PVB.p);}
      else if(kind<.7){x+=gap;for(let k=0;k<3;k++)setB(x+k,y,z+(k%2),PVB.w);x+=2;}
      else if(kind<.82){x+=2;y=Math.max(14,y-2);setB(x,y,z,B.SLIME||PVB.c);x+=4;y+=3;setB(x,y,z,PVB.c);}
      else{x+=gap;y+=1;for(let k=0;k<3;k++)setB(x,y+k,z,PVB.pr);setB(x-1,y,z,0);for(let k=0;k<3;k++)setB(x-1,y+k,z,38);y+=3;x+=1;setB(x,y-1,z,PVB.w);}}
    x+=3;pad(x,y,z,3,B.DIAMONDB);const fin=[x-3,y,z-3,x+3,y+3,z+3];setB(x,y+1,z,B.BEACON||PVB.l);
    const sp=[];for(let k=0;k<8;k++)sp.push([6+(k%3)-1+.5,cps[0][1],CZ+(k%3)-1+(k>5?1:0)+.5,-Math.PI/2]);
    return {sky:[.3,.6,.95],fog:[.6,.85,1],fogDist:120,skyLight:true,allLit:true,voidY:-30,central:sp,spawns:sp,center:[CX,30,CZ],noBeam:true,pvp:{cps,fin}};}};

// ================================== starting a game ==================================
MATCH.pvp=null;
{const h0=hostStartMatch;hostStartMatch=function(){if(SET.mode!=='pvp'){MATCH.pvp=null;return h0.apply(this,arguments);}
  const G=PVP_GAMES.find(g=>g.id===SET.pvpGame)||PVP_GAMES[0];const bots=SET.bots;const humans=net?net.list().length:1;
  if(G.bots==='dummies')SET.bots=8;else if(G.bots===0)SET.bots=0;else if(G.id==='arena'&&SET.pvpTeams==='duel')SET.bots=Math.max(0,Math.min(SET.bots,2-humans));
  else if(G.teams||(G.id==='arena'&&(SET.pvpTeams==='pairs'||SET.pvpTeams==='rvb')))SET.bots=Math.max(SET.bots,humans<2?1:0);
  try{return h0.apply(this,arguments);}finally{SET.bots=bots;}};}
{const a0=applyStart;applyStart=function(p,late){const r=a0.apply(this,arguments);if(p.mode==='pvp')pvpSetup(p,late);else MATCH.pvp=null;return r;};}
function pvpTeamCount(G,n){if(G.teams===2)return 2;if(G.teams==='bed')return n>=6?4:2;if(G.teams==='opt'){if(SET.pvpTeams==='rvb')return 2;if(SET.pvpTeams==='pairs')return Math.max(2,Math.ceil(n/2));}return 0;}
function pvpSetup(p,late){const G=PVP_GAMES.find(g=>g.id===String(p.map).slice(4))||PVP_GAMES[0];const fighters=ents.filter(e=>!e.spectator);
  const nT=G.rule==='train'?0:pvpTeamCount(G,fighters.length);
  MATCH.pvp={game:G.id,nT,score:{},beds:{},hits:{},pts:{},fin:{},endAt:0,t:0,tg:{}};MATCH.showdown=true;
  // teams (worked out the same way on every computer, from the order of the players in the start message)
  let fi=0;for(const e of ents){if(e.spectator){e.team=null;continue;}
    if(G.rule==='train'&&e.kind==='bot'){e.pvpDummy=true;e.team=null;continue;}
    e.team=nT?(SET.pvpTeams==='pairs'&&G.teams==='opt'?Math.floor(fi/2)%nT:fi%nT):null;fi++;}
  for(let t=0;t<nT;t++)MATCH.pvp.beds[t]=G.rule==='bed';
  // spawns: teams together
  const TS=mapInfo.pvp&&mapInfo.pvp.teamSp;if(nT&&TS){const L=TS(nT,4);const cnt={};for(const e of ents){if(e.team==null)continue;const k=cnt[e.team]=(cnt[e.team]||0);cnt[e.team]++;const s=(L[e.team]||L[0])[k%(L[e.team]||L[0]).length];e.pos=[s[0],s[1],s[2]];e.yaw=s[3]||0;e.pvpSp=s;}}
  else for(const e of ents)e.pvpSp=[e.pos[0],e.pos[1],e.pos[2],e.yaw];
  if(G.id==='arena'&&SET.pvpTeams==='duel'&&mapInfo.pvp.duel){let k=0;for(const e of ents){if(e.spectator||e.pvpDummy)continue;const s=mapInfo.pvp.duel[k++%2];e.pos=[s[0],s[1],s[2]];e.yaw=s[3];e.pvpSp=s;}}
  if(G.rule==='train'){let k=0;for(const e of ents)if(e.pvpDummy){const s=mapInfo.pvp.dummies[k++%mapInfo.pvp.dummies.length];e.pos=[s[0],s[1],s[2]];e.yaw=s[3];e.name='Training Dummy';e.pvpSp=s;e.health=20;
    if(k%3===0)e.armor=['iron_helmet','iron_chestplate','iron_leggings','iron_boots'];else if(k%3===1)e.armor=['diamond_helmet','diamond_chestplate','diamond_leggings','diamond_boots'];}}
  for(const e of ents)if(!e.spectator&&!e.pvpDummy)pvpKit(e,G,false);
  if(player){player.pkCp=0;player.pvpRT=0;}
  const tl=nT?' · '+(nT===2?TEAM_COL[player.team||0][0]+' team':'Team '+TEAM_COL[player.team||0][0]):'';if(player&&!player.spectator)announce(G.name,(G.rule==='bridge'?'Score in the other team\'s goal':G.rule==='bed'?'Protect your bed!':G.rule==='hits'?'First to 25 hits':G.rule==='targets'?'Hit the cyan crystals!':G.rule==='race'?'First to the diamond finish':G.rule==='train'?'Hit the dummies':'Last one standing wins')+tl,3.5,false);}
// what each game starts you with
function pvpKit(e,G,respawn){const inv=new Array(e.inv.length||9).fill(null);let arm=[null,null,null,null];const S=(i,id,n=1)=>{if(ITEMS[id])inv[i]={id,count:n};};
  const wool='b'+(B[(TEAM_COL[e.team||0]||TEAM_COL[0])[2]]||B.WOOL);
  switch(G.kit){
  case 'arena':S(0,'iron_sword');S(1,'bow');S(2,'arrow',16);S(3,'golden_apple',3);S(4,'cooked_beef',8);arm=['iron_helmet','iron_chestplate','iron_leggings','iron_boots'];break;
  case 'train':S(0,'iron_sword');S(1,'diamond_sword');S(2,'bow');S(3,'arrow',64);break;
  case 'box':S(0,'stone_sword');S(1,'bow');S(2,'arrow',12);S(3,'b'+B.PLANKS,64);S(4,'golden_apple',2);arm=['chainmail_helmet','chainmail_chestplate','chainmail_leggings','chainmail_boots'];break;
  case 'bridge':S(0,'iron_sword');S(1,'bow');S(2,'arrow',8);S(3,wool,64);S(4,wool,64);S(5,'golden_apple',4);arm=['leather_helmet','leather_chestplate','leather_leggings','leather_boots'];break;
  case 'bedwars':S(0,'wood_sword');arm=respawn&&e.bwArm?[e.bwArm+'_helmet',e.bwArm+'_chestplate',e.bwArm+'_leggings',e.bwArm+'_boots']:['leather_helmet','leather_chestplate','leather_leggings','leather_boots'];if(!respawn)S(1,wool,16);else{e.bwArm=e.bwArm||null;}break;
  case 'build':S(0,'iron_sword');S(1,'stone_pickaxe');S(2,'b'+PVB.c,64);S(3,'b'+PVB.c,64);S(4,'b'+PVB.lb,64);S(5,'golden_apple',2);S(6,'bow');S(7,'arrow',10);arm=['iron_helmet','chainmail_chestplate','iron_leggings','chainmail_boots'];break;
  case 'crystal':S(0,'stone_sword');S(1,'bow');S(2,'arrow',64);break;}
  e.inv=inv;e.armor=arm;e.sel=0;e.health=20;e.food=20;e.sat=5;}

// ================================== during the game ==================================
// rules for damage: teammates can't hurt each other; the no-damage games only knock you about (and count the hits)
{const h0=hurt;hurt=function(e,amt,src,cause,kb,raw,ii){if(!isPvp()||MATCH.state!=='play')return h0.apply(this,arguments);const G=pvpGame();
  if(src&&src!==e&&e.team!=null&&src.team!=null&&e.team===src.team&&cause!=='void')return false;
  if(e.pvpDummy&&cause!=='void'){const ok=h0(e,Math.min(amt,Math.max(0,e.health-1)),src,cause,kb,raw,ii);if(ok&&src)pvpDmgNum(e,amt,src);if(e.health<=1.01)e.health=20;return ok;}
  if(G.noDmg&&cause!=='void'){if(!src||src===e)return false;if(cause==='fall')return false;
    const d=[e.pos[0]-src.pos[0],e.pos[2]-src.pos[2]];const ok=h0(e,0,src,cause,[d[0],d[1],G.kb||0,0,0],true,ii);
    if(ok&&G.rule==='hits')pvpSend({t:'hit',a:src.id,v:e.id});return ok;}
  return h0.apply(this,arguments);};}
// the void in Parkour sends you back to your checkpoint instead; Bridge Battles and Bed Wars bring you back to life
{const t0=tickOwned;tickOwned=function(e,dt,moved){const r=t0.apply(this,arguments);if(!isPvp()||MATCH.state!=='play')return r;const G=pvpGame();
  if(G.rule==='race'&&e.alive&&e===player)pkTrack(e);
  if(G.rule==='bridge'&&e.alive&&owned(e)&&!(MATCH.preT>0))bridgeGoalCheck(e);
  return r;};}
function pvpCanRespawn(e){if(!isPvp()||e.spectator||e.pvpDummy)return false;const G=pvpGame();if(G.respawn==='always')return true;if(G.respawn==='bed')return !!MATCH.pvp.beds[e.team];return false;}
function pvpRespawn(e){const G=pvpGame();const s=e.pvpSp||mapInfo.spawns[0];e.alive=true;e.bat=false;e.spectator=false;e.pos=[s[0],s[1]+.1,s[2]];e.prev=null;e.rpos=e.pos.slice();e.vel=[0,0,0];e.mot=[0,0,0];e.fallDist=0;e.fire=0;e.effects={};e.yaw=s[3]||0;
  pvpKit(e,G,true);e.invuln=1;e.lastAttacker=null;if(e===player){hide('deathPanel');spectate.mode='bat';announce('Respawned!','',1.2,false);}}
{const u0=updatePlayer;updatePlayer=function(dt){if(isPvp()&&MATCH.state==='play'&&player){const p=player,G=pvpGame();
    if(!p.alive&&!p.spectator&&pvpCanRespawn(p)){p.pvpRT=(p.pvpRT>0?p.pvpRT:5)-dt;if(p.pvpRT<=0){p.pvpRT=0;pvpRespawn(p);}}
    if(G.rule==='targets'&&p.alive&&lmbEdge&&!(MATCH.preT>0)){const h=raycastBlock(eye(p),fwd(p),4.5);if(h&&MATCH.pvp.tg[key(h.x,h.y,h.z)]){pvpSend({t:'tgt',k:key(h.x,h.y,h.z),by:p.id});p.swing=1;lmbEdge=false;lmb=false;}}}
  return u0.apply(this,arguments);};}
// arrows in Crystal Training: an arrow of yours that reaches a crystal scores it
function pvpArrowTargets(){if(!isPvp()||pvpGame().rule!=='targets'||!player)return;for(const a of projs){if(a.owner!==player||a.pvpDone)continue;const k=key(Math.floor(a.pos[0]),Math.floor(a.pos[1]),Math.floor(a.pos[2]));
  const k2=key(Math.floor(a.pos[0]+a.vel[0]*.05),Math.floor(a.pos[1]+a.vel[1]*.05),Math.floor(a.pos[2]+a.vel[2]*.05));const hit=MATCH.pvp.tg[k]?k:MATCH.pvp.tg[k2]?k2:null;if(hit){a.pvpDone=true;a.dead=true;pvpSend({t:'tgt',k:hit,by:player.id,bow:1});}}}
// dropped kits are just clutter in some games
{const d0=onDeath;onDeath=function(m){if(isPvp()&&MATCH.state==='play'){const G=pvpGame();if(G.noDrops||m.c==='void'){m.inv=[];m.armor=[];}else if(G.rule==='bed'){m.inv=(m.inv||[]).filter(x=>/^(iron_ingot|gold_ingot|emerald)$/.test(x.id));m.armor=[];}
    const e=entById(m.id),k=m.k?entById(m.k):null;if(e&&e.alive){// a burst of cyan for every kill
      spawnParticles(e.pos[0],e.pos[1]+1,e.pos[2],34,[.2,.95,1],3.2,'magic');spawnParticles(e.pos[0],e.pos[1]+1,e.pos[2],20,[.35,.55,1],2.4);
      if(k&&k!==e){sfx('orb',{pos:e.pos});if(k===player)announce('+1 Kill','',1.2,false);}}}
  const r=d0.apply(this,arguments);
  if(isPvp()&&m.id===(player&&player.id)&&mapInfo.pvp&&mapInfo.pvp.spec&&!pvpCanRespawn(player)){player.pos=mapInfo.pvp.spec.slice();player.vel=[0,0,0];}
  if(isPvp()&&pvpCanRespawn(entById(m.id)||{})){const e=entById(m.id);if(e===player)announce('You died!','Respawning in 5 seconds',2,false);}
  return r;};}
// other players and bots coming back to life
{const o0=onNetEvent;onNetEvent=function(code,d,from){
  if(code===N.PVP){pvpNet(d,from);return;}
  const r=o0.apply(this,arguments);
  if(isPvp()&&MATCH.state==='play'){
    if(code===N.STATE&&d&&d.id){const e=entById(d.id);if(e&&!e.isLocal&&d.al&&!e.alive&&!d.sp){e.alive=true;e.bat=false;e.health=d.hp||20;}}
    if(code===N.BOTS&&Array.isArray(d))for(const b of d){const e=entById(b[0]);if(e&&!e.alive){e.alive=true;e.bat=false;e.health=b[9]||20;}}}
  return r;};}
// teammates: bots leave them alone
{const t0=botThink;botThink=function(b){if(isPvp()&&b.team!=null){for(const o of ents)if(o!==b&&o.team===b.team)b.ai.ignore.set(o,1e12);}return t0.apply(this,arguments);};}
// dummies stand still, face whoever is nearest, and heal up when left alone
{const b0=updateBot;updateBot=function(b,dt){if(!b.pvpDummy)return b0.apply(this,arguments);let n=null,nd=1e9;for(const e of ents){if(e.kind!=='player'||!e.alive)continue;const d=dist(e.pos,b.pos);if(d<nd){nd=d;n=e;}}
  if(n){b.yaw=Math.atan2(-(n.pos[0]-b.pos[0]),-(n.pos[2]-b.pos[2]));b.pitch=0;}if(b.lastHurt>3)b.health=20;const m=physics(b,dt,0,0);tickOwned(b,dt,m);};}
// breaking blocks: in the building games only what players build (and other teams' beds)
{const k0=breakBlock;breakBlock=function(x,y,z,who){if(isPvp()&&MATCH.state==='play'){const G=pvpGame(),b=getB(x,y,z);
    if(G.rule==='bed'&&isBedBlock(b)){const t=pvpBedTeamAt(x,y,z);if(t!=null&&who&&who.team===t){if(who===player)chatMsg("You can't break your own bed!",'#ff5555',false);return;}return k0.apply(this,arguments);}
    if(G.protect&&!PVP_BREAK.has(b))return;}return k0.apply(this,arguments);};}
function pvpBedTeamAt(x,y,z){const P=mapInfo.pvp;if(!P||!P.baseFor)return null;for(let t=0;t<MATCH.pvp.nT;t++){const bs=P.baseFor(MATCH.pvp.nT,t);if(bs.bed[0]===x&&bs.bed[1]===y&&bs.bed[2]===z)return t;}return null;}
// Bridge Battles: in the other team's goal
function bridgeGoalCheck(e){const G=mapInfo.pvp.goals;if(!G||e.team==null)return;const g=G[1-e.team];if(!g)return;const p=e.pos;
  if(p[0]>=g[0]&&p[0]<=g[3]+1&&p[2]>=g[2]&&p[2]<=g[5]+1&&p[1]>=g[1]&&p[1]<=g[4]){if(e.pvpGoalT&&perfT-e.pvpGoalT<3)return;e.pvpGoalT=perfT;pvpSend({t:'goal',by:e.id,team:e.team});}}
// Parkour: checkpoints, falling, the finish
function pkTrack(p){const P=mapInfo.pvp;if(!P||!P.cps)return;const cps=P.cps;
  for(let i=(p.pkCp||0)+1;i<cps.length;i++){const c=cps[i];if(Math.abs(p.pos[0]-c[0])<2.6&&Math.abs(p.pos[2]-c[2])<2.6&&Math.abs(p.pos[1]-c[1])<1.2&&p.onGround){p.pkCp=i;announce('Checkpoint '+i+'/'+(cps.length-1),'',1.3,false);sfx('orb');break;}}
  const c=cps[p.pkCp||0];if(p.pos[1]<c[1]-9){p.pos=[c[0],c[1]+.2,c[2]];p.prev=null;p.rpos=p.pos.slice();p.vel=[0,0,0];p.mot=[0,0,0];p.fallDist=0;}
  const f=P.fin;if(!p.pkFin&&p.pos[0]>=f[0]&&p.pos[0]<=f[3]+1&&p.pos[2]>=f[2]&&p.pos[2]<=f[5]+1&&p.pos[1]>=f[1]&&p.pos[1]<=f[4]+1&&p.onGround){p.pkFin=true;pvpSend({t:'fin',by:p.id,tm:MATCH.gameT});}}

// ---------- messages ----------
function pvpSend(d){if(isHost())pvpNet(d,net?net.myId:0,true);else netSend(N.PVP,d,'host');}
function pvpNet(d,from,local){if(!d||!MATCH.pvp)return;const P=MATCH.pvp;const host=isHost();const fromHost=local||(net&&from===net.hostId());
  if(d.t==='st'&&fromHost&&!host){Object.assign(P,d.s);return;}
  if(d.t==='dmg'){const e=entById(d.id);if(e)pvpDmgShow(e,d.a,d.by);return;}
  if(d.t==='reset'&&fromHost){if(player&&player.alive&&player.pvpSp)pvpRespawn(player);if(host)for(const b of ents)if(b.kind==='bot'&&b.alive&&b.pvpSp)pvpRespawn(b);if(d.msg)announce(d.msg,d.sub||'',2.5,false);return;}
  if(!host)return;
  if(d.t==='hit'){P.hits[d.a]=(P.hits[d.a]||0)+1;pvpSync();return;}
  if(d.t==='goal'){if(P.endAt)return;P.score[d.team]=(P.score[d.team]||0)+1;const by=entById(d.by);const msg=TEAM_COL[d.team][0]+' scores!';const sub=(by?by.name+' · ':'')+(P.score[0]||0)+' - '+(P.score[1]||0);
    pvpSync();if(P.score[d.team]>=3){pvpEnd(pvpBestOfTeam(d.team),TEAM_COL[d.team][0]+' team wins '+(P.score[0]||0)+' - '+(P.score[1]||0)+'!');return;}
    const m={t:'reset',msg,sub};netSend(N.PVP,m);pvpNet(m,0,true);sfx('win');return;}
  if(d.t==='tgt'){if(!P.tg[d.k]||P.endAt)return;delete P.tg[d.k];const [x,y,z]=String(d.k).split(',').map(Number);setBlockNet(x,y,z,0);
    const last=P.lastT||{};const combo=last[d.by]&&MATCH.gameT-last[d.by]<1.6;last[d.by]=MATCH.gameT;P.lastT=last;P.cmb=P.cmb||{};P.cmb[d.by]=combo?(P.cmb[d.by]||1)+1:1;
    P.pts[d.by]=(P.pts[d.by]||0)+(d.bow?2:1)+(P.cmb[d.by]>1?P.cmb[d.by]-1:0);spawnParticles(x+.5,y+.5,z+.5,24,[.3,1,1],3,'magic');pvpNewTarget();pvpSync();return;}
  if(d.t==='fin'){if(P.fin[d.by])return;P.fin[d.by]=Math.max(.01,d.tm||MATCH.gameT);const by=entById(d.by);const n=Object.keys(P.fin).length;announce((by?by.name:'Someone')+' finished'+(n===1?' first!':'!'),fmtRace(P.fin[d.by]),3);
    if(n===1)P.endAt=MATCH.gameT+(ents.filter(e=>e.kind==='player'&&!e.spectator).length>1?12:3);pvpSync();return;}}
function pvpSync(){if(!isHost()||!MATCH.pvp)return;const P=MATCH.pvp;netSend(N.PVP,{t:'st',s:{score:P.score,beds:P.beds,hits:P.hits,pts:P.pts,fin:P.fin,endAt:P.endAt,tg:P.tg,cmb:P.cmb||{}}});}
function pvpBestOfTeam(t){let w=null;for(const e of ents)if(e.team===t&&!e.spectator&&(!w||e.dmgDealt>w.dmgDealt))w=e;return w;}
function pvpEnd(w,msg){const P=MATCH.pvp;if(!P||P.ended)return;P.ended=true;if(msg)chatMsg(msg,'#55ffff');setTimeout(()=>{if(MATCH.state==='play'&&isPvp())hostEndMatch(w);},msg?1500:0);}
// damage numbers over the dummies
const PVPN=[];function pvpDmgNum(e,amt,src){const m={t:'dmg',id:e.id,a:Math.round(amt*10)/10,by:src.id};if(isHost()&&net)netSend(N.PVP,m);pvpDmgShow(e,m.a,src.id);}
function pvpDmgShow(e,a,by){PVPN.push({p:[e.pos[0]+(Math.random()-.5)*.6,e.pos[1]+2.1,e.pos[2]+(Math.random()-.5)*.6],a,t:0,mine:player&&by===player.id});if(PVPN.length>30)PVPN.shift();
  if(player&&by===player.id){const C=player.pvpCmb||(player.pvpCmb={n:0,t:0,log:[]});C.n=perfT-C.t<1.3?C.n+1:1;C.t=perfT;C.log.push([perfT,a]);C.log=C.log.filter(x=>perfT-x[0]<5);}}

// ---------- the host's side: who has won ----------
{const t0=hostMatchTick;hostMatchTick=function(dt){if(!isPvp())return t0.apply(this,arguments);
  MATCH.phaseT-=dt;if(MATCH.phaseT<=0){MATCH.phaseT=1;netSend(N.PHASE,{pre:MATCH.preT,t:MATCH.gameT,sd:true,r:0,bs:false});pvpSync();}
  if(MATCH.preT>0)return;const P=MATCH.pvp,G=pvpGame();if(P.ended)return;
  // bots that can come back
  for(const b of ents)if(b.kind==='bot'&&!b.alive&&!b.spectator&&!b.pvpDummy&&pvpCanRespawn(b)){b.pvpRT=(b.pvpRT>0?b.pvpRT:5)-dt;if(b.pvpRT<=0){b.pvpRT=0;pvpRespawn(b);}}
  const fighters=ents.filter(e=>!e.spectator&&!e.pvpDummy);const key=e=>e.team!=null?'t'+e.team:e.id;
  const teamsAlive=()=>new Set(fighters.filter(e=>e.alive||pvpCanRespawn(e)).map(key));const total=new Set(fighters.map(key)).size;
  switch(G.rule){
  case 'last':case 'bed':{if(G.rule==='bed')bedTick(dt);const al=teamsAlive();if(total>1&&al.size<=1){const k=[...al][0];const w=fighters.filter(e=>key(e)===k&&e.alive).sort((a,b)=>b.dmgDealt-a.dmgDealt)[0]||fighters.find(e=>key(e)===k)||null;
      pvpEnd(w,w?(w.team!=null&&P.nT?TEAM_COL[w.team][0]+' team wins!':w.name+' wins!'):'');}
    else if(fighters.length&&fighters.every(e=>!e.alive&&!pvpCanRespawn(e)))pvpEnd(null,'');
    else if(MATCH.gameT>=(G.rule==='bed'?1500:600)){const w=fighters.filter(e=>e.alive).sort((a,b)=>b.dmgDealt-a.dmgDealt)[0]||null;pvpEnd(w,'Time is up! Most damage dealt wins.');}break;}
  case 'bridge':if(MATCH.gameT>=600){const s0=P.score[0]||0,s1=P.score[1]||0;pvpEnd(s0===s1?null:pvpBestOfTeam(s0>s1?0:1),'Time is up! '+s0+' - '+s1);}break;
  case 'hits':{for(const [id,n] of Object.entries(P.hits))if(n>=25){const w=entById(id);pvpEnd(w,(w?w.name:'Someone')+' landed 25 hits!');return;}
    if(MATCH.gameT>=180){const best=Object.entries(P.hits).sort((a,b)=>b[1]-a[1])[0];pvpEnd(best?entById(best[0]):null,'Time is up! Most hits wins.');}
    const al=fighters.filter(e=>e.alive);if(fighters.length>1&&al.length<=1)pvpEnd(al[0]||null,al[0]?al[0].name+' is the last one standing!':'');break;}
  case 'targets':{if(Object.keys(P.tg).length<5&&!P.endAt)pvpNewTarget();P.tgT=(P.tgT||0)-dt;if(P.tgT<=0){P.tgT=1;const now=MATCH.gameT;for(const [k,t0] of Object.entries(P.tg))if(now-t0>5){delete P.tg[k];const [x,y,z]=k.split(',').map(Number);setBlockNet(x,y,z,0);pvpNewTarget();}pvpSync();}
    if(MATCH.gameT>=90){const best=Object.entries(P.pts).sort((a,b)=>b[1]-a[1])[0];const w=best?entById(best[0]):null;pvpEnd(w,'Time! '+(w?w.name+' scored '+best[1]+'.':'No crystals hit.'));}break;}
  case 'race':{if(P.endAt&&MATCH.gameT>=P.endAt){const best=Object.entries(P.fin).sort((a,b)=>a[1]-b[1])[0];pvpEnd(best?entById(best[0]):null,'');}else if(MATCH.gameT>=480)pvpEnd(null,'Time is up!');break;}
  case 'train':break;}};}
function pvpNewTarget(){const P=MATCH.pvp,M=mapInfo.pvp;if(!M||M.floor==null)return;for(let k=0;k<20;k++){const a=Math.random()*Math.PI*2,r=3+Math.random()*(M.R-5);const x=Math.floor(CX+Math.cos(a)*r),z=Math.floor(CZ+Math.sin(a)*r),y=M.floor+1+(Math.random()*5|0);
  if(getB(x,y,z))continue;if(ents.some(e=>e.alive&&Math.abs(e.pos[0]-x-.5)<1.5&&Math.abs(e.pos[2]-z-.5)<1.5))continue;setBlockNet(x,y,z,PVB.cr);P.tg[key(x,y,z)]=MATCH.gameT;return;}}
// Bed Wars: beds, generators
function bedTick(dt){const P=MATCH.pvp,M=mapInfo.pvp;if(!M||!M.baseFor)return;P.genT=(P.genT||0)+dt;
  for(let t=0;t<P.nT;t++){const bs=M.baseFor(P.nT,t);if(P.beds[t]&&!isBedBlock(getB(...bs.bed))){P.beds[t]=false;announce(TEAM_COL[t][0]+' bed destroyed!',ents.some(e=>e===player&&e.team===t)?'You will no longer respawn!':'',3);sfx('go');pvpSync();}}
  const gen=(every,fn)=>{if(Math.floor(P.genT/every)!==Math.floor((P.genT-dt)/every))fn();};
  for(let t=0;t<P.nT;t++){const bs=M.baseFor(P.nT,t);if(!ents.some(e=>e.team===t&&!e.spectator))continue;gen(1.4,()=>pvpGenDrop(bs.gen,'iron_ingot'));gen(7,()=>pvpGenDrop(bs.gen,'gold_ingot'));}
  gen(30,()=>pvpGenDrop(M.mid,'emerald'));}
function pvpGenDrop(p,id){if(drops.filter(d=>d.id===id&&Math.abs(d.pos[0]-p[0])<2&&Math.abs(d.pos[2]-p[2])<2).length>=48)return;hostSpawnDrop([p[0],p[1]-1,p[2]],id,1,[0,1,0]);}

// ---------- the Bed Wars shop (right click the emerald block at your base) ----------
const BW_SHOP=[['Wool x16',['iron_ingot',4],'wool',16],['Planks x16',['gold_ingot',4],'b'+B.PLANKS,16],['End Stone x12',['iron_ingot',24],'b'+B.END_STONE,12],['Obsidian x4',['emerald',4],'b'+B.OBSIDIAN,4],
  ['Stone Sword',['iron_ingot',10],'stone_sword',1],['Iron Sword',['gold_ingot',7],'iron_sword',1],['Diamond Sword',['emerald',4],'diamond_sword',1],
  ['Chain Armour',['iron_ingot',30],'arm:chainmail',1],['Iron Armour',['gold_ingot',12],'arm:iron',1],['Diamond Armour',['emerald',6],'arm:diamond',1],
  ['Bow',['gold_ingot',12],'bow',1],['Arrows x8',['gold_ingot',2],'arrow',8],['Golden Apple',['gold_ingot',3],'golden_apple',1],['Ender Pearl',['emerald',4],'ender_pearl',1],['Stone Pickaxe',['iron_ingot',10],'stone_pickaxe',1],['Shears',['iron_ingot',20],'shears',1]];
function bwShop(){const p=player;if(!p)return;gdlgBegin();const nm=id=>(ITEMS[id]&&ITEMS[id].name)||id;
  const row=(s,i)=>`<div class="row" style="justify-content:space-between;gap:10px;margin:3px 0"><span><b>${esc(s[0])}</b> <span class="note" style="display:inline">${s[1][1]} ${esc(nm(s[1][0]))}</span></span><button class="btn small" data-bw="${i}">Buy</button></div>`;
  dlgShow(`<h3>Shop</h3><div class="note">Iron and gold come from your base's generator, emeralds from the middle.</div><div style="max-height:52vh;overflow:auto">${BW_SHOP.map(row).join('')}</div><div class="note" id="bw_st" style="min-height:1.2em"></div><div class="row"><button class="btn small" data-ok id="bw_ok">Done</button></div>`,b=>{
    const upd=()=>{for(const x of b.querySelectorAll('[data-bw]')){const s=BW_SHOP[+x.dataset.bw];x.disabled=mtCount(p,s[1][0])<s[1][1];}};upd();
    for(const x of b.querySelectorAll('[data-bw]'))x.addEventListener('click',()=>{const s=BW_SHOP[+x.dataset.bw];if(mtCount(p,s[1][0])<s[1][1]||!p.alive)return;mtTake(p,s[1][0],s[1][1]);
      if(String(s[2]).startsWith('arm:')){const t=s[2].slice(4);p.armor=[t+'_helmet',t+'_chestplate',t+'_leggings',t+'_boots'];p.bwArm=t;}
      else{const id=s[2]==='wool'?'b'+(B[TEAM_COL[p.team||0][2]]||B.WOOL):s[2];if(s[2].endsWith('_sword')){const i=p.inv.findIndex(q=>q&&/_sword$/.test(q.id));if(i>=0)p.inv[i]=null;}giveOrDrop(p,id,s[3]);}
      sfx('pick');b.querySelector('#bw_st').textContent='Bought '+s[0]+'.';upd();});
    b.querySelector('#bw_ok').addEventListener('click',()=>{sfx('click');dlgClose();});});}
{const t0=tryOpenChest;tryOpenChest=function(){const p=player;if(isPvp()&&MATCH.state==='play'&&p&&p.alive&&pvpGame().rule==='bed'){const h=raycastBlock(eye(p),fwd(p),4.5);if(h&&h.b===B.EMERALDB){bwShop();return true;}}return t0.apply(this,arguments);};}

// ================================== HUD ==================================
{const d0=drawHUD;drawHUD=function(){d0.apply(this,arguments);try{if(isPvp()&&MATCH.state==='play'&&!hideGui)pvpHud();}catch(e){}};}
function pvpHud(){const P=MATCH.pvp,G=pvpGame(),p=player;hc.save();let y=24;const line=(t,c='#fff',s=18)=>{txt(t,W/2,y,s,c,'center');y+=s+6;};
  if(MATCH.preT>0){hc.restore();return;}
  const mm=t=>{t=Math.max(0,Math.ceil(t));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0');};
  switch(G.rule){
  case 'bridge':line(TEAM_COL[0][0]+' '+(P.score[0]||0)+'  -  '+(P.score[1]||0)+' '+TEAM_COL[1][0],'#fff',22);line(mm(600-MATCH.gameT),'#aaa',15);break;
  case 'bed':{let s='';for(let t=0;t<P.nT;t++)s+=(s?'   ·   ':'')+TEAM_COL[t][0]+(P.beds[t]?': Bed':': No bed');line(s,'#fff',18);if(p.team!=null&&P.beds[p.team])line('Right click the emerald block at your base to shop','#aaa',14);break;}
  case 'hits':{const me=P.hits[p.id]||0;const best=Object.entries(P.hits).filter(([k])=>k!==p.id).sort((a,b)=>b[1]-a[1])[0];line('Your hits: '+me+' / 25'+(best?'   ·   Best other: '+best[1]:''),'#55ffff',18);line(mm(180-MATCH.gameT),'#aaa',15);break;}
  case 'targets':{const me=P.pts[p.id]||0;line('Score: '+me+((P.cmb||{})[p.id]>1?'   Combo x'+P.cmb[p.id]:''),'#55ffff',20);line(mm(90-MATCH.gameT),'#aaa',15);break;}
  case 'race':{const n=(mapInfo.pvp.cps||[]).length-1;line('Checkpoint '+(p.pkCp||0)+' / '+n+'   ·   '+fmtRace(MATCH.gameT),'#55ffff',18);if(P.endAt)line('Ends in '+Math.ceil(P.endAt-MATCH.gameT),'#ffff55',16);break;}
  case 'train':{const C=p.pvpCmb;const dps=C?C.log.reduce((a,x)=>a+x[1],0)/5:0;line('Combo: '+(C&&perfT-C.t<1.3?C.n:0)+'   ·   Damage per second: '+dps.toFixed(1),'#55ffff',18);break;}
  default:{const al=ents.filter(e=>e.alive&&!e.spectator&&!e.pvpDummy).length;line(al+' left'+(P.nT?'   ·   '+TEAM_COL[p.team||0][0]+' team':''),'#55ffff',18);}}
  if(!p.alive&&!p.spectator&&pvpCanRespawn(p))txt('Respawning in '+Math.ceil(p.pvpRT||5),W/2,H/2-40,26,'#ffff55','center');
  // team colours over everyone's head; damage numbers over the dummies
  for(const e of ents){if(e===p||!e.alive||e.team==null)continue;const q=project([(e.rpos||e.pos)[0],(e.rpos||e.pos)[1]+2.35,(e.rpos||e.pos)[2]]);if(!q)continue;const c=TEAM_COL[e.team][1];
    hc.fillStyle=c;hc.strokeStyle='#000';hc.lineWidth=2;hc.beginPath();hc.moveTo(q[0],q[1]-6);hc.lineTo(q[0]+5,q[1]);hc.lineTo(q[0],q[1]+6);hc.lineTo(q[0]-5,q[1]);hc.closePath();hc.fill();hc.stroke();}
  for(let i=PVPN.length-1;i>=0;i--){const n=PVPN[i];n.t+=dtFrame||.016;if(n.t>1.2){PVPN.splice(i,1);continue;}const q=project([n.p[0],n.p[1]+n.t*.8,n.p[2]]);if(!q)continue;hc.globalAlpha=Math.max(0,1-n.t/1.2);txt('-'+n.a,q[0],q[1],18,n.mine?'#ffff55':'#ff7777','center');hc.globalAlpha=1;}
  hc.restore();}
{const r0=render;render=function(){const r=r0.apply(this,arguments);try{pvpArrowTargets();}catch(e){}return r;};}

// ================================== the create screen ==================================
Object.assign(BC_DESC,{pvp:'PookieG PvP: an arena and ten PvP games, with bots offline or on a Battle server online.',pvpgame:'Which game to play.',pvpteams:"How players are split up in PookieG's Arena: everyone for themselves, a 1v1 duel on the ranked pad, teams of two, or two big teams.",pvpbots:'How many bots join when you play offline (or fill an online game). Dummies, Crystal Training and Parkour have none.'});
for(const g of PVP_GAMES)BC_DESC['pvpg_'+g.id]=g.desc;
{const r0=bcRows;bcRows=function(){if(BC.mode!=='pvp')return r0.apply(this,arguments);const on=BC.online;const G=PVP_GAMES.find(g=>g.id===SET.pvpGame)||PVP_GAMES[0];
  if(BC.join)return [{k:'mode',t:'head',desc:'pvp'},{k:'jcasual',t:'btn',label:'Join Casual',fn:()=>bmSearch(false)},{k:'jcomp',t:'btn',label:'Join Competitive',fn:()=>bmSearch(true)}];
  return [{k:'mode',t:'head',desc:'pvp'},
    {k:'pvpgame',t:'slider',lab:'Game',labels:PVP_GAMES.map(g=>g.name),idx:()=>Math.max(0,PVP_GAMES.findIndex(g=>g.id===SET.pvpGame)),set:i=>{SET.pvpGame=PVP_GAMES[i].id;bcSaveSet();},desc:'pvpg_'+G.id},
    {k:'pvpteams',t:'slider',lab:'Teams',labels:PVP_TEAMS.map(t=>t[1]),idx:()=>Math.max(0,PVP_TEAMS.findIndex(t=>t[0]===SET.pvpTeams)),set:i=>{SET.pvpTeams=PVP_TEAMS[i][0];bcSaveSet();}},
    {k:'pvpbots',t:'slider',lab:'Bots',labels:['0','1','2','3','4','5','6','7'],idx:()=>clamp(SET.bots|0,0,7),set:i=>{SET.bots=i;bcSaveSet();}},
    {k:'online',t:'chk',label:'Online Game',v:()=>on,fn:()=>{BC.online=!BC.online;if(BC.online&&!store('mcr_appid'))dlgPhoton(true);}},
    {k:'pub',t:'chk',label:'Public Game',v:()=>on&&BC.pub&&!BC.invite,off:!on||BC.invite,fn:()=>{BC.pub=!BC.pub;}},
    {k:'invite',t:'chk',label:'Invite Only',v:()=>on&&BC.invite,off:!on,fn:()=>{BC.invite=!BC.invite;if(BC.invite&&!(bcCfg().white||[]).length)bcServerDlg();}},
    {k:'server',t:'btn',label:'Server Settings',off:!on,fn:bcServerDlg},
    {k:'casual',t:'btn',label:'Create Casual',fn:()=>bcCreate(false)},{k:'comp',t:'btn',label:'Create Competitive',fn:()=>bcCreate(true)}];};}
// its icon on the Battle screen: a cyan sword over a cyan crystal
function pvpIcon(){const c=mkCanvas(16,16),g=c.getContext('2d');g.imageSmoothingEnabled=false;const sw=ICONS.diamond_sword;if(sw)g.drawImage(sw,0,0,16,16);g.globalCompositeOperation='source-atop';g.fillStyle='rgba(40,230,255,.45)';g.fillRect(0,0,16,16);
  g.globalCompositeOperation='source-over';g.fillStyle='#55ffff';g.fillRect(10,10,4,4);g.fillStyle='#fff';g.fillRect(11,11,1,1);return c;}
{const seen={};for(const k in N){if(seen[N[k]])console.error('network code clash: N.'+k+' and N.'+seen[N[k]]+' are both '+N[k]);seen[N[k]]=k;}}
