// ================= Secret bases =================
// Hidden places someone built and left behind (generator 4 worlds), each hard to spot until you know what to look for:
//   Waterfall Hideout   - a room in a hillside behind a curtain of falling water
//   Mountain Bunker     - an iron bunker under a mountain top; a hatch with a ladder leads down
//   Giant Tree Base     - a huge hollow tree with a ladder inside and a treehouse in its crown
//   Hollow Mountain Base - a great dome hollowed out inside a mountain, reached by a tunnel in its side
//   Fake Lava Pool      - a pool of lava that isn't: step in and you drop into a base below
//   Hidden Library      - stairs down from a small ruin end at a wall of bookshelves... which opens when you walk up to it
//   Bedrock Laboratory  - a lab at the very bottom of the world, walled with bedrock; a narrow shaft leads down to it
//   Ocean Floor Bunker  - a bunker of prismarine and glass on the sea floor, with a dry tube up to a little raft
//   Abandoned Mine Base - old mine tunnels with rails and supports, and the miners' base at the end
// (The Village Underground Lab is under the carpet of a house in a cliff village: see 15zk_structs.js.)

// ---------- the fake lava ----------
{let id=VB.lastId+1;def(id,19,19,19,{solid:false,opaque:true,light:15,fakeLava:true});BLOCK_NAMES[id]='Fake Lava';BLOCK_COL[id]='#e8701a';B.FAKE_LAVA=id;VB.lastId=id;
  item('b'+id,{name:'Fake Lava',type:'block',block:id,stack:64,color:'#e8701a',tip:['Looks like lava. Isn\'t.']});MINE_T_X[id]=.5;
  atlasCanvas=makeProcAtlas();try{reuploadAtlas();}catch(e){}}

// ---------- helpers ----------
const DIR4=[[1,0],[-1,0],[0,1],[0,-1]];
// the way down a hillside: the direction in which the land falls most within d blocks
function downhill(x,z,d){let best=null,bh=1e9;for(const [a,b] of DIR4){const h=bigH(x+a*d,z+b*d);if(h<bh){bh=h;best=[a,b];}}return {dir:best,h:bh};}
// dig a tunnel from (x,y,z) along dir until it comes out of the ground (or n blocks), 3 wide and 3 high
function tunnelOut(put,x,y,z,dir,n,floor){const [a,b]=dir;for(let i=0;i<n;i++){const px=x+a*i,pz=z+b*i;const h=bigH(px,pz);
  for(let w=-1;w<=1;w++){const qx=px+(b!==0?w:0),qz=pz+(a!==0?w:0);put(qx,y-1,qz,floor);for(let k=0;k<3;k++)put(qx,y+k,qz,0);}if(i>2&&y+1>h)return [px,pz,i];}return [x+a*(n-1),z+b*(n-1),n];}
const BASE_LAND=c=>!c.under&&c.b!=='ocean'&&c.b!=='abyss'&&c.b!=='river'&&c.lava<0;

