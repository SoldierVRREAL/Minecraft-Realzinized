// ================= Big structures and villages =================
// Worlds made from version 3.5 on (generator 4) have big structures, placed one per large stretch of land:
//   The Fallen Kingdom   - a ruined castle: walls, towers, a gatehouse, a courtyard of knights, traps, a hidden vault behind the
//                          throne, and the throne room where the Fallen King waits (boss)
//   The Lost Laboratory  - an abandoned lab underground, under a small hatch: tanks, cages, brewing stands, escaped experiments
//   Sky Ruins            - floating islands high above the land with a ruined temple and broken bridges
//   The Underground City - a great cavern deep down with streets, houses, a tower and the ones who still guard it
//   Deserted Pirate Ships - at sea, with tattered sails, a captain's cabin and skeleton crews
//   Cliff villages and swamp villages, with villagers you can trade with (one cliff village house hides a lab under its carpet)
// The secret bases are in 15zl_bases.js. Everything is worked out from the seed, so every player sees the same structures.

// ---------- the framework ----------
// Each kind has a grid of cells; each cell may hold one, at a place picked from the seed. A structure is a block list
// (STRUCTS, like the strongholds) handed out chunk by chunk as the land is made.
const BIG={kinds:[],planned:new Set(),list:[],marks:new Map(),done:new Set(),trapT:new Map()};
function bigKind(o){BIG.kinds.push(o);}
function bigH(x,z){return colInfo2(Math.round(x),Math.round(z)).h;}
function bigFlat(x,z,r){let lo=1e9,hi=-1e9,s=0,n=0;for(const [a,b] of [[0,0],[r,0],[-r,0],[0,r],[0,-r],[r,r],[-r,-r],[r,-r],[-r,r]]){const h=bigH(x+a,z+b);lo=Math.min(lo,h);hi=Math.max(hi,h);s+=h;n++;}return {lo,hi,avg:Math.round(s/n)};}
// one candidate per cell, worked out from the seed alone (cached)
const BIG_CAND=new Map();
function bigCand(K,ki,i,j){const key=K.k+':'+i+','+j;if(BIG_CAND.has(key))return BIG_CAND.get(key);let o=null;const S=WSEED,s=S+K.salt,C=K.cell;
  if(hash2(i,j,s)<=K.ch){const m=K.reach+24;const x=Math.round(i*C+m+hash2(i,j,s+1)*(C-2*m)),z=Math.round(j*C+m+hash2(i,j,s+2)*(C-2*m));
    if(Math.hypot(x,z)>=160){const c=colInfo2(x,z);const info={b:BIOMES[c.b].k,h:c.h,under:c.under,m:c.m,river:c.river,cont:c.cont,lava:c.lava};const site=K.site(x,z,info,hash2(i,j,s+3));
      if(site){const bb=site.bb||K.reach;o={x0:x-bb,z0:z-bb,x1:x+bb,z1:z+bb,id:key,kind:K.k,K,x,z,site,r:hash2(i,j,s+4),pri:ki*10+hash2(i,j,s+5)};}}}
  if(BIG_CAND.size>20000)BIG_CAND.clear();BIG_CAND.set(key,o);return o;}
// a candidate is built unless it would overlap one that comes first (by kind, then by the seed): the same answer whatever order the land is explored in
function bigWins(o){for(let ki=0;ki<BIG.kinds.length;ki++){const K=BIG.kinds[ki];const C=K.cell,R=K.reach+8;
    for(let j=Math.floor((o.z0-R)/C);j<=Math.floor((o.z1+R)/C);j++)for(let i=Math.floor((o.x0-R)/C);i<=Math.floor((o.x1+R)/C);i++){const q=bigCand(K,ki,i,j);if(!q||q===o||q.pri>=o.pri)continue;
      if(q.x0<o.x1+8&&q.x1>o.x0-8&&q.z0<o.z1+8&&q.z1>o.z0-8)return false;}}return true;}
function bigPlan(cx,cz){if(GENV<4)return;
  for(let ki=0;ki<BIG.kinds.length;ki++){const K=BIG.kinds[ki];const C=K.cell,R=K.reach+16;const i0=Math.floor((cx*16-R)/C),i1=Math.floor((cx*16+16+R)/C),j0=Math.floor((cz*16-R)/C),j1=Math.floor((cz*16+16+R)/C);
    for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const key=K.k+':'+i+','+j;if(BIG.planned.has(key))continue;BIG.planned.add(key);
      const o=bigCand(K,ki,i,j);if(!o||!bigWins(o))continue;BIG.list.push(o);const {x,z}=o;
      STRUCTS.overworld.push({x0:o.x0,z0:o.z0,x1:o.x1,z1:o.z1,id:key,build:put=>{const R=n=>hash3(x,z,n,WSEED+K.salt+77);K.build(o,put,R);}});}}}
{const r0=structReset;structReset=function(){r0();BIG.planned.clear();BIG_CAND.clear();BIG.list=[];BIG.marks.clear();BIG.trapT.clear();};}
{const s0=structApply;structApply=function(dim,cx,cz){if(dim==='overworld'&&GENV>=4)try{bigPlan(cx,cz);}catch(e){console.warn('big',e);}return s0(dim,cx,cz);};}
// markers: places where something happens when a player comes near (creatures appear, a trap goes off, a wall opens)
function bigMark(id,o){if(!BIG.marks.has(id))BIG.marks.set(id,Object.assign({id},o));}
// building helpers (absolute coordinates)
function bigTools(put,R){let n=0;const rnd=()=>R(1000+(n++));
  const box=(x0,y0,z0,x1,y1,z1,b)=>{for(let y=y0;y<=y1;y++)for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++)put(x,y,z,typeof b==='function'?b(x,y,z):b);};
  const shell=(x0,y0,z0,x1,y1,z1,wall,inside=0)=>{for(let y=y0;y<=y1;y++)for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++){const w=x===x0||x===x1||y===y0||y===y1||z===z0||z===z1;put(x,y,z,w?(typeof wall==='function'?wall(x,y,z):wall):inside);}};
  const brick=()=>{const r=rnd();return r<.55?B.SBRICK:r<.8?B.MSBRICK:B.CRACKED;};
  const ladder=(x,y0,y1,z,dir)=>{for(let y=y0;y<=y1;y++)put(x,y,z,37+dir);};   // dir: 0 wall at -z, 1 at +x, 2 at +z, 3 at -x
  const chest=(x,y,z,t)=>{put(x,y,z,B.CHEST);lootAdd(x,y,z,t);};
  return {box,shell,brick,ladder,chest,rnd};}
// foundations: fill down from a floor so a building on a slope doesn't float
function bigFound(put,x0,z0,x1,z1,y,b,depth=8){for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++)for(let d=1;d<=depth;d++)put(x,y-d,z,b);}

