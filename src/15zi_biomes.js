// ================= Eight new biomes =================
// Worlds made from version 3.4 on (generator 3) get eight more biomes, placed by climate like the others:
//   Crimsonwood Forest - dark red trees, falling red leaves, a red mist at sunset, and old ruins buried under the trees
//   Crystal Fields     - open meadows of glowing blue grass, giant crystals, and crystal caves underground
//   Frozen Hollow      - snowy hollows with frozen trees, frozen lakes, abandoned frozen villages and Frost Ore
//   Ashlands           - black ash, volcanoes, rivers of lava and ash storms
//   Forgotten Jungle   - giant jungle trees hung with vines, overgrown temples, ruined bridges and hidden villages on stilts
//   Dreamshroom Woods  - giant glowing purple mushrooms, a purple mist, mushroom houses and Dreamshroom spores (for potions)
//   Bone Valley        - bone-covered hills, giant fossils, fossil caves and ancient relics
//   Abyssal Reef       - deep parts of the ocean with glowing coral and giant sunken ruins
// Older worlds keep the land they were made with (the new biomes only appear in generator 3 worlds), so nothing already built moves.

// ---------- blocks ----------
const BIO3={};   // the new block ids, by name
{let id=VB.lastId+1;
  const tile=(name,part)=>{TILE_PACK.push(name);const t=TILE_PACK.length-1;NEWT[t]={k:'bio3',part};return t;};
  const t={};for(const [n,p] of [['crim_log','bark'],['crim_log_top','ring'],['crim_leaves','leaves'],['crim_planks','planks'],['glowgrass_top','glowgrass'],['glowgrass_side','glowside'],
    ['frost_ore','frost'],['black_ash','ash'],['dream_moss_top','dmoss'],['dream_moss_side','dside'],['dream_cap','dcap'],['dreamshroom','dshroom'],['coral_cyan','coralC'],['coral_pink','coralP']])t[n]=tile('~'+n,p);
  const blk=(key,name,col,top,side,bottom,o)=>{def(id,top,side,bottom,o||{});BLOCK_NAMES[id]=name;BLOCK_COL[id]=col;B[key]=id;BIO3[key]=id;return id++;};
  blk('CRIMSON_LOG','Crimsonwood Log','#6a1a18',t.crim_log_top,t.crim_log,t.crim_log_top);
  blk('CRIMSON_LEAVES','Crimsonwood Leaves','#9a1c1c',t.crim_leaves,t.crim_leaves,t.crim_leaves,{opaque:false,leaves:true});
  blk('CRIMSON_PLANKS','Crimsonwood Planks','#8a2a24',t.crim_planks,t.crim_planks,t.crim_planks);
  blk('GLOW_GRASS','Glowing Blue Grass','#3aa0e8',t.glowgrass_top,t.glowgrass_side,2,{light:7});
  blk('FROST_ORE','Frost Ore','#a8e0ff',t.frost_ore,t.frost_ore,t.frost_ore,{light:3});
  blk('BLACK_ASH','Black Ash','#262224',t.black_ash,t.black_ash,t.black_ash);
  blk('DREAM_MOSS','Dream Moss','#7a4ab0',t.dream_moss_top,t.dream_moss_side,2,{light:4});
  blk('DREAM_CAP','Dreamshroom Cap','#b060f0',t.dream_cap,t.dream_cap,t.dream_cap,{light:12});
  blk('DREAMSHROOM','Dreamshroom','#c080ff',t.dreamshroom,t.dreamshroom,t.dreamshroom,{solid:false,opaque:false,cross:true,light:9});
  blk('CORAL_CYAN','Glowing Cyan Coral','#30e0e0',t.coral_cyan,t.coral_cyan,t.coral_cyan,{light:10});
  blk('CORAL_PINK','Glowing Pink Coral','#f060c0',t.coral_pink,t.coral_pink,t.coral_pink,{light:10});
  VB.lastId=id-1;
  for(const k in BIO3){const b=BIO3[k];item('b'+b,{name:BLOCK_NAMES[b],type:'block',block:b,stack:64,color:BLOCK_COL[b]});}
  const tm=(b,s)=>MINE_T_X[b]=s;
  for(const k of ['CRIMSON_LOG','CRIMSON_PLANKS']){AXE_BLOCKS.add(B[k]);tm(B[k],k==='CRIMSON_LOG'?2:2);}
  tm(B.CRIMSON_LEAVES,.25);MINE_DROP[B.CRIMSON_LEAVES]=null;
  for(const k of ['GLOW_GRASS','BLACK_ASH','DREAM_MOSS']){SHOVEL_BLOCKS.add(B[k]);tm(B[k],.7);}
  MINE_DROP[B.GLOW_GRASS]='b'+B.DIRT;MINE_DROP[B.DREAM_MOSS]='b'+B.DIRT;
  PICK_BLOCKS.add(B.FROST_ORE);tm(B.FROST_ORE,3.2);PICK_LEVEL[B.FROST_ORE]=2;MINE_DROP[B.FROST_ORE]='frost_shard';
  AXE_BLOCKS.add(B.DREAM_CAP);tm(B.DREAM_CAP,.3);MINE_DROP[B.DREAM_CAP]='dreamshroom_spores';tm(B.DREAMSHROOM,.05);
  for(const k of ['CORAL_CYAN','CORAL_PINK']){PICK_BLOCKS.add(B[k]);tm(B[k],1.5);}
  for(const k of ['CRIMSON_LOG','CRIMSON_PLANKS','CRIMSON_LEAVES'])FLAMMABLE.add(B[k]);
  FLAM[B.CRIMSON_PLANKS]=[5,20];FLAM[B.CRIMSON_LOG]=[5,5];FLAM[B.CRIMSON_LEAVES]=[30,60];
  if(typeof ORE_XP!=='undefined')ORE_XP[B.FROST_ORE]=[2,5];}

// the tiles come from the pack's own art, recoloured (crimsonwood from the oak, frost ore from iron ore, dream moss from mycelium...)
const B3P={bark:'1e0606 3a0c0c 561414 70201c 862a24',ring:'2a0808 5a1612 8a2a22 b04838 c86048',leaf:'2a0404 5a0a0a 8a1414 b02020 d03a2a',plank:'3a0e0c 5e1a16 7a2620 943428 aa4232',
  glow:'0a2a5a 1450a0 2a7ad0 4aa8f0 8ad8ff',frost:'3a7aa8 7ac0e8 aee4ff d8f6ff ffffff',ash:'0e0c0e 18151a 221e22 2e292c 3c3538',dmoss:'2a1240 4a2470 6a3aa0 8a52c8 b07ae8',
  dcap:'3a0a5a 6a1a9a 9a32d8 c060f8 e8b0ff',dshroom:'3a0a5a 7020b0 a040e8 d080ff f4d0ff',coralC:'04404a 0a7a80 18b0b0 40e0d8 a0fff4',coralP:'4a0a3a 8a1a6a c0308a e858b0 ffa8e0'};
