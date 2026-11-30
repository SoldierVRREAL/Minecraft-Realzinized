// ================= Laptop Optimizer =================
// In Options > Video Settings:
//   Laptop Optimizer: ON  - watches the frame rate as you play and keeps it smooth: when the game struggles it lowers the
//                           resolution a little, then the render distance, then the particles; when there is room again it
//                           gives them back (never above your own settings). On battery it also caps the frame rate at 60
//                           to save power, and puts it back when you plug in.
//   Optimize for This Device... - looks at the graphics chip and the computer, picks the graphics settings that suit it and
//                           turns the optimizer on.
const OZ={scale:1,rdDrop:0,partDrop:0,fps:60,win:0,n:0,good:0,bad:0,hold:0,battery:null,batteryCap:false,said:false};
if(OPT.optz==null)OPT.optz=false;
// the resolution and render distance it is using right now
{const r0=window.__resScale||(()=>1);window.__resScale=()=>r0()*(OPT.optz?OZ.scale:1);}
const ozFullRD=()=>Math.min(OPT.chunks,infMaxRD());
function ozApplyRD(){if(!INF)return;const want=OPT.optz?Math.max(3,ozFullRD()-OZ.rdDrop):ozFullRD();if(infRD!==want)infRD=want;}
function ozReset(){const had=OZ.scale!==1;OZ.scale=1;OZ.rdDrop=0;OZ.partDrop=0;OZ.good=OZ.bad=0;if(had)resize();ozApplyRD();}
// the frame rate it aims for: lower when on battery or when Power Saver caps it
function ozTarget(){const cap=[0,60,30][OPT.fps|0];if(cap===30)return 27;if(OZ.batteryCap||cap===60)return 50;return 55;}
// one step down (smoother) or up (sharper)
function ozStep(dir){
  if(dir<0){if(OZ.scale>.55){OZ.scale=Math.max(.5,+(OZ.scale-.1).toFixed(2));resize();return 'res';}
    if(INF&&ozFullRD()-OZ.rdDrop>3){OZ.rdDrop++;ozApplyRD();return 'rd';}
    OZ.real=true;const pr=OPT.particles|0;OZ.real=false;if(OZ.partDrop<2&&pr-OZ.partDrop>0){OZ.partDrop++;return 'part';}return null;}
  if(OZ.partDrop>0){OZ.partDrop--;return 'part';}
  if(OZ.rdDrop>0){OZ.rdDrop--;ozApplyRD();return 'rd';}
  if(OZ.scale<1){OZ.scale=Math.min(1,+(OZ.scale+.1).toFixed(2));resize();return 'res';}return null;}
// fewer particles while it is struggling
// measured every frame; judged every 2 seconds of play
function ozTick(dt){if(!OPT.optz){if(OZ.scale!==1||OZ.rdDrop||OZ.partDrop)ozReset();return;}
  if(MATCH.state!=='play'||paused||document.hidden||(INF&&typeof SURV!=='undefined'&&SURV.loading)){OZ.win=0;OZ.n=0;return;}
  OZ.win+=dt;OZ.n++;ozApplyRD();if(OZ.win<2)return;const fps=OZ.n/OZ.win;OZ.fps=fps;OZ.win=0;OZ.n=0;if(OZ.hold>0){OZ.hold--;return;}
  const tgt=ozTarget(),cap=[0,60,30][OPT.fps|0]||(OZ.batteryCap?60:0);
  if(fps<tgt*.85){OZ.good=0;if(++OZ.bad>=(fps<tgt*.5?1:2)){OZ.bad=0;if(ozStep(-1))OZ.hold=1;
    if(!OZ.said&&OZ.scale<1){OZ.said=true;try{chatMsg('Laptop Optimizer: lowering the graphics a little to keep the game smooth.','#aaaaaa',false);}catch(e){}}}}
  else if(fps>=(cap?cap*.93:tgt*1.25)){OZ.bad=0;if(++OZ.good>=4){OZ.good=0;if(ozStep(1))OZ.hold=2;}}
  else{OZ.bad=0;OZ.good=Math.max(0,OZ.good-1);}}
{const r0=render;render=function(){const r=r0.apply(this,arguments);try{ozTick(dtFrame||0);}catch(e){}return r;};}
// on battery: cap at 60 to save power (only while the optimizer is on and Max FPS was chosen)
function ozBattery(b){const upd=()=>{const on=OPT.optz&&!b.charging&&(OPT.fps|0)===0;if(on!==OZ.batteryCap){OZ.batteryCap=on;if(on&&MATCH.state==='play')try{chatMsg('On battery: the Laptop Optimizer caps the game at 60 fps to save power.','#aaaaaa',false);}catch(e){}}};
  OZ.battery=b;upd();b.addEventListener('chargingchange',upd);setInterval(upd,15000);}