// ---------- the Fallen Kingdom ----------
const CASTLE_OK=new Set(['plains','hills','forest','birch','savanna','crimson','bone','taiga','dark']);
bigKind({k:'castle',cell:720,ch:.6,salt:4100,reach:26,
  site:(x,z,c)=>{if(c.under||c.river>.2||!CASTLE_OK.has(c.b))return null;const f=bigFlat(x,z,18);if(f.hi-f.lo>16||f.lo<SEA+1)return null;return {y:f.avg+1};},
  build:(o,put,R)=>{const {box,shell,brick,ladder,chest,rnd}=bigTools(put,R);const X=o.x,Z=o.z,Y=o.site.y,W=18;
    // the ground: a level plateau, cleared above
    box(X-W-4,Y,Z-W-4,X+W+4,Y+22,Z+W+4,0);bigFound(put,X-W-4,Z-W-4,X+W+4,Z+W+4,Y,B.STONE,10);box(X-W-4,Y-1,Z-W-4,X+W+4,Y-1,Z+W+4,(x,y,z)=>rnd()<.7?B.GRASS:B.COARSE_DIRT);
    // the curtain wall with battlements, broken in places
    const WH=8;for(let z=Z-W;z<=Z+W;z++)for(let x=X-W;x<=X+W;x++){const edge=Math.max(Math.abs(x-X),Math.abs(z-Z));if(edge<W-1)continue;
      for(let y=Y-1;y<Y+WH;y++){if(y>Y+3&&R(x*7+z*13+y*3)<.06*(y-Y-2))continue;put(x,y,z,y===Y-1?B.COBBLE:brick());}
      if(edge===W&&((x+z)&1)&&R(x*3+z*5)>.25)put(x,Y+WH,z,brick());}
    // the gate (south): an opening with a half-fallen portcullis
    box(X-2,Y,Z+W-1,X+2,Y+4,Z+W,0);for(let x=X-2;x<=X+2;x++){put(x,Y+4,Z+W,B.IRON_BARS);if(x!==X)put(x,Y+3,Z+W,B.IRON_BARS);}
    // four towers at the corners, hollow, with ladders
    for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]]){const tx=X+a*W,tz=Z+b*W;for(let y=Y-1;y<Y+14;y++)for(let dz=-3;dz<=3;dz++)for(let dx=-3;dx<=3;dx++){const d=Math.hypot(dx,dz);if(d>3.4)continue;
        const wall=d>2.3;if(y>Y+9&&R(tx+dx*7+dz*3+y)<.08*(y-Y-9))continue;put(tx+dx,y,tz+dz,wall||y===Y-1?brick():0);}
      for(let dz=-3;dz<=3;dz++)for(let dx=-3;dx<=3;dx++)if(Math.hypot(dx,dz)<=3.4&&((dx+dz)&1))put(tx+dx,Y+14,tz+dz,brick());
      const lx=tx-a*2,lz=tz;ladder(lx,Y,Y+13,lz,a>0?3:1);put(tx,Y,tz-b*3,0);put(tx,Y+1,tz-b*3,0);put(tx,Y+8,tz,B.TORCH);}
    // the courtyard: a well, ruined barracks, a chest or two
    for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++){put(X+10+dx,Y-1,Z+9+dz,dx||dz?B.COBBLE:B.WATER);if(dx||dz)put(X+10+dx,Y,Z+9+dz,B.MOSSY);}
    for(const bx of [X-14,X+11]){shell(bx,Y-1,Z-14,bx+4,Y+4,Z-8,(x,y,z)=>y===Y-1?B.PLANKS:R(x+y*5+z*3)<.22?0:brick());box(bx+1,Y,Z-8,bx+3,Y+2,Z-8,0);chest(bx+2,Y,Z-13,'castle');put(bx+1,Y,Z-13,B.CRAFTING);}
    bigMark(o.id+':court',{x:X,y:Y,z:Z+6,r:22,mobs:[['ancient_knight',4]]});
    // the keep: the throne room (boss arena)
    const K=8,KH=12,kz=Z-4;shell(X-K,Y-1,kz-K,X+K,Y+KH,kz+K,(x,y,z)=>y===Y-1?((x+z)&1?B.SBRICK:B.CHISELED):brick());
    for(let y=Y+KH+1;y<=Y+KH+2;y++)for(let z=kz-K;z<=kz+K;z++)for(let x=X-K;x<=X+K;x++)if((Math.abs(x-X)===K||Math.abs(z-kz)===K)&&((x+z)&1)&&y===Y+KH+1)put(x,y,z,brick());
    box(X-1,Y,kz+K,X+1,Y+4,kz+K,0);
    for(const [a,b] of [[-5,-5],[5,-5],[-5,0],[5,0],[-5,5],[5,5]])for(let y=Y;y<Y+KH;y++)put(X+a,y,kz+b,y%4===0?B.CHISELED:B.SBRICK);
    for(let z=kz-6;z<=kz+K;z++)put(X,Y,z,B.WOOL_RED);for(const [a,b] of [[-5,-5],[5,-5],[-5,0],[5,0],[-5,5],[5,5]])put(X+a+(a<0?1:-1),Y+3,kz+b,B.TORCH);
    // the throne
    for(let dx=-1;dx<=1;dx++){put(X+dx,Y,kz-6,B.GOLDB);put(X+dx,Y,kz-7,B.GOLDB);}put(X,Y+1,kz-7,B.GOLDB);put(X,Y+2,kz-7,B.GOLDB);put(X-1,Y+1,kz-7,B.GOLDB);put(X+1,Y+1,kz-7,B.GOLDB);
    for(let y=Y+5;y<Y+KH;y+=3)for(const [a,b] of [[0,-K+1],[-K+1,0],[K-1,0]])put(X+a,y,kz+b,B.GLOW||B.TORCH);
    bigMark(o.id+':king',{x:X,y:Y,z:kz,r:7,boss:'fallen_king',bossAt:[X,Y,kz-4]});
    // a hidden passage behind the throne: a wall of cracked bricks, and the vault beyond
    for(let y=Y;y<=Y+2;y++)put(X,y,kz-K,B.CRACKED);box(X,Y,kz-K-3,X,Y+2,kz-K-1,0);
    shell(X-3,Y-1,kz-K-9,X+3,Y+4,kz-K-3,B.SBRICK);box(X-2,Y,kz-K-8,X+2,Y+3,kz-K-4,0);put(X,Y,kz-K-3,0);put(X,Y+1,kz-K-3,0);put(X,Y+2,kz-K-3,0);
    chest(X-2,Y,kz-K-8,'castle_vault');chest(X+2,Y,kz-K-8,'castle_vault');put(X,Y,kz-K-8,B.GOLDB);put(X-1,Y,kz-K-8,B.GOLDB);put(X+1,Y,kz-K-8,B.DIAMONDB);put(X,Y+2,kz-K-4,B.GLOW);
    // traps: a pit in front of the keep (its floor gives way), arrows in the gate passage
    for(let z=kz+K+2;z<=kz+K+4;z++)for(let x=X-1;x<=X+1;x++){put(x,Y-1,z,B.COBBLE);for(let d=2;d<=7;d++)put(x,Y-d,z,d>=6?B.WEB:0);}
    bigMark(o.id+':pit',{x:X,y:Y,z:kz+K+3,box:[X-1,Y-1,kz+K+2,X+1,Y+2,kz+K+4],trap:'pit',blocks:[[X-1,Y-1,kz+K+2,X+1,Y-1,kz+K+4]]});
    for(const s of [-1,1]){put(X+s*3,Y+1,Z+W-1,B.DISPENSER||B.CHISELED);}
    bigMark(o.id+':arrows',{x:X,y:Y,z:Z+W-1,box:[X-2,Y,Z+W-2,X+2,Y+3,Z+W],trap:'arrows',from:[[X-3,Y+1.5,Z+W-1],[X+3,Y+1.5,Z+W-1]]});}});