DV_TILES['~crim_log']=['log_big_oak',i=>dvPal(i,B3P.bark)];
DV_TILES['~crim_log_top']=['log_oak_top',i=>dvPal(i,B3P.ring)];
DV_TILES['~crim_leaves']=['leaves_oak',i=>dvPal(i,B3P.leaf)];
DV_TILES['~crim_planks']=['planks_oak',i=>dvPal(i,B3P.plank)];
DV_TILES['~glowgrass_top']=['grass_top',i=>dvPal(i,B3P.glow)];
DV_TILES['~glowgrass_side']=['grass_side',i=>dvPal(i,B3P.glow,(r,g,b)=>g>r+18&&g>b+10)];
DV_TILES['~frost_ore']=['iron_ore',i=>dvPal(i,B3P.frost,selSat(18))];
DV_TILES['~black_ash']=['sand',i=>dvPal(i,B3P.ash)];
DV_TILES['~dream_moss_top']=['mycelium_top',i=>dvPal(i,B3P.dmoss)];
DV_TILES['~dream_moss_side']=['mycelium_side',i=>dvPal(i,B3P.dmoss,selNotBrown)];
DV_TILES['~dream_cap']=['mushroom_block_skin_red',i=>dvPal(i,B3P.dcap)];
DV_TILES['~dreamshroom']=['mushroom_red',i=>dvPal(i,B3P.dshroom)];
DV_TILES['~coral_cyan']=['prismarine_rough',i=>dvPal(i,B3P.coralC)];
DV_TILES['~coral_pink']=['prismarine_rough',i=>dvPal(i,B3P.coralP)];
// without a pack: simple drawn versions on the same palettes
const B3RAMP={};for(const k in B3P)B3RAMP[k]=B3P[k].split(' ').map(h=>hexRGB('#'+h).map(v=>v*255));
function b3Ramp(k,v){const P=B3RAMP[k];v=clamp(v,0,.999)*(P.length-1);const i=Math.floor(v),f=v-i;const a=P[i],b=P[Math.min(P.length-1,i+1)];return [a[0]+(b[0]-a[0])*f|0,a[1]+(b[1]-a[1])*f|0,a[2]+(b[2]-a[2])*f|0,255];}
function b3TilePx(part,x,y){const h=hash2,n=h(x,y,7301),n2=h(x>>1,y>>1,7302);
  switch(part){
  case 'bark':return b3Ramp('bark',.25+((x+(h(0,y>>2,7303)*3|0))%4===0?-.2:0)+n*.35);
  case 'ring':{const d=Math.max(Math.abs(x-7.5),Math.abs(y-7.5));return d>6.5?b3Ramp('bark',.3+n*.3):b3Ramp('ring',.35+((d|0)%2?.2:0)+n*.2);}
  case 'leaves':return n2<.22?[0,0,0,0]:b3Ramp('leaf',.2+n*.7);
  case 'planks':return b3Ramp('plank',((y&3)===3?.1:.45)+n*.3+(h(y>>2,(x+(y>>2)*5)>>3,7304)-.5)*.2);
  case 'glowgrass':return b3Ramp('glow',.3+n*.6);
  case 'glowside':return y<3+(h(x,0,7305)*3|0)?b3Ramp('glow',.4+n*.5):procTile(2,x,y);
  case 'frost':return n2>.8?b3Ramp('frost',.4+n*.6):procTile(3,x,y);
  case 'ash':return b3Ramp('ash',.2+n*.7);
  case 'dmoss':return b3Ramp('dmoss',.25+n*.65);
  case 'dside':return y<3+(h(x,0,7306)*2|0)?b3Ramp('dmoss',.3+n*.5):procTile(2,x,y);
  case 'dcap':return h(x>>2,y>>2,7307)>.82?b3Ramp('dcap',.95):b3Ramp('dcap',.3+n*.5);
  case 'dshroom':{const cap=y>=3&&y<=8&&Math.abs(x-7.5)<6-Math.max(0,5-y)*.8,stem=y>8&&y<15&&x>=6&&x<=9;return cap?b3Ramp('dshroom',.4+n*.5):stem?[220,200,230,255]:[0,0,0,0];}
  case 'coralC':return b3Ramp('coralC',.2+n*.6+(n2>.85?.2:0));
  case 'coralP':return b3Ramp('coralP',.2+n*.6+(n2>.85?.2:0));}
  return [255,0,255,255];}
{const prev=procTile;procTile=function(t,x,y){const D=NEWT[t];if(!D||D.k!=='bio3')return prev(t,x,y);return b3TilePx(D.part,x,y);};}
atlasCanvas=makeProcAtlas();try{reuploadAtlas();}catch(e){}

// ---------- items: Frost Shards, Dreamshroom Spores, the Potion of Night Vision and Ancient Relics ----------
ni('frost_shard',{name:'Frost Shard',type:'mat',stack:64,color:'#bfe8ff',rc:{src:'diamond',col:'#c8ecff',sel:'all'},tip:['Mined from Frost Ore in the Frozen Hollow']});
ni('dreamshroom_spores',{name:'Dreamshroom Spores',type:'mat',stack:64,color:'#b070f0',rc:{src:'glowstone_dust',col:'#b878f8',sel:'all'},tip:['From Dreamshroom caps','Brew them for a Potion of Night Vision']});
item('potion_night_vision',{name:'Potion of Night Vision',type:'potion',color:'#2a2ad0',fx:[['nightvis',180,0]],tex:'item/potion'});
EFFECT_NAMES.nightvis='Night Vision';EFFECT_COL.nightvis='#1f1fa1';
BREW.dreamshroom_spores='potion_night_vision';
ni('ancient_relic',{name:'Ancient Relic',type:'mat',stack:16,color:'#d8a838',rare:true,tip:['A relic from long ago','Found in fossil caves and old ruins']});
Object.assign(MCA_RAMP,{relicGold:'4a2a06 9a6a14 c89424 e8bc40 fff0a0',relicGem:'0a3a2a 18806a 28b090 50e0b8 b0fff0',relicStone:'2a2620 5a544a 726a5e 8a8274 a49c8e'});
for(const k of ['relicGold','relicGem','relicStone'])if(typeof MCA_RAMP[k]==='string')MCA_RAMP[k]=MCA_RAMP[k].split(' ').map(mcaHex);
MCA_ART.ancient_relic={g:["................","......gggg......",".....gggggg.....",".....ggeegg.....",".....geeeeg.....",".....ggeegg.....","......gggg......",".......gg.......","....gggggggg....","...gg.gggg.gg...","...g..gggg..g...",".......gg.......","......gggg......",".....ssssss.....","....ssssssss....","................"],p:{g:'relicGold',e:'relicGem',s:'relicStone'}};
// crimsonwood works like any other wood
shapeless(['b'+B.CRIMSON_LOG],'b'+B.CRIMSON_PLANKS,4);PLANKS.push('b'+B.CRIMSON_PLANKS);
shapeless(['crystal_shard','crystal_shard','crystal_shard','crystal_shard'],'b'+B.CRYSTAL,1);
{const t=LC_TABS.find(x=>x.name==='Building Blocks')||LC_TABS[0];if(t&&t.entries)t.entries.push(['Crimsonwood',['b'+B.CRIMSON_PLANKS]]);}
// Night Vision: everything is lit as if by a torch nearby
{const u0=updateEnv;updateEnv=function(dt){u0(dt);bio3Env(dt);};}

// ---------- the biomes ----------
BIOMES.push(
  {k:'crimson',name:'Crimsonwood Forest',base:70,amp:9,sc:95,top:B.GRASS,fill:B.DIRT,trees:0,fog:[.6,.34,.32],fogK:.55,part:'crimleaf',sky:[.55,.38,.44],b3:1},
  {k:'crystalf',name:'Crystal Fields',base:67,amp:4,sc:130,top:B.GLOW_GRASS,fill:B.DIRT,trees:0,fog:[.6,.82,1],part:'sparkle',sky:[.36,.6,1],b3:1},
  {k:'hollow',name:'Frozen Hollow',base:65,amp:6,sc:90,top:B.SNOW,fill:B.DIRT,trees:0,fog:[.84,.9,.98],fogK:.7,part:'snow',sky:[.66,.76,.92],cold:true,b3:1},
  {k:'ashlands',name:'Ashlands',base:67,amp:6,sc:90,top:B.BLACK_ASH,fill:B.BLACK_ASH,trees:0,fog:[.36,.32,.31],fogK:.62,part:'ash',sky:[.36,.32,.32],b3:1},
  {k:'jungle',name:'Forgotten Jungle',base:70,amp:10,sc:90,top:B.GRASS,fill:B.DIRT,trees:0,fog:[.5,.72,.5],fogK:.5,part:'mote',sky:[.4,.66,.62],b3:1},
  {k:'dream',name:'Dreamshroom Woods',base:68,amp:7,sc:95,top:B.DREAM_MOSS,fill:B.DIRT,trees:0,fog:[.5,.32,.7],fogK:.4,part:'dreamspore',sky:[.42,.3,.66],b3:1},
  {k:'bone',name:'Bone Valley',base:71,amp:15,sc:85,top:B.COARSE_DIRT,fill:B.DIRT,trees:0,fog:[.86,.82,.7],fogK:.75,part:'mote',sky:[.6,.66,.8],b3:1},
  {k:'abyss',name:'Abyssal Reef',base:40,amp:0,sc:100,top:B.SAND,fill:B.SAND,trees:0,fog:[.2,.3,.5],sky:[.4,.55,.85],b3:1});