// ---------- Waterfall Hideout ----------
bigKind({k:'waterfall',cell:520,ch:.6,salt:5100,reach:28,
  site:(x,z,c)=>{if(!BASE_LAND(c)||c.m<.3||c.h<SEA+12)return null;const d=downhill(x,z,12);if(c.h-d.h<7)return null;return {dir:d.dir,y:d.h+1};},
  build:(o,put,R)=>{const {box,shell,chest}=bigTools(put,R);const X=o.x,Z=o.z,Y=o.site.y,[a,b]=o.site.dir;
    // the room, inside the hill
    shell(X-5,Y-1,Z-5,X+5,Y+4,Z+5,(x,y,z)=>y===Y-1?B.SPRUCE_PLANKS:R(x*3+y+z*7)<.25?B.MOSSY:B.COBBLE);
    put(X,Y+3,Z,B.GLOW);put(X-4,Y,Z-4,B.CRAFTING);put(X-3,Y,Z-4,B.FURNACE);chest(X+4,Y,Z-4,'base');chest(X+4,Y,Z+4,'base');put(X-4,Y,Z+4,B.BOOKSHELF);put(X-4,Y+1,Z+4,B.BOOKSHELF);
    for(let i=-4;i<=4;i+=2)put(X+i,Y,Z,B.WOOL_BLUE||B.WOOL);
    // the passage out, and the falling water in front of its mouth
    const [mx,mz,n]=tunnelOut(put,X+a*6,Y,Z+b*6,[a,b],14,B.SPRUCE_PLANKS);
    const fx=mx+a,fz=mz+b;const top=Math.max(Y+4,bigH(fx-a*2,fz-b*2)+1);
    for(let w=-1;w<=1;w++){const qx=fx+(b!==0?w:0),qz=fz+(a!==0?w:0);for(let y=Y;y<=top;y++)put(qx,y,qz,B.WATER);
      for(let k=1;k<=3;k++){const px=qx+a*k,pz=qz+b*k;put(px,Y-1,pz,B.WATER);put(px,Y-2,pz,B.WATER);put(px,Y-3,pz,B.GRAVEL);for(let y=Y;y<Y+4;y++)put(px,y,pz,0);}
      put(qx,Y-1,qz,B.WATER);put(qx,Y-2,qz,B.STONE);}
    bigMark(o.id+':m',{x:X,y:Y,z:Z,r:8,mobs:[]});}});

// ---------- Mountain Bunker ----------
bigKind({k:'bunker',cell:600,ch:.55,salt:5200,reach:12,
  site:(x,z,c)=>{if(!BASE_LAND(c)||c.m<.45||c.h<SEA+28)return null;return {g:c.h+1};},
  build:(o,put,R)=>{const {box,shell,ladder,chest}=bigTools(put,R);const X=o.x,Z=o.z,G=o.site.g,Y=G-14;
    shell(X-6,Y-1,Z-5,X+6,Y+4,Z+5,(x,y,z)=>y===Y+4||y===Y-1?B.IRON_BLOCK:B.SBRICK);box(X-5,Y-1,Z-4,X+5,Y-1,Z+4,B.WOOL_GRAY||B.WOOL);
    for(const x of [X-3,X+3])put(x,Y+4,Z,B.LAMP);
    put(X-5,Y,Z-4,B.CRAFTING);put(X-4,Y,Z-4,B.FURNACE);put(X-3,Y,Z-4,B.ANVIL||B.IRON_BLOCK);chest(X+5,Y,Z-4,'bunker');chest(X+5,Y,Z-3,'bunker');
    for(let x=X-5;x<=X-2;x++){put(x,Y,Z+4,B.BOOKSHELF);put(x,Y+1,Z+4,B.BOOKSHELF);}
    for(let y=Y;y<Y+3;y++)put(X+5,y,Z+4,B.IRON_BARS);put(X+3,Y,Z+4,B.WOOL_RED);put(X+4,Y,Z+4,B.WOOL_RED);
    // the shaft and the hatch
    for(let y=Y+4;y<=G;y++)for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++)put(X+dx,y,Z+dz,dx||dz?B.IRON_BLOCK:0);ladder(X,Y,G-1,Z,0);put(X,G,Z,B.TRAPDOOR_IRON||0);
    bigMark(o.id+':m',{x:X,y:Y,z:Z,r:7,mobs:[['zombie',1]]});}});