// ---------- the Lost Laboratory ----------
bigKind({k:'lab',cell:560,ch:.55,salt:4200,reach:20,
  site:(x,z,c)=>{if(c.under||c.lava>=0||c.b==='ocean'||c.b==='river'||c.b==='abyss')return null;const f=bigFlat(x,z,14);return {g:bigH(x,z)+1,y:Math.max(10,f.lo-24)};},
  build:(o,put,R)=>{const {box,shell,ladder,chest}=bigTools(put,R);const X=o.x,Z=o.z,Y=o.site.y,G=o.site.g;
    const wall=(x,y,z)=>y%5===0?B.IRON_BLOCK:B.QUARTZ;
    // the hatch on the surface: a small iron hut with a ladder down
    shell(X-2,G-1,Z-2,X+2,G+3,Z+2,(x,y,z)=>y===G+3?B.IRON_BLOCK:B.SBRICK);box(X,G,Z+2,X,G+1,Z+2,0);put(X-1,G+2,Z+1,B.LAMP);
    // the main hall
    shell(X-10,Y-1,Z-12,X+10,Y+6,Z+2,wall);box(X-9,Y-1,Z-11,X+9,Y-1,Z+1,(x,y,z)=>(x+z)&1?B.QUARTZ:B.QUARTZ_CHISELED||B.QUARTZ);
    for(let x=X-8;x<=X+8;x+=4)put(x,Y+6,Z-5,B.LAMP);
    // tanks of glass along the walls; one still holds something
    for(const tx of [X-8,X-4,X+4,X+8]){shell(tx-1,Y,Z-11,tx+1,Y+4,Z-9,B.GLASS,B.WATER);put(tx,Y+5,Z-10,B.IRON_BLOCK);}
    bigMark(o.id+':tank',{x:X-8,y:Y+1,z:Z-10,r:16,mobs:[['deep_sea_guardian',1]],at:[X-8,Y+1.5,Z-10]});
    // benches with brewing stands and cauldrons, cages of iron bars, broken glass
    for(let x=X-6;x<=X+6;x+=3){put(x,Y,Z-3,B.QUARTZ);put(x,Y+1,Z-3,(x/3|0)%2?B.BREWING_STAND||B.CAULDRON:B.CAULDRON||B.QUARTZ);}
    for(const cx of [X-8,X+7])for(let y=Y;y<Y+3;y++)for(let dz=0;dz<3;dz++)for(let dx=0;dx<2;dx++)if(dx===0||dz===0||dz===2)put(cx+dx,y,Z-1-dz,R(cx+y+dz)<.3?0:B.IRON_BARS);
    chest(X-9,Y,Z+1,'lab');chest(X+9,Y,Z+1,'lab');
    // side rooms: the office and the reactor
    shell(X-18,Y-1,Z-9,X-10,Y+5,Z-1,wall);box(X-10,Y,Z-6,X-10,Y+2,Z-4,0);box(X-17,Y-1,Z-8,X-11,Y-1,Z-2,B.WOOL_GRAY||B.WOOL);put(X-16,Y,Z-7,B.BOOKSHELF);put(X-15,Y,Z-7,B.BOOKSHELF);put(X-12,Y,Z-7,B.CRAFTING);chest(X-17,Y,Z-2,'lab');put(X-14,Y+5,Z-5,B.LAMP);
    shell(X+10,Y-1,Z-9,X+18,Y+5,Z-1,B.IRON_BLOCK);box(X+10,Y,Z-6,X+10,Y+2,Z-4,0);
    for(let y=Y;y<Y+4;y++)put(X+14,y,Z-5,y===Y+3?B.BEACON||B.GLOW:B.GLASS);put(X+14,Y,Z-5,B.SEA_LANTERN);for(const [a,b] of [[-2,-2],[2,-2],[-2,2],[2,2]])put(X+14+a,Y,Z-5+b,B.REDSTONE_BLOCK||B.LAMP);
    // the shaft from the hatch comes down through the roof of the hall
    for(let y=Y+6;y<G;y++){for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++)put(X+dx,y,Z+dz,dx||dz?B.IRON_BLOCK:0);}ladder(X,Y,G-1,Z,0);put(X,Y+1,Z-1,B.IRON_BLOCK);put(X,Y+2,Z-1,B.IRON_BLOCK);put(X,Y+3,Z-1,B.IRON_BLOCK);put(X,Y+4,Z-1,B.IRON_BLOCK);put(X,Y+5,Z-1,B.IRON_BLOCK);
    bigMark(o.id+':lab',{x:X,y:Y,z:Z-5,r:14,mobs:[['void_stalker',1],['zombie',2]]});}});

