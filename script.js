// ═══════════════════════════════════════════════════════════
//  LEVEL DATA
// ═══════════════════════════════════════════════════════════
const LEVELS = {
  1:{
    name:'MUDAH', timer:0,
    nodes:{
      KOST:   {x:.08,y:.57,label:'KOST',    col:'#22c55e',building:'house'},
      A:      {x:.28,y:.24,label:'Warung',  col:'#3b82f6',building:'shop'},
      B:      {x:.28,y:.88,label:'Pasar',   col:'#3b82f6',building:'market'},
      C:      {x:.48,y:.57,label:'Simpang', col:'#3b82f6',building:'cross'},
      D:      {x:.48,y:.24,label:'Taman',   col:'#3b82f6',building:'park'},
      E:      {x:.48,y:.88,label:'Masjid',  col:'#3b82f6',building:'mosque'},
      F:      {x:.70,y:.33,label:'Kantin',  col:'#3b82f6',building:'canteen'},
      G:      {x:.70,y:.80,label:'Parkir',  col:'#3b82f6',building:'parking'},
      KAMPUS: {x:.92,y:.57,label:'KAMPUS',  col:'#ef4444',building:'campus'},
    },
    edges:[
      {f:'KOST',t:'A',w:4},{f:'KOST',t:'B',w:7},{f:'KOST',t:'C',w:6},
      {f:'A',t:'D',w:3},{f:'A',t:'C',w:5},
      {f:'B',t:'C',w:4},{f:'B',t:'E',w:3},
      {f:'C',t:'D',w:2},{f:'C',t:'F',w:5},{f:'C',t:'G',w:4},
      {f:'D',t:'F',w:6},{f:'E',t:'G',w:5},
      {f:'F',t:'KAMPUS',w:4},{f:'G',t:'KAMPUS',w:6},{f:'E',t:'KAMPUS',w:10},
    ]
  },
  2:{
    name:'SEDANG', timer:120,
    nodes:{
      KOST:   {x:.06,y:.57,label:'KOST',   col:'#22c55e',building:'house'},
      A:      {x:.22,y:.23,label:'Warung', col:'#3b82f6',building:'shop'},
      B:      {x:.22,y:.90,label:'Pasar',  col:'#3b82f6',building:'market'},
      C:      {x:.38,y:.57,label:'Bank',   col:'#3b82f6',building:'bank'},
      D:      {x:.38,y:.23,label:'Taman',  col:'#3b82f6',building:'park'},
      E:      {x:.38,y:.90,label:'Masjid', col:'#3b82f6',building:'mosque'},
      F:      {x:.55,y:.33,label:'Kantin', col:'#3b82f6',building:'canteen'},
      G:      {x:.55,y:.80,label:'Parkir', col:'#3b82f6',building:'parking'},
      H:      {x:.55,y:.57,label:'Cross',  col:'#3b82f6',building:'cross'},
      I:      {x:.75,y:.27,label:'Lab',    col:'#3b82f6',building:'lab'},
      J:      {x:.75,y:.86,label:'GOR',    col:'#3b82f6',building:'gor'},
      KAMPUS: {x:.92,y:.57,label:'KAMPUS', col:'#ef4444',building:'campus'},
    },
    edges:[
      {f:'KOST',t:'A',w:5},{f:'KOST',t:'B',w:8},{f:'KOST',t:'C',w:7},
      {f:'A',t:'D',w:3},{f:'A',t:'C',w:4},
      {f:'B',t:'E',w:4},{f:'B',t:'C',w:5},
      {f:'C',t:'D',w:2},{f:'C',t:'F',w:6},{f:'C',t:'H',w:3},{f:'C',t:'G',w:5},
      {f:'D',t:'F',w:4},{f:'D',t:'I',w:8},
      {f:'E',t:'G',w:3},{f:'E',t:'J',w:7},
      {f:'F',t:'H',w:2},{f:'F',t:'I',w:5},
      {f:'G',t:'H',w:2},{f:'G',t:'J',w:4},
      {f:'H',t:'I',w:6},{f:'H',t:'J',w:6},
      {f:'I',t:'KAMPUS',w:3},{f:'J',t:'KAMPUS',w:4},
    ]
  },
  3:{
    name:'SULIT', timer:90, directed:true,
    nodes:{
      KOST:   {x:.05,y:.57,label:'KOST',     col:'#22c55e',building:'house'},
      A:      {x:.18,y:.27,label:'Warung',   col:'#3b82f6',building:'shop'},
      B:      {x:.18,y:.86,label:'Pasar',    col:'#3b82f6',building:'market'},
      C:      {x:.30,y:.43,label:'Bank',     col:'#3b82f6',building:'bank'},
      D:      {x:.30,y:.71,label:'Masjid',   col:'#3b82f6',building:'mosque'},
      E:      {x:.43,y:.25,label:'Taman',    col:'#3b82f6',building:'park'},
      F:      {x:.43,y:.57,label:'Cross1',   col:'#3b82f6',building:'cross'},
      G:      {x:.43,y:.88,label:'GOR',      col:'#3b82f6',building:'gor'},
      H:      {x:.58,y:.37,label:'Lab',      col:'#3b82f6',building:'lab'},
      I:      {x:.58,y:.77,label:'Kantin',   col:'#3b82f6',building:'canteen'},
      J:      {x:.72,y:.23,label:'Rektor',   col:'#3b82f6',building:'rektorat'},
      K:      {x:.72,y:.57,label:'Cross2',   col:'#3b82f6',building:'cross'},
      L:      {x:.72,y:.90,label:'Parkir',   col:'#3b82f6',building:'parking'},
      M:      {x:.84,y:.43,label:'Gerbang',  col:'#3b82f6',building:'gate'},
      KAMPUS: {x:.94,y:.57,label:'KAMPUS',   col:'#ef4444',building:'campus'},
    },
    edges:[
      {f:'KOST',t:'A',w:4,d:1},{f:'KOST',t:'B',w:6,d:1},
      {f:'A',t:'C',w:3,d:1},{f:'A',t:'E',w:5,d:1},
      {f:'B',t:'D',w:4,d:1},{f:'B',t:'G',w:7,d:1},
      {f:'C',t:'E',w:2,d:1},{f:'C',t:'F',w:5,d:1},
      {f:'D',t:'F',w:3,d:1},{f:'D',t:'G',w:4,d:1},
      {f:'E',t:'H',w:4,d:1},{f:'E',t:'J',w:8,d:1},
      {f:'F',t:'H',w:3,d:1},{f:'F',t:'I',w:4,d:1},{f:'F',t:'K',w:7,d:1},
      {f:'G',t:'I',w:3,d:1},{f:'G',t:'L',w:6,d:1},
      {f:'H',t:'J',w:4,d:1},{f:'H',t:'K',w:5,d:1},
      {f:'I',t:'K',w:4,d:1},{f:'I',t:'L',w:5,d:1},
      {f:'J',t:'M',w:3,d:1},
      {f:'K',t:'M',w:4,d:1},{f:'K',t:'KAMPUS',w:9,d:1},
      {f:'L',t:'KAMPUS',w:8,d:1},{f:'M',t:'KAMPUS',w:3,d:1},
    ]
  }
};

// ═══════════════════════════════════════════════════════════
//  SOUND ENGINE (Web Audio API)
// ═══════════════════════════════════════════════════════════
let audioCtx = null;
let muted = false;

function getAudioCtx() {
  if (!audioCtx) {
    try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch(e){}
  }
  return audioCtx;
}

function playBeep(freq=440, type='square', dur=0.08, vol=0.15, delay=0) {
  if (muted) return;
  const ac = getAudioCtx();
  if (!ac) return;
  try {
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.connect(gain); gain.connect(ac.destination);
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ac.currentTime + delay);
    gain.gain.setValueAtTime(vol, ac.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + delay + dur);
    osc.start(ac.currentTime + delay);
    osc.stop(ac.currentTime + delay + dur + 0.01);
  } catch(e){}
}