// ---------- Giant Tree Base ----------
const TREEBASE_OK={forest:[B.LOG,B.LEAVES],birch:[B.BIRCH_LOG,B.BIRCH_LEAVES],dark:[B.DARK_OAK_LOG,B.DARK_OAK_LEAVES],jungle:[B.JLOG,B.JLEAVES],redwood:[B.REDWOOD_LOG,B.REDWOOD_LEAVES],crimson:[B.CRIMSON_LOG,B.CRIMSON_LEAVES],taiga:[B.SPRUCE_LOG,B.SPRUCE_LEAVES]};
bigKind({k:'treebase',cell:480,ch:.55,salt:5300,reach:14,
  site:(x,z,c)=>{if(!BASE_LAND(c)||!TREEBASE_OK[c.b]||c.h>SEA+40)return null;return {y:c.h+1,b:c.b};},
  build:(o,put,R)=>{const {box,ladder,chest}=bigTools(put,R);const X=o.x,Z=o.z,Y=o.site.y,[LOG,LEAF]=TREEBASE_OK[o.site.b];const H=24;
    // the trunk: 4x4, hollow, with a doorway and a ladder up the inside
    for(let y=Y-2;y<Y+H;y++)for(let dz=-2;dz<=1;dz++)for(let dx=-2;dx<=1;dx++){const edge=dx===-2||dx===1||dz===-2||dz===1;put(X+dx,y,Z+dz,edge||y<Y?LOG:0);}
    for(const [a,b] of [[-3,-1],[2,0],[-1,-3],[0,2],[-3,0],[2,-1]])for(let y=Y-2;y<Y+1+(R(a*3+b)*3|0);y++)put(X+a,y,Z+b,LOG);
    put(X-1,Y,Z+1,0);put(X-1,Y+1,Z+1,0);ladder(X,Y,Y+H-1,Z-1,0);
    // the crown: a platform, a treehouse, branches and leaves
    const P=Y+H;box(X-5,P,Z-5,X+5,P,Z+5,B.PLANKS);put(X,P,Z-1,0);put(X,P,Z-1,37);
    for(let y=P+1;y<=P+4;y++)for(let dz=-3;dz<=3;dz++)for(let dx=-3;dx<=3;dx++){const edge=Math.abs(dx)===3||Math.abs(dz)===3;if(!edge)continue;if(y===P+2&&(dx===0||dz===0))put(X+dx,y,Z+dz,B.GLASS_PANE||B.GLASS);else put(X+dx,y,Z+dz,B.PLANKS);}
    box(X,P+1,Z+3,X,P+2,Z+3,0);box(X-3,P+5,Z-3,X+3,P+5,Z+3,B.PLANKS);
    chest(X-2,P+1,Z-2,'base');put(X+2,P+1,Z-2,B.CRAFTING);put(X+2,P+1,Z+2,B.WOOL_RED);put(X+1,P+1,Z+2,B.WOOL_RED);put(X,P+4,Z,B.GLOW);
    for(const [dx,dz] of [[-5,-5],[5,-5],[-5,5],[5,5]]){put(X+dx,P+1,Z+dz,B.FENCE);put(X+dx,P+2,Z+dz,B.GLOW);}
    for(let x=X-5;x<=X+5;x++)for(const z of [Z-5,Z+5])if((x+z)&1)put(x,P+1,z,B.FENCE);
    g3leaves(put,R,X,P+8,Z,8,LEAF);
    for(let k=0;k<4;k++){const a=k*1.57+R(k)*.6,yy=P-4-(R(k+9)*4|0);let bx=X,bz=Z;for(let i=2;i<=7;i++){bx=Math.round(X+Math.cos(a)*i);bz=Math.round(Z+Math.sin(a)*i);put(bx,yy+(i>>2),bz,LOG);}g3leaves(put,R,bx,yy+3,bz,3.5,LEAF);}
    bigMark(o.id+':m',{x:X,y:P,z:Z,r:6,mobs:[]});}});
function g3leaves(put,R,x,y,z,rad,leaf){const ri=Math.ceil(rad);for(let dy=-ri;dy<=ri;dy++)for(let dz=-ri;dz<=ri;dz++)for(let dx=-ri;dx<=ri;dx++){const d=Math.hypot(dx,dy*1.6,dz);if(d>rad||(d>rad-1&&R(dx*7+dy*3+dz*11)<.4))continue;if(dy<-1&&Math.hypot(dx,dz)<4.5)continue;put(x+dx,y+dy,z+dz,leaf);}}