BIOMES.forEach((b,i)=>BIO[b.k]=i);
const B3SET=new Set(BIOMES.map((b,i)=>b.b3?i:-1).filter(i=>i>=0));
Object.assign(AMB_KIND,{crimleaf:{c:[[.62,.08,.06],[.8,.14,.1],[.48,.05,.05],[.7,.2,.12]],n:240,fall:.8,sway:1.6,size:9},
  dreamspore:{c:[[.75,.45,1],[.95,.6,1],[.55,.35,.95],[.6,.9,1]],n:320,fall:-.15,sway:.7,size:6,glow:1},
  ashstorm:{c:[[.3,.28,.28],[.2,.18,.18],[.5,.46,.44],[.95,.45,.12]],n:900,fall:1,sway:3.2,size:8,wind:10}});
Object.assign(PASSIVE_BY,{crimson:['deer','pig','sheep'],crystalf:['sheep','chicken','deer'],hollow:['sheep','deer'],ashlands:[],jungle:['chicken','pig'],dream:[],bone:[],abyss:[]});
Object.assign(HOSTILE_BY,{hollow:['ice_wolf'],ashlands:['magma']});

// which biomes each climate gets in generator 3 worlds (the old lists plus the new biomes)
const CLIMATE3=[
  [[['taiga',5],['hills',3],['frozen',2],['hollow',3]],[['taiga',6],['frozen',3],['hills',1],['hollow',3]],[['taiga',4],['frozen',3],['redwood',3],['hollow',2]]],
  [[['plains',6],['hills',2],['sakura',2],['forest',1],['savanna',1],['bone',2],['crystalf',2]],[['forest',6],['birch',4],['plains',4],['sakura',2],['crystal',3],['crimson',3],['crystalf',2]],
   [['dark',4],['redwood',4],['forest',3],['mushroom',1],['crystal',1],['birch',2],['dream',3],['crimson',2]]],
  [[['desert',7],['ashen',2],['savanna',2],['ashlands',3],['bone',3]],[['savanna',6],['desert',3],['ashen',1],['plains',2],['ashlands',2],['bone',1],['jungle',2]],
   [['savanna',3],['mushroom',1],['dark',1],['forest',2],['plains',1],['jungle',7],['dream',1]]]];
const cellCache3=new Map();
{const c0=cellBiome2;cellBiome2=function(i,j){if(GENV<3)return c0(i,j);const k=i+','+j;let b=cellCache3.get(k);if(b!=null)return b;const S=WSEED;const px=(i+.5)*VC2,pz=(j+.5)*VC2;
  const T=fbm(px/1700,pz/1700,S+400,3)+(hash2(i,j,S+402)-.5)*.08,H=fbm(px/1400,pz/1400,S+401,3)+(hash2(i,j,S+403)-.5)*.08;
  const ti=T<.43?0:T>.57?2:1,hi=H<.44?0:H>.56?2:1;const list=CLIMATE3[ti][hi];let r=hash2(i,j,S+404)*list.reduce((a,e)=>a+e[1],0);b=BIO[list[0][0]];
  for(const [n,w] of list){if((r-=w)<0){b=BIO[n];break;}}
  if(Math.hypot(px,pz)<VC2*1.2&&(b===BIO.ashen||b===BIO.mushroom||b===BIO.desert||b===BIO.ashlands||b===BIO.bone||b===BIO.dream||BIOMES[b].cold))b=(i+j)&1?BIO.forest:BIO.plains;
  if(cellCache3.size>4000)cellCache3.clear();cellCache3.set(k,b);return b;};}
// new world: forget everything worked out for the last one
const feat3Cache=new Map(),volc3Cache=new Map();
function bio3Reset(){cellCache3.clear();feat3Cache.clear();volc3Cache.clear();}

// ---------- the shape of the land: the Abyssal Reef sinks the deep ocean floor; the Ashlands raise volcanoes ----------
// a volcano stands in most Ashlands cells; its crater is filled with lava up to a level worked out once per volcano
function volc3(i,j){const k=i+','+j;let v=volc3Cache.get(k);if(v!==undefined)return v;v=null;const S=WSEED;
  if(cellBiome2(i,j)===BIO.ashlands&&hash2(i,j,S+3310)<.75){const px=(i+.2+.6*hash2(i,j,S+11))*VC2,pz=(j+.2+.6*hash2(i,j,S+12))*VC2;v={px,pz,hgt:34+hash2(i,j,S+3311)*18,r:62+hash2(i,j,S+3312)*24};}
  if(volc3Cache.size>2000)volc3Cache.clear();volc3Cache.set(k,v);return v;}
{const c0=colInfo2;colInfo2=function(x,z){const c=c0(x,z);if(GENV<3)return c;const S=WSEED;
  // abyss: far from land, in big patches; the floor drops a long way
  if(c.b===BIO.ocean&&c.cont<.33){const a=smooth01(.5,.62,fbm(x/380,z/380,S+3300,3)),dk=a*smooth01(.33,.22,c.cont);
    if(dk>.12){c.b=c.sb=BIO.abyss;c.h=Math.max(6,c.h-Math.round(20*dk+(fbm(x/26,z/26,S+3301,2)-.5)*5*dk));c.under=true;}}
  // volcanoes: any Ashlands cell nearby
  let has=false;for(let k=1;k<18;k+=2)if(PTS2[k]===BIO.ashlands){has=true;break;}
  if(has&&c.cont>.4&&c.b!==BIO.ocean){const bx=x+(fbm(x/170,z/170,S+1,2)-.5)*110,bz=z+(fbm(x/170,z/170,S+2,2)-.5)*110;const ci=Math.floor(bx/VC2),cj=Math.floor(bz/VC2);
    for(let j=cj-1;j<=cj+1;j++)for(let i=ci-1;i<=ci+1;i++){const v=volc3(i,j);if(!v)continue;const d=Math.hypot(bx-v.px,bz-v.pz);if(d>=v.r)continue;
      const land=smooth01(.4,.5,c.cont);const rim=v.hgt*Math.pow(1-7/v.r,1.6);let add;
      if(d<7){add=rim-(7-d)*1.7;c.lava=Math.max(c.lava,Math.floor(c.h+rim*land)-2);}else add=v.hgt*Math.pow(1-d/v.r,1.6);
      c.h=Math.min(WY-6,Math.floor(c.h+add*land*(1-c.river)));}
    c.under=c.h<SEA;if(c.lava>=0&&c.lava<=c.h)c.lava=-1;if(!c.under&&c.b===BIO.river)c.b=c.sb=BIO.ashlands;}
  return c;};}