function playMove()    { playBeep(520,'square',.07,.12); }
function playSuccess() { playBeep(660,'square',.08,.15); setTimeout(()=>playBeep(880,'square',.12,.15),80); }
function playError()   { playBeep(200,'sawtooth',.1,.13); }
function playFinish()  { [440,550,660,880].forEach((f,i)=>playBeep(f,'square',.2,.15,i*.12)); }
function playStep()    { playBeep(330,'triangle',.06,.1); }
function playTimeout() { [300,260,220].forEach((f,i)=>playBeep(f,'sawtooth',.15,.15,i*.15)); }
function playNewHS()   { [660,770,880,1100].forEach((f,i)=>playBeep(f,'square',.18,.18,i*.1)); }
function playLost()    { [350,300,250,200].forEach((f,i)=>playBeep(f,'sawtooth',.18,.14,i*.13)); }

function toggleMute() {
  muted = !muted;
  document.getElementById('soundToggle').textContent = muted ? '🔇' : '🔊';
  showToast(muted ? '🔇 Suara dimatikan' : '🔊 Suara dinyalakan');
}

// ═══════════════════════════════════════════════════════════
//  PARTICLE SYSTEM
// ═══════════════════════════════════════════════════════════
let pCanvas, pCtx;
let particles = [];

function initParticles() {
  pCanvas = document.getElementById('particleCanvas');
  pCtx = pCanvas.getContext('2d');
  resizeParticles();
  window.addEventListener('resize', resizeParticles);
}

function resizeParticles() {
  pCanvas.width = window.innerWidth;
  pCanvas.height = window.innerHeight;
}

function spawnParticles(x, y, count=16, colors=['#fde047','#f472b6','#a855f7','#22c55e']) {
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI*2/count)*i + Math.random()*.3;
    const speed = 2 + Math.random()*4;
    particles.push({
      x, y,
      vx: Math.cos(angle)*speed,
      vy: Math.sin(angle)*speed - 1,
      life: 1,
      decay: 0.02 + Math.random()*0.025,
      size: 5 + Math.random()*6,
      color: colors[Math.floor(Math.random()*colors.length)],
      shape: Math.random() < .4 ? 'star' : 'rect',
    });
  }
}

function spawnTrailParticle(x, y) {
  particles.push({
    x, y,
    vx: (Math.random()-.5)*.8,
    vy: -1 - Math.random()*1.2,
    life: 0.8,
    decay: 0.04,
    size: 3 + Math.random()*3,
    color: '#ec4899',
    shape: 'circle',
  });
}

function updateParticles() {
  pCtx.clearRect(0,0,pCanvas.width,pCanvas.height);
  particles = particles.filter(p => p.life > 0);
  for (const p of particles) {
    p.x += p.vx; p.y += p.vy;
    p.vy += 0.12; // gravity
    p.life -= p.decay;
    pCtx.save();
    pCtx.globalAlpha = Math.max(0, p.life);
    pCtx.fillStyle = p.color;
    pCtx.translate(p.x, p.y);
    if (p.shape === 'rect') {
      pCtx.rotate(p.life*5);
      pCtx.fillRect(-p.size/2, -p.size/2, p.size, p.size);
    } else if (p.shape === 'star') {
      drawStar5(pCtx, 0, 0, p.size*.4, p.size);
    } else {
      pCtx.beginPath(); pCtx.arc(0,0,p.size/2,0,Math.PI*2); pCtx.fill();
    }
    pCtx.restore();
  }
}

function drawStar5(c, x, y, inner, outer) {
  c.beginPath();
  for(let i=0;i<10;i++){
    const r=i%2===0?outer:inner;
    const a=(Math.PI/5)*i - Math.PI/2;
    i===0?c.moveTo(x+r*Math.cos(a),y+r*Math.sin(a)):c.lineTo(x+r*Math.cos(a),y+r*Math.sin(a));
  }
  c.closePath(); c.fill();
}

// ═══════════════════════════════════════════════════════════
//  STATE
// ═══════════════════════════════════════════════════════════
let curLv=1, NODES={}, EDGES=[], ADJ={}, directed=false;
let playerPath=[], dijkPath=[], visitedSet=new Set();
let dijDist={}, dijPrev={};
let stepMode=false, stepDist={}, stepVis=new Set(), stepPrev={}, stepHeap=[];
let gameOver=false, score=0, dijUsed=false, stepsUsed=0;
let tmMax=0, tmLeft=0, tmInt=null;
let HS={1:0,2:0,3:0};
let canvas, ctx, W=0, H=0;
const NR=12; // node radius

// Vehicle
let vehicle={x:0,y:0,tx:0,ty:0,animating:false,progress:0,duration:1600,startTime:0,fromX:0,fromY:0};

// World decorations
let decorations=[], trafficCars=[], cloudPos=[];

// RAF
let rafId=null, lastFrame=0;

// Combo / click feedback
let lastMoveTime=0, comboCount=0;

// ═══════════════════════════════════════════════════════════
//  NAVIGATION
// ═══════════════════════════════════════════════════════════
function showSplash() {
  document.getElementById('splashScreen').style.display='flex';
  document.getElementById('levelScreen').style.display='none';
  document.getElementById('mainGame').style.display='none';
}
function goLevelSelect() {
  stopTimer();
  if(rafId){cancelAnimationFrame(rafId);rafId=null;}
  document.getElementById('overlay').classList.remove('show');
  document.getElementById('resultBar').style.display='none';
  document.getElementById('mainGame').style.display='none';
  document.getElementById('splashScreen').style.display='none';
  document.getElementById('levelScreen').style.display='flex';
  refreshHsDisplay();
}
function startLevel(lv) {
  curLv=lv;
  document.getElementById('levelScreen').style.display='none';
  document.getElementById('splashScreen').style.display='none';
  document.getElementById('mainGame').style.display='block';
  // double rAF so layout is applied
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    initCanvas();
    loadLevel(lv);
  }));
}
function nextLevel()  { document.getElementById('overlay').classList.remove('show'); startLevel(curLv<3?curLv+1:1); }
function closeOverlay(){ document.getElementById('overlay').classList.remove('show'); resetGame(); }
function refreshHsDisplay() {
  document.getElementById('lsHs').innerHTML=
    `Lv1: <span>${HS[1]}</span> &nbsp; Lv2: <span>${HS[2]}</span> &nbsp; Lv3: <span>${HS[3]}</span>`;
}

// ═══════════════════════════════════════════════════════════
//  CANVAS INIT
// ═══════════════════════════════════════════════════════════
function initCanvas() {
  canvas = document.getElementById('gameCanvas');
  ctx = canvas.getContext('2d');
  const cw = canvas.parentElement.clientWidth - 4;
  const ar = 760/440;
  canvas.width = 760; canvas.height = 440;
  W=760; H=440;
  canvas.style.width='100%';
  canvas.style.height='auto';
  canvas.removeEventListener('click', onCanvasClick);
  canvas.addEventListener('click', onCanvasClick);
  canvas.removeEventListener('touchstart', onCanvasTouch);
  canvas.addEventListener('touchstart', onCanvasTouch, {passive:true});
}

// ═══════════════════════════════════════════════════════════
//  LOAD LEVEL
// ═══════════════════════════════════════════════════════════
function loadLevel(lv) {
  const d = LEVELS[lv];
  NODES=d.nodes; EDGES=d.edges; directed=!!d.directed; tmMax=d.timer;
  buildAdj();
  document.getElementById('tbLv').textContent=lv;
  document.getElementById('mapTitle').textContent=`🗺️ PETA LEVEL ${lv} — ${d.name}`;
  document.getElementById('tbHi').textContent=HS[lv];
  document.getElementById('timerBox').style.display=tmMax>0?'block':'none';
  generateDecorations();
  generateTrafficCars();
  generateClouds();
  resetGame();
  startRaf();
}

function buildAdj() {
  ADJ={};
  for(const k of Object.keys(NODES)) ADJ[k]=[];
  for(const e of EDGES) {
    ADJ[e.f].push({to:e.t,w:e.w});
    if(!e.d) ADJ[e.t].push({to:e.f,w:e.w});
  }
}

// ═══════════════════════════════════════════════════════════
//  WORLD GENERATION (decorations, traffic, clouds)
// ═══════════════════════════════════════════════════════════
function seededRandom(seed) {
  let s=seed;
  return ()=>{ s=(s*9301+49297)%233280; return s/233280; };
}
function npC(id){ const n=NODES[id]; return{x:Math.round(n.x*W),y:Math.round(n.y*H)}; }