// ---------- Sky Ruins ----------
bigKind({k:'sky',cell:640,ch:.5,salt:4300,reach:36,
  site:(x,z,c)=>{if(c.b==='ocean'||c.b==='abyss')return null;return {y:Math.min(WY-16,Math.max(bigH(x,z)+40,128))};},
  build:(o,put,R)=>{const {box,brick,chest}=bigTools(put,R);const X=o.x,Z=o.z,Y=o.site.y;
    const island=(cx,cy,cz,rad,top)=>{const ri=Math.ceil(rad);for(let dz=-ri;dz<=ri;dz++)for(let dx=-ri;dx<=ri;dx++){const d=Math.hypot(dx,dz)/rad;if(d>1)continue;const dep=Math.round((1-d*d)*rad*.9+R(dx*3+dz*7+cx)*2);
        for(let k=0;k<=dep;k++)put(cx+dx,cy-k,cz+dz,k===0?(top||B.GRASS):k<3?B.DIRT:B.STONE);if(d>.75&&R(dx*5+dz*11+cz)<.12)for(let k=1;k<=2+(R(dx+dz)*5|0);k++)put(cx+dx,cy-dep-k,cz+dz,B.VINE);}};
    island(X,Y,Z,11);
    // the temple: a floor of quartz, broken columns, half a roof
    box(X-6,Y,Z-6,X+6,Y,Z+6,(x,y,z)=>(x+z)&1?B.QUARTZ:B.QUARTZ_CHISELED||B.QUARTZ);
    for(const [a,b] of [[-6,-6],[-2,-6],[2,-6],[6,-6],[-6,6],[-2,6],[2,6],[6,6],[-6,-2],[6,-2],[-6,2],[6,2]]){const h=2+(R(a*7+b*3)*6|0);for(let y=Y+1;y<=Y+h;y++)put(X+a,y,Z+b,B.QUARTZ_PILLAR||B.QUARTZ);}
    for(let z=Z-6;z<=Z-2;z++)for(let x=X-6;x<=X+6;x++)if(R(x*3+z*11)<.7)put(x,Y+7,z,B.QUARTZ);
    chest(X,Y+1,Z,'sky');put(X,Y+1,Z-2,B.GOLDB);put(X-1,Y+1,Z-2,B.GLOW);put(X+1,Y+1,Z-2,B.GLOW);
    // smaller islands around, joined by broken bridges
    const n=3+(R(1)*2|0);for(let k=0;k<n;k++){const a=k/n*6.283+R(2),d=19+R(3+k)*5;const ix=Math.round(X+Math.cos(a)*d),iz=Math.round(Z+Math.sin(a)*d),iy=Y+Math.round((R(10+k)-.5)*8);island(ix,iy,iz,4+R(20+k)*3);
      if(R(30+k)<.5)chest(ix,iy+1,iz,'sky');else for(let i=0;i<5;i++)put(ix,iy+1+i,iz,B.LOG);
      const L=Math.ceil(d);for(let i=8;i<L-3;i++){if(R(40+k*50+i)<.3)continue;const t=i/L;const px=Math.round(X+(ix-X)*t),pz=Math.round(Z+(iz-Z)*t),py=Math.round(Y+(iy-Y)*t);put(px,py,pz,B.PLANKS);}}
    bigMark(o.id+':sky',{x:X,y:Y+1,z:Z,r:16,mobs:[['ancient_knight',2]]});}});

// ---------- the Underground City ----------
bigKind({k:'city',cell:960,ch:.5,salt:4400,reach:100,
  site:(x,z,c)=>{if(c.under||c.b==='ocean'||c.b==='abyss')return null;const f=bigFlat(x,z,30);const y=Math.max(8,f.lo-38);if(f.lo-y<30)return null;return {y,g:bigH(x+34,z)+1};},
  build:(o,put,R)=>{const {box,shell,brick,ladder,chest}=bigTools(put,R);const X=o.x,Z=o.z,Y=o.site.y,C=30,H=22;
    // the cavern: rough walls and ceiling
    for(let z=Z-C-2;z<=Z+C+2;z++)for(let x=X-C-2;x<=X+C+2;x++){const d=Math.max(Math.abs(x-X),Math.abs(z-Z));const top=H-Math.max(0,d-C+4)*2+Math.round(fbm(x/9,z/9,WSEED+4401,2)*5);
      for(let y=Y-2;y<=Y+H+3;y++){const yy=y-Y;if(yy<0){put(x,y,z,B.STONE);continue;}put(x,y,z,yy<top&&d<=C?0:B.STONE);}}
    // streets of stone bricks in a grid, lamp posts
    box(X-C,Y-1,Z-C,X+C,Y-1,Z+C,(x,y,z)=>((x-X)%10===0||(z-Z)%10===0)?B.SBRICK:B.STONE);
    for(let z=Z-C+5;z<=Z+C-5;z+=10)for(let x=X-C+5;x<=X+C-5;x+=10){if(Math.abs(x-X)<6&&Math.abs(z-Z)<6)continue;
      // a house on each block: walls, a doorway, windows, a flat roof; some fallen in
      const w=2+(R(x*3+z)*2|0),h=4+(R(x+z*7)*5|0);const ruin=R(x*7+z*3)<.3;
      for(let y=Y;y<=Y+h;y++)for(let dz=-w;dz<=w;dz++)for(let dx=-w;dx<=w;dx++){const edge=Math.abs(dx)===w||Math.abs(dz)===w;if(!edge&&y<Y+h)continue;if(ruin&&y>Y+1&&R(dx*5+dz*3+y*11+x)<.4)continue;
        if(edge&&y>Y&&y<Y+3&&(dx===0||dz===0)&&y===Y+2)continue;put(x+dx,y,z+dz,y===Y+h?B.SBR_SLAB||B.SBRICK:brick());}
      box(x,Y,z+w,x,Y+1,z+w,0);put(x-w+1,Y+2,z,B.GLOW);
      if(R(x+z*13)<.45)chest(x+w-1,Y,z-w+1,'city');
      put(x+5,Y,z+5,B.NB_FENCE||B.FENCE);put(x+5,Y+1,z+5,B.NB_FENCE||B.FENCE);put(x+5,Y+2,z+5,B.GLOW);}
    // the tower in the plaza reaches the roof of the cavern
    for(let y=Y;y<Y+H;y++)for(let dz=-3;dz<=3;dz++)for(let dx=-3;dx<=3;dx++){const d=Math.hypot(dx,dz);if(d>3.3)continue;put(X+dx,y,Z+dz,d>2.3?(y%6===0?B.CHISELED:brick()):0);}
    box(X,Y,Z+3,X,Y+1,Z+3,0);ladder(X,Y,Y+H-2,Z-2,0);chest(X+1,Y,Z-1,'city');for(let y=Y+4;y<Y+H;y+=5)put(X+2,y,Z,B.GLOW);
    // the way in: a ruined gateway on the surface and a long stairway down
    const gz=Z;for(let i=0;i<90;i++){const x=X+C+1+i,y=Y+i;const h=bigH(x,gz);
      for(let dz=-1;dz<=1;dz++){put(x,y-1,gz+dz,B.SBRICK);for(let k=0;k<=4;k++)put(x,y+k,gz+dz,0);if(y+5<h)put(x,y+5,gz+dz,brick());}
      if(y+5<h){put(x,y+2,gz-2,brick());put(x,y+2,gz+2,brick());if(i%8===4)put(x,y+3,gz+1,B.TORCH);}
      if(y>=h){for(let k=0;k<5;k++)for(const dz of [-2,2])put(x+1,y+k,gz+dz,brick());for(let dz=-2;dz<=2;dz++)put(x+1,y+5,gz+dz,R(dz+9)<.3?0:brick());break;}}
    bigMark(o.id+':city',{x:X,y:Y,z:Z,r:28,mobs:[['ancient_knight',3],['void_stalker',2],['skeleton',3]]});}});