// ---------- the land's dressing, after the normal generator has done its part ----------
function bio3Pass(cx,cz){const x0=cx*16,z0=cz*16,S=WSEED;let any=false;
  for(let k=0;k<256;k++)if(B3SET.has(GB[k])){any=true;break;}
  if(any){
    for(let lz=0;lz<16;lz++)for(let lx=0;lx<16;lx++){const k=lz*16+lx,b=GB[k];if(!B3SET.has(b))continue;const D=BIOMES[b],x=x0+lx,z=z0+lz,h=GH[k];if(h<2||h+3>=WY)continue;
      const r=hash2(x,z,S+3320),n=hash2(x,z,S+3321),top=world[idx(x,h,z)],above=world[idx(x,h+1,z)];
      const put=(y,bb)=>{world[idx(x,y,z)]=bb;};const plant=(bb)=>{if(!above)put(h+1,bb);};const tall=(bb)=>{if(!above&&!world[idx(x,h+2,z)]){put(h+1,bb);put(h+2,bb+1);}};
      if(GU[k]){if(D.k==='abyss'&&top!==B.WATER){const v=fbm(x/14,z/14,S+3322,2);put(h,v<.42?B.SAND:v<.6?B.GRAVEL:v<.74?B.DARK_PRISM:B.SAND);if(r<.004)put(h,B.SEA_LANTERN);}continue;}
      switch(D.k){
      case 'crimson':if(top===B.GRASS){if(fbm(x/10,z/10,S+3323,2)>.63)put(h,B.PODZOL);else if(fbm(x/8,z/8,S+3324,2)<.3)put(h,B.COARSE_DIRT);
          if(r<.1)plant(B.FERN);else if(r<.17)plant(B.TGRASS);else if(r<.18)plant(B.MUSH_RED);else if(r<.185)tall(B.ROSE_BUSH);else if(r<.19)plant(B.POPPY);}break;
      case 'crystalf':if(top===B.GLOW_GRASS){if(r<.022)plant(B.CRYSTAL_CLUSTER);else if(r<.06)plant(B.BLUE_ORCHID);else if(r<.075)plant(B.AZURE);}break;
      case 'hollow':if(top===B.SNOW&&r<.012)plant(B.DEAD_BUSH);break;
      case 'ashlands':{const steep=Math.abs((GH[k+(lx<15?1:-1)]||h)-h)>2;
        if(top===B.BLACK_ASH||top===B.BASALT){const v=fbm(x/16,z/16,S+3325,2);if(v>.66)put(h,B.BASALT);else if(v<.3&&n<.05)put(h,B.MAGMA);
          // rivers of lava winding across the ash
          const rv=Math.abs(fbm(x/120,z/120,S+3326,3)-.5);if(!steep&&h>SEA+1){if(rv<.016){put(h,B.LAVA);put(h-1,B.BASALT);for(let y=h+1;y<h+4;y++)put(y,0);}else if(rv<.024)put(h,n<.5?B.MAGMA:B.BASALT);}
          if(r<.015&&world[idx(x,h,z)]===B.BLACK_ASH)plant(B.DEAD_BUSH);}break;}
      case 'jungle':if(top===B.GRASS){if(r<.22)plant(B.TGRASS);else if(r<.3)plant(B.FERN);else if(r<.33)tall(B.LARGE_FERN);else if(r<.334)plant(B.MELON);else if(r<.34)plant(B.MUSH_BROWN);}break;
      case 'dream':if(top===B.DREAM_MOSS){if(r<.05)plant(B.DREAMSHROOM);else if(r<.075)plant(B.GLOW_SHROOM);else if(r<.08)plant(B.MUSH_RED);}break;
      case 'bone':if(top===B.SNOW||top===B.SNOW_GRASS){put(h,n<.5?B.COARSE_DIRT:B.GRAVEL);if(world[idx(x,h-1,z)]===B.SNOW)put(h-1,B.DIRT);}
        if(world[idx(x,h,z)]!==top||top===B.COARSE_DIRT||top===B.GRASS||top===B.STONE||top===B.GRAVEL){if(h>SEA+16&&fbm(x/9,z/9,S+3327,2)>.56-Math.min(.08,(h-SEA-16)*.004)){put(h,B.BONE);put(h-1,B.BONE);if(n<.5)put(h-2,B.BONE);}
          else if(fbm(x/11,z/11,S+3328,2)>.62)put(h,B.GRAVEL);if(r<.02&&world[idx(x,h,z)]!==B.BONE)plant(B.DEAD_BUSH);}break;}}
    // Frost Ore in the stone under the Frozen Hollow
    if(GB[136]===BIO.hollow)for(let t=0;t<9;t++){let x=x0+(hash3(cx,cz,t,S+3330)*16|0),z=z0+(hash3(cx,cz,t,S+3331)*16|0),y=8+(hash3(cx,cz,t,S+3332)*40|0);const n=3+(hash3(cx,cz,t,S+3333)*4|0);
      for(let i=0;i<n;i++){if((x>>4)===cx&&(z>>4)===cz&&y>1&&world[idx(x,y,z)]===B.STONE)world[idx(x,y,z)]=B.FROST_ORE;const d=hash3(t,i,cx*31+cz,S+3334)*6|0;if(d===0)x++;else if(d===1)x--;else if(d===2)z++;else if(d===3)z--;else if(d===4)y++;else y--;}}}
  // the big things: trees, crystals, ruins... (from this chunk and the ones around it, each building only its own part here)
  for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++)for(const f of feat3(cx+dx,cz+dz))build3(f);}
{const c0=chunkFeatures2;chunkFeatures2=function(cx,cz){const f=c0(cx,cz);if(GENV>=3&&!f._b3){f._b3=1;for(let i=f.length-1;i>=0;i--){const t=f[i].t;if(t==='rportal'||t==='pond')continue;if(B3SET.has(colInfo2(f[i].x,f[i].z).b))f.splice(i,1);}}return f;};}
{const s0=structApply;structApply=function(dim,cx,cz){if(dim==='overworld'&&GENV>=3&&genCX===cx&&genCZ===cz)try{bio3Pass(cx,cz);}catch(e){console.warn('bio3',e);}return s0(dim,cx,cz);};}

// ---------- where the big things go ----------
function feat3(cx,cz){const key=ckey(cx,cz);let f=feat3Cache.get(key);if(f)return f;f=[];const S=WSEED;
  let near=false;for(const [a,b] of [[8,8],[0,0],[15,0],[0,15],[15,15]]){const c=colInfo2(cx*16+a,cz*16+b);if(B3SET.has(c.b)){near=true;break;}}
  if(near)for(let t=0;t<24;t++){const x=cx*16+(hash3(cx,cz,t,S+3340)*16|0),z=cz*16+(hash3(cx,cz,t,S+3341)*16|0);const c=colInfo2(x,z);if(!B3SET.has(c.b)||c.lava>=0)continue;
    const k=BIOMES[c.b].k,r=hash3(cx,cz,t,S+3342),r2=hash3(cx,cz,t,S+3343);let type=null,sp=3.2;
    if(k==='abyss'){if(!c.under)continue;if(r<.3){type='coral';sp=3;}else if(r>.985){type='reefruin';sp=20;}}
    else{if(c.under||c.beach||c.river>.3)continue;
      switch(k){
      case 'crimson':if(r<.55){type='crimtree';sp=r2<.15?7:4;}else if(r>.988){type='crimruin';sp=12;}break;
      case 'crystalf':if(r<.06){type='gcrystal';sp=8;}else if(r>.982){type='geode';sp=16;}break;
      case 'hollow':if(r<.3)type='frozen';else if(r>.965){type='icelake';sp=12;}else if(r>.955){type='frozenvil';sp=28;}break;
      case 'ashlands':if(r<.05)type='burnt';else if(r>.95){type='ashspire';sp=5;}break;
      case 'jungle':if(r<.75){type=r2<.12?'jgiant':'jtree';sp=type==='jgiant'?7:3;}else if(r>.99){type='jtemple';sp=18;}else if(r>.982){type='jvillage';sp=26;}else if(r>.974){type='jbridge';sp=16;}break;
      case 'dream':if(r<.3){type='dshroom';sp=6;}else if(r>.978){type='shroomhouse';sp=11;}break;
      case 'bone':if(r<.06){type='fossil';sp=10;}else if(r>.985){type='bonecave';sp=18;}break;}}
    if(!type)continue;if(f.some(o=>Math.hypot(o.x-x,o.z-z)<Math.max(sp,o.sp)))continue;f.push({t:type,x,z,y:c.h+1,r:hash3(cx,cz,t,S+3344),sp,b3:1});}
  if(feat3Cache.size>800)feat3Cache.clear();feat3Cache.set(key,f);return f;}