// ---------- Hollow Mountain Base ----------
bigKind({k:'hollowmt',cell:720,ch:.6,salt:5400,reach:56,
  site:(x,z,c)=>{if(!BASE_LAND(c)||c.m<.5||c.h<SEA+40)return null;const d=downhill(x,z,24);if(c.h-d.h<14)return null;return {dir:d.dir,y:Math.max(SEA+4,d.h+1)};},
  build:(o,put,R)=>{const {box,chest}=bigTools(put,R);const X=o.x,Z=o.z,Y=o.site.y,[a,b]=o.site.dir;
    // the dome
    const rx=13,ry=10;for(let dy=0;dy<=ry;dy++)for(let dz=-rx;dz<=rx;dz++)for(let dx=-rx;dx<=rx;dx++){const d=Math.hypot(dx/rx,dy/ry,dz/rx);if(d<=1)put(X+dx,Y+dy,Z+dz,0);else if(d<=1.12)put(X+dx,Y+dy,Z+dz,B.STONE);}
    for(let dz=-rx;dz<=rx;dz++)for(let dx=-rx;dx<=rx;dx++)if(Math.hypot(dx,dz)<=rx)put(X+dx,Y-1,Z+dz,(dx+dz)&1?B.SBRICK:B.STONE);
    for(let k=0;k<8;k++){const t=k/8*6.283;put(Math.round(X+Math.cos(t)*7),Y+Math.round(ry*.85),Math.round(Z+Math.sin(t)*7),B.GLOW);}put(X,Y+ry-1,Z,B.GLOW);
    // a small house inside, fields, a well
    bigHouse(put,R,X-5,Y,Z-5,{w:3,h:4,mat:B.SPRUCE_PLANKS,frame:B.SPRUCE_LOG,chest:'base',table:true});
    for(let dz=0;dz<5;dz++)for(let dx=0;dx<6;dx++)put(X+3+dx,Y-1,Z+3+dz,dx===2?B.WATER:B.FARMLAND||B.DIRT);
    for(let dz=0;dz<5;dz++)for(let dx=0;dx<6;dx++)if(dx!==2&&B.WHEAT_7)put(X+3+dx,Y,Z+3+dz,B.WHEAT_7);
    chest(X+6,Y,Z-4,'base');put(X+7,Y,Z-4,B.FURNACE);put(X+8,Y,Z-4,B.FURNACE);
    tunnelOut(put,X+a*(rx-1),Y,Z+b*(rx-1),[a,b],40,B.SBRICK);
    bigMark(o.id+':m',{x:X,y:Y,z:Z,r:12,mobs:[]});}});

// ---------- Fake Lava Pool ----------
bigKind({k:'fakelava',cell:480,ch:.6,salt:5500,reach:10,
  site:(x,z,c)=>{if(!BASE_LAND(c)||!['desert','savanna','ashlands','ashen','plains','bone','hills'].includes(c.b))return null;const f=bigFlat(x,z,4);if(f.hi-f.lo>3)return null;return {y:f.avg};},
  build:(o,put,R)=>{const {box,shell,chest}=bigTools(put,R);const X=o.x,Z=o.z,Y=o.site.y;
    for(let dz=-3;dz<=3;dz++)for(let dx=-3;dx<=3;dx++){const d=Math.hypot(dx,dz);if(d>3.4)continue;put(X+dx,Y,Z+dz,d>2.4?(R(dx*3+dz)<.5?B.BASALT:B.STONE):B.FAKE_LAVA);for(let y=Y+1;y<Y+4;y++)put(X+dx,y,Z+dz,0);}
    // the drop: a shaft into water, then the base
    const F=Y-13;shell(X-6,F-1,Z-6,X+6,F+5,Z+6,(x,y,z)=>y===F-1?B.NETHER_BRICK:(B.MAGMA_BRICKS||B.NETHER_BRICK));
    for(let y=F;y<Y;y++)for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++)put(X+dx,y,Z+dz,0);
    // a deep pool to land in, sunk into the floor
    for(let y=F-5;y<=F-1;y++)for(let dz=-2;dz<=2;dz++)for(let dx=-2;dx<=2;dx++){const edge=Math.abs(dx)===2||Math.abs(dz)===2||y===F-5;put(X+dx,y,Z+dz,edge?B.NETHER_BRICK:B.WATER);}
    chest(X+5,F,Z-5,'fake');chest(X+5,F,Z+5,'fake');put(X-5,F,Z-5,B.CRAFTING);put(X-5,F,Z+5,B.BREWING_STAND||B.CAULDRON);
    for(const [a,b] of [[-4,0],[4,0],[0,-4],[0,4]])put(X+a,F+4,Z+b,B.GLOW);
    bigMark(o.id+':m',{x:X,y:F,z:Z,r:8,mobs:[]});}});