// ---------- Deserted Pirate Ships ----------
bigKind({k:'ship',cell:512,ch:.6,salt:4500,reach:16,
  site:(x,z,c)=>{if(!c.under||(c.b!=='ocean'&&c.b!=='abyss'))return null;if(c.h>SEA-6)return null;return {y:SEA,ax:hash2(x,z,4501)<.5};},
  build:(o,put,R)=>{const {box,chest}=bigTools(put,R);const X=o.x,Z=o.z,Y=o.site.y,ax=o.site.ax;const P=(a,y,b,bl)=>ax?put(X+a,y,Z+b,bl):put(X+b,y,Z+a,bl);
    const plank=B.DARK_OAK_PLANKS||B.SPRUCE_PLANKS,trim=B.SPRUCE_PLANKS,L=12;
    // the hull: wide in the middle, narrow at the bow, the stern squared off; hollow inside
    const half=a=>{const t=(a+L)/(2*L);return t>.8?Math.max(0,Math.round(3*(1-(t-.8)/.2*1.1))):3;};
    for(let a=-L;a<=L;a++){const w=half(a);for(let y=Y-4;y<=Y+2;y++){const ww=y<Y-2?w-1:w;if(ww<0)continue;for(let b=-ww;b<=ww;b++){const edge=Math.abs(b)===ww||y===Y-4||a===-L||(w===0);P(a,y,b,edge?(y===Y+2?trim:plank):(y===Y-1?plank:0));}}
      for(let b=-w;b<=w;b++)P(a,Y+1,b,Math.abs(b)===w?trim:plank);if(w>0&&(a&1))for(const s of [-1,1])P(a,Y+2,b0(w,s),trim);}
    function b0(w,s){return w*s;}
    // the deck above the waterline, the captain's cabin at the stern, a hold below
    for(let a=-L;a<=-L+5;a++)for(let y=Y+2;y<=Y+5;y++)for(let b=-3;b<=3;b++){const e=a===-L||a===-L+5||Math.abs(b)===3||y===Y+5;P(a,y,b,e?trim:0);}
    P(-L+5,Y+2,0,0);P(-L+5,Y+3,0,0);P(-L+2,Y+3,-3,B.GLASS_PANE||B.GLASS);P(-L+2,Y+3,3,B.GLASS_PANE||B.GLASS);
    if(ax)chest(X-L+1,Y+2,Z,'pirate');else chest(X,Y+2,Z-L+1,'pirate');P(-L+1,Y+4,1,B.TORCH);
    if(ax)chest(X+2,Y-3,Z-1,'pirate');else chest(Z-Z+X-1,Y-3,Z+2,'pirate');
    for(let a=-2;a<=2;a++)P(a,Y+1,0,a===0?0:plank);
    // two masts with tattered black sails and a crow's nest
    for(const m of [-3,5]){for(let y=Y-3;y<=Y+13;y++)P(m,y,0,B.SPRUCE_LOG);for(let y=Y+6;y<=Y+11;y++)for(let b=-3;b<=3;b++){if(R(m*31+y*7+b)<.18)continue;P(m+1,y,b,B.WOOL_BLACK||B.WOOL);}
      for(let b=-4;b<=4;b++)P(m+1,Y+12,b,B.SPRUCE_LOG);}
    for(let a=4;a<=6;a++)for(let b=-1;b<=1;b++)P(a,Y+14,b,trim);P(5,Y+15,0,B.WOOL_BLACK||B.WOOL);
    // cannons
    for(const a of [-4,0,4])for(const s of [-1,1]){P(a,Y+2,3*s,B.COAL||B.OBSIDIAN);}
    bigMark(o.id+':crew',{x:X,y:Y+2,z:Z,r:20,mobs:[['skeleton',3]]});}});

// ---------- villages: on cliffs and in swamps, with villagers ----------
function bigHouse(put,R,x,y,z,o){const {box,shell,chest}=bigTools(put,R);const w=o.w||3,h=o.h||4,mat=o.mat||B.PLANKS,frame=o.frame||B.LOG;
  shell(x-w,y-1,z-w,x+w,y+h,z+w,(xx,yy,zz)=>yy===y-1?mat:(Math.abs(xx-x)===w&&Math.abs(zz-z)===w)?frame:yy===y+h?mat:mat);
  for(let k=0;k<=w;k++)box(x-w+k,y+h+1+k,z-w+k,x+w-k,y+h+1+k,z+w-k,o.roof||B.SPRUCE_PLANKS);
  box(x,y,z+w,x,y+1,z+w,0);put(x-w,y+1,z,B.GLASS_PANE||B.GLASS);put(x+w,y+1,z,B.GLASS_PANE||B.GLASS);put(x,y+h-1,z,B.GLOW);
  if(o.chest)chest(x-w+1,y,z-w+1,o.chest);if(o.table)put(x+w-1,y,z-w+1,B.CRAFTING);}
bigKind({k:'cliffvil',cell:560,ch:.55,salt:4600,reach:40,
  site:(x,z,c)=>{if(c.under||c.river>.2)return null;if(!(c.b==='hills'||(c.m>.4&&['plains','forest','taiga','birch','savanna','hills','bone','crimson'].includes(c.b))))return null;return {};},
  build:(o,put,R)=>{const {box}=bigTools(put,R);const X=o.x,Z=o.z;const n=5+(R(1)*3|0);const houses=[];
    for(let k=0;k<n;k++){const a=k/n*6.283+R(2),d=k?9+R(3+k)*13:0;const hx=Math.round(X+Math.cos(a)*d),hz=Math.round(Z+Math.sin(a)*d);const y=bigH(hx,hz)+1;if(y<=SEA+1)continue;
      bigFound(put,hx-3,hz-3,hx+3,hz+3,y,B.COBBLE,6);box(hx-3,y,hz-3,hx+3,y+9,hz+3,0);bigHouse(put,R,hx,y,hz,{mat:k%2?B.PLANKS:B.SPRUCE_PLANKS,frame:k%2?B.LOG:B.SPRUCE_LOG,chest:R(10+k)<.6?'village':null,table:k===1});
      houses.push([hx,y,hz]);
      // steps down the slope in front of the door
      let sy=y-1;for(let s=4;s<12&&sy>0;s++){const gy=bigH(hx,hz+s);if(gy>=sy)break;put(hx,sy,hz+s,B.COBBLE);sy--;}
      put(hx+4,y,hz+4,B.FENCE);put(hx+4,y+1,hz+4,B.FENCE);put(hx+4,y+2,hz+4,B.GLOW);}
    // the lab under one house: its floor carpet hides a ladder down
    if(houses.length>1){const [hx,y,hz]=houses[1];const lx=hx+1,lz=hz+1;put(lx,y,lz,B.CARPET);put(lx,y-1,lz,0);for(let yy=y-14;yy<y-1;yy++)put(lx,yy,lz,0);
      for(let yy=y-14;yy<y;yy++)put(lx,yy,lz+1,B.STONE);for(let yy=y-14;yy<y-1;yy++)put(lx,yy,lz,39);put(lx,y-1,lz,39);
      const ly=y-16;const {shell,chest}=bigTools(put,R);shell(lx-5,ly-1,lz-6,lx+3,ly+4,lz+1,(xx,yy,zz)=>yy%4===0?B.IRON_BLOCK:B.QUARTZ);put(lx,ly+4,lz,39);put(lx,ly+3,lz,39);put(lx,ly+2,lz,39);put(lx,ly+1,lz,39);put(lx,ly,lz,39);
      put(lx-4,ly,lz-5,B.BREWING_STAND||B.CAULDRON);put(lx-2,ly,lz-5,B.CAULDRON||B.QUARTZ);chest(lx+2,ly,lz-5,'lab');put(lx-1,ly+3,lz-3,B.LAMP);put(lx-4,ly,lz,B.BOOKSHELF);put(lx-4,ly+1,lz,B.BOOKSHELF);}
    bigMark(o.id+':folk',{x:X,y:bigH(X,Z)+1,z:Z,r:30,villagers:4,repeat:true});}});