try{if(navigator.getBattery)navigator.getBattery().then(ozBattery,()=>{});}catch(e){}
// the frame cap: Max FPS becomes 60 on battery while the optimizer is on
// (and fewer particles while it is struggling): both are read through OPT, so the rest of the game needs no changes
{let v=OPT.fps;try{Object.defineProperty(OPT,'fps',{get(){return OZ.batteryCap&&(v|0)===0&&OPT.optz&&!OZ.saving?1:v;},set(x){v=x;},enumerable:true,configurable:true});}catch(e){}}
{let v=OPT.particles;try{Object.defineProperty(OPT,'particles',{get(){return OPT.optz&&!OZ.saving&&!OZ.real&&!paused&&$('jOpt').classList.contains('hidden')?Math.max(0,(v|0)-OZ.partDrop):v;},set(x){v=x;},enumerable:true,configurable:true});}catch(e){}}
// saving the options writes the real choice, not the battery cap
{const s0=saveOpt;saveOpt=function(){OZ.saving=true;try{return s0.apply(this,arguments);}finally{OZ.saving=false;}};}

// ---------- Optimize for This Device ----------
function ozGpu(){try{const c=document.createElement('canvas');const g=c.getContext('webgl')||c.getContext('experimental-webgl');if(!g)return '';const e=g.getExtension('WEBGL_debug_renderer_info');
  const s=e?g.getParameter(e.UNMASKED_RENDERER_WEBGL):g.getParameter(g.RENDERER);const l=g.getExtension('WEBGL_lose_context');if(l)l.loseContext();return String(s||'');}catch(e){return '';}}
// how strong the device is: 0 very weak, 1 weak (most laptops' built-in graphics), 2 good built-in graphics, 3 a graphics card
function ozClass(gpu){const s=gpu.toLowerCase();const cores=navigator.hardwareConcurrency||4,mem=navigator.deviceMemory||8,mobile=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);
  let c=2;
  if(/swiftshader|llvmpipe|software|basic render|microsoft basic|gma |mali-4|mali-t|adreno \(tm\) [1-4]\d\d|powervr|intel\(r\) hd graphics( \d{3,4})?$|hd graphics [2-5]\d{2}\b/.test(s))c=0;
  else if(/intel.*(uhd|hd graphics)|radeon\(tm\) (r[2-7]|graphics)|radeon graphics|vega \d+ graphics|mali-g[0-9]{2}\b|adreno/.test(s))c=1;
  else if(/iris|apple m\d|apple gpu|radeon 7\d0m|radeon 8\d0m/.test(s))c=2;
  else if(/nvidia|geforce|rtx|gtx|quadro|radeon rx|radeon pro|arc a\d|arc\(tm\)/.test(s))c=3;
  if(cores<=2||mem<=2)c=Math.min(c,0);else if(cores<=4||mem<=4)c=Math.min(c,1);if(mobile)c=Math.min(c,1);
  return c;}