// ---------- building them ----------
const g3fill=(x0,y0,z0,x1,y1,z1,b)=>{for(let y=y0;y<=y1;y++)for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++)gput(x,y,z,b);};
const g3ball=(x,y,z,rx,ry,rz,fn)=>{const ix=Math.ceil(rx),iy=Math.ceil(ry),iz=Math.ceil(rz);for(let dy=-iy;dy<=iy;dy++)for(let dz=-iz;dz<=iz;dz++)for(let dx=-ix;dx<=ix;dx++){const d=Math.hypot(dx/rx,dy/ry,dz/rz);if(d<=1)fn(x+dx,y+dy,z+dz,d,dx,dy,dz);}};
function leafBlob(x,y,z,rad,leaf,R,salt){g3ball(x,y,z,rad,rad*.7,rad,(xx,yy,zz,d)=>{if(d>.82&&R(xx*7+zz*13+yy*3+salt)<.45)return;gsoft(xx,yy,zz,leaf);});}
function vines(x,y,z,len){for(let i=0;i<len;i++){const b=gget(x,y-i,z);if(b&&b!==B.VINE)break;gput(x,y-i,z,B.VINE);}}
function build3(f){const {x,y,z}=f;const R=(i)=>hash3(x,z,i,WSEED+3350+(f.r*1000|0));
  switch(f.t){
  case 'crimtree':{const big=R(1)<.18;const h=big?11+(R(2)*5|0):6+(R(2)*4|0);const w=big?2:1;
    for(let i=-1;i<h;i++)for(let a=0;a<w;a++)for(let b=0;b<w;b++)gput(x+a,y+i,z+b,B.CRIMSON_LOG);
    const cx=x+(w-1)*.5,cz=z+(w-1)*.5;const top=y+h;leafBlob(Math.round(cx),top,Math.round(cz),big?5:3.2,B.CRIMSON_LEAVES,R,1);
    const nb=big?4:2;for(let k=0;k<nb;k++){const a=R(10+k)*6.283,l=(big?3:2)+(R(20+k)*2|0),by=top-2-(R(30+k)*(big?4:2)|0);let bx=Math.round(cx),bz=Math.round(cz);
      for(let i=1;i<=l;i++){bx=Math.round(cx+Math.cos(a)*i);bz=Math.round(cz+Math.sin(a)*i);gput(bx,by+(i>>1),bz,B.CRIMSON_LOG);}leafBlob(bx,by+(l>>1)+1,bz,big?3:2.2,B.CRIMSON_LEAVES,R,40+k);}
    // a few strands of leaves hanging from the crown
    for(let k=0;k<(big?8:3);k++){const a=R(60+k)*6.283,d=(big?3.5:2.2)+R(70+k);const hx=Math.round(cx+Math.cos(a)*d),hz=Math.round(cz+Math.sin(a)*d);let hy=top+2;while(hy>top-4&&!gget(hx,hy,hz))hy--;if(gget(hx,hy,hz)===B.CRIMSON_LEAVES)for(let i=1;i<=1+(R(80+k)*3|0);i++)gsoft(hx,hy-i,hz,B.CRIMSON_LEAVES);}
    break;}
  case 'crimruin':{// an old room buried under the forest floor; a broken pillar and a hole with vines show where it is
    const y0=y-9,W=4;g3fill(x-W,y0,z-W,x+W,y0+5,z+W,0);
    for(let yy=y0;yy<=y0+5;yy++)for(let zz=z-W;zz<=z+W;zz++)for(let xx=x-W;xx<=x+W;xx++){const wall=Math.abs(xx-x)===W||Math.abs(zz-z)===W||yy===y0||yy===y0+5;if(!wall)continue;const q=R(xx*3+yy*7+zz*11);gput(xx,yy,zz,q<.45?B.MSBRICK:q<.75?B.CRACKED:q<.95?B.SBRICK:B.MOSSY);}
    for(const [a,b] of [[-2,-2],[2,-2],[-2,2],[2,2]])for(let yy=y0+1;yy<y0+5;yy++)gput(x+a,yy,z+b,B.MSBRICK);
    gput(x,y0+1,z+W-1,B.CHEST);lootAdd(x,y0+1,z+W-1,'ruin3');gput(x-1,y0+1,z+W-1,B.TORCH);gput(x+1,y0+1,z+W-1,B.WEB);gput(x-W+1,y0+4,z-W+1,B.WEB);
    const hx=x+W-1,hz=z-W+1;for(let yy=y0+5;yy<=y+2;yy++)gput(hx,yy,hz,0);for(let yy=y0+1;yy<=y-1;yy++)gput(hx,yy,hz,B.VINE);
    for(let i=0;i<2+(R(5)*3|0);i++)gput(x-W+1,y+i-1,z+W-1,B.MSBRICK);gput(x+2,y,z+W+1,B.CRACKED);break;}
  case 'gcrystal':{// a giant crystal leaning out of the ground, with smaller ones around it
    const one=(bx,by,bz,len,rad,ax,az)=>{for(let i=0;i<len;i++){const t=i/len,rr=rad*(1-t*.75);const px=bx+ax*i,py=by+i,pz=bz+az*i;const ri=Math.ceil(rr);
      for(let dz=-ri;dz<=ri;dz++)for(let dx=-ri;dx<=ri;dx++){if(Math.abs(dx)+Math.abs(dz)>rr+.3)continue;gput(Math.round(px+dx),py,Math.round(pz+dz),(dx===0&&dz===0&&i<len-2)?B.CRYSTAL_ORE:B.CRYSTAL);}}
      gput(Math.round(bx+ax*len),by+len,Math.round(bz+az*len),B.CRYSTAL);};
    const a=R(1)*6.283,lean=.15+R(2)*.35;one(x,y-2,z,10+(R(3)*9|0),1.6+R(4)*1.4,Math.cos(a)*lean,Math.sin(a)*lean);
    for(let k=0;k<3+(R(5)*3|0);k++){const b=R(10+k)*6.283,d=2.5+R(20+k)*3;const l2=.3+R(30+k)*.5;one(Math.round(x+Math.cos(b)*d),y-1,Math.round(z+Math.sin(b)*d),3+(R(40+k)*4|0),.8+R(50+k)*.6,Math.cos(b)*l2,Math.sin(b)*l2);}break;}
  case 'geode':{// a crystal cave under the fields
    const cy=y-16-(R(1)*6|0);const rx=6+R(2)*2,ry=4.5+R(3),rz=6+R(4)*2;
    g3ball(x,cy,z,rx+1.2,ry+1.2,rz+1.2,(xx,yy,zz,d)=>{if(yy<2)return;const inner=Math.hypot((xx-x)/rx,(yy-cy)/ry,(zz-z)/rz);if(inner<=1)gput(xx,yy,zz,0);else gput(xx,yy,zz,R(xx*5+yy*3+zz*7)<.18?B.CRYSTAL_ORE:B.CRYSTAL);});
    g3ball(x,cy,z,rx,ry,rz,(xx,yy,zz)=>{if(yy<2)return;const below=gget(xx,yy-1,zz),q=R(xx*13+yy+zz*17);if(below&&below!==B.CRYSTAL_CLUSTER&&q<.22)gput(xx,yy,zz,B.CRYSTAL_CLUSTER);});
    gput(x,cy-Math.floor(ry)+1,z,B.GLOW_LAMP);break;}
  case 'frozen':buildFeature2({t:'frozen',x,y,z,r:f.r});if(R(1)<.3)for(let i=0;i<4;i++)gsoft(x+(R(2+i)*3|0)-1,y+3+(R(6+i)*3|0),z+(R(10+i)*3|0)-1,B.SNOW);break;
  case 'icelake':{const rad=4+R(1)*4;const ri=Math.ceil(rad);for(let dz=-ri;dz<=ri;dz++)for(let dx=-ri;dx<=ri;dx++){const d=Math.hypot(dx*(1+.25*Math.sin(R(2)*6)),dz)/rad;if(d>1)continue;
      for(let yy=y;yy<=y+4;yy++){const b=gget(x+dx,yy,z+dz);if(b&&!BD[b].leaves&&b!==B.FROZEN_LOG)gput(x+dx,yy,z+dz,0);}
      gput(x+dx,y-1,z+dz,d>.85?B.PACKED_ICE:B.ICE);const dep=Math.max(1,Math.round(3*(1-d*d)));for(let k=1;k<=dep;k++)gput(x+dx,y-1-k,z+dz,B.WATER);gput(x+dx,y-2-dep,z+dz,d<.5&&R(dx+dz*7)<.3?B.PACKED_ICE:B.GRAVEL);}break;}
  case 'frozenvil':{const n=3+(R(1)*2|0);for(let k=0;k<n;k++){const a=k/n*6.283+R(2),d=k?7+R(3+k)*3:0;frozenHut(Math.round(x+Math.cos(a)*d),y,Math.round(z+Math.sin(a)*d),R,k);}
    // a well, iced over
    for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++){gput(x+dx+2,y-1,z+dz+2,dx||dz?B.COBBLE:B.ICE);if(dx||dz)gput(x+dx+2,y,z+dz+2,B.COBBLE);}break;}
  case 'burnt':buildFeature2({t:'burnt',x,y,z,r:f.r});break;
  case 'ashspire':{const h=4+(R(1)*7|0);for(let i=-1;i<h;i++){gput(x,y+i,z,i===h-1&&R(2)<.5?B.MAGMA:B.BASALT);if(i<h/2){if(R(3+i)<.5)gput(x+1,y+i,z,B.BASALT);if(R(13+i)<.5)gput(x,y+i,z+1,B.BASALT);}}break;}
  case 'jtree':{const h=9+(R(1)*7|0);for(let i=-1;i<h;i++)gput(x,y+i,z,B.JLOG);leafBlob(x,y+h,z,3+R(2),B.JLEAVES,R,1);
    for(let k=0;k<2;k++){const yy=y+4+(R(3+k)*(h-6)|0),a=R(5+k)*6.283;const bx=Math.round(x+Math.cos(a)*2),bz=Math.round(z+Math.sin(a)*2);gput(Math.round(x+Math.cos(a)),yy,Math.round(z+Math.sin(a)),B.JLOG);leafBlob(bx,yy+1,bz,1.8,B.JLEAVES,R,10+k);}
    for(let k=0;k<6;k++){const a=R(20+k)*6.283,d=2+R(30+k)*2;const vx=Math.round(x+Math.cos(a)*d),vz=Math.round(z+Math.sin(a)*d);vines(vx,y+h-2,vz,2+(R(40+k)*6|0));}
    for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]])if(R(50+dx*3+dz)<.35)vines(x+dx,y+h-3,z+dz,4+(R(60+dx+dz*5)*(h-5)|0));break;}
  case 'jgiant':{const h=18+(R(1)*9|0);for(let i=-2;i<h;i++)for(let a=0;a<2;a++)for(let b=0;b<2;b++)gput(x+a,y+i,z+b,B.JLOG);
    // roots
    for(const [a,b,c,d] of [[-1,0,-1,0],[2,0,1,0],[0,-1,0,-1],[0,2,0,1]])for(let i=-1;i<2+(R(a*3+b)*2|0);i++)gput(x+a+(c<0?0:0),y+i,z+b,B.JLOG);
    leafBlob(x,y+h,z,5.5+R(2),B.JLEAVES,R,1);leafBlob(x+1,y+h+2,z+1,3.5,B.JLEAVES,R,2);
    for(let k=0;k<4;k++){const a=k*1.57+R(3+k),yy=y+h-5-(R(7+k)*6|0),l=4+(R(11+k)*2|0);let bx=x,bz=z;for(let i=1;i<=l;i++){bx=Math.round(x+.5+Math.cos(a)*i);bz=Math.round(z+.5+Math.sin(a)*i);gput(bx,yy+(i>>1),bz,B.JLOG);}leafBlob(bx,yy+(l>>1)+1,bz,3,B.JLEAVES,R,20+k);}
    for(let k=0;k<16;k++){const a=R(30+k)*6.283,d=2+R(50+k)*5;vines(Math.round(x+.5+Math.cos(a)*d),y+h-2-(R(70+k)*3|0),Math.round(z+.5+Math.sin(a)*d),3+(R(90+k)*10|0));}
    for(const [dx,dz] of [[-1,0],[2,0],[0,-1],[0,2],[-1,1],[2,1],[1,-1],[1,2]])if(R(110+dx*5+dz)<.4)vines(x+dx,y+h-4,z+dz,6+(R(120+dx+dz*7)*(h-8)|0));break;}
  case 'jtemple':jungleTemple(x,y,z,R);break;
  case 'jvillage':jungleVillage(x,y,z,R);break;
  case 'jbridge':{// a ruined stone bridge: two pillars and a broken span between them
    const ax=R(1)<.5,L=12+(R(2)*8|0),hy=y+5+(R(3)*3|0);const P=(i)=>[x+(ax?i:0),z+(ax?0:i)];
    for(const i of [0,L]){const [px,pz]=P(i);for(let yy=y-2;yy<=hy;yy++)for(let a=-1;a<=1;a++)gput(px+(ax?0:a),yy,pz+(ax?a:0),R(yy*3+i+a)<.4?B.MOSSY:B.COBBLE);}
    for(let i=0;i<=L;i++){if(i>L*.35&&i<L*.55&&R(200+i)<.8)continue;const [px,pz]=P(i);const sag=Math.round(Math.sin(i/L*Math.PI)*1.5);for(let a=-1;a<=1;a++){if(R(300+i*3+a)<.2)continue;gput(px+(ax?0:a),hy+sag,pz+(ax?a:0),R(i+a*7)<.5?B.MSBRICK:B.MOSSY);}
      if(R(400+i)<.5)vines(px+(ax?0:2),hy+sag,pz+(ax?2:0),2+(R(500+i)*4|0));}break;}
  case 'dshroom':{const h=6+(R(1)*7|0);const a=R(2)*6.283,bend=R(3)<.5?1:0;let sx=x,sz=z;
    for(let i=-1;i<h;i++){if(bend&&i===(h>>1)){sx=Math.round(x+Math.cos(a));sz=Math.round(z+Math.sin(a));}gput(sx,y+i,sz,B.MUSH_STEM);}
    const rad=3.5+R(4)*2.5;const top=y+h;g3ball(sx,top,sz,rad,rad*.65,rad,(xx,yy,zz,d,dx,dy)=>{if(dy<-1)return;const inner=Math.hypot(dx/(rad-1.2),(dy+.6)/(rad*.65-1),(zz-sz)/(rad-1.2));if(inner<1&&dy<rad*.4)return;gput(xx,yy,zz,B.DREAM_CAP);});
    for(let k=0;k<5;k++){const b=R(10+k)*6.283,d=rad-1.2;const gx=Math.round(sx+Math.cos(b)*d),gz=Math.round(sz+Math.sin(b)*d);let gy=top-1;while(gy>top-4&&gget(gx,gy,gz))gy--;if(!gget(gx,gy,gz))gput(gx,gy,gz,B.GLOW_SHROOM);}break;}
  case 'shroomhouse':{// a hollow mushroom with a door, a lamp, a bed of moss and a chest
    const H=6,r=3;for(let yy=y-1;yy<y+H;yy++)for(let dz=-r;dz<=r;dz++)for(let dx=-r;dx<=r;dx++){const d=Math.hypot(dx,dz);if(d>r+.4)continue;const wall=d>r-.8;
      if(yy===y-1)gput(x+dx,yy,z+dz,B.DREAM_MOSS);else gput(x+dx,yy,z+dz,wall?B.MUSH_STEM:0);}
    gput(x,y,z+r,0);gput(x,y+1,z+r,0);gput(x+r,y+2,z,B.GLASS);gput(x-r,y+2,z,B.GLASS);
    g3ball(x,y+H,z,r+3,3.2,r+3,(xx,yy,zz,d,dx,dy)=>{if(dy<0)return;gput(xx,yy,zz,d>.72||dy===0?B.DREAM_CAP:0);});
    gput(x,y+H-1,z,B.GLOW_LAMP);gput(x-2,y,z-1,B.CRAFTING);gput(x+2,y,z-1,B.CHEST);lootAdd(x+2,y,z-1,'shroom');gput(x-1,y,z-2,B.DREAMSHROOM);gput(x+1,y,z-2,B.DREAMSHROOM);break;}
  case 'fossil':{// a giant skeleton half buried in the ground: spine, ribs and a skull
    const ax=R(1)<.5,L=9+(R(2)*7|0),by=y-2-(R(3)*2|0);const P=(i,o,yy)=>ax?[x+i,yy,z+o]:[x+o,yy,z+i];
    for(let i=0;i<L;i++){const [a,b,c]=P(i,0,by+3);gput(a,b,c,B.BONE);}
    for(let i=1;i<L-2;i+=2){const rr=3.4-Math.abs(i-L/2)/L*2;for(let s=-1;s<=1;s+=2)for(let t=0;t<=8;t++){const ang=t/8*Math.PI*.95;const o=Math.round(Math.sin(ang)*rr)*s,yy=by+3-Math.round((1-Math.cos(ang))*rr*.9);const [a,b,c]=P(i,o,yy);gput(a,b,c,B.BONE);}}
    {const [a,b,c]=P(-2,0,by+3);g3ball(a,b,c,1.6,1.4,1.6,(xx,yy,zz,d,dx,dy)=>{if(d>.6||dy>0)gput(xx,yy,zz,B.BONE);});gput(a+(ax?-1:-1),b,c+(ax?-1:-1),0);gput(a+(ax?-1:1),b,c+(ax?1:-1),0);}
    for(let i=0;i<2;i++){const [a,b,c]=P(L+i,0,by+3-i);gput(a,b,c,B.BONE);}break;}
  case 'bonecave':{// a fossil cave: a cavern with bone in its walls, a skeleton, and a chest of relics; a rough shaft leads down
    const cy=y-14;g3ball(x,cy,z,7,4.5,7,(xx,yy,zz,d)=>{if(yy<3)return;gput(xx,yy,zz,0);});
    g3ball(x,cy,z,8.2,5.6,8.2,(xx,yy,zz,d)=>{if(d<.86||yy<3)return;const b=gget(xx,yy,zz);if(b===B.STONE&&R(xx*7+yy*5+zz*3)<.4)gput(xx,yy,zz,B.BONE);});
    const fy=cy-4;for(let i=-4;i<=4;i++){gput(x+i,fy+1,z,B.BONE);if(i%2===0&&Math.abs(i)<4)for(let t=1;t<=3;t++){gput(x+i,fy+1+t,z-3+t,B.BONE);gput(x+i,fy+1+t,z+3-t,B.BONE);}}
    gput(x+5,fy+1,z+2,B.CHEST);lootAdd(x+5,fy+1,z+2,'relic');gput(x-5,fy+1,z-2,B.TORCH);
    for(let yy=cy+3;yy<=y+2;yy++)for(let a=0;a<2;a++)for(let b=0;b<2;b++){if(R(yy*5+a+b*3)<.15&&yy<y-1)continue;gput(x+5+a,yy,z-5+b,0);}
    for(let yy=cy;yy<=y-1;yy++)gput(x+5,yy,z-5,B.VINE);break;}
  case 'coral':{const col=R(1)<.5?B.CORAL_CYAN:B.CORAL_PINK;const n=2+(R(2)*3|0);
    for(let k=0;k<n;k++){let px=x,py=y,pz=z;const l=2+(R(3+k)*5|0);for(let i=0;i<l;i++){if(gget(px,py,pz)!==B.WATER&&gget(px,py,pz)!==0)break;gput(px,py,pz,col);const q=R(10+k*9+i);py++;if(q<.25)px++;else if(q<.5)px--;else if(q<.62)pz++;else if(q<.75)pz--;}}
    if(R(4)<.25)g3ball(x+1,y,z+1,1.4,1,1.4,(xx,yy,zz)=>{if(gget(xx,yy,zz)===B.WATER)gput(xx,yy,zz,col===B.CORAL_CYAN?B.CORAL_PINK:B.CORAL_CYAN);});
    if(R(5)<.06)gput(x,y,z,B.SEA_LANTERN);break;}
  case 'reefruin':reefRuin(x,y,z,R);break;}}