bigKind({k:'swampvil',cell:560,ch:.55,salt:4700,reach:24,
  site:(x,z,c)=>{if(!['dark','mushroom','jungle','forest','dream'].includes(c.b))return null;if(c.h>SEA+6)return null;return {y:Math.max(SEA,c.h)+3};},
  build:(o,put,R)=>{const {box}=bigTools(put,R);const X=o.x,Z=o.z,Y=o.site.y;const n=4+(R(1)*2|0);const pts=[];
    for(let k=0;k<n;k++){const a=k/n*6.283+R(2),d=k?8+R(3+k)*6:0;pts.push([Math.round(X+Math.cos(a)*d),Math.round(Z+Math.sin(a)*d)]);}
    for(const [hx,hz] of pts){for(const [a,b] of [[-3,-3],[3,-3],[-3,3],[3,3]])for(let y=Y-1;y>Y-10;y--)put(hx+a,y,hz+b,B.LOG);box(hx-3,Y,hz-3,hx+3,Y+8,hz+3,0);
      bigHouse(put,R,hx,Y,hz,{w:3,h:4,mat:B.SPRUCE_PLANKS,frame:B.LOG,roof:B.DARK_OAK_PLANKS||B.SPRUCE_PLANKS,chest:R(hx)<.5?'village':null});
      for(let k=0;k<6;k++)put(hx-3+(R(hx+k)*7|0),Y-1-(R(hz+k)*3|0),hz-4,B.VINE);}
    // boardwalks between the huts, lily pads around
    for(let k=1;k<pts.length;k++){const [ax,az]=pts[0],[bx,bz]=pts[k];const L=Math.ceil(Math.hypot(bx-ax,bz-az));for(let i=0;i<=L;i++){const px=Math.round(ax+(bx-ax)*i/L),pz=Math.round(az+(bz-az)*i/L);put(px,Y-1,pz,B.SPRUCE_PLANKS);if(i%4===0){put(px+1,Y,pz,B.FENCE);put(px+1,Y+1,pz,B.GLOW);}}}
    for(let k=0;k<18;k++){const a=R(100+k)*6.283,d=R(130+k)*18;const lx=Math.round(X+Math.cos(a)*d),lz=Math.round(Z+Math.sin(a)*d);if(colInfo2(lx,lz).under)put(lx,SEA+1,lz,B.LILY);}
    bigMark(o.id+':folk',{x:X,y:Y,z:Z,r:26,villagers:3,repeat:true});}});

// ---------- loot ----------
Object.assign(LOOT_TABLES,{
  castle:[['iron_ingot',2,6,.6],['gold_ingot',1,4,.5],['iron_sword',1,1,.3],['iron_chestplate',1,1,.2],['bread',2,5,.6],['emerald',1,4,.4],['ancient_relic',1,1,.25],['arrow',4,12,.5]],
  castle_vault:[['diamond',2,5,.8],['gold_ingot',4,10,.9],['emerald',4,10,.7],['golden_apple',1,2,.6],['ancient_relic',1,2,.7],['diamond_sword',1,1,.3],['diamond_chestplate',1,1,.2],['totem',1,1,.15]],
  lab:[['potion_night_vision',1,2,.5],['potion_strength',1,1,.3],['potion_regeneration',1,1,.3],['ender_pearl',1,3,.5],['redstone',4,12,.6],['diamond',1,2,.25],['glass_bottle',2,5,.5],['frost_shard',2,4,.3],['crystal_shard',2,6,.4],['blaze_powder',1,3,.3]],
  sky:[['diamond',1,3,.5],['golden_apple',1,2,.5],['feather',4,10,.6],['winged_boots',1,1,.2],['feather_charm',1,1,.3],['ender_pearl',1,2,.4],['ancient_relic',1,1,.4],['gold_ingot',2,6,.5]],
  city:[['iron_ingot',2,6,.6],['gold_ingot',1,4,.5],['diamond',1,2,.25],['emerald',1,5,.5],['ancient_relic',1,1,.35],['bone',2,8,.5],['bread',1,3,.4],['iron_pickaxe',1,1,.2]],
  pirate:[['gold_ingot',3,10,.8],['emerald',2,8,.6],['diamond',1,3,.35],['heart_of_the_sea',1,1,.2],['compass',1,1,.4],['raw_fish',2,6,.5],['gunpowder',2,6,.5],['iron_sword',1,1,.3],['nautilus_shell',1,3,.3]],
  village:[['bread',2,6,.7],['apple',1,4,.5],['wheat',3,8,.5],['emerald',1,3,.4],['iron_ingot',1,3,.3],['carrot',1,4,.4],['sweet_berries',2,6,.4]]});

// ---------- what happens near the markers ----------
// creatures: the host makes them once (a village keeps a few villagers about); traps go off for whoever walks in
XSAVE.push({save:d=>{d.bigDone=[...BIG.done];},reset:()=>{BIG.done.clear();},load:o=>{for(const k of o.bigDone||[])BIG.done.add(k);}});
const inBox=(p,b)=>p[0]>=b[0]&&p[0]<=b[3]+1&&p[1]>=b[1]&&p[1]<=b[4]+1&&p[2]>=b[2]&&p[2]<=b[5]+1;
function bigMarkTick(dt){if(DIM!=='overworld'||!INF||GENV<4||!BIG.marks.size)return;const host=isHost()||dimLocal();
  const players=ents.filter(e=>e.kind==='player'&&e.alive&&!e.spectator);
  for(const M of BIG.marks.values()){
    if(M.trap||M.door){const p=player;if(!p||!p.alive||p.gm==='creative'||p.spectator)continue;if(!inBox(p.pos,M.box))continue;const t=BIG.trapT.get(M.id)||0;if(perfT<t)continue;BIG.trapT.set(M.id,perfT+(M.trap==='arrows'?2.5:1e9));bigTrap(M,p);continue;}
    if(!host||BIG.done.has(M.id))continue;
    let near=null;for(const q of players)if(dist(q.pos,[M.x,M.y,M.z])<M.r){near=q;break;}if(!near||!chunkReadyAt(M.x,M.z))continue;
    if(M.villagers){if(M.nextT&&perfT<M.nextT)continue;M.nextT=perfT+60;const have=mobs.filter(m=>m.alive&&m.mob==='villager'&&dist(m.pos,[M.x,M.y,M.z])<M.r+10).length;for(let i=have;i<M.villagers;i++)bigSpawnNear('villager',M,{color:Math.random()*4|0});continue;}
    BIG.done.add(M.id);
    if(M.boss){const e=spawnMob(M.boss,M.bossAt.map((v,i)=>v+(i===1?0:.5)));e.yaw=e.bodyYaw=e.headYaw=0;if(near===player)chatMsg('The Fallen King rises from his throne!','#ffcc55',false);sfx&&mobSndRaw(e,['mob/wither/spawn','mob/enderdragon/growl']);continue;}
    for(const [t,n] of M.mobs||[])for(let i=0;i<n;i++)bigSpawnNear(t,M);}}