function generateDecorations() {
  decorations=[];
  const rng=seededRandom(curLv*31337);
  const skyH=H*.2;
  for(let i=0;i<24;i++){
    const x=rng()*W, y=skyH+rng()*(H-skyH);
    if(nearAnyNode(x,y,60)||nearAnyEdge(x,y,24)) continue;
    const t=rng()<.55?'tree':(rng()<.5?'house_s':'building_s');
    decorations.push({x,y,t,scale:.55+rng()*.45,seed:Math.floor(rng()*100)});
  }
}
function generateTrafficCars() {
  trafficCars=[];
  for(const e of EDGES){
    if(Math.random()<.5){
      const a=npC(e.f),b=npC(e.t);
      trafficCars.push({
        edge:e, t:Math.random(),
        speed:(0.0003+Math.random()*.0005)*(Math.random()<.5?1:-1),
        color:['#e74c3c','#3498db','#f1c40f','#2ecc71','#e67e22'][Math.floor(Math.random()*5)],
        size:4+Math.random()*3,
      });
    }
  }
}
function generateClouds() {
  cloudPos=[];
  for(let i=0;i<7;i++) cloudPos.push({x:Math.random()*W,y:8+Math.random()*28,s:.45+Math.random()*.55,sp:.10+Math.random()*.12});
}
function nearAnyNode(x,y,r){ for(const id of Object.keys(NODES)){const p=npC(id);if(Math.hypot(p.x-x,p.y-y)<r)return true;} return false; }
function nearAnyEdge(x,y,r){ for(const e of EDGES){const a=npC(e.f),b=npC(e.t);if(distToSeg(x,y,a.x,a.y,b.x,b.y)<r)return true;} return false; }
function distToSeg(px,py,ax,ay,bx,by){
  const dx=bx-ax,dy=by-ay;
  const t=Math.max(0,Math.min(1,((px-ax)*dx+(py-ay)*dy)/(dx*dx+dy*dy||1)));
  return Math.hypot(px-(ax+t*dx),py-(ay+t*dy));
}

// ═══════════════════════════════════════════════════════════
//  TIMER
// ═══════════════════════════════════════════════════════════
function startTimer() {
  stopTimer(); tmLeft=tmMax; updateTimerUI();
  tmInt=setInterval(()=>{
    tmLeft--;
    updateTimerUI();
    if(tmLeft<=0){stopTimer();timeOut();}
  },1000);
}
function stopTimer() { if(tmInt){clearInterval(tmInt);tmInt=null;} }
function updateTimerUI() {
  document.getElementById('tbTm').textContent=tmLeft+'s';
  const pct=(tmLeft/tmMax)*100;
  const f=document.getElementById('tbarF');
  f.style.width=pct+'%';
  f.className='tbar-fill'+(pct<25?' danger':pct<50?' warn':'');
}
function timeOut() {
  if(gameOver)return;
  gameOver=true;
  playTimeout();
  setMsg('⏰ <b>WAKTU HABIS!</b> Coba lagi — pilih jalur lebih cepat!','error');
  // show dijkstra path as hint
  const{dist,prev}=dijkstra('KOST');
  dijkPath=buildPath(prev,'KAMPUS');
  showOverlayTimeout();
}

// ═══════════════════════════════════════════════════════════
//  RAF LOOP
// ═══════════════════════════════════════════════════════════
function startRaf() {
  if(rafId)cancelAnimationFrame(rafId);
  lastFrame=performance.now();
  function loop(ts){
    const dt=ts-lastFrame; lastFrame=ts;
    update(dt,ts);
    draw();
    updateParticles();
    rafId=requestAnimationFrame(loop);
  }
  rafId=requestAnimationFrame(loop);
}

function update(dt,ts) {
  // vehicle animation
  if(vehicle.animating){
    vehicle.progress=Math.min(1,(ts-vehicle.startTime)/vehicle.duration);
    const t=easeInOut(vehicle.progress);
    vehicle.x=vehicle.fromX+(vehicle.tx-vehicle.fromX)*t;
    vehicle.y=vehicle.fromY+(vehicle.ty-vehicle.fromY)*t;
    // trail particles
    if(vehicle.progress>0&&vehicle.progress<1&&Math.random()<.35){
      const rect=canvas.getBoundingClientRect();
      const scx=rect.width/W, scy=rect.height/H;
      spawnTrailParticle(rect.left+vehicle.x*scx, rect.top+vehicle.y*scy);
    }
    if(vehicle.progress>=1){ vehicle.animating=false; vehicle.x=vehicle.tx; vehicle.y=vehicle.ty; }
  }
  // ambient traffic
  for(const c of trafficCars){
    c.t+=c.speed;
    if(c.t>1){c.t=1;c.speed*=-1;}
    if(c.t<0){c.t=0;c.speed*=-1;}
  }
  // clouds drift
  for(const cl of cloudPos){ cl.x+=cl.sp; if(cl.x>W+90)cl.x=-90; }
}

function easeInOut(t){ return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2; }

// ═══════════════════════════════════════════════════════════
//  DRAWING
// ═══════════════════════════════════════════════════════════
function draw(){
  if(!ctx||!W||Object.keys(NODES).length===0)return;
  ctx.clearRect(0,0,W,H);
  drawSky(); drawGround(); drawClouds();
  drawDecorations();
  drawRoads();
  drawBuildings();
  drawEdgeLabels();
  drawNodeZones();
  drawTrafficCars();
  drawVehicle();
  drawNodeCircles();
}

/* ── SKY & GROUND ── */
function drawSky(){
  const g=ctx.createLinearGradient(0,0,0,H*.2);
  g.addColorStop(0,'#60b8e8'); g.addColorStop(1,'#c4e8f8');
  ctx.fillStyle=g; ctx.fillRect(0,0,W,H*.2);
  // sun
  ctx.save();
  ctx.shadowColor='#fde047'; ctx.shadowBlur=20;
  ctx.fillStyle='#fde047';
  ctx.beginPath(); ctx.arc(W*.88,H*.07,18,0,Math.PI*2); ctx.fill();
  ctx.restore();
}
function drawGround(){
  const g=ctx.createLinearGradient(0,H*.2,0,H);
  g.addColorStop(0,'#7ec850'); g.addColorStop(.45,'#68a83a'); g.addColorStop(1,'#527a28');
  ctx.fillStyle=g; ctx.fillRect(0,H*.2,W,H*.8);
}