// ---------- Hidden Library ----------
bigKind({k:'library',cell:560,ch:.55,salt:5600,reach:34,
  site:(x,z,c)=>{if(!BASE_LAND(c)||c.h>SEA+50)return null;const f=bigFlat(x,z,3);if(f.hi-f.lo>3)return null;return {g:f.avg+1};},
  build:(o,put,R)=>{const {box,shell,brick,chest}=bigTools(put,R);const X=o.x,Z=o.z,G=o.site.g,Y=G-16;
    // the ruin on the surface: a few walls of mossy brick round a stair going down
    for(let dz=-2;dz<=2;dz++)for(let dx=-2;dx<=2;dx++){const edge=Math.abs(dx)===2||Math.abs(dz)===2;if(edge){const h=1+(R(dx*5+dz)*3|0);for(let y=G;y<G+h;y++)put(X+dx,y,Z+dz,brick());}put(X+dx,G-1,Z+dz,B.MSBRICK);}
    for(let i=0;i<=G-Y;i++){const y=G-1-i,z=Z-1-i;for(let k=0;k<5;k++)put(X,y+k,z,k===0?B.SBRICK:0);put(X,y+5,z,B.SBRICK);put(X-1,y+2,z,B.SBRICK);put(X+1,y+2,z,B.SBRICK);put(X,y+1,z,0);if(i%5===2)put(X+1,y+2,z,B.TORCH);}
    put(X,G-1,Z,0);put(X,G-1,Z-1,0);
    // the end of the stair: a wall of bookshelves... and the room behind it
    const ez=Z-2-(G-Y),LZ=ez-1;for(let y=Y;y<=Y+3;y++)for(let x=X-1;x<=X+1;x++)put(x,y,ez,y<Y+2&&x===X?B.BOOKSHELF:B.SBRICK);
    shell(X-7,Y-1,LZ-11,X+7,Y+6,LZ,B.SBRICK);box(X-6,Y-1,LZ-10,X+6,Y-1,LZ-1,(x,y,z)=>(x+z)&1?B.PLANKS:B.SPRUCE_PLANKS);
    for(let y=Y;y<=Y+4;y++)for(let z=LZ-10;z<=LZ-1;z++)for(const x of [X-6,X+6])put(x,y,z,y===Y+4?B.PLANKS:B.BOOKSHELF);
    for(let y=Y;y<=Y+4;y++)for(let x=X-6;x<=X+6;x++)put(x,y,LZ-10,y===Y+4?B.PLANKS:B.BOOKSHELF);
    for(const sx of [-3,3])for(let z=LZ-8;z<=LZ-3;z++)for(let y=Y;y<=Y+2;y++)put(X+sx,y,z,B.BOOKSHELF);
    put(X,Y,LZ-7,B.ENCHANT_TABLE||B.BOOKSHELF);for(let z=LZ-9;z<=LZ-1;z++)put(X,Y-1,z,B.WOOL_RED);put(X,Y,LZ-1,B.BOOKSHELF);put(X,Y+1,LZ-1,B.BOOKSHELF);
    for(let x=X-1;x<=X+1;x++)for(let y=Y;y<=Y+1;y++)put(x,y,LZ,x===X?B.BOOKSHELF:B.SBRICK);
    chest(X-5,Y,LZ-9,'library');chest(X+5,Y,LZ-9,'library');chest(X+5,Y,LZ-2,'library');
    for(const [a,b] of [[-4,-2],[4,-2],[-4,-8],[4,-8],[0,-5]])put(X+a,Y+5,LZ+b,B.GLOW);
    // walk up to the bookshelves at the foot of the stair and they slide away
    bigMark(o.id+':door',{x:X,y:Y,z:ez+1,box:[X-1,Y,ez+1,X+1,Y+2,ez+2],door:[[X,Y,ez],[X,Y+1,ez],[X,Y,LZ],[X,Y+1,LZ]]});}});