function frozenHut(x,y,z,R,k){const W=3,H=4;const s=k*97;
  for(let dz=-W;dz<=W;dz++)for(let dx=-W;dx<=W;dx++){gput(x+dx,y-1,z+dz,B.SPRUCE_PLANKS);for(let yy=y;yy<y+H+2;yy++)gput(x+dx,yy,z+dz,0);}
  for(let yy=y;yy<y+H;yy++)for(let dz=-W;dz<=W;dz++)for(let dx=-W;dx<=W;dx++){const edge=Math.abs(dx)===W||Math.abs(dz)===W;if(!edge)continue;const corner=Math.abs(dx)===W&&Math.abs(dz)===W;
    if(!corner&&R(s+dx*7+dz*13+yy*31)<.25+yy*.06)continue;if(dz===W&&dx===0&&yy<y+2)continue;gput(x+dx,yy,z+dz,corner?B.SPRUCE_LOG:R(s+dx+dz+yy)<.3?B.PACKED_ICE:B.SNOW_BRICKS);}
  for(let dz=-W;dz<=W;dz++)for(let dx=-W;dx<=W;dx++)if(R(s+500+dx*5+dz)<.55)gput(x+dx,y+H,z+dz,B.SPRUCE_PLANKS);
  for(let dz=-W+1;dz<W;dz++)for(let dx=-W+1;dx<W;dx++)if(R(s+600+dx*3+dz*7)<.35)gput(x+dx,y,z+dz,B.SNOW);
  if(k===0||R(s+700)<.5){gput(x-W+1,y,z-W+1,B.CHEST);lootAdd(x-W+1,y,z-W+1,'frozen');}}