function bigSpawnNear(type,M,o){for(let k=0;k<12;k++){const x=Math.floor(M.x+(Math.random()-.5)*Math.min(20,M.r)),z=Math.floor(M.z+(Math.random()-.5)*Math.min(20,M.r));
    if(M.at){spawnMob(type,M.at.slice(),o);return true;}for(let y=Math.floor(M.y)+6;y>M.y-6;y--)if(floorOk(x,y,z)){spawnMob(type,[x+.5,y,z+.5],o);return true;}}return false;}
function bigTrap(M,p){
  if(M.trap==='pit'){const L=[];for(const [x0,y0,z0,x1,y1,z1] of M.blocks)for(let y=y0;y<=y1;y++)for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++)L.push(x,y,z,0);applyBlockList(L,true);sfx('break',{pos:p.pos});chatMsg('The floor gives way!','#ff8855',false);}
  else if(M.trap==='arrows'){for(const f of M.from){const d=[p.pos[0]-f[0],p.pos[1]+1-f[1],p.pos[2]-f[2]];const L=Math.hypot(...d)||1;spawnProj('arrow',f.slice(),[d[0]/L*1.8,d[1]/L*1.8+.05,d[2]/L*1.8],null,0,null,false);}
    if(Math.random()<.7)damage(p,3,null,'shot');psnd(['random/bow'],M.from[0],1,1);}
  else if(M.door){const L=[];for(const [x,y,z] of M.door)L.push(x,y,z,0);applyBlockList(L,true);psnd(['tile/piston/out','block/piston/extend'],[M.x,M.y,M.z],.8,1);chatMsg('Something clicks, and a wall slides open...','#c8b080',false);}}
{const t0=survTick;survTick=function(dt){t0(dt);try{bigMarkTick(dt);}catch(e){console.error(e);}};}

// ---------- the Fallen King ----------
MOB_T.fallen_king={name:'The Fallen King',hp:320,hw:.45,eh:2.9,model:'zombie',kind:'hostile',spd:.6,chase:.95,dmg:11,drops:[['ancient_relic',2,3],['diamond',2,5],['gold_ingot',4,8],['golden_apple',1,2]],rare:[['totem',.5]],xp:60,col:'#d8a838',scale:1.5,boss:true,noEgg:false};
MOB_TYPES.push('fallen_king');MOB_TEXKEYS.push('fallen_king');MOB_SND.fallen_king={hurt:['mob/skeleton/hurt'],death:['mob/wither/death','mob/enderdragon/end']};
item('spawn_egg_fallen_king',{name:'Spawn The Fallen King',type:'mat',stack:64,color:'#3a2a10',color2:'#e8c040',spawn:'fallen_king',tip:['Right click the ground to spawn The Fallen King']});
{const p0=packLoadMobs;packLoadMobs=async function(get){const n=await p0(get);try{const z=await get('textures/entity/zombie/zombie.png');if(z){const M=PACK.mobs=PACK.mobs||{};const base=imgToCanvas(dvPal(dvFull(z),'0a0806 1a140e 2a2016 3a2c1e 4e3c28'),64,64,0,0,z.width,z.width);const g=base.getContext('2d');g.imageSmoothingEnabled=false;
    for(const L of ['gold_layer_2','gold_layer_1']){const a=await get('textures/models/armor/'+L+'.png');if(a)g.drawImage(a,0,0,a.width,a.height,0,0,64,32);}
    // the crown and the burning eyes
    g.fillStyle='#ffd83a';for(let x=8;x<16;x++){g.fillRect(x,7,1,1);if(x%2===0)g.fillRect(x,6,1,1);}g.fillStyle='#ff3a10';g.fillRect(9,12,2,1);g.fillRect(13,12,2,1);M.fallen_king=base;mobTexDirty=true;}}catch(e){}return n;};}
// what it does: slams the ground, calls knights at half health, and its blows burn
{const u0=updateMob;updateMob=function(e,dt){const r=u0(e,dt);if(e.mob!=='fallen_king'||!e.alive)return r;const B2=e.boss2||(e.boss2={slam:6,called:false});
  B2.slam-=dt;const t=e.target;if(t&&B2.slam<=0&&dist(t.pos,e.pos)<7){B2.slam=7+Math.random()*3;spawnParticles(e.pos[0],e.pos[1]+.2,e.pos[2],40,[.6,.5,.4],3,'poof');GZ.shake=Math.max(GZ.shake||0,.6);
    for(const q of hitList()){if(q===e||!q.alive||dist(q.pos,e.pos)>6)continue;const d=[q.pos[0]-e.pos[0],q.pos[2]-e.pos[2]];damage(q,Math.max(2,6*diffMul()),e,'melee',[d[0],d[1],2,0,0]);}mobSndRaw(e,['random/explode']);}
  if(!B2.called&&e.health<e.maxHp*.5){B2.called=true;for(let i=0;i<2;i++)spawnMob('ancient_knight',[e.pos[0]+(i?2:-2),e.pos[1],e.pos[2]+1]);spawnParticles(e.pos[0],e.pos[1]+2,e.pos[2],30,[1,.8,.2],2);}
  return r;};}
{const h0=hurt;hurt=function(e,amt,src,cause,kb,raw,ii){if(e&&e.mob==='fallen_king'&&cause!=='void')amt*=.7;return h0(e,amt,src,cause,kb,raw,ii);};}
{const b0=drawBossBar;drawBossBar=function(){b0();if(!INF||!player||hideGui||DIM!=='overworld')return;const k=mobs.find(m=>m.mob==='fallen_king'&&m.alive&&dist(m.pos,camPos)<48);if(!k)return;
  const w=Math.min(420,W*.6),x=(W-w)/2,y=22+mobs.filter(m=>(m.mob==='megalodon'||m.mob==='kraken')&&m.alive&&dist(m.pos,camPos)<40).length*30;hc.save();txt(MOB_T.fallen_king.name,W/2,y-6,16,'#ffd860','center');
  hc.fillStyle='rgba(20,10,0,.85)';hc.fillRect(x,y,w,8);const gr=hc.createLinearGradient(0,y,0,y+8);gr.addColorStop(0,'#ffd040');gr.addColorStop(1,'#8a5a08');hc.fillStyle=gr;hc.fillRect(x,y,w*Math.max(0,k.health/k.maxHp),8);
  hc.strokeStyle='#000';hc.strokeRect(x+.5,y+.5,w-1,7);hc.restore();};}