// ---------- Bedrock Laboratory ----------
bigKind({k:'bedrocklab',cell:640,ch:.5,salt:5700,reach:10,
  site:(x,z,c)=>{if(!BASE_LAND(c))return null;return {g:c.h+1};},
  build:(o,put,R)=>{const {box,shell,ladder,chest}=bigTools(put,R);const X=o.x,Z=o.z,G=o.site.g,Y=2;
    shell(X-6,Y-1,Z-5,X+6,Y+5,Z+5,B.BEDROCK);box(X-5,Y-1,Z-4,X+5,Y-1,Z+4,(x,y,z)=>(x+z)&1?B.QUARTZ:B.OBSIDIAN);
    for(const x of [X-3,X+3])put(x,Y+5,Z,B.SEA_LANTERN);
    put(X,Y,Z,B.BEACON||B.DIAMONDB);for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1],[0,-1],[0,1],[-1,0],[1,0]])put(X+a,Y-1,Z+b,B.DIAMONDB);
    chest(X-5,Y,Z-4,'bedrock');chest(X+5,Y,Z-4,'bedrock');put(X-5,Y,Z+4,B.BREWING_STAND||B.CAULDRON);put(X-4,Y,Z+4,B.ENCHANT_TABLE||B.BOOKSHELF);put(X+5,Y,Z+4,B.CRAFTING);
    for(let y=Y;y<Y+3;y++){put(X+4,y,Z+2,B.GLASS);put(X+4,y,Z+3,B.GLASS);}
    // a one-block shaft with a ladder, from just under the surface down through the bedrock ceiling
    const sx=X+4,sz=Z-3;for(let y=Y+5;y<G-3;y++)put(sx,y,sz,0);ladder(sx,Y,G-4,sz,0);for(let y=Y+5;y<G-3;y++)put(sx,y,sz-1,y<Y+7?B.BEDROCK:B.STONE);
    bigMark(o.id+':m',{x:X,y:Y,z:Z,r:7,mobs:[['void_stalker',1]]});}});

// ---------- Ocean Floor Bunker ----------
bigKind({k:'oceanbunker',cell:520,ch:.6,salt:5800,reach:10,
  site:(x,z,c)=>{if(!c.under||(c.b!=='ocean'&&c.b!=='abyss')||c.h>SEA-12)return null;return {y:c.h+1};},
  build:(o,put,R)=>{const {box,shell,ladder,chest}=bigTools(put,R);const X=o.x,Z=o.z,Y=o.site.y;
    shell(X-5,Y-1,Z-5,X+5,Y+5,Z+5,(x,y,z)=>y===Y-1||y===Y+5?B.PRISM_BRICKS:(y===Y+2&&(x===X||z===Z)?B.GLASS:B.DARK_PRISM));
    put(X,Y+4,Z,B.SEA_LANTERN);for(const [a,b] of [[-4,-4],[4,-4],[-4,4],[4,4]])put(X+a,Y+4,Z+b,B.SEA_LANTERN);
    chest(X-4,Y,Z-4,'bunker');chest(X+4,Y,Z-4,'bunker');put(X-4,Y,Z+4,B.CRAFTING);put(X-3,Y,Z+4,B.FURNACE);put(X+3,Y,Z+4,B.WOOL_YELLOW||B.WOOL);put(X+4,Y,Z+4,B.WOOL_YELLOW||B.WOOL);
    // the dry tube up to the surface, and a little raft with a lantern marking it
    for(let y=Y+5;y<=SEA+1;y++)for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++)put(X+dx,y,Z+dz,dx||dz?B.GLASS:0);ladder(X,Y,SEA+1,Z,0);
    for(let dz=-2;dz<=2;dz++)for(let dx=-2;dx<=2;dx++)if(Math.max(Math.abs(dx),Math.abs(dz))===2)put(X+dx,SEA+1,Z+dz,B.SPRUCE_PLANKS);
    put(X+2,SEA+2,Z+2,B.FENCE);put(X+2,SEA+3,Z+2,B.GLOW);
    bigMark(o.id+':m',{x:X,y:Y,z:Z,r:6,mobs:[]});}});