/* ── CLOUDS ── */
function drawClouds(){
  for(const cl of cloudPos){
    ctx.save(); ctx.globalAlpha=.78; drawCloud(cl.x,cl.y,cl.s); ctx.restore();
  }
}
function drawCloud(x,y,s){
  ctx.fillStyle='#fff';
  const r=18*s;
  ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.arc(x+r*.8,y+r*.3,r*.72,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.arc(x-r*.8,y+r*.3,r*.68,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.arc(x+r*.3,y-r*.28,r*.58,0,Math.PI*2);ctx.fill();
}

/* ── DECORATIONS ── */
function drawDecorations(){
  for(const d of decorations){
    ctx.save();
    if(d.t==='tree') drawTree(d.x,d.y,d.scale);
    else if(d.t==='house_s') drawSmallHouse(d.x,d.y,d.scale,d.seed);
    else drawSmallBuilding(d.x,d.y,d.scale,d.seed);
    ctx.restore();
  }
}
function drawTree(x,y,s){
  ctx.fillStyle='#7B4F2E';ctx.fillRect(x-3*s,y,6*s,9*s);
  const cols=['#1e6b1e','#27902a','#3ab83a'];
  [[20,0,'#1e6b1e'],[17,2,'#27902a'],[14,4,'#3ab83a']].forEach(([w,yo,c])=>{
    ctx.fillStyle=c;
    ctx.beginPath();ctx.moveTo(x,y-26*s+yo*s);ctx.lineTo(x-w*s,y+yo*s);ctx.lineTo(x+w*s,y+yo*s);ctx.closePath();ctx.fill();
  });
}
function drawSmallHouse(x,y,s,seed){
  const w=20*s,h=16*s;
  const rc=['#b53030','#e74c3c','#7d3aad','#c05300'][seed%4];
  const wc=['#f0e0c8','#fde8c8','#e8d0b0','#fffaf0'][seed%4];
  ctx.fillStyle=wc;ctx.fillRect(x-w/2,y-h,w,h);
  ctx.fillStyle=rc;
  ctx.beginPath();ctx.moveTo(x-w/2-3,y-h);ctx.lineTo(x,y-h-11*s);ctx.lineTo(x+w/2+3,y-h);ctx.closePath();ctx.fill();
  ctx.fillStyle='#87CEEB';ctx.fillRect(x-5*s,y-h+4*s,7*s,6*s);
  ctx.fillStyle='#8B5E3C';ctx.fillRect(x-3*s,y-5*s,6*s,5*s);
}
function drawSmallBuilding(x,y,s,seed){
  const w=16*s,h=28*s;
  const cols=['#bdc3c7','#95a5a6','#7f8c8d','#ecf0f1'][seed%4];
  ctx.fillStyle=cols;ctx.fillRect(x-w/2,y-h,w,h);
  ctx.fillStyle='#87CEEB';
  for(let r=0;r<3;r++)for(let c=0;c<2;c++) ctx.fillRect(x-w/2+3*s+c*6*s,y-h+4*s+r*7*s,3*s,3*s);
}

/* ── ROADS ── */
function drawRoads(){
  for(const e of EDGES){
    const a=npC(e.f),b=npC(e.t);
    let onPlayer=false,onDijk=false;
    for(let i=0;i<playerPath.length-1;i++){
      const ok=directed?(playerPath[i]===e.f&&playerPath[i+1]===e.t):((playerPath[i]===e.f&&playerPath[i+1]===e.t)||(playerPath[i]===e.t&&playerPath[i+1]===e.f));
      if(ok){onPlayer=true;break;}
    }
    for(let i=0;i<dijkPath.length-1;i++){
      const ok=directed?(dijkPath[i]===e.f&&dijkPath[i+1]===e.t):((dijkPath[i]===e.f&&dijkPath[i+1]===e.t)||(dijkPath[i]===e.t&&dijkPath[i+1]===e.f));
      if(ok){onDijk=true;break;}
    }

    ctx.save(); ctx.lineCap='round';

    // shadow
    ctx.strokeStyle='rgba(0,0,0,.28)';ctx.lineWidth=19;
    ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();

    // road surface
    ctx.strokeStyle=onDijk?'#c084fc':onPlayer?'#f472b6':'#4b5563';
    ctx.lineWidth=14;
    ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();

    // road highlight (top edge)
    ctx.strokeStyle='rgba(255,255,255,.12)';ctx.lineWidth=3;
    const dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy)||1;
    const nx=-dy/len*5,ny=dx/len*5;
    ctx.beginPath();ctx.moveTo(a.x+nx,a.y+ny);ctx.lineTo(b.x+nx,b.y+ny);ctx.stroke();

    // center dashes
    ctx.strokeStyle=onDijk?'rgba(255,255,255,.7)':onPlayer?'rgba(255,255,200,.65)':'rgba(253,224,71,.7)';
    ctx.lineWidth=1.5;ctx.setLineDash([9,7]);
    ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
    ctx.setLineDash([]);

    // directional arrow (level 3)
    if(directed&&e.d){
      const mx=(a.x+b.x)/2,my=(a.y+b.y)/2;
      const ux=dx/len,uy=dy/len;
      ctx.fillStyle='rgba(255,255,255,.75)';
      ctx.beginPath();
      ctx.moveTo(mx+ux*7,my+uy*7);
      ctx.lineTo(mx-ux*5+uy*4,my-uy*5-ux*4);
      ctx.lineTo(mx-ux*5-uy*4,my-uy*5+ux*4);
      ctx.closePath();ctx.fill();
    }
    ctx.restore();
  }
  // intersection dots
  for(const id of Object.keys(NODES)){
    const p=npC(id);
    ctx.fillStyle='#374151';
    ctx.beginPath();ctx.arc(p.x,p.y,9,0,Math.PI*2);ctx.fill();
  }
}

/* ── BUILDINGS ── */
function drawBuildings(){
  for(const [id,node] of Object.entries(NODES)){
    const p=npC(id);
    ctx.save(); drawBuildingAt(p.x,p.y,node.building||'shop',id); ctx.restore();
  }
}
function drawBuildingAt(x,y,type,id){
  const isKost=id==='KOST', isKampus=id==='KAMPUS';
  if(isKost||isKampus){
    ctx.save();
    ctx.globalAlpha=.28+.14*Math.sin(Date.now()*.003);
    ctx.strokeStyle=isKost?'#22c55e':'#ef4444'; ctx.lineWidth=4;
    ctx.beginPath();ctx.arc(x,y,26,0,Math.PI*2);ctx.stroke();
    ctx.globalAlpha=.12+.08*Math.sin(Date.now()*.003);
    ctx.beginPath();ctx.arc(x,y,33,0,Math.PI*2);ctx.stroke();
    ctx.restore();
  }
  switch(type){
    case 'campus': drawCampus(x,y); break;
    case 'house': drawHouse(x,y); break;
    case 'park': drawPark(x,y); break;
    case 'mosque': drawMosque(x,y); break;
    case 'market': drawMarket(x,y); break;
    case 'shop': drawShop(x,y); break;
    case 'canteen': drawCanteen(x,y); break;
    case 'parking': drawParking(x,y); break;
    case 'lab': case 'rektorat': drawLab(x,y); break;
    case 'gor': drawGor(x,y); break;
    case 'bank': drawBank(x,y); break;
    case 'gate': drawGate(x,y); break;
    case 'cross': drawCrossSign(x,y); break;
    default: drawShop(x,y);
  }
}
function drawHouse(x,y){
  ctx.fillStyle='#f5e6d0';ctx.fillRect(x-17,y-13,34,19);
  ctx.fillStyle='#22c55e';
  ctx.beginPath();ctx.moveTo(x-20,y-13);ctx.lineTo(x,y-26);ctx.lineTo(x+20,y-13);ctx.closePath();ctx.fill();
  ctx.fillStyle='#8B5E3C';ctx.fillRect(x-5,y-3,10,9);
  ctx.fillStyle='#87CEEB';
  ctx.fillRect(x-13,y-10,7,6);ctx.fillRect(x+6,y-10,7,6);
  ctx.fillStyle='#22c55e';ctx.fillRect(x+7,y-28,4,9);
}
function drawCampus(x,y){
  ctx.fillStyle='#475569';ctx.fillRect(x-27,y-36,54,40);
  ctx.fillStyle='#64748b';ctx.fillRect(x-23,y-32,46,36);
  ctx.fillStyle='#93c5fd';
  for(let r=0;r<3;r++)for(let c=0;c<4;c++) ctx.fillRect(x-19+c*12,y-28+r*10,8,6);
  ctx.fillStyle='#1e293b';ctx.fillRect(x-29,y-36,58,5);
  ctx.strokeStyle='#888';ctx.lineWidth=1.5;
  ctx.beginPath();ctx.moveTo(x+9,y-36);ctx.lineTo(x+9,y-50);ctx.stroke();
  ctx.fillStyle='#ef4444';
  ctx.beginPath();ctx.moveTo(x+9,y-50);ctx.lineTo(x+19,y-46);ctx.lineTo(x+9,y-42);ctx.closePath();ctx.fill();
  ctx.fillStyle='#1e293b';ctx.fillRect(x-7,y-9,14,13);
  ctx.fillStyle='#93c5fd';ctx.fillRect(x-5,y-7,5,7);ctx.fillRect(x+1,y-7,4,7);
}
function drawPark(x,y){
  ctx.fillStyle='#4ade80';ctx.beginPath();ctx.arc(x,y-7,19,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#22c55e';ctx.beginPath();ctx.arc(x,y-7,13,0,Math.PI*2);ctx.fill();
  drawTree(x-7,y-1,.45); drawTree(x+5,y-3,.4);
  ctx.fillStyle='#8B5E3C';ctx.fillRect(x-4,y-2,8,3);
}
function drawMosque(x,y){
  ctx.fillStyle='#1d4ed8';ctx.beginPath();ctx.arc(x,y-19,15,Math.PI,0);ctx.fill();
  ctx.fillStyle='#3b82f6';ctx.fillRect(x-13,y-19,26,19);
  ctx.fillStyle='#1d4ed8';
  ctx.fillRect(x-21,y-26,5,26); ctx.beginPath();ctx.arc(x-18.5,y-26,2.5,Math.PI,0);ctx.fill();
  ctx.fillRect(x+16,y-26,5,26); ctx.beginPath();ctx.arc(x+18.5,y-26,2.5,Math.PI,0);ctx.fill();
  ctx.fillStyle='#fbbf24';
  ctx.beginPath();ctx.arc(x,y-3,4.5,Math.PI,0);ctx.fill();
  ctx.fillRect(x-4.5,y-3,9,7);
  ctx.fillStyle='#fde047';ctx.font='7px serif';ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillText('☽',x-18.5,y-29);ctx.fillText('☽',x+18.5,y-29);
}
function drawMarket(x,y){
  ctx.fillStyle='#dc2626';ctx.fillRect(x-21,y-21,42,22);
  for(let i=0;i<5;i++){ctx.fillStyle=i%2?'#dc2626':'#fde047';ctx.fillRect(x-21+i*9,y-27,9,8);}
  ctx.fillStyle='#fbbf24';ctx.fillRect(x-15,y-15,9,9);ctx.fillRect(x+2,y-15,13,9);
  ctx.fillStyle='#4ade80';ctx.fillRect(x-3,y-9,7,4);
}
function drawShop(x,y){
  ctx.fillStyle='#fef3c7';ctx.fillRect(x-15,y-21,30,22);
  ctx.fillStyle='#f97316';ctx.fillRect(x-17,y-27,34,7);
  ctx.fillStyle='#87CEEB';ctx.fillRect(x-11,y-17,9,7);ctx.fillRect(x+2,y-17,9,7);
  ctx.fillStyle='#8B5E3C';ctx.fillRect(x-5,y-5,10,7);
  ctx.fillStyle='#ef4444';ctx.fillRect(x-7,y-25,14,3);
}
function drawCanteen(x,y){
  ctx.fillStyle='#fef3c7';ctx.fillRect(x-19,y-19,38,21);
  ctx.fillStyle='#f97316';ctx.fillRect(x-21,y-25,42,7);
  ctx.fillStyle='#87CEEB';
  for(let i=0;i<3;i++) ctx.fillRect(x-13+i*10,y-15,7,5);
  ctx.font='12px serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('🍽️',x,y-28);
}
function drawParking(x,y){
  ctx.fillStyle='#374151';ctx.fillRect(x-19,y-17,38,19);
  ctx.fillStyle='#4b5563';ctx.fillRect(x-17,y-21,34,6);
  ctx.fillStyle='#60a5fa';ctx.font='bold 13px monospace';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('P',x,y-7);
  ctx.strokeStyle='#fde047';ctx.lineWidth=1;ctx.setLineDash([3,3]);
  for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(x-13+i*12,y-13);ctx.lineTo(x-13+i*12,y+2);ctx.stroke();}
  ctx.setLineDash([]);
}
function drawLab(x,y){
  ctx.fillStyle='#e2e8f0';ctx.fillRect(x-21,y-31,42,33);
  ctx.fillStyle='#94a3b8';ctx.fillRect(x-21,y-35,42,5);
  ctx.fillStyle='#bae6fd';
  for(let r=0;r<2;r++)for(let c=0;c<3;c++) ctx.fillRect(x-15+c*11,y-27+r*10,7,6);
  ctx.font='12px serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('⚗️',x,y-37);
}
function drawGor(x,y){
  ctx.fillStyle='#0ea5e9';ctx.beginPath();ctx.ellipse(x,y-13,22,17,0,Math.PI,0);ctx.fill();
  ctx.fillStyle='#38bdf8';ctx.fillRect(x-22,y-13,44,15);
  ctx.strokeStyle='#0284c7';ctx.lineWidth=1;
  for(let i=1;i<4;i++){ctx.beginPath();ctx.ellipse(x,y-13,22-i*4,17-i*3,0,Math.PI,0);ctx.stroke();}
  ctx.fillStyle='#1e293b';ctx.fillRect(x-6,y-3,12,5);
}
function drawBank(x,y){
  ctx.fillStyle='#fef3c7';ctx.fillRect(x-19,y-27,38,29);
  for(let i=0;i<3;i++){ctx.fillStyle='#e5e7eb';ctx.fillRect(x-15+i*12,y-23,5,19);ctx.fillStyle='#9ca3af';ctx.fillRect(x-15+i*12,y-25,5,3);}
  ctx.fillStyle='#d1d5db';
  ctx.beginPath();ctx.moveTo(x-21,y-27);ctx.lineTo(x,y-36);ctx.lineTo(x+21,y-27);ctx.closePath();ctx.fill();
  ctx.font='9px serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('🏦',x,y-30);
}
function drawGate(x,y){
  ctx.strokeStyle='#92400e';ctx.lineWidth=5;
  ctx.beginPath();ctx.arc(x,y-7,15,Math.PI,0);ctx.stroke();
  ctx.lineWidth=4;
  ctx.beginPath();ctx.moveTo(x-15,y-7);ctx.lineTo(x-15,y+6);ctx.stroke();
  ctx.beginPath();ctx.moveTo(x+15,y-7);ctx.lineTo(x+15,y+6);ctx.stroke();
  for(let i=0;i<5;i++){ctx.strokeStyle='#78350f';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x-8+i*4,y-7);ctx.lineTo(x-8+i*4,y+4);ctx.stroke();}
  ctx.font='10px serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('⭐',x,y-20);
}
function drawCrossSign(x,y){
  ctx.strokeStyle='rgba(253,224,71,.7)';ctx.lineWidth=2;ctx.setLineDash([4,3]);
  ctx.beginPath();ctx.arc(x,y,13,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);
  ctx.fillStyle='rgba(253,224,71,.15)';ctx.beginPath();ctx.arc(x,y,13,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#1f2937';ctx.fillRect(x+9,y-17,5,13);
  ctx.beginPath();ctx.arc(x+11.5,y-14,2,0,Math.PI*2);ctx.fillStyle='#ef4444';ctx.fill();
  ctx.beginPath();ctx.arc(x+11.5,y-9,2,0,Math.PI*2);ctx.fillStyle='#22c55e';ctx.fill();
}

/* ── EDGE WEIGHT LABELS ── */
function drawEdgeLabels(){
  for(const e of EDGES){
    const a=npC(e.f),b=npC(e.t);
    const mx=(a.x+b.x)/2,my=(a.y+b.y)/2;
    ctx.save();
    ctx.font='bold 7.5px "Press Start 2P",monospace';
    const tw=ctx.measureText(e.w).width;
    ctx.fillStyle='rgba(255,255,255,.95)';
    ctx.fillRect(mx-tw/2-4,my-7,tw+8,13);
    ctx.strokeStyle='#333';ctx.lineWidth=.7;
    ctx.strokeRect(mx-tw/2-4,my-7,tw+8,13);
    ctx.fillStyle='#0f0520';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText(e.w,mx,my);
    ctx.restore();
  }
}

/* ── NODE ZONES ── */
function drawNodeZones(){
  for(const id of Object.keys(NODES)){
    const p=npC(id);
    if(stepVis.has(id)||visitedSet.has(id)){
      ctx.save();ctx.globalAlpha=.18;ctx.fillStyle='#fde047';
      ctx.beginPath();ctx.arc(p.x,p.y,28,0,Math.PI*2);ctx.fill();ctx.restore();
    }
    if(dijkPath.includes(id)){
      ctx.save();ctx.globalAlpha=.16;ctx.fillStyle='#a855f7';
      ctx.beginPath();ctx.arc(p.x,p.y,28,0,Math.PI*2);ctx.fill();ctx.restore();
    }
  }
}

/* ── AMBIENT TRAFFIC ── */
function drawTrafficCars(){
  for(const c of trafficCars){
    const a=npC(c.edge.f),b=npC(c.edge.t);
    const cx=a.x+(b.x-a.x)*c.t;
    const cy=a.y+(b.y-a.y)*c.t;
    const dx=b.x-a.x,dy=b.y-a.y;
    const angle=Math.atan2(c.speed>0?dy:-dy,c.speed>0?dx:-dx);
    ctx.save();ctx.translate(cx,cy);ctx.rotate(angle);
    drawMiniCar(0,0,c.color,c.size);
    ctx.restore();
  }
}
function drawMiniCar(x,y,col,sz){
  ctx.fillStyle=col;ctx.fillRect(x-sz,y-sz*.5,sz*2,sz);
  ctx.fillStyle='#bfdbfe';ctx.fillRect(x-sz*.45,y-sz*.5,sz*.9,sz*.42);
  ctx.fillStyle='#111';
  ctx.beginPath();ctx.arc(x-sz*.55,y+sz*.38,sz*.32,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.arc(x+sz*.55,y+sz*.38,sz*.32,0,Math.PI*2);ctx.fill();
}

/* ── PLAYER VEHICLE ── */
function drawVehicle(){
  if(playerPath.length===0)return;
  // draw trail path line
  if(playerPath.length>1){
    ctx.save();ctx.globalAlpha=.22;ctx.strokeStyle='#ec4899';ctx.lineWidth=4;ctx.lineCap='round';ctx.lineJoin='round';
    ctx.beginPath();ctx.moveTo(npC(playerPath[0]).x,npC(playerPath[0]).y);
    for(let i=1;i<playerPath.length-1;i++){const p=npC(playerPath[i]);ctx.lineTo(p.x,p.y);}
    ctx.lineTo(vehicle.x,vehicle.y);
    ctx.stroke();ctx.restore();
  }
  // player car
  const prev=playerPath.length>1?playerPath[playerPath.length-2]:null;
  let angle=0;
  if(prev){const pp=npC(prev);angle=Math.atan2(vehicle.y-pp.y,vehicle.x-pp.x);}
  ctx.save();ctx.translate(vehicle.x,vehicle.y);ctx.rotate(angle);
  drawPlayerCar(0,0);ctx.restore();
  // pulsing ring
  if(!vehicle.animating){
    const last=playerPath[playerPath.length-1];
    const p=npC(last);
    ctx.save();
    ctx.globalAlpha=.32+.14*Math.sin(Date.now()*.005);
    ctx.strokeStyle='#ec4899';ctx.lineWidth=2.5;
    ctx.beginPath();ctx.arc(p.x,p.y,NR+9,0,Math.PI*2);ctx.stroke();
    ctx.restore();
  }
}
function drawPlayerCar(x,y){
  // shadow
  ctx.save();ctx.globalAlpha=.25;ctx.fillStyle='#000';
  ctx.beginPath();ctx.ellipse(x,y+6,11,4,0,0,Math.PI*2);ctx.fill();ctx.restore();
  // body
  ctx.fillStyle='#ec4899';ctx.fillRect(x-10,y-5,20,9);
  // cabin
  ctx.fillStyle='#f472b6';
  ctx.beginPath();ctx.moveTo(x-7,y-5);ctx.lineTo(x-5,y-11);ctx.lineTo(x+5,y-11);ctx.lineTo(x+7,y-5);ctx.closePath();ctx.fill();
  // windshield
  ctx.fillStyle='#bfdbfe';ctx.fillRect(x-4,y-10,8,4);
  // wheels
  ctx.fillStyle='#1f2937';
  ctx.beginPath();ctx.arc(x-7,y+4,3,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.arc(x+7,y+4,3,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#6b7280';
  ctx.beginPath();ctx.arc(x-7,y+4,1.5,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.arc(x+7,y+4,1.5,0,Math.PI*2);ctx.fill();
  // lights
  ctx.fillStyle='#fde047';ctx.fillRect(x+9,y-3,2,3);
  ctx.fillStyle='#ef4444';ctx.fillRect(x-11,y-3,2,3);
}

/* ── NODE CIRCLES ── */
function drawNodeCircles(){
  const last=playerPath[playerPath.length-1];
  for(const [id,node] of Object.entries(NODES)){
    const p=npC(id);
    let col=node.col;
    if(stepVis.has(id)||visitedSet.has(id)) col='#fde047';
    if(dijkPath.includes(id)&&id!=='KOST'&&id!=='KAMPUS') col='#a855f7';
    if(playerPath.includes(id)&&id!=='KOST'&&id!=='KAMPUS') col='#ec4899';
    if(id===last&&id!=='KOST'&&id!=='KAMPUS') col='#f97316';
    if(id==='KOST') col='#22c55e';
    if(id==='KAMPUS') col='#ef4444';

    ctx.save();
    ctx.shadowColor=col; ctx.shadowBlur=10;
    ctx.fillStyle='#000';ctx.beginPath();ctx.arc(p.x,p.y,NR+3,0,Math.PI*2);ctx.fill();
    ctx.fillStyle=col;ctx.beginPath();ctx.arc(p.x,p.y,NR,0,Math.PI*2);ctx.fill();
    // shine
    ctx.fillStyle='rgba(255,255,255,.28)';ctx.beginPath();ctx.arc(p.x-NR*.27,p.y-NR*.27,NR*.3,0,Math.PI*2);ctx.fill();
    ctx.restore();

    // step/dijkstra distance label
    if(stepDist[id]!==undefined&&stepDist[id]!==Infinity){
      ctx.save();
      ctx.font='bold 10px "VT323",monospace';ctx.textAlign='center';ctx.textBaseline='bottom';
      ctx.strokeStyle='#000';ctx.lineWidth=2.5;ctx.strokeText(stepDist[id],p.x,p.y-NR-3);
      ctx.fillStyle='#fde047';ctx.fillText(stepDist[id],p.x,p.y-NR-3);
      ctx.restore();
    }

    // node label tag
    ctx.save();
    ctx.font='5.5px "Press Start 2P",monospace';ctx.textAlign='center';ctx.textBaseline='top';
    const ly=p.y+NR+5, lw=ctx.measureText(node.label).width+8;
    ctx.fillStyle='rgba(15,5,32,.9)';ctx.fillRect(p.x-lw/2,ly-2,lw,11);
    ctx.fillStyle='#fff';ctx.fillText(node.label,p.x,ly);
    ctx.restore();
  }
}

// ═══════════════════════════════════════════════════════════
//  INPUT HANDLING
// ═══════════════════════════════════════════════════════════
function onCanvasClick(ev){
  if(gameOver||vehicle.animating)return;
  const{x,y}=canvasCoords(ev.clientX,ev.clientY);
  checkNodeClick(x,y);
}
function onCanvasTouch(ev){
  if(gameOver||vehicle.animating)return;
  const t=ev.touches[0];
  const{x,y}=canvasCoords(t.clientX,t.clientY);
  checkNodeClick(x,y);
}
function canvasCoords(cx,cy){
  const rect=canvas.getBoundingClientRect();
  const scaleX=W/rect.width, scaleY=H/rect.height;
  return{x:(cx-rect.left)*scaleX, y:(cy-rect.top)*scaleY};
}
function checkNodeClick(mx,my){
  for(const id of Object.keys(NODES)){
    const p=npC(id);
    if(Math.hypot(mx-p.x,my-p.y)<NR+12){tryMove(id);return;}
  }
}

function tryMove(id){
  if(gameOver||vehicle.animating)return;
  const cur=playerPath[playerPath.length-1];
  if(id===cur)return;
  if(!ADJ[cur].map(n=>n.to).includes(id)){
    playError();
    setMsg(`⚠️ Tidak ada jalan dari <b>${NODES[cur].label}</b> ke <b>${NODES[id].label}</b>!${directed?' Perhatikan arah panah.':''}`, 'error');
    return;
  }
  if(playerPath.includes(id)){
    playError();
    setMsg(`⚠️ Sudah melewati <b>${NODES[id].label}</b>! Pilih node lain.`, 'error');
    return;
  }

  // Animate vehicle
  const tp=npC(id);
  const pixDist=Math.hypot(tp.x-vehicle.x,tp.y-vehicle.y);
  vehicle.duration=Math.max(1200,pixDist*5);
  vehicle.fromX=vehicle.x; vehicle.fromY=vehicle.y;
  vehicle.tx=tp.x; vehicle.ty=tp.y;
  vehicle.animating=true; vehicle.startTime=performance.now(); vehicle.progress=0;

  playerPath.push(id);
  addLog(`Gerak: ${NODES[cur].label} → ${NODES[id].label}`);
  document.getElementById('tbPd').textContent=calcDist()+'km';

  playMove();

  // Spawn particles at destination
  const rect=canvas.getBoundingClientRect();
  const sx=rect.left+tp.x*(rect.width/W), sy=rect.top+tp.y*(rect.height/H);
  setTimeout(()=>spawnParticles(sx,sy,8,['#ec4899','#f472b6','#fde047']),vehicle.duration*.8);

  if(id==='KAMPUS'){
    setTimeout(()=>{
      gameOver=true; stopTimer(); finishGame();
      playFinish();
      spawnParticles(sx,sy,28);
    }, vehicle.duration+80);
    setMsg(`🏫 Tiba di <b>KAMPUS</b>! Menghitung skor...`, 'success');
  } else {
    setMsg(`📍 Di <b>${NODES[id].label}</b>. Pilih jalur berikutnya!`);
    // Cek apakah pemain nyasar setelah animasi selesai
    setTimeout(()=>checkIfLost(id), vehicle.duration+120);
  }
}

// ═══════════════════════════════════════════════════════════
//  LOST / DEAD-END DETECTION
// ═══════════════════════════════════════════════════════════

/**
 * Cek apakah dari posisi `curId` masih ada jalur yang bisa
 * menuju KAMPUS (BFS/DFS sederhana di sisa node yang belum dikunjungi).
 * Jika tidak ada sama sekali → pemain nyasar.
 */
function canReachKampus(curId) {
  // Gunakan BFS dari curId, hanya lewat node yang belum ada di playerPath
  const visited = new Set();
  const queue = [curId];
  visited.add(curId);
  while (queue.length > 0) {
    const node = queue.shift();
    for (const { to } of ADJ[node]) {
      if (to === 'KAMPUS') return true;          // Ada jalur ke tujuan!
      if (!visited.has(to) && !playerPath.includes(to)) {
        visited.add(to);
        queue.push(to);
      }
    }
  }
  return false;
}

function checkIfLost(curId) {
  if (gameOver) return;                          // Sudah selesai, abaikan
  if (curId === 'KAMPUS') return;               // Sudah sampai, abaikan

  // Kumpulkan semua tetangga yang masih bisa diklik
  const reachableNeighbors = ADJ[curId]
    .map(n => n.to)
    .filter(to => !playerPath.includes(to));    // Belum dikunjungi

  // Kasus 1: Tidak ada tetangga sama sekali yang bisa diklik (buntu total)
  if (reachableNeighbors.length === 0) {
    triggerLost('buntu');
    return;
  }

  // Kasus 2: Ada tetangga tapi tidak satu pun menuju KAMPUS
  if (!canReachKampus(curId)) {
    triggerLost('terkepung');
    return;
  }
}

function triggerLost(reason) {
  if (gameOver) return;
  gameOver = true;
  stopTimer();
  playLost();

  // Highlight rute optimal sebagai petunjuk
  const { dist, prev } = dijkstra('KOST');
  dijkPath = buildPath(prev, 'KAMPUS');

  // Spawn partikel merah tanda nyasar
  const rect = canvas.getBoundingClientRect();
  const cur = playerPath[playerPath.length - 1];
  const cp = npC(cur);
  const sx = rect.left + cp.x * (rect.width / W);
  const sy = rect.top  + cp.y * (rect.height / H);
  spawnParticles(sx, sy, 18, ['#ef4444','#f97316','#dc2626','#fde047']);

  setMsg('🚨 <b>NYASAR!</b> Tidak ada jalur menuju Kampus dari sini.', 'error');

  setTimeout(() => showOverlayLost(reason, dist), 600);
}

function showOverlayLost(reason, dist) {
  const cur      = playerPath[playerPath.length - 1];
  const curLabel = NODES[cur].label;
  const pd       = calcDist();
  const opt      = dist['KAMPUS'];

  const pesanMap = {
    buntu:     `Kamu terjebak di <b>${curLabel}</b> — semua jalan sudah tertutup dan tidak ada lagi simpul yang bisa dikunjungi!`,
    terkepung: `Kamu terjebak di <b>${curLabel}</b> — semua jalur di depan tidak bisa tembus ke Kampus!`,
  };

  const tipMap = {
    buntu:     'Jangan langsung pergi jauh dari jalur utama — pastikan selalu ada jalur lanjutan ke Kampus.',
    terkepung: 'Perhatikan arah jalur sebelum memilih node. Coba pakai tombol STEP untuk memahami alur Dijkstra.',
  };

  // Terapkan class merah pada win-box & elemen teks
  const winBox = document.querySelector('.win-box');
  winBox.classList.add('lost');
  document.getElementById('wt').className    = 'wt lost-title';
  document.getElementById('wstars').className = 'wstars lost-icon';

  document.getElementById('wt').textContent      = '🗺️ NYASAR!';
  document.getElementById('wstars').textContent  = '💀';
  document.getElementById('ws').innerHTML        =
    pesanMap[reason] +
    `<br><br>Rute kamu: <b>${playerPath.map(n => NODES[n].label).join(' → ')}</b>` +
    `<br>Jarak tempuh: <b>${pd} km</b>`;

  document.getElementById('scbk').innerHTML = `
    <div class="scrow"><span>💡 Tips:</span></div>
    <div class="lost-tips">${tipMap[reason]}</div>
    <hr style="margin:6px 0;border:1px dashed #ccc;">
    <div class="scrow" style="margin-bottom:3px;"><span>Rute optimal:</span></div>
    <div class="lost-route">${dijkPath.map(n => NODES[n].label).join(' → ')}</div>
    <div class="scrow" style="margin-top:4px;"><span>Jarak optimal:</span><b>${opt} km</b></div>
    <hr style="margin:5px 0;border:1px dashed #ccc;">
    <div class="scrow"><b>TOTAL SKOR</b><b style="color:var(--red);font-size:8px;">0</b></div>`;

  document.getElementById('wsc').textContent = 'Skor: 0 — Coba lagi!';
  document.getElementById('overlay').classList.add('show');
}
function dijkstra(src){
  const dist={}, prev={};
  for(const n of Object.keys(NODES)){dist[n]=Infinity;prev[n]=null;}
  dist[src]=0;
  const unv=new Set(Object.keys(NODES));
  while(unv.size>0){
    let u=null;
    for(const n of unv) if(u===null||dist[n]<dist[u]) u=n;
    if(dist[u]===Infinity) break;
    unv.delete(u);
    for(const{to,w} of ADJ[u]){
      const alt=dist[u]+w;
      if(alt<dist[to]){dist[to]=alt;prev[to]=u;}
    }
  }
  return{dist,prev};
}
function buildPath(prev,tgt){
  const p=[]; let c=tgt;
  while(c){p.unshift(c);c=prev[c];}
  return p;
}

function runDijkstra(){
  dijUsed=true;
  const{dist,prev}=dijkstra('KOST');
  dijDist=dist; dijPrev=prev;
  dijkPath=buildPath(prev,'KAMPUS');
  visitedSet=new Set(Object.keys(NODES));
  document.getElementById('tbOp').textContent=dist['KAMPUS']+'km';
  addLog('─── DIJKSTRA SELESAI ───','dijkline');
  addLog('Rute: '+dijkPath.map(n=>NODES[n].label).join(' → '));
  addLog('Jarak optimal: '+dist['KAMPUS']+' km');
  buildDT(dist,new Set(Object.keys(NODES)));
  setMsg(`✅ Rute terpendek: <b>${dijkPath.map(n=>NODES[n].label).join(' → ')}</b> = <b>${dist['KAMPUS']} km</b>`, 'info');
  showToast('⚡ Dijkstra selesai! (-30% skor)');
}

function initStep(){
  stepDist={}; stepVis=new Set(); stepPrev={}; stepHeap=[];
  for(const n of Object.keys(NODES)){stepDist[n]=Infinity;stepPrev[n]=null;}
  stepDist['KOST']=0; stepHeap=[{n:'KOST',d:0}];
  stepMode=true; stepsUsed++;
}
function stepDijkstra(){
  if(!stepMode) initStep();
  else stepsUsed++;
  stepHeap.sort((a,b)=>a.d-b.d);
  let found=null;
  while(stepHeap.length){const t=stepHeap.shift();if(!stepVis.has(t.n)){found=t;break;}}
  if(!found){setMsg('✅ Semua node dikunjungi! Dijkstra selesai.','success');buildDT(stepDist,stepVis);return;}
  const u=found.n; stepVis.add(u);
  playStep();
  addLog(`Kunjungi: ${NODES[u].label} (d=${stepDist[u]})`);
  for(const{to,w} of ADJ[u]){
    if(stepVis.has(to)) continue;
    const alt=stepDist[u]+w;
    if(alt<stepDist[to]){stepDist[to]=alt;stepPrev[to]=u;stepHeap.push({n:to,d:alt});addLog(`  Update ${NODES[to].label}: ${alt}`);}
  }
  buildDT(stepDist,stepVis,u);
  setMsg(`👣 Kunjungi <b>${NODES[u].label}</b> — jarak = ${stepDist[u]} km`,'info');
  if(u==='KAMPUS'){
    dijkPath=buildPath(stepPrev,'KAMPUS');
    document.getElementById('tbOp').textContent=stepDist['KAMPUS']+'km';
  }
}

// ═══════════════════════════════════════════════════════════
//  SCORING & FINISH
// ═══════════════════════════════════════════════════════════
function calcDist(){
  let t=0;
  for(let i=0;i<playerPath.length-1;i++){
    const a=playerPath[i],b=playerPath[i+1];
    const e=EDGES.find(e=>(e.f===a&&e.t===b)||(!e.d&&e.f===b&&e.t===a));
    if(e) t+=e.w;
  }
  return t;
}

function finishGame(){
  const{dist,prev}=dijkstra('KOST');
  const opt=dist['KAMPUS'], pd=calcDist();
  document.getElementById('tbOp').textContent=opt+'km';
  dijkPath=buildPath(prev,'KAMPUS');

  const basePts=[0,1000,2000,3500][curLv];
  const eff=opt/pd;
  const effScore=Math.round(basePts*eff);
  const timeBn=tmMax>0?Math.round(tmLeft*(curLv*4)):0;
  const dijPen=dijUsed?Math.round(basePts*.3):0;
  const stpPen=stepsUsed*40;
  const total=Math.max(0,effScore+timeBn-dijPen-stpPen);
  score=total;
  document.getElementById('tbSc').textContent=score;

  const isNewHS=score>HS[curLv];
  if(isNewHS){HS[curLv]=score;document.getElementById('tbHi').textContent=score;refreshHsDisplay();playNewHS();}

  const stars=eff>=.999?3:eff>=(curLv===1?.85:curLv===2?.80:.75)?2:1;
  const isPerfect=pd===opt;

  document.getElementById('wt').textContent=isPerfect?'🏆 SEMPURNA!':'🏫 SAMPAI DI KAMPUS!';
  document.getElementById('wstars').textContent='⭐'.repeat(stars)+'🌑'.repeat(3-stars);
  document.getElementById('ws').innerHTML=
    `Ruteму: <b>${playerPath.map(n=>NODES[n].label).join(' → ')}</b><br><br>`+
    (isPerfect?'✅ Kamu menemukan rute terpendek!':`Jarakmu: <b>${pd} km</b> | Optimal: <b>${opt} km</b>`);
  document.getElementById('scbk').innerHTML=`
    <div class="scrow"><span>Skor efisiensi (${Math.round(eff*100)}%)</span><span class="scp">+${effScore}</span></div>
    <div class="scrow"><span>Bonus waktu sisa</span><span class="scp">+${timeBn}</span></div>
    ${dijPen>0?`<div class="scrow"><span>Penalti pakai Dijkstra</span><span class="scn">-${dijPen}</span></div>`:''}
    ${stpPen>0?`<div class="scrow"><span>Penalti STEP (${stepsUsed}x)</span><span class="scn">-${stpPen}</span></div>`:''}
    <hr style="margin:5px 0;border:1px dashed #ccc;">
    <div class="scrow"><b>TOTAL SKOR</b><b style="color:var(--purple);font-size:8px;">${total}</b></div>`;
  document.getElementById('wsc').textContent=isNewHS?`🏅 NEW HIGH SCORE: ${score}`:`Skor: ${score}`;
  document.getElementById('overlay').classList.add('show');
}

function showOverlayTimeout(){
  document.getElementById('wt').textContent='⏰ WAKTU HABIS!';
  document.getElementById('wstars').textContent='💔';
  document.getElementById('ws').innerHTML='Kamu kehabisan waktu!<br>Coba pilih jalur lebih cepat atau lebih pendek.';
  const{dist}=dijkstra('KOST');
  document.getElementById('scbk').innerHTML=`<div class="scrow"><span>Rute optimal:</span><span><b>${dijkPath.map(n=>NODES[n].label).join(' → ')}</b></span></div><div class="scrow"><span>Jarak optimal:</span><span>${dist['KAMPUS']} km</span></div>`;
  document.getElementById('wsc').textContent='Skor: 0';
  document.getElementById('overlay').classList.add('show');
}

function hideOverlayTemp(){
  document.getElementById('overlay').classList.remove('show');
  document.getElementById('resultBar').style.display='flex';
}
function reopenOverlay(){
  document.getElementById('overlay').classList.add('show');
  document.getElementById('resultBar').style.display='none';
}

// ═══════════════════════════════════════════════════════════
//  TOAST
// ═══════════════════════════════════════════════════════════
let toastTimer=null;
function showToast(msg,dur=2200){
  const t=document.getElementById('toast');
  t.textContent=msg; t.classList.add('show');
  if(toastTimer)clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>t.classList.remove('show'),dur);
}

// ═══════════════════════════════════════════════════════════
//  HELPERS
// ═══════════════════════════════════════════════════════════
function setMsg(html, type=''){
  const m=document.getElementById('msgBox');
  m.innerHTML=html;
  m.className='msg'+(type?' '+type:'');
}
function addLog(txt, cls=''){
  const l=document.getElementById('logList');
  if(l.children.length===1&&l.children[0].textContent==='— Mulai bermain —') l.innerHTML='';
  const d=document.createElement('div');
  d.className='logitem hl'+(cls?' '+cls:'');
  d.textContent=txt;
  l.appendChild(d);
  setTimeout(()=>d.classList.remove('hl'),500);
  l.scrollTop=l.scrollHeight;
}
function buildDT(dist,vis,act){
  const tb=document.getElementById('dtBody'); tb.innerHTML='';
  for(const[id,node] of Object.entries(NODES)){
    const tr=document.createElement('tr');
    if(id===act) tr.classList.add('ar');
    else if(vis&&vis.has(id)) tr.classList.add('vr');
    const dv=dist[id]===undefined||dist[id]===Infinity?'∞':dist[id];
    tr.innerHTML=`<td>${node.label}</td><td>${dv}</td><td>${vis&&vis.has(id)?'✅':'⏳'}</td>`;
    tb.appendChild(tr);
  }
}

function resetGame(){
  playerPath=['KOST']; dijkPath=[]; visitedSet=new Set();
  dijDist={}; dijPrev={}; stepMode=false;
  stepDist={}; stepVis=new Set(); stepHeap=[];
  gameOver=false; score=0; dijUsed=false; stepsUsed=0;
  const kp=npC('KOST');
  vehicle.x=kp.x; vehicle.y=kp.y; vehicle.tx=kp.x; vehicle.ty=kp.y;
  vehicle.animating=false; vehicle.progress=0;
  document.getElementById('tbPd').textContent='—';
  document.getElementById('tbOp').textContent='—';
  document.getElementById('tbSc').textContent='0';
  document.getElementById('logList').innerHTML='<div class="logitem">— Mulai bermain —</div>';
  buildDT({},new Set());
  setMsg('Pilih jalur dari <b>KOST</b> ke <b>KAMPUS</b>! Klik node yang terhubung secara berurutan.');
  document.getElementById('resultBar').style.display='none';
  // Reset lost styling
  const winBox = document.querySelector('.win-box');
  if(winBox) winBox.classList.remove('lost');
  document.getElementById('wt').className    = 'wt';
  document.getElementById('wstars').className = 'wstars';
  if(tmMax>0) startTimer();
}

// ═══════════════════════════════════════════════════════════
//  KEYBOARD SHORTCUTS
// ═══════════════════════════════════════════════════════════
document.addEventListener('keydown', e=>{
  if(document.getElementById('mainGame').style.display==='none') return;
  if(e.key==='r'||e.key==='R') resetGame();
  if(e.key==='d'||e.key==='D') runDijkstra();
  if(e.key==='s'||e.key==='S') stepDijkstra();
  if(e.key==='m'||e.key==='M') toggleMute();
  if(e.key==='Escape') goLevelSelect();
});

// ═══════════════════════════════════════════════════════════
//  INIT
// ═══════════════════════════════════════════════════════════
initParticles();

// show tooltip for keyboard shortcuts
showToast('⌨️ Shortcut: D=Dijkstra S=Step R=Reset M=Mute Esc=Level', 3500);