function jungleTemple(x,y,z,R){// an overgrown temple of mossy stone, sinking into the jungle
  const L=[6,5,4,3];let yy=y-1;
  for(let l=0;l<L.length;l++){const w=L[l];for(let h=0;h<3;h++,yy++)for(let dz=-w;dz<=w;dz++)for(let dx=-w;dx<=w;dx++){const edge=Math.abs(dx)===w||Math.abs(dz)===w;const q=R(dx*5+dz*7+yy*11);
      if(edge||h===0)gput(x+dx,yy,z+dz,q<.45?B.MOSSY:q<.85?B.COBBLE:B.MSBRICK);else gput(x+dx,yy,z+dz,0);}}
  for(let h=0;h<2;h++)for(let a=-1;a<=1;a++)gput(x+a,y+h,z+6,0);
  for(let i=0;i<4;i++)gput(x,y+i*3-1,z+6-i,B.MOSSY);
  // the inner room
  for(let h=0;h<5;h++)for(let dz=-3;dz<=3;dz++)for(let dx=-3;dx<=3;dx++)gput(x+dx,y+h,z+dz,Math.abs(dx)===3||Math.abs(dz)===3?B.MSBRICK:0);
  for(let a=-1;a<=1;a++)for(let h=0;h<2;h++)gput(x+a,y+h,z+3,0);for(let i=4;i<=6;i++)for(let h=0;h<2;h++)gput(x,y+h,z+i,0);
  gput(x,y,z-2,B.CHEST);lootAdd(x,y,z-2,'jtemple');gput(x-2,y,z-2,B.CHISELED);gput(x+2,y,z-2,B.CHISELED);gput(x-2,y+1,z-2,B.TORCH);gput(x+2,y+1,z-2,B.TORCH);
  gput(x-1,y,z,B.WEB);gput(x+1,y+3,z+1,B.WEB);
  for(let k=0;k<24;k++){const a=R(100+k)*6.283,d=R(130+k)*7;const vx=Math.round(x+Math.cos(a)*d),vz=Math.round(z+Math.sin(a)*d);let vy=y+12;while(vy>y&&!gget(vx,vy,vz))vy--;if(vy>y){gsoft(vx,vy+1,vz,B.JLEAVES);if(R(160+k)<.6)vines(vx+(R(190+k)<.5?1:-1),vy,vz,2+(R(220+k)*4|0));}}}