// ---------- Abandoned Mine Base ----------
bigKind({k:'minebase',cell:560,ch:.6,salt:5900,reach:32,
  site:(x,z,c)=>{if(!BASE_LAND(c))return null;const y=Math.max(10,c.h-32);if(c.h-y<20)return null;return {y,g:c.h+1};},
  build:(o,put,R)=>{const {box,shell,ladder,chest}=bigTools(put,R);const X=o.x,Z=o.z,Y=o.site.y,G=o.site.g;
    const corridor=(x0,z0,dx,dz,n)=>{for(let i=0;i<n;i++){const x=x0+dx*i,z=z0+dz*i;for(let w=-1;w<=1;w++){const qx=x+(dz?w:0),qz=z+(dx?w:0);put(qx,Y-1,qz,B.PLANKS);for(let k=0;k<3;k++)put(qx,Y+k,qz,0);}
      if(R(i*3+x0+z0)<.85)put(x,Y,z,B.RAIL||0);
      if(i%4===0){for(const w of [-1,1]){const qx=x+(dz?w:0),qz=z+(dx?w:0);put(qx,Y,qz,B.FENCE);put(qx,Y+1,qz,B.FENCE);}for(let w=-1;w<=1;w++)put(x+(dz?w:0),Y+2,z+(dx?w:0),B.PLANKS);if(R(i+7)<.5)put(x+(dz?1:0),Y+1,z+(dx?1:0),B.TORCH);}
      if(R(i*7+x0)<.08)put(x+(dz?-1:0),Y+2,z+(dx?-1:0),B.WEB);}};
    corridor(X-20,Z,1,0,41);corridor(X-10,Z-12,0,1,25);corridor(X+10,Z-12,0,1,25);
    // the miners' base at the east end
    shell(X+20,Y-1,Z-4,X+28,Y+4,Z+4,(x,y,z)=>y===Y-1?B.PLANKS:B.SPRUCE_LOG);box(X+20,Y,Z-1,X+20,Y+2,Z+1,0);
    chest(X+27,Y,Z-3,'mine');chest(X+27,Y,Z+3,'mine');put(X+21,Y,Z-3,B.FURNACE);put(X+22,Y,Z-3,B.FURNACE);put(X+23,Y,Z-3,B.CRAFTING);put(X+21,Y,Z+3,B.WOOL_RED);put(X+22,Y,Z+3,B.WOOL_RED);put(X+24,Y+4,Z,B.LAMP);
    for(let y=Y;y<Y+3;y++)put(X+27,y,Z,B.IRON_ORE);
    // the shaft up, with a little wooden headframe on top
    for(let y=Y;y<G;y++)for(let dz=0;dz<2;dz++)for(let dx=0;dx<2;dx++)put(X-20+dx,y,Z-3+dz,0);ladder(X-20,Y,G-1,Z-3,3);for(let y=Y;y<G;y++)put(X-21,y,Z-3,B.PLANKS);
    for(const [a,b] of [[-1,-1],[2,-1],[-1,2],[2,2]])for(let y=G;y<G+4;y++)put(X-20+a,y,Z-3+b,B.LOG);box(X-21,G+4,Z-4,X-18,G+4,Z-1,B.PLANKS);put(X-19,G+3,Z-2,B.TORCH);
    bigMark(o.id+':m',{x:X,y:Y,z:Z,r:18,mobs:[['zombie',2],['spider',1]]});}});