// ---------- villagers ----------
MOB_T.villager={name:'Villager',hp:20,hw:.3,eh:1.95,model:'villager3',kind:'passive',spd:.3,flee:.9,drops:[],xp:0,col:'#b08060'};MOB_TYPES.push('villager');
const VILL_KINDS=['farmer','librarian','priest','butcher'];for(const k of VILL_KINDS)MOB_TEXKEYS.push('villager_'+k);
item('spawn_egg_villager',{name:'Spawn Villager',type:'mat',stack:64,color:'#563c33',color2:'#bd8b72',spawn:'villager',tip:['Right click the ground to spawn a Villager']});
{const s0=spawnMob;spawnMob=function(type,pos,o={}){const e=s0(type,pos,o);if(type==='villager')e.color=o.color!=null?o.color:(o.id?0:Math.random()*4|0);return e;};}
{const k0=mobTexKey;mobTexKey=function(e){if(e.mob==='villager')return 'villager_'+VILL_KINDS[(e.color|0)%4];return k0(e);};}
{const p0=packLoadMobs;packLoadMobs=async function(get){const n=await p0(get);try{const M=PACK.mobs=PACK.mobs||{};for(const k of VILL_KINDS){const i=await get('textures/entity/villager/'+k+'.png');if(i)M['villager_'+k]=imgToCanvas(i,64,64,0,0,i.width,i.height);}mobTexDirty=true;}catch(e){}return n;};}
{const p0=procMobTex;procMobTex=function(k){if(k.startsWith('villager_')){const c=mkCanvas(64,64),g=c.getContext('2d');g.fillStyle=['#7a5a30','#e0e0d0','#8a3aa0','#e0e0e0'][VILL_KINDS.indexOf(k.slice(9))]||'#888';g.fillRect(0,0,64,64);g.fillStyle='#b88a6a';g.fillRect(0,0,32,18);return c;}return p0(k);};}
{const d0=drawMob;drawMob=function(e){if(e.mob==='villager'){const MD=MOB_MODELS.villager3;const by=e.bodyYaw==null?e.yaw:e.bodyYaw;MD.head.r=[-(e.pitch||0),-((e.headYaw==null?e.yaw:e.headYaw)-by),0];const ls=e.limbSwing||0,la=Math.min(1,e.limbAmt||0);
    MD.rleg.r=[Math.cos(ls*.6662)*.7*la,0,0];MD.lleg.r=[Math.cos(ls*.6662+Math.PI)*.7*la,0,0];}return d0(e);};}
{const u0=updateMob;updateMob=function(e,dt){const r=u0(e,dt);if(e.mob==='villager'&&e.alive){const q=nearestPlayer(e,4);if(q){e.mot[0]*=.5;e.mot[2]*=.5;const want=Math.atan2(-(q.pos[0]-e.pos[0]),-(q.pos[2]-e.pos[2]));e.bodyYaw+=angTo(e.bodyYaw,want)*Math.min(1,dt*4);e.headYaw=e.yaw=e.bodyYaw;}}return r;};}
// their trades, by what they do
const VILL_TRADES={farmer:[{give:['wheat',20],get:['emerald',1]},{give:['carrot',15],get:['emerald',1]},{give:['emerald',1],get:['bread',6]},{give:['emerald',1],get:['apple',4]},{give:['emerald',2],get:['golden_carrot',3]}],
  librarian:[{give:['paper',24],get:['emerald',1]},{give:['emerald',2],get:['b'+B.BOOKSHELF,1]},{give:['emerald',3],get:['compass',1]},{give:['emerald',8],get:['diamond_pickaxe_e_efficiency2',1]},{give:['emerald',6],get:['bow_e_power2',1]}],
  priest:[{give:['rotten_flesh',24],get:['emerald',1]},{give:['emerald',1],get:['redstone',2]},{give:['emerald',3],get:['ender_pearl',1]},{give:['emerald',2],get:['potion_regeneration',1]},{give:['emerald',2],get:['potion_night_vision',1]}],
  butcher:[{give:['raw_porkchop',10],get:['emerald',1]},{give:['raw_chicken',12],get:['emerald',1]},{give:['emerald',1],get:['cooked_beef',5]},{give:['emerald',1],get:['cooked_porkchop',5]},{give:['coal',15],get:['emerald',1]}]};
{const i0=mobInteract;mobInteract=function(p,s){if(INF&&p.alive){const m=lookMob(p,3.5);if(m&&m.mob==='villager'&&m.alive){p.swing=1;const k=VILL_KINDS[(m.color|0)%4];
      const T=VILL_TRADES[k].filter(t=>ITEMS[t.give[0]]&&ITEMS[t.get[0]]);tradeDialog(m,'Villager ('+k[0].toUpperCase()+k.slice(1)+')','"Hello there! Want to trade?"',T);return true;}}return i0(p,s);};}
// the trade box (shared with the Cave Merchant's)
function tradeDialog(e,title,line,T){const p=player;const nm=id=>(ITEMS[id]&&ITEMS[id].name)||id;
  const row=(t,i)=>`<div class="row" style="justify-content:space-between;gap:10px;margin:4px 0"><span>${t.give[1]} ${esc(nm(t.give[0]))} &rarr; <b>${t.get[1]} ${esc(nm(t.get[0]))}</b></span><button class="btn small" data-tr="${i}">Trade</button></div>`;
  dlgShow(`<h3>${esc(title)}</h3><div class="note">${esc(line)}</div><div>${T.map(row).join('')}</div><div class="note" id="mt_st" style="min-height:1.2em"></div><div class="row"><button class="btn small" data-ok id="mt_ok">Done</button></div>`,b=>{
    const upd=()=>{for(const btn of b.querySelectorAll('[data-tr]')){const t=T[+btn.dataset.tr];btn.disabled=p.gm!=='creative'&&mtCount(p,t.give[0])<t.give[1];}};upd();
    for(const btn of b.querySelectorAll('[data-tr]'))btn.addEventListener('click',()=>{const t=T[+btn.dataset.tr];if(!e.alive){dlgClose();return;}if(p.gm!=='creative'&&mtCount(p,t.give[0])<t.give[1])return;
      if(p.gm!=='creative')mtTake(p,t.give[0],t.give[1]);giveOrDrop(p,t.get[0],t.get[1]);sfx('pick');b.querySelector('#mt_st').textContent='Traded '+t.give[1]+' '+nm(t.give[0])+' for '+t.get[1]+' '+nm(t.get[0])+'.';upd();});
    b.querySelector('#mt_ok').addEventListener('click',()=>{sfx('click');dlgClose();});});}