function jungleVillage(x,y,z,R){// huts on stilts, joined by rope bridges, hidden in the trees
  const pts=[];const n=3+(R(1)*2|0);for(let k=0;k<n;k++){const a=k/n*6.283+R(2),d=k?6+R(3+k)*3:0;pts.push([Math.round(x+Math.cos(a)*d),Math.round(z+Math.sin(a)*d)]);}
  const py=y+5;
  for(const [hx,hz] of pts){for(const [a,b] of [[-2,-2],[2,-2],[-2,2],[2,2]])for(let yy=y-2;yy<=py+3;yy++)gput(hx+a,yy,hz+b,B.JLOG);
    for(let dz=-2;dz<=2;dz++)for(let dx=-2;dx<=2;dx++){gput(hx+dx,py,hz+dz,B.JUNGLE_PLANKS);for(let yy=py+1;yy<=py+3;yy++){const edge=Math.abs(dx)===2||Math.abs(dz)===2;if(edge&&!(Math.abs(dx)===2&&Math.abs(dz)===2))gput(hx+dx,yy,hz+dz,(dz===2&&dx===0&&yy<py+3)||(yy===py+2&&(dx===0||dz===0))?0:B.JUNGLE_PLANKS);else if(!edge)gput(hx+dx,yy,hz+dz,0);}}
    for(let dz=-3;dz<=3;dz++)for(let dx=-3;dx<=3;dx++)if(Math.abs(dx)+Math.abs(dz)<6)gput(hx+dx,py+4,hz+dz,B.JLEAVES);gput(hx,py+5,hz,B.JLEAVES);
    for(let yy=y;yy<py;yy++)gput(hx,yy,hz+3,B.VINE);gput(hx,py+1,hz-1,B.TORCH);}
  gput(pts[0][0]-1,py+1,pts[0][1]-1,B.CHEST);lootAdd(pts[0][0]-1,py+1,pts[0][1]-1,'jtemple');
  for(let k=1;k<pts.length;k++){const [ax,az]=pts[0],[bx,bz]=pts[k];const L=Math.ceil(Math.hypot(bx-ax,bz-az));for(let i=0;i<=L;i++){const px=Math.round(ax+(bx-ax)*i/L),pz=Math.round(az+(bz-az)*i/L);if(R(600+k*50+i)<.18)continue;const b=gget(px,py,pz);if(!b||b===B.JLEAVES||b===B.VINE)gput(px,py,pz,B.JUNGLE_PLANKS);}}}
function reefRuin(x,y,z,R){// giant sunken ruins of prismarine on the deep sea floor
  const W=8,fy=y-1;
  for(let dz=-W;dz<=W;dz++)for(let dx=-W;dx<=W;dx++){if(R(dx*3+dz*5)<.12)continue;gput(x+dx,fy,z+dz,(Math.abs(dx)+Math.abs(dz))%4===0?B.DARK_PRISM:B.PRISM_BRICKS);}
  for(const [a,b] of [[-W,-W],[W,-W],[-W,W],[W,W],[-W,0],[W,0],[0,-W],[0,W]]){const h=3+(R(a*7+b*3+1)*9|0);for(let i=1;i<=h;i++)gput(x+a,fy+i,z+b,R(a+b+i)<.3?B.DARK_PRISM:B.PRISMARINE);if(h>7)gput(x+a,fy+h+1,z+b,B.SEA_LANTERN);}
  // the hall in the middle: broken walls, a roof half fallen in
  const r=4,H=6;for(let h=1;h<=H;h++)for(let dz=-r;dz<=r;dz++)for(let dx=-r;dx<=r;dx++){const edge=Math.abs(dx)===r||Math.abs(dz)===r;if(!edge)continue;if(R(dx*11+dz*13+h*17)<.12+h*.07)continue;if(dz===r&&Math.abs(dx)<=1&&h<=3)continue;gput(x+dx,fy+h,z+dz,h===H?B.DARK_PRISM:B.PRISM_BRICKS);}
  for(let dz=-r;dz<=r;dz++)for(let dx=-r;dx<=r;dx++)if(R(900+dx*7+dz*3)<.45)gput(x+dx,fy+H+1,z+dz,B.PRISMARINE);
  gput(x,fy+1,z-r+1,B.CHEST);lootAdd(x,fy+1,z-r+1,'reef');gput(x,fy+H,z,B.SEA_LANTERN);
  for(let k=0;k<10;k++){const a=R(300+k)*6.283,d=W+1+R(320+k)*4;build3({t:'coral',x:Math.round(x+Math.cos(a)*d),y,z:Math.round(z+Math.sin(a)*d),r:R(340+k)});}}
Object.assign(LOOT_TABLES,{
  ruin3:[['iron_ingot',1,4,.6],['gold_ingot',1,3,.4],['bread',1,3,.5],['bone',2,6,.5],['emerald',1,3,.35],['ancient_relic',1,1,.35],['iron_sword',1,1,.2],['golden_apple',1,1,.1],['b'+B.CRIMSON_LOG,4,10,.5]],
  frozen:[['frost_shard',2,6,.6],['b'+B.PACKED_ICE,2,6,.5],['bread',1,3,.5],['iron_ingot',1,3,.4],['frost_fang',1,2,.3],['emerald',1,2,.25],['iron_pickaxe',1,1,.15],['sapphire',1,2,.2]],
  jtemple:[['emerald',1,4,.6],['gold_ingot',2,5,.55],['diamond',1,2,.2],['bone',2,6,.5],['ancient_relic',1,1,.4],['golden_apple',1,1,.15],['iron_ingot',1,4,.4],['saddle',1,1,.15]],
  shroom:[['dreamshroom_spores',3,8,.8],['potion_night_vision',1,1,.35],['glow_spores',1,4,.5],['bread',1,2,.4],['amethyst_shard',1,4,.3],['emerald',1,2,.2]],
  relic:[['ancient_relic',1,2,.9],['bone',4,12,.8],['gold_ingot',1,4,.5],['diamond',1,2,.25],['emerald',1,3,.4],['golden_apple',1,1,.15],['iron_ingot',2,5,.4]],
  reef:[['prismarine_shard',2,8,.7],['prismarine_crystals',1,5,.5],['heart_of_the_sea',1,1,.15],['nautilus_shell',1,3,.4],['gold_ingot',1,4,.5],['diamond',1,2,.25],['ancient_relic',1,1,.3],['emerald',1,3,.35]]});

// ---------- the air: red mist in the Crimsonwood at sunset, ash storms over the Ashlands, Night Vision ----------
const A3={crim:0,storm:0,stormW:0,said:false,ab:0};
// ash storms come and go on a schedule worked out from the world's day and time, so everyone sees the same storm
function ashStormOn(){const d=(typeof GZ!=='undefined'&&GZ.day)||0;const slot=Math.floor(worldTime*6);return hash2(d,slot,WSEED+3500)<.28;}
function bio3Env(dt){if(!INF||MATCH.state==='menu')return;
  const p=player;const here=bioName;const k=Math.min(1,dt*.6);
  A3.crim+=((here==='Crimsonwood Forest'?1:0)-A3.crim)*k;
  const inAsh=here==='Ashlands'&&DIM==='overworld',storm=inAsh&&GENV>=3&&ashStormOn();A3.stormW+=((storm?1:0)-A3.stormW)*Math.min(1,dt*.35);
  if(storm&&!A3.said){A3.said=true;try{chatMsg('An ash storm is rolling over the Ashlands...','#c0a090',false);}catch(e){}}if(!storm&&A3.stormW<.05)A3.said=false;
  if(A3.crim>.01&&ENV.glow>0){const w=A3.crim*ENV.glow*.85;ENV.fog=mixv(ENV.fog,[.72,.1,.07],w);ENV.hor=mixv(ENV.hor,[.8,.14,.08],w*.8);ENV.fogF=Math.max(28,ENV.fogF*(1-.45*w));ENV.fogN=Math.min(ENV.fogN,ENV.fogF*.2);}
  if(A3.stormW>.01){const w=A3.stormW;ENV.fog=mixv(ENV.fog,[.2,.17,.16],w*.85);ENV.hor=mixv(ENV.hor,[.24,.2,.18],w*.8);ENV.zen=mixv(ENV.zen,[.16,.13,.12],w*.7);ENV.fogF=Math.max(26,ENV.fogF*(1-.65*w));ENV.fogN=Math.min(ENV.fogN,4);ENV.sunStr*=1-.7*w;if(w>.4)bioPart='ashstorm';}
  if(p&&p.effects&&p.effects.nightvis){ENV.amb=Math.max(ENV.amb,.62);ENV.skyL=ENV.skyL.map(v=>Math.max(v,.55));}}
// the Night Vision effect needs no more than that; the other effects keep working as they did