Object.assign(LOOT_TABLES,{
  base:[['bread',2,6,.6],['iron_ingot',2,6,.6],['diamond',1,2,.25],['emerald',1,4,.4],['ender_pearl',1,2,.3],['golden_apple',1,1,.15],['map',1,1,.3],['torch',8,16,.4],['b'+B.TORCH,8,16,.5]],
  bunker:[['iron_ingot',4,10,.7],['bread',4,10,.7],['diamond',1,3,.3],['redstone',4,12,.5],['iron_chestplate',1,1,.2],['bow',1,1,.3],['arrow',8,24,.5],['golden_apple',1,1,.2],['potion_night_vision',1,1,.3]],
  fake:[['gold_ingot',4,10,.7],['magma_cream',2,5,.5],['blaze_rod',1,3,.4],['obsidian',2,6,.5],['diamond',1,3,.35],['potion_fire_resistance',1,2,.5],['ruby',1,3,.4]],
  bedrock:[['diamond',3,8,.9],['emerald',4,10,.7],['golden_apple',1,3,.6],['ancient_relic',1,2,.6],['totem',1,1,.25],['netherite_scrap',1,3,.3],['diamond_pickaxe_e_efficiency2',1,1,.25],['ender_pearl',2,4,.5]],
  mine:[['iron_ingot',3,8,.7],['coal',6,16,.7],['gold_ingot',1,4,.4],['diamond',1,2,.25],['b'+B.RAIL,4,12,.5],['iron_pickaxe',1,1,.3],['bread',2,4,.4],['b'+B.TORCH,8,16,.5]]});

// ---------- /locate <structure>: the nearest one (operators, or anyone playing alone) ----------
const LOCATE_NAMES={castle:'castle',kingdom:'castle',fallen_kingdom:'castle',lab:'lab',laboratory:'lab',sky:'sky',sky_ruins:'sky',city:'city',underground_city:'city',ship:'ship',pirate_ship:'ship',
  village:['cliffvil','swampvil'],cliff_village:'cliffvil',swamp_village:'swampvil',waterfall:'waterfall',bunker:'bunker',mountain_bunker:'bunker',tree_base:'treebase',treebase:'treebase',
  hollow_mountain:'hollowmt',fake_lava:'fakelava',library:'library',bedrock_lab:'bedrocklab',ocean_bunker:'oceanbunker',mine:'minebase',mine_base:'minebase'};
function locateBig(kinds,x,z,maxR=3000){for(let r=0;r<=maxR;r+=128)for(let a=0;a<6.283;a+=128/Math.max(r,128))bigPlan(Math.floor((x+Math.cos(a)*r)/16),Math.floor((z+Math.sin(a)*r)/16));
  let best=null,bd=1e18;for(const o of BIG.list){if(!kinds.includes(o.kind))continue;const d=(o.x-x)**2+(o.z-z)**2;if(d<bd){bd=d;best=o;}}return best;}
{const c0=serverCmd;serverCmd=function(S,text){const a=String(text).replace(/^\//,'').trim().split(/\s+/);const c=(a[0]||'').toLowerCase();
  const reply=(t,col='#aaaaaa')=>{if(S.local)chatMsg(t,col,false);else netSend(N.CHAT,{t,c:col},S.id);};
  if(c==='help'||c==='?'){const r=c0(S,text);reply('Also: /locate <structure> (castle, lab, sky, city, ship, village, waterfall, bunker, tree_base, hollow_mountain, fake_lava, library, bedrock_lab, ocean_bunker, mine)');return r;}
  if(c!=='locate')return c0(S,text);
  const C=SRV.cfg;const op=!online||(S.local&&isHost())||!!(C&&(C.ops||[]).includes(String(S.name).toLowerCase()));if(!op){reply('You do not have permission to use this command. Ask the host to /op you.','#ff5555');return;}
  if(!INF||!survival()||GENV<4){reply('Structures are only in worlds made from version 3.5 on.','#ff5555');return;}
  const k=LOCATE_NAMES[(a.slice(1).join('_')||'').toLowerCase()];if(!k){reply('Usage: /locate <castle|lab|sky|city|ship|village|waterfall|bunker|tree_base|hollow_mountain|fake_lava|library|bedrock_lab|ocean_bunker|mine>','#ff5555');return;}
  if(DIM!=='overworld'){reply('Structures are in the Overworld.','#ff5555');return;}const e=S.ent||player;const o=locateBig([].concat(k),e.pos[0],e.pos[2]);
  if(!o){reply('None found within 3000 blocks.','#ff5555');return;}reply('The nearest is at '+o.x+', '+o.z+' ('+Math.round(Math.hypot(o.x-e.pos[0],o.z-e.pos[2]))+' blocks away).','#55ff55');};}