function ozOptimize(){const gpu=ozGpu();const c=ozClass(gpu);const preset=['potato','low','high','peak'][c];const rd=[3,5,7,10][c];
  applyPreset(preset);OPT.chunks=rd;OPT.rd=rd<=3?0:rd<=5?1:rd<=8?2:3;OPT.fps=c<=1?1:0;OPT.optz=true;ozReset();saveOpt();
  if(INF){if(infRingFor(OPT.chunks)!==WX)restartSurvivalStream();else infRD=Math.min(OPT.chunks,infMaxRD());}
  return {gpu,c,preset};}
function ozDialog(){const r=ozOptimize();const kind=['a very basic graphics chip','built-in laptop graphics','strong built-in graphics','a graphics card'][r.c];
  dlgShow(`<h3>Optimized for This Device</h3><div class="note">Found ${kind}${r.gpu?': <b>'+esc(r.gpu.replace(/^ANGLE \(|\)$/g,'').slice(0,90))+'</b>':''}.</div>
    <div class="note">Graphics: <b>${GFX_PRESETS[r.preset].name}</b> &middot; Render Distance: <b>${OPT.chunks} chunks</b> &middot; Performance: <b>${['Max FPS','Balanced','Power Saver'][OPT.fps]}</b> &middot; Laptop Optimizer: <b>ON</b></div>
    <div class="note">The optimizer keeps adjusting while you play. You can still change any of these yourself.</div><div class="row"><button class="btn small" data-ok id="oz_ok">Done</button></div>`,b=>{
    b.querySelector('#oz_ok').addEventListener('click',()=>{sfx('click');dlgClose();try{jRender();}catch(e){}});});}

// ---------- the buttons in Video Settings ----------
{const v0=JPAGES.video;JPAGES.video=()=>{const P=v0();const i=P.items.findIndex(b=>typeof b._label==='function'&&/^Performance:/.test(b._label()));
  const status=()=>{if(!OPT.optz)return 'OFF';if(MATCH.state!=='play')return 'ON';const bits=[];if(OZ.scale<1)bits.push(Math.round(OZ.scale*100)+'% res');if(OZ.rdDrop)bits.push((ozFullRD()-OZ.rdDrop)+' chunks');if(OZ.batteryCap)bits.push('battery');return 'ON'+(bits.length?' ('+bits.join(', ')+')':'');};
  const a=jBtn(()=>'Laptop Optimizer: '+status(),()=>{OPT.optz=!OPT.optz;if(!OPT.optz)ozReset();saveOpt();});
  const b=jBtn('Optimize for This Device...',()=>ozDialog());
  P.items.splice(i>=0?i+1:2,0,a,b);return P;};}
// the slow-running tip points at the optimizer
{const c0=chatMsg;chatMsg=function(t,col,net){if(typeof t==='string'&&/^Running slowly \(/.test(t)){if(OPT.optz)return;t=t.replace(/Try Options > Video Settings > Graphics: (\w+)\./,'Try Options > Video Settings > Laptop Optimizer (or Graphics: $1).');}return c0.call(this,t,col,net);};}

// ---------- trading windows hand the mouse over while they are open ----------
// (the Cave Merchant's and the villagers' windows opened while the mouse was captured by the game, so their buttons
// couldn't be clicked; now the mouse is let go while they are open and captured again when they close)
const GDLG={open:false,relock:false};
function gdlgBegin(){GDLG.open=true;GDLG.relock=locked;ASKOPEN=true;try{document.exitPointerLock&&document.exitPointerLock();}catch(e){}}
{const f0=merchantOpen;merchantOpen=function(){gdlgBegin();return f0.apply(this,arguments);};}
{const f0=tradeDialog;tradeDialog=function(){gdlgBegin();return f0.apply(this,arguments);};}
{const c0=dlgClose;dlgClose=function(){const r=c0.apply(this,arguments);if(GDLG.open){GDLG.open=false;ASKOPEN=false;for(const k in keys)keys[k]=false;if(GDLG.relock&&!padActive&&!touchActive&&MATCH.state==='play')lockPointer();GDLG.relock=false;}return r;};}
document.addEventListener('keydown',e=>{if(e.code==='Escape'&&GDLG.open&&SRV.dlgOpen){e.preventDefault();dlgClose();}},true);
