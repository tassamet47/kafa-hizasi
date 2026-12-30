import * as THREE from 'three'; import { Gorsel, TEL, TELK, telKademe } from './gorsel.js?v=3';
import { G, YT, RULES } from './guides.js?v=3';

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const D2R = Math.PI / 180, R2D = 180 / Math.PI;
const rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.random() * a.length | 0];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const approach = (v, t, d) => v < t ? Math.min(t, v + d) : Math.max(t, v - d);
const TEST = /[?&]test=1/.test(location.search);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const UP = t => String(t).toLocaleUpperCase('tr-TR').replace(/FLİCK/g, 'FLICK').replace(/SWİTCHİNG/g, 'SWITCHING').replace(/PATHİNG/g, 'PATHING').replace(/PİZZA/g, 'PIZZA').replace(/DODGE'LAMA/g, 'DODGE\'LAMA');
const f1 = v => (Math.round(v * 10) / 10).toLocaleString('tr-TR');
const f2 = v => v.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 3 });

/* ================= KAYIT ================= */
const KEY = 'kafahizasi:v1';
const DEF = { set: { rank: -1, dpi: 800, sens: 0.35, raw: true, xh: { c: '#c8ff3a', o: 1, l: 4, t: 2, g: 3, d: 0 }, enemy: '#ff4141', vol: 0.6, q: 1 }, sc: {}, daily: { date: '', done: [], days: [] } };
let DB = null;
try { DB = JSON.parse(localStorage.getItem(KEY)) } catch (e) { }
DB = Object.assign({}, DEF, DB || {});
DB.set = Object.assign({}, DEF.set, DB.set); DB.set.xh = Object.assign({}, DEF.set.xh, DB.set.xh);
DB.daily = Object.assign({}, DEF.daily, DB.daily); DB.sc = DB.sc || {}; DB.today = DB.today || { d: '', sec: 0 };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(DB)) } catch (e) { } };
const dayStr = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const scd = id => DB.sc[id] || (DB.sc[id] = { lvl: DB.set.rank >= 0 ? DB.set.rank + 1 : 1, hist: [], best: {} });
const cm360 = (s = DB.set.sens, dpi = DB.set.dpi) => 360 / (0.07 * s * dpi) * 2.54;

/* ================= KATEGORİ & SENARYO KATALOĞU ================= */
const CATS = {
  flick: { n: 'Flick ve tıklama', c: '#C8FF3A' }, mikro: { n: 'Mikro', c: '#3EE6FF' }, takip: { n: 'Takip', c: '#A98BFF' },
  switch: { n: 'Switching', c: '#FF7AD9' }, oyun: { n: 'Oyun mekaniği', c: '#5BC0FF' }, placement: { n: 'Placement', c: '#FFB547' }, hareket: { n: 'Hareket', c: '#5CF2A6' }, refleks: { n: 'Refleks', c: '#FF6B6B' }
};

/* ================= 3D ================= */
const cvs = $('#gl');
const renderer = new THREE.WebGLRenderer({ canvas: cvs, antialias: true, powerPreference: 'high-performance' });
renderer.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
// ortak ışık hattı: parıltı, köşe gölgesi, renk; telefonda hafif kademe
const gor = new Gorsel(renderer, 1); Object.assign(gor.a, { ao: .8, aoR: .5, bloom: .5, esik: .8, poz: 1.08, doy: 1.05, kon: 0, kar: .04, dipK: 0, tepeK: 0, duz: 1 }); const gorBoy = new THREE.Vector2(); let gorK = -1, tk = null; const telBas = () => { if (TEL && !tk) { tk = telKademe(() => resize(), 'kafa'); if (tk.k) resize(); } };
function cizim() { renderer.getDrawingBufferSize(gorBoy); const k = TEL ? TELK[tk?.k || 0][0] : 2; if (gorBoy.x !== gor.w || gorBoy.y !== gor.h || k !== gorK) { gorK = k; gor.kal = k; gor.boyut(gorBoy.x, gorBoy.y); } gor.ciz(scene, cam, null); }

scene.background = new THREE.Color('#0c1117');
scene.fog = new THREE.Fog('#0c1117', 50, 95);
const cam = new THREE.PerspectiveCamera(70, 1, 0.05, 220); cam.rotation.order = 'YXZ';
scene.add(new THREE.HemisphereLight('#d6e6ff', '#262b33', 1.15));
const sun = new THREE.DirectionalLight('#fff1dc', 1.7); sun.position.set(10, 22, 8); scene.add(sun);

function texCanvas(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; }
const floorTex = texCanvas(512, 512, (x, w, h) => {
  x.fillStyle = '#1a2129'; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 2500; i++) { x.fillStyle = `rgba(255,255,255,${Math.random() * .025})`; x.fillRect(Math.random() * w, Math.random() * h, 2, 2) }
  x.strokeStyle = '#2b3642'; x.lineWidth = 2; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * 128, 0); x.lineTo(i * 128, h); x.stroke(); x.beginPath(); x.moveTo(0, i * 128); x.lineTo(w, i * 128); x.stroke() }
  x.strokeStyle = '#3a4756'; x.lineWidth = 4; x.strokeRect(0, 0, w, h);
});
floorTex.repeat.set(25, 25);
const wallTex = texCanvas(512, 512, (x, w, h) => {
  x.fillStyle = '#3a434e'; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 6000; i++) { const v = Math.random(); x.fillStyle = `rgba(${v > .5 ? 255 : 0},${v > .5 ? 255 : 0},${v > .5 ? 255 : 0},${Math.random() * .05})`; x.fillRect(Math.random() * w, Math.random() * h, 3, 3) }
  x.fillStyle = '#2d343d'; x.fillRect(0, 252, w, 8); x.fillRect(252, 0, 8, 256); x.fillRect(0, 0, 8, 256); x.fillRect(124, 256, 8, 256); x.fillRect(380, 256, 8, 256);
  x.fillStyle = 'rgba(200,255,58,.5)'; x.fillRect(0, 500, w, 6);
});
const MAT = {
  floor: new THREE.MeshStandardMaterial({ map: floorTex, roughness: .92 }),
  wall: new THREE.MeshStandardMaterial({ map: wallTex, roughness: .85 }),
  crate: new THREE.MeshStandardMaterial({ color: '#7a6446', roughness: .8 }),
  dark: new THREE.MeshStandardMaterial({ color: '#232a33', roughness: .9 }),
  ball: new THREE.MeshStandardMaterial({ color: '#ff4141', emissive: '#ff4141', emissiveIntensity: .45, roughness: .35 }),
  body: new THREE.MeshStandardMaterial({ color: '#4d5b6b', roughness: .55, metalness: .2 }),
  skin: new THREE.MeshStandardMaterial({ color: '#8b9db2', roughness: .45, metalness: .1 }),
  headOn: new THREE.MeshStandardMaterial({ color: '#c8ff3a', emissive: '#c8ff3a', emissiveIntensity: .7 }),
  visor: new THREE.MeshStandardMaterial({ color: '#111', emissive: '#ff4141', emissiveIntensity: 1.5 }),
  out: new THREE.MeshBasicMaterial({ color: '#ff4141', side: THREE.BackSide }),
  ringY: new THREE.MeshBasicMaterial({ color: '#ffd23a', transparent: true, opacity: .95, depthTest: false }),
  ringR: new THREE.MeshBasicMaterial({ color: '#ff2b2b', transparent: true, opacity: .95, depthTest: false }),
  pop: new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .8 }),
  flash: new THREE.MeshBasicMaterial({ color: '#f2fbff' }),
};
const GEO = {
  ball: new THREE.SphereGeometry(1, 28, 18), torso: new THREE.CapsuleGeometry(.24, .42, 4, 14), leg: new THREE.CapsuleGeometry(.1, .62, 4, 8),
  arm: new THREE.CapsuleGeometry(.075, .48, 4, 8), head: new THREE.SphereGeometry(.13, 22, 16), visor: new THREE.BoxGeometry(.2, .05, .06),
  ring: new THREE.TorusGeometry(.24, .022, 8, 36), box: new THREE.BoxGeometry(1, 1, 1)
};
function applyEnemyColor() { const c = DB.set.enemy; MAT.ball.color.set(c); MAT.ball.emissive.set(c); MAT.out.color.set(c); MAT.visor.emissive.set(c); }
applyEnemyColor();

// Sabit arena
const arena = new THREE.Group(); scene.add(arena);
{ const fl = new THREE.Mesh(new THREE.PlaneGeometry(100, 100), MAT.floor); fl.rotation.x = -Math.PI / 2; arena.add(fl);
  const wall = (w, h, x, z, ry) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, .6), MAT.wall); m.position.set(x, h / 2, z); m.rotation.y = ry; const t = wallTex.clone(); t.needsUpdate = true; t.repeat.set(w / 4, h / 4); m.material = MAT.wall.clone(); m.material.map = t; arena.add(m); };
  wall(70, 12, 0, -42, 0); wall(70, 12, 0, 14, 0); wall(56, 12, -32, -14, Math.PI / 2); wall(56, 12, 32, -14, Math.PI / 2);
  for (const d of [5, 10, 15, 20, 30]) { const l = new THREE.Mesh(new THREE.PlaneGeometry(16, .05), new THREE.MeshBasicMaterial({ color: '#c8ff3a', transparent: true, opacity: .18 })); l.rotation.x = -Math.PI / 2; l.position.set(0, .01, -d); arena.add(l) }
}
const env = new THREE.Group(); scene.add(env);
function clearEnv() { for (const c of [...env.children]) env.remove(c); }
function box(w, h, d, x, y, z, mat = MAT.wall) { const m = new THREE.Mesh(GEO.box, mat === MAT.wall ? wallMat(w, h) : mat); m.scale.set(w, h, d); m.position.set(x, y, z); env.add(m); m.updateMatrixWorld(true); return m; }
const wallMats = {};
function wallMat(w, h) { const k = Math.round(w) + 'x' + Math.round(h); if (!wallMats[k]) { const t = wallTex.clone(); t.needsUpdate = true; t.repeat.set(Math.max(1, w / 4), Math.max(1, h / 4)); wallMats[k] = MAT.wall.clone(); wallMats[k].map = t; } return wallMats[k]; }

/* ---------- Bot (özgün, yüzsüz manken) ---------- */
function makeBot(x, z, y = 0) {
  const g = new THREE.Group();
  const part = (geo, mat, px, py, pz, tag, os = 1.08, rz = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(px, py, pz); m.rotation.z = rz; const o = new THREE.Mesh(geo, MAT.out); o.scale.setScalar(os); m.add(o); g.add(m); m.userData.part = tag; return m; };
  const torso = part(GEO.torso, MAT.body, 0, 1.05, 0, 'body');
  const l1 = part(GEO.leg, MAT.body, -.12, .42, 0, 'leg'), l2 = part(GEO.leg, MAT.body, .12, .42, 0, 'leg');
  const a1 = part(GEO.arm, MAT.body, -.34, 1.08, .02, 'body', 1.1, .12), a2 = part(GEO.arm, MAT.body, .34, 1.08, .02, 'body', 1.1, -.12);
  const head = part(GEO.head, MAT.skin, 0, 1.62, 0, 'head', 1.1);
  const vis = new THREE.Mesh(GEO.visor, MAT.visor); vis.position.set(0, .015, .11); head.add(vis);
  g.position.set(x, y, z); env.add(g); g.updateMatrixWorld(true);
  const b = { g, head, parts: [head, torso, l1, l2, a1, a2], hp: HP, bodyD: 40, legD: 34, alive: true, x, y, z, vx: 0 }; // Vandal: kafa 160 (tek), gövde 40, bacak 34; rakip 100 can + 50 ağır zırh
  for (const p of b.parts) p.userData.t = b;
  return b;
}
const headPos = (b, v = new THREE.Vector3()) => v.set(b.g.position.x, b.g.position.y + 1.62, b.g.position.z);
function placeBot(b) { b.g.position.set(b.x, b.y, b.z); b.g.lookAt(cam.position.x, b.y, cam.position.z); }

/* ================= SES ================= */
let AC = null, MASTER = null, NOISE = null;
function ac() {
  if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); MASTER = AC.createGain(); MASTER.connect(AC.destination); const n = AC.sampleRate; NOISE = AC.createBuffer(1, n, n); const d = NOISE.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; } catch (e) { return null } }
  MASTER.gain.value = DB.set.vol; if (AC.state === 'suspended') AC.resume(); return AC;
}
/* 3D ses: HRTF (Valorant'taki HRTF seçeneği gibi), kulaklıkla 360° yön */
let REV = null;
function reverbIn(a) {
  if (REV) return REV; const len = Math.floor(a.sampleRate * .8), b = a.createBuffer(2, len, a.sampleRate);
  for (let ch = 0; ch < 2; ch++) { const d = b.getChannelData(ch); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.5) * (i < a.sampleRate * .012 ? 0 : 1); }
  const cv = a.createConvolver(); cv.buffer = b; const g = a.createGain(); g.gain.value = .5; cv.connect(g); g.connect(MASTER); REV = cv; return REV;
}
function setP(param, v, a) { if (param && param.setTargetAtTime) param.setTargetAtTime(v, a.currentTime, .008); }
function spatial(a, out, pos, occl) {
  const p = a.createPanner(); p.panningModel = 'HRTF'; p.distanceModel = 'inverse'; p.refDistance = 3; p.rolloffFactor = 1; p.maxDistance = 80;
  if (p.positionX) { p.positionX.value = pos.x; p.positionY.value = pos.y; p.positionZ.value = pos.z; } else p.setPosition(pos.x, pos.y, pos.z);
  let node = out; if (occl) { const f = a.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 2400; f.Q.value = .5; out.connect(f); node = f; }
  node.connect(p); p.connect(MASTER);
  const send = a.createGain(); send.gain.value = occl ? .45 : .2; node.connect(send); send.connect(reverbIn(a));
}
const UPV = new THREE.Vector3(), FWV = new THREE.Vector3();
function updListener(pos = cam.position, q = cam.quaternion) {
  if (!AC) return; const L = AC.listener; FWV.set(0, 0, -1).applyQuaternion(q); UPV.set(0, 1, 0).applyQuaternion(q);
  if (L.positionX) { setP(L.positionX, pos.x, AC); setP(L.positionY, pos.y, AC); setP(L.positionZ, pos.z, AC); setP(L.forwardX, FWV.x, AC); setP(L.forwardY, FWV.y, AC); setP(L.forwardZ, FWV.z, AC); setP(L.upX, UPV.x, AC); setP(L.upY, UPV.y, AC); setP(L.upZ, UPV.z, AC); }
  else { L.setPosition(pos.x, pos.y, pos.z); L.setOrientation(FWV.x, FWV.y, FWV.z, UPV.x, UPV.y, UPV.z); }
}
function snd(type, pan = 0, vol = 1, pos = null, occl = false) {
  const a = ac(); if (!a || DB.set.vol <= 0) return; const t = a.currentTime;
  const out = a.createGain(); out.gain.value = vol; let dst = out;
  if (pos) spatial(a, out, pos, occl);
  else if (pan && a.createStereoPanner) { const p = a.createStereoPanner(); p.pan.value = clamp(pan, -1, 1); out.connect(p); p.connect(MASTER); } else out.connect(MASTER);
  const tone = (f, f2, dur, typ = 'sine', v = .3, at = 0) => { const o = a.createOscillator(), g = a.createGain(); o.type = typ; o.frequency.setValueAtTime(f, t + at); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + at + dur); g.gain.setValueAtTime(v, t + at); g.gain.exponentialRampToValueAtTime(.001, t + at + dur); o.connect(g); g.connect(dst); o.start(t + at); o.stop(t + at + dur + .02); };
  const noise = (dur, ftype, freq, v = .3, at = 0, q = 1) => { const s = a.createBufferSource(); s.buffer = NOISE; const f = a.createBiquadFilter(); f.type = ftype; f.frequency.value = freq; f.Q.value = q; const g = a.createGain(); g.gain.setValueAtTime(v, t + at); g.gain.exponentialRampToValueAtTime(.001, t + at + dur); s.connect(f); f.connect(g); g.connect(dst); s.start(t + at, Math.random() * .5); s.stop(t + at + dur + .02); };
  if (type === 'shot') { noise(.09, 'highpass', 900, .22); tone(140, 45, .1, 'sine', .35); }
  else if (type === 'tap') { tone(520, 300, .05, 'triangle', .12); }
  else if (type === 'head') { tone(1750, 1500, .09, 'sine', .25); tone(2600, 0, .06, 'sine', .12, .01); }
  else if (type === 'body') { tone(620, 380, .07, 'triangle', .22); }
  else if (type === 'kill') { tone(880, 0, .07, 'square', .08); tone(1320, 0, .12, 'square', .08, .06); }
  else if (type === 'step') { const r = Math.random(); noise(.075, 'bandpass', 170 + r * 70, .9, 0, 1.2); tone(78 + r * 12, 42, .07, 'sine', .55); noise(.035, 'bandpass', 1500 + r * 600, .35, .045 + r * .015, .9); noise(.018, 'highpass', 4200, .16, .047 + r * .015); noise(.09, 'bandpass', 700, .05, .02, .6); }
  else if (type === 'enemy') { noise(.14, 'lowpass', 2200, .35); tone(90, 40, .12, 'sine', .3); }
  else if (type === 'fthrow') { const s2 = a.createBufferSource(); s2.buffer = NOISE; const f = a.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 2; f.frequency.setValueAtTime(500, t); f.frequency.exponentialRampToValueAtTime(2600, t + .35); const g = a.createGain(); g.gain.setValueAtTime(.001, t); g.gain.exponentialRampToValueAtTime(.5, t + .12); g.gain.exponentialRampToValueAtTime(.001, t + .45); s2.connect(f); f.connect(g); g.connect(dst); s2.start(t); s2.stop(t + .5); tone(1800, 2400, .3, 'sine', .04); }
  else if (type === 'fpop') { noise(.5, 'highpass', 1800, .6); tone(3200, 2200, .45, 'sine', .12); noise(.12, 'lowpass', 400, .5); }
  else if (type === 'hurt') { tone(160, 70, .25, 'sawtooth', .18); }
  else if (type === 'beep') { tone(660, 0, .09, 'sine', .2); }
  else if (type === 'go') { tone(990, 0, .16, 'sine', .25); }
  else if (type === 'tick') { tone(1400, 0, .025, 'sine', .05); }
  else if (type === 'bad') { tone(220, 160, .14, 'square', .07); }
  else if (type === 'lvl') { [660, 880, 1100, 1320].forEach((f, i) => tone(f, 0, .14, 'triangle', .14, i * .08)); }
}

/* ================= NİŞANGAH ================= */
function drawXH(c, scale = 1) {
  const x = c.getContext('2d'), w = c.width, h = c.height, s = DB.set.xh, k = scale * (c === $('#xh') ? (window.devicePixelRatio || 1) : 1.6);
  x.clearRect(0, 0, w, h); const cx = Math.round(w / 2), cy = Math.round(h / 2);
  const th = Math.max(1, Math.round(s.t * k)), len = Math.round(s.l * 2 * k), gap = Math.round(s.g * 1.4 * k);
  const rects = [];
  if (len > 0) { rects.push([cx + gap, cy - th / 2, len, th], [cx - gap - len, cy - th / 2, len, th], [cx - th / 2, cy - gap - len, th, len], [cx - th / 2, cy + gap, th, len]); }
  if (s.d || len === 0) { const d = Math.max(2, th); rects.push([cx - d / 2, cy - d / 2, d, d]); }
  if (+s.o) { x.fillStyle = 'rgba(0,0,0,.85)'; const o = Math.max(1, Math.round(k)); for (const r of rects) x.fillRect(r[0] - o, r[1] - o, r[2] + o * 2, r[3] + o * 2); }
  x.fillStyle = s.c; for (const r of rects) x.fillRect(r[0], r[1], r[2], r[3]);
}
function sizeXH() { const c = $('#xh'), d = window.devicePixelRatio || 1; c.width = c.height = Math.round(120 * d); drawXH(c); }

/* ================= OYUN DURUMU ================= */
const fx = document.createElement('canvas'); fx.id = 'fx'; fx.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none'; $('#game').insertBefore(fx, $('#xh'));
const fxc = fx.getContext('2d');
const flashEl = document.createElement('div'); flashEl.style.cssText = 'position:absolute;inset:0;background:#8d949b;opacity:0;pointer-events:none;z-index:5'; $('#game').appendChild(flashEl);
function flashOv(o) { flashEl.style.opacity = o; }
let S = null, yaw = 0, pitch = 0, STATE = 'off';
const P = { x: 0, z: 0, vx: 0, vz: 0 };
const keys = {};
const ray = new THREE.Raycaster();
const V1 = new THREE.Vector3(), V2 = new THREE.Vector3(), V3 = new THREE.Vector3(), V4 = new THREE.Vector3(), V5 = new THREE.Vector3();
const RUN = 5.4;             // Valorant: tüfekle koşu hızı (m/s). Bıçakla 6,75. Botlar bunu asla geçmez.
const WALK = 3.3;            // Shift ile yürüme ≈ koşunun %61'i (sessiz)
const vcap = v => Math.min(RUN, v);
const MOVE_OK = .275 * RUN;  // Valorant: azami hızın %27,5'inin altında mermi isabetli (≈1,49 m/s)
const HP = 150;              // 100 can + 50 ağır zırh
const FIRE_DT = 1 / 9.75;    // Vandal: saniyede 9,75 mermi
const FIRST = .25;           // Vandal ilk mermi sapması (°)
/* Seviye = rakip rank'ı. Sv1 Demir … Sv9 Radyant, Sv10 Radyant üstü (pro).
   eRT: nişanı zaten sende olan rakibin tepki + tetik süresi. eKill: nişanı sana getirmesi de gereken rakibin vurma süresi. */
const RANKS = ['Demir', 'Bronz', 'Gümüş', 'Altın', 'Platin', 'Elmas', 'Yücelik', 'Ölümsüz', 'Radyant'];
const RCOL = ['#7d7d7d', '#b0773e', '#c9d1d6', '#e8c04a', '#3fc0c8', '#c58cff', '#3ee09a', '#ff5470', '#fff1a8'];
const lvRank = L => L >= 10 ? 'Radyant+' : RANKS[clamp(L, 1, 9) - 1];
const eRT = L => .31 - .012 * L;     // Demir ~300 ms → Radyant ~200 ms
const eKill = L => .56 - .028 * L;   // Demir ~530 ms → Radyant ~310 ms
const dirYP = (y, p, v = new THREE.Vector3()) => v.set(-Math.sin(y) * Math.cos(p), Math.sin(p), -Math.cos(y) * Math.cos(p));
const KY = () => (S && S.ky || 0) * D2R, KP = () => (S && S.kp || 0) * D2R; // geri tepmenin nişana etkisi
const aimDir = (v = new THREE.Vector3()) => dirYP(yaw + KY(), pitch + KP(), v);
function ypOf(p) { const d = V5.copy(p).sub(cam.position); return [Math.atan2(-d.x, -d.z) * R2D, Math.asin(d.y / d.length()) * R2D]; }
function angTo(p) { const d = V3.copy(p).sub(cam.position).normalize(); return Math.acos(clamp(d.dot(aimDir(V4)), -1, 1)) * R2D; }
const aimY = () => (yaw + KY()) * R2D, aimP = () => (pitch + KP()) * R2D;
const spd = () => Math.hypot(P.vx, P.vz);
function visibleFrom(o, target, blockers) { const d = new THREE.Vector3().copy(target).sub(o); const L = d.length(); ray.set(o, d.normalize()); ray.far = L - .05; const h = ray.intersectObjects(blockers, false); ray.far = Infinity; return h.length === 0; }
const visible = (p) => visibleFrom(cam.position, p, S.blockers);
function lookAt(p) { const [y, pp] = ypOf(p); yaw = y * D2R; pitch = pp * D2R; }

function addHits(list) { S.hits.push(...list); }
function rmTarget(t) { if (!t) return; const ms = (t.parts || [t.m]).concat(t.crate ? [t.crate] : []); S.hits = S.hits.filter(m => !ms.includes(m)); if (S.blockers) S.blockers = S.blockers.filter(m => m !== t.crate); env.remove(t.g || t.m); if (t.crate) env.remove(t.crate); t.alive = false; }
function pop(pos, color = '#fff', size = .18) { const m = new THREE.Mesh(GEO.ball, MAT.pop.clone()); m.material.color.set(color); m.position.copy(pos); m.scale.setScalar(size); scene.add(m); FXL.push({ m, t: 0, life: .22, s: size }); }
const FXL = [];
function fxUpdate(dt) { for (let i = FXL.length - 1; i >= 0; i--) { const f = FXL[i]; f.t += dt; const k = f.t / f.life; f.m.scale.setScalar(f.s * (1 + k * 2.5)); f.m.material.opacity = .8 * (1 - k); if (k >= 1) { scene.remove(f.m); f.m.material.dispose(); FXL.splice(i, 1) } } }

// Ateş: hareket hızına göre sapma + isteğe bağlı geri tepme
// Hareket sapması (Valorant tüfek): yürürken ~3°, koşarken ~6°. %27,5 hızın altında sapma yok.
const moveSpread = s => s <= MOVE_OK ? 0 : s <= WALK ? 3 * s / WALK : 3 + 3 * (s - WALK) / (RUN - WALK);
function fire(extra = 0) {
  const s = spd(), moving = s > MOVE_OK;
  const sp = (S.baseSpread || 0) + extra + moveSpread(s);
  const a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random()) * sp;
  ray.set(cam.position, dirYP(yaw + KY() + Math.cos(a) * r * D2R, pitch + KP() + Math.sin(a) * r * D2R));
  const h = ray.intersectObjects(S.hits, false)[0];
  snd(S.quiet ? 'tap' : 'shot');
  if (h) { const u = h.object.userData; if (u.part === 'wall') { if (!S.def.holes) pop(h.point, '#9aa', .05); return { moving, h: null, wall: h.point }; } return { moving, h: { m: h.object, t: u.t, part: u.part, point: h.point } }; }
  return { moving, h: null };
}
/* Otomatik Vandal: 1. mermi isabetli, 2-3 hafif, 4-9 hızla tırmanır, 10'dan sonra sağa-sola savrulur.
   Bırakınca ~0,3-0,4 sn içinde toparlanır (Valorant'taki gibi). Eğilmek tepmeyi ~%20 azaltır. */
function rifle(S) {
  if (S.t - S.lastShot > .3) S.ri = 0;
  const i = S.ri++, m = (S.crouch || 0) > .5 ? .8 : 1; S.lastShot = S.t;
  const r = fire(Math.min(i, 10) * .06 * m);
  S.kp += (i < 1 ? .1 : i < 3 ? .38 : i < 9 ? .72 : .22) * m;
  S.ky += i >= 9 ? Math.sin(i * 1.1) * .55 * m : 0;
  r.i = i; return r;
}
// Oyun zamanıyla çalışan zamanlayıcı: duraklatınca durur
function later(fn, sec) { if (S) S.tm.push({ t: S.t + sec, fn }); }
function aimHitPart() { ray.set(cam.position, aimDir(V4)); const h = ray.intersectObjects(S.hits, false)[0]; return h ? { t: h.object.userData.t, part: h.object.userData.part } : null; }
let hitTO = 0;
function hitMark(head) { const e = $('#hit'); e.style.setProperty('--hc', head ? '#ff4b4b' : '#ffffff'); e.classList.add('on'); clearTimeout(hitTO); hitTO = setTimeout(() => e.classList.remove('on'), 90); }
let toastTO = 0;
function toast(t, c = '#fff') { const e = $('#toast'); e.innerHTML = t; e.style.color = c; e.classList.add('on'); clearTimeout(toastTO); toastTO = setTimeout(() => e.classList.remove('on'), 650); }
function damage(b, part) { if (part === 'head') b.hp = 0; else b.hp -= part === 'leg' ? b.legD : b.bodyD; const k = b.hp <= 0; snd(part === 'head' ? 'head' : 'body'); hitMark(part === 'head'); if (k) { snd('kill'); pop(headPos(b, V1), DB.set.enemy, .2); } return k; }
function hurt(b) { snd('enemy', 0, 1, b && b.g ? headPos(b, new THREE.Vector3()) : null); setTimeout(() => snd('hurt'), 60); const g = $('#game'); g.style.boxShadow = 'inset 0 0 120px rgba(255,40,40,.7)'; setTimeout(() => g.style.boxShadow = '', 260); }

/* Hareket modeli: tüfekle koşu 5,4 m/s (Valorant), ters tuşla hızlı fren (counter-strafe) */
function axis(v, i, dt) { const VM = keys.ShiftLeft || keys.ShiftRight ? WALK : RUN; if (i) { const t = i * VM; const opp = v !== 0 && Math.sign(t) !== Math.sign(v); return approach(v, t, (opp ? 75 : 42) * dt); } return approach(v, 0, 24 * dt); }
function moveUpdate(dt) {
  const ix = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0);
  const iz = S.move === 'xz' ? (keys.KeyS ? 1 : 0) - (keys.KeyW ? 1 : 0) : 0;
  P.vx = axis(P.vx, ix, dt); P.vz = axis(P.vz, iz, dt);
  const b = S.bounds || [-6, 6, -1, 3];
  const nx = P.x + P.vx * dt, nz = P.z + P.vz * dt;
  if (nx < b[0] || nx > b[1]) P.vx = 0; if (nz < b[2] || nz > b[3]) P.vz = 0;
  P.x = clamp(nx, b[0], b[1]); P.z = clamp(nz, b[2], b[3]);
}

/* ================= SENARYOLAR ================= */
// Ortak: hedefin sağ/sol hızına göre nişangahın geride mi önde mi kaldığını ölç
function trackSample(S, b, dt, on) {
  const hp = headPos(b, V1); const [hy] = ypOf(hp);
  const vy = S._hy == null ? 0 : (hy - S._hy) / dt; S._hy = hy;
  if (!on && S.mdown && Math.abs(vy) > 1.5) { const off = aimY() - hy; if (off * vy < 0) S.d.behind += dt; else S.d.ahead += dt; }
}
function headTrackOn(b) { if (!S.mdown) return false; const h = aimHitPart(); return !!(h && h.t === b && h.part === 'head'); }
// Oyun içinde kafayı parlatmak gibi sürekli geri bildirim kaldırıldı: Valorant'ta yok ve öğrenmeyi ona bağımlı yapar (rehberlik hipotezi).
function setHeadGlow() { }
function trackFeedback(S, fb) {
  const d = S.d, held = d.held / Math.max(.01, d.tot), sum = d.behind + d.ahead;
  if (held < .85) fb.push(['Sol tıkı süreninin %' + Math.round(held * 100) + '\'inde basılı tuttun. Takip ancak tık basılıyken sayılır.', 1]);
  if (sum > 1) { const b = d.behind / sum; if (b > .62) fb.push(['Iskaladığın anların %' + Math.round(b * 100) + '\'inde hedefin gerisinde kaldın. Kolun kasılıyor olabilir, önce gevşet. Gevşek kola rağmen sürekli geride kalıyorsan sensin biraz düşük olabilir: Ayarlar\'daki sens testini dene.', 1]); else if (b < .38) fb.push(['Iskaladığın anların %' + Math.round((1 - b) * 100) + '\'inde hedefin önüne geçtin. Hedefin hızına uymak yerine flick atıyorsun. Yavaşla. Sürekli titriyor ya da geçiyorsan sensin biraz yüksek olabilir.', 1]); else fb.push(['Geride kalma ve önüne geçme dengeli. Hızına iyi uyuyorsun.']); }
}

/* Valorant'taki gibi: hedef her zaman yerde ya da bir kutunun/platformun üstünde duran bir rakip. Havada top yok. */
const pickUp = () => { const r = Math.random(); return r < .62 ? 0 : r < .88 ? 1.2 : 2.6; };
function standBot(yd, dist, up = 0) {
  const x = -Math.sin(yd * D2R) * dist, z = -Math.cos(yd * D2R) * dist;
  const b = makeBot(x, z, up); placeBot(b); addHits(b.parts);
  if (up) { const c = box(1.3, up, 1.3, x, up / 2, z, MAT.crate); c.userData = { part: 'wall' }; S.hits.push(c); b.crate = c; }
  const hp = headPos(b, new THREE.Vector3()), yp = ypOf(hp);
  Object.assign(b, { yaw: yp[0], pitch: yp[1], dist: cam.position.distanceTo(hp), born: S.t }); b.rad = Math.atan(.13 / b.dist) * R2D;
  return b;
}
// Rakip hareketi: düşük rank'lar yürür ve seyrek yön değiştirir, yükseldikçe koşu hızına (5,4 m/s) çıkar. İvme oyuncu modeliyle aynı.
const botSpeed = L => vcap(WALK + (RUN - WALK) * clamp((L - 2) / 5, 0, 1));
const botAccel = (v, t, dt) => { const opp = v !== 0 && t !== 0 && Math.sign(t) !== Math.sign(v); return approach(v, t, (t === 0 ? 24 : opp ? 75 : 42) * dt); };
/* Hedefler: o seviyenin rank'ının üst sınırındaki modellenmiş oyuncunun simülasyonda (oyun motorunun içinde, her seviye 5 tekrar) aldığı skor.
   Model: tepki süresi Demir 310 → Radyant 200 ms; Fitts verimi 7 + rank bit/sn (oyuncuların hızlı flick süreleri için yapılmış bir varsayım);
   isabet dağılımı rank'la daralır; takipte görsel-motor gecikme 300 → 210 ms ve titreme. Takip modeli Yücelik bir oyuncunun gerçek skoruna göre ayarlandı. */
const GOALS = {
  flick: [255, 330, 390, 450, 495, 540, 575, 600, 620, 630],
  pathing: [235, 275, 320, 360, 405, 445, 495, 540, 590, 640],   // model düz gider; insan yolu ~%85 düz olduğu için ×0,85
  micro: [310, 375, 430, 480, 525, 565, 600, 630, 655, 675],
  reflex: [280, 430, 570, 710, 840, 980, 1110, 1230, 1350, 1470],
  switching: [19, 19, 20, 20, 20, 21, 21, 22, 22, 23],
  track_smooth: [13, 14.5, 16.5, 19, 22, 25, 28.5, 32.5, 36.5, 41],
  track_reactive: [10, 11.5, 12.5, 13.5, 14, 14.5, 15, 15, 15, 15],
  track_accel: [10, 12, 14, 15.5, 17, 18.5, 20, 21, 22, 23],
};

// bir alt rank'taki model oyuncunun skoru / hedef (simülasyon ortalaması)
const RHO = { flick: .87, pathing: .89, micro: .91, reflex: .83, switching: .85, track_smooth: .89, track_reactive: .89, track_accel: .88 };

const SC = [
/* ---------------- FLICK ---------------- */
{ id: 'flick', name: 'Gerilim Bırakma Flick', cat: 'flick', icon: '⚡', short: 'Rakip haritada rastgele bir yerde belirir: yerde, kutuda ya da yüksekte. Başta hafif kas, yaklaşınca gevşe, kafaya vardığın an tıkla.', len: '60 sn', dur: 60, fire: 'tap', hi: true, unit: 'puan', baseSpread: FIRST,
  goal: L => GOALS.flick[L - 1],
  init(S) { S.d = { hits: 0, miss: 0, body: 0, over: 0, under: 0, one: 0, corr: 0, tt: [] }; this.next(S); },
  next(S) {
    const L = S.lvl, W = 24 + 3 * L; let ty, k = 0;
    do { ty = rnd(-W, W); k++; } while (Math.abs(ty - aimY()) < 12 && k < 40);
    S.cur = standBot(ty, rnd(8, 12) + 1.2 * L, pickUp()); Object.assign(S.cur, { sy: aimY(), sp: aimP(), stops: 0, mv: false });
  },
  update(S, dt) { const c = S.cur; if (!c) return; if (S.aimSpd > 80) c.mv = true; else if (c.mv && S.aimSpd < 12) { c.mv = false; c.stops++; } },
  shot(S, r) {
    const c = S.cur;
    if (r.h && r.h.t === c && r.h.part === 'head') { S.d.hits++; S.d.tt.push(S.t - c.born); if (c.stops + (c.mv ? 1 : 0) <= 1) S.d.one++; else S.d.corr++; damage(c, 'head'); rmTarget(c); this.next(S); }
    else { S.d.miss++; if (r.h && r.h.t === c) { S.d.body++; snd('body'); hitMark(0); } const dx = c.yaw - c.sy, dy = c.pitch - c.sp, L2 = dx * dx + dy * dy || 1; const p = ((aimY() - c.sy) * dx + (aimP() - c.sp) * dy) / L2; if (p > 1) S.d.over++; else S.d.under++; }
    const acc = S.d.hits / Math.max(1, S.d.hits + S.d.miss); S.score = Math.round(S.d.hits * acc * 10); S.stat = S.d.hits + ' kafa · %' + Math.round(acc * 100);
  },
  result(S) {
    const d = S.d, n = d.hits + d.miss, acc = d.hits / Math.max(1, n), avg = d.tt.length ? d.tt.reduce((a, b) => a + b, 0) / d.tt.length : 0, one = d.one / Math.max(1, d.hits);
    const fb = [];
    if (d.over + d.under >= 3) { if (d.over > d.under * 1.5) fb.push(['Iskaların çoğunda kafayı geçtin (' + d.over + ' geçme, ' + d.under + ' kısa kalma). Frene daha erken ve daha yumuşak bas: hedefe yaklaşırken gevşemeye başla.', 1]); else if (d.under > d.over * 1.5) fb.push(['Iskaların çoğunda kısa kaldın (' + d.under + ' kısa kalma, ' + d.over + ' geçme). Kafaya varmadan tıklıyorsun ya da hız için gereken hafif gerilimi kurmuyorsun. Başlangıçta kolu biraz daha kas.', 1]); else fb.push(['Geçme ve kısa kalma dengeli. Iskaların tutarsızlıktan geliyor: kafaya vardığından emin olmadan tıklama.', 1]); }
    if (d.body > 2) fb.push([d.body + ' mermi gövdeye gitti. Kafa hizası mesafeye ve yüksekliğe göre değişir: kutudaki ya da yukarıdaki rakipte nişangahı kafa yüksekliğine getir.', 1]);
    if (one < .6) fb.push(['Vuruşlarının yalnızca %' + Math.round(one * 100) + '\'i tek hareketle oldu, kalanında durup düzeltme yaptın. Önce mesafeyi ölç, sonra tek ve düz hareketle git.', 1]);
    else fb.push(['Vuruşlarının %' + Math.round(one * 100) + '\'i tek hareketle oldu. Kafaya vardığında duruyorsun.']);
    if (acc < .8) fb.push(['Doğruluğun %' + Math.round(acc * 100) + '. Hız sonra gelir: önce isabet %85\'in üstüne çıksın.', 1]);
    return { rows: [[d.hits, 'kafa'], ['%' + Math.round(acc * 100), 'doğruluk'], ['%' + Math.round(one * 100), 'tek hareket'], [Math.round(avg * 1000) + ' ms', 'hedef başı']], fb };
  } },
{ id: 'pathing', name: 'Düz Çizgi (Pathing)', cat: 'flick', icon: '📏', short: 'Kafaya giden yolunu çizer: yeşil ideal, kırmızı senin yolun. Yay çizmeyi bırak, kestirmeden git.', len: '60 sn', dur: 60, fire: 'tap', hi: true, unit: 'puan', baseSpread: FIRST,
  goal: L => GOALS.pathing[L - 1],
  init(S) { S.d = { hits: 0, miss: 0, st: [] }; S.lines = []; this.next(S); },
  next(S) {
    const L = S.lvl; let ty, k = 0; const a = aimY(), p = aimP();
    do { ty = a + (Math.random() < .5 ? -1 : 1) * rnd(14, 26 + L); k++; } while (Math.abs(ty) > 42 && k < 60);
    S.cur = standBot(clamp(ty, -42, 42), rnd(8, 12) + L, pickUp()); S.cur.path = [[a, p]];
  },
  update(S) { const c = S.cur; if (c) { const l = c.path[c.path.length - 1]; if (Math.hypot(l[0] - aimY(), l[1] - aimP()) > .15) c.path.push([aimY(), aimP()]); } },
  shot(S, r) {
    const c = S.cur;
    if (r.h && r.h.t === c && r.h.part === 'head') {
      c.path.push([aimY(), aimP()]); let len = 0; for (let i = 1; i < c.path.length; i++) len += Math.hypot(c.path[i][0] - c.path[i - 1][0], c.path[i][1] - c.path[i - 1][1]);
      const ideal = Math.hypot(c.yaw - c.path[0][0], c.pitch - c.path[0][1]) - c.rad; const st = clamp(ideal / Math.max(len, .01), 0, 1);
      S.d.hits++; S.d.st.push(st); damage(c, 'head'); toast('%' + Math.round(st * 100) + ' düz', st > .85 ? '#c8ff3a' : st > .7 ? '#ffd23a' : '#ff6b6b');
      S.lines.push({ ideal: [c.path[0], [c.yaw, c.pitch]], path: c.path, t: 0 }); rmTarget(c); this.next(S);
    } else { S.d.miss++; if (r.h && r.h.t === c) { snd('body'); hitMark(0); } }
    const avg = S.d.st.length ? S.d.st.reduce((a, b) => a + b, 0) / S.d.st.length : 0, acc = S.d.hits / Math.max(1, S.d.hits + S.d.miss);
    S.score = Math.round(S.d.hits * avg * acc * 10); S.stat = S.d.hits + ' kafa · %' + Math.round(avg * 100) + ' düz';
  },
  draw(S, dt) {
    const c = S.cur; const prj = (yp) => { V1.copy(cam.position).addScaledVector(dirYP(yp[0] * D2R, yp[1] * D2R, V2), 10).project(cam); return [(V1.x + 1) / 2 * fx.width, (1 - V1.y) / 2 * fx.height, V1.z < 1]; };
    const line = (pts, col, w, a) => { fxc.globalAlpha = a; fxc.strokeStyle = col; fxc.lineWidth = w; fxc.beginPath(); let st = 0; for (const p of pts) { const q = prj(p); if (!q[2]) continue; st++ ? fxc.lineTo(q[0], q[1]) : fxc.moveTo(q[0], q[1]); } fxc.stroke(); fxc.globalAlpha = 1; };
    const dp = window.devicePixelRatio || 1;
    for (let i = S.lines.length - 1; i >= 0; i--) { const l = S.lines[i]; l.t += dt; const a = 1 - l.t / .9; if (a <= 0) { S.lines.splice(i, 1); continue; } line(l.ideal, '#c8ff3a', 3 * dp, a * .9); line(l.path, '#ff5a5a', 2.5 * dp, a); }
  },
  result(S) {
    const d = S.d, avg = d.st.length ? d.st.reduce((a, b) => a + b, 0) / d.st.length : 0, acc = d.hits / Math.max(1, d.hits + d.miss);
    const bad = d.st.filter(x => x < .8).length, fb = [];
    if (avg < .82) fb.push(['Yollarının ortalama düzlüğü %' + Math.round(avg * 100) + '. Yay çiziyorsun ya da önce yatay sonra dikey gidiyorsun. Gözünü kafaya kilitle ve tek çapraz hareketle git.', 1]);
    else fb.push(['Yolların ortalama %' + Math.round(avg * 100) + ' düz. Kafaya kestirmeden gidiyorsun, şimdi hızı artırabilirsin.']);
    if (bad > 3) fb.push([bad + ' hareketin %80\'in altında düzlükteydi. Hızlanmak için fareyi sallamak yolu uzatır.', 1]);
    return { rows: [[d.hits, 'kafa'], ['%' + Math.round(avg * 100), 'düzlük'], ['%' + Math.round(acc * 100), 'doğruluk']], fb };
  } },
{ id: 'doubletap', name: 'Double Tap', cat: 'flick', icon: '✌️', short: 'İki bot, iki kafa, iki tek mermi. Uzak ve orta mesafe sırayla. Mouse reset yok.', len: '60 sn', dur: 60, fire: 'tap', hi: true, unit: 'kill', baseSpread: FIRST,
  goal: L => 32 + 2 * L,
  init(S) { S.d = { kills: 0, shots: 0, hits: 0, far: [], mid: [], body: 0 }; S.wait = .4; S.pair = []; S.n = 0; },
  spawn(S) {
    const L = S.lvl, far = S.n++ % 2 === 0; const dist = far ? rnd(22, 26) + L * .6 : rnd(11, 14); const sep = far ? rnd(1.2, 2.2) : rnd(3, 5) + L * .35; const cx = rnd(-4, 4);
    S.pair = [-1, 1].map(s => { const b = makeBot(cx + s * sep / 2, -dist); placeBot(b); addHits(b.parts); return b; }); S.pt = 0; S.far = far;
  },
  update(S, dt) { if (!S.pair.length) { S.wait -= dt; if (S.wait <= 0) this.spawn(S); } else S.pt += dt; },
  shot(S, r) {
    S.d.shots++; const b = r.h && r.h.t; if (!b || !b.alive) return;
    if (r.h.part !== 'head') { S.d.body++; snd('body'); hitMark(0); toast('Sadece kafa', '#ffd23a'); return; }
    S.d.hits++; damage(b, 'head'); rmTarget(b); S.d.kills++; S.score = S.d.kills;
    if (S.pair.every(x => !x.alive)) { (S.far ? S.d.far : S.d.mid).push(S.pt); S.pair = []; S.wait = .35; toast(Math.round(S.pt * 1000) + ' ms', '#c8ff3a'); }
    S.stat = '%' + Math.round(S.d.hits / S.d.shots * 100) + ' isabet';
  },
  result(S) {
    const d = S.d, av = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0, acc = d.hits / Math.max(1, d.shots), fb = [];
    fb.push(['Uzak çift ortalaman ' + Math.round(av(d.far) * 1000) + ' ms, orta çift ' + Math.round(av(d.mid) * 1000) + ' ms. Orta mesafe daha yavaşsa ikinci hedefe giderken kolun kilitleniyor olabilir.']);
    if (acc < .7) fb.push(['İlk mermi isabetin %' + Math.round(acc * 100) + '. Hıza değil ilk mermiye odaklan: emin olduğun an tıkla.', 1]);
    if (d.body > 3) fb.push([d.body + ' mermi gövdeye gitti. Nişangah kafa hizasında kalsın.', 1]);
    return { rows: [[d.kills, 'kill'], ['%' + Math.round(acc * 100), 'kafa isabeti'], [Math.round(av(d.far) * 1000) + ' ms', 'uzak çift'], [Math.round(av(d.mid) * 1000) + ' ms', 'orta çift']], fb };
  } },

/* ---------------- MİKRO ---------------- */
{ id: 'micro', name: 'Mikro Düzenleme', cat: 'mikro', icon: '🔬', short: 'Uzak mesafede yan yana duran rakipler. Kafalar küçük: kol sabit, bilek ve parmakla kafanın ortasına otur, sonra tıkla.', len: '60 sn', dur: 60, fire: 'tap', hi: true, unit: 'puan', baseSpread: FIRST,
  goal: L => GOALS.micro[L - 1],
  init(S) { S.d = { hits: 0, miss: 0, rush: 0, ctr: [], shake: 0 }; this.next(S, 0); lookAt(headPos(S.cur, V1)); S.cur.born = S.t; },
  next(S, y) { const L = S.lvl; let ty, k = 0; do { ty = y + (Math.random() < .5 ? -1 : 1) * rnd(1.2, 4); k++; } while (Math.abs(ty) > 16 && k < 30); S.cur = standBot(clamp(ty, -16, 16), 17 + 1.3 * L + rnd(-2, 2), Math.random() < .2 ? 1.2 : 0); S.cur.dw = 0; S.cur.ent = 0; S.cur.in = false; },
  update(S, dt) { const c = S.cur; if (!c) return; const a = angTo(headPos(c, V1)); const inn = a < c.rad; if (inn) { if (!c.in) c.ent++; c.dw += dt; } else c.dw = 0; c.in = inn; },
  shot(S, r) {
    const c = S.cur;
    if (r.h && r.h.t === c && r.h.part === 'head') {
      if (c.dw < .06) S.d.rush++;
      S.d.hits++; S.d.ctr.push(angTo(headPos(c, V1)) / c.rad); S.d.shake += Math.max(0, c.ent - 1); damage(c, 'head'); rmTarget(c); this.next(S, c.yaw);
    } else { S.d.miss++; if (r.h && r.h.t === c) { snd('body'); hitMark(0); } }
    const acc = S.d.hits / Math.max(1, S.d.hits + S.d.miss); S.score = Math.round(S.d.hits * acc * 10); S.stat = S.d.hits + ' kafa · %' + Math.round(acc * 100);
  },
  result(S) {
    const d = S.d, ctr = d.ctr.length ? d.ctr.reduce((a, b) => a + b, 0) / d.ctr.length : 1, sh = d.shake / Math.max(1, d.hits), fb = [];
    if (d.rush > 3) fb.push([d.rush + ' kafayı nişangah hâlâ kayarken vurdun. Bu sefer tuttu ama uzakta şans payı büyük: mikro bir fren sistemidir, önce otur sonra tıkla.', 1]);
    if (sh > .6) fb.push(['Kafa başına ortalama ' + f1(sh) + ' kez kafaya girip çıktın. Bu mikroyu kasarak "mikro flick" gibi yapmak demek. Kolunu sabitle, bilekle yumuşak git.', 1]);
    else fb.push(['Kafanın yanında titremeden durabiliyorsun (kafa başı ' + f1(sh) + ' giriş-çıkış).']);
    fb.push(ctr < .5 ? ['Tıklamaların kafanın merkezine yakın (yarıçapın %' + Math.round(ctr * 100) + '\'i). Precision iyi.'] : ['Tıklamaların kafanın kenarına yakın (yarıçapın %' + Math.round(ctr * 100) + '\'i). Kenara değer değmez değil, ortasında tıkla.', 1]);
    return { rows: [[d.hits, 'kafa'], ['%' + Math.round(d.hits / Math.max(1, d.hits + d.miss) * 100), 'doğruluk'], [d.rush, 'kayarken tık'], ['%' + Math.round((1 - ctr) * 100), 'merkezilik']], fb };
  } },
/* ---------------- TAKİP ---------------- */
...['smooth', 'reactive', 'accel'].map(kind => ({
  id: 'track_' + kind, cat: 'takip',
  name: { smooth: 'Akıcı Kafa Takibi', reactive: 'Reaktif Takip', accel: 'İvmeli Takip (ADAD)' }[kind],
  icon: { smooth: '〰️', reactive: '🔀', accel: '🛑' }[kind],
  short: { smooth: 'Rakip uzun koşular yapar, arada yürür. Kafasında kal: kol gevşek, önce kol sonra bilek.', reactive: 'Rakip gerçek bir oyuncu gibi aniden ters tuşa basar. Tahmin etme, gör ve dön.', accel: 'ADAD: rakip koşar, ters tuşla frenler, durur, yön değiştirir. Durduğu an kafada ol, çünkü o an ateş eder.' }[kind],
  len: '60 sn', dur: 60, fire: 'hold', hi: true, unit: '%',
  goal: L => GOALS['track_' + kind][L - 1],
  init(S) {
    const L = S.lvl; S.d = { on: 0, tot: 0, held: 0, behind: 0, ahead: 0, stopOn: 0, stopT: 0 };
    S.dist = 12 - L * .3; S.vmax = botSpeed(L); // Sv1-2 yürüme (3,3 m/s) → Sv7+ koşu (5,4 m/s)
    S.b = makeBot(0, -S.dist); addHits(S.b.parts); S.b.v = 0; S.tv = S.vmax * .6; S.tim = 0; S.ph = 'run'; S.dir = 1; lookAt(headPos(S.b, V1));
  },
  update(S, dt) {
    const b = S.b, L = S.lvl, lim = 6; S.tim -= dt;
    if (kind === 'smooth') { if (S.tim <= 0) { S.tim = rnd(1, 2.4); S.tv = (Math.random() < .5 ? -1 : 1) * (Math.random() < .35 ? Math.min(WALK, S.vmax) : S.vmax); } if (b.x > lim) S.tv = -Math.abs(S.tv); if (b.x < -lim) S.tv = Math.abs(S.tv); b.v = botAccel(b.v, S.tv, dt); }
    else if (kind === 'reactive') { if (S.tim <= 0) { S.tim = rnd(.5 - .025 * L, 1.3 - .05 * L); S.dir *= -1; } if (b.x > lim) S.dir = -1; if (b.x < -lim) S.dir = 1; b.v = botAccel(b.v, S.dir * S.vmax, dt); }
    else { // ADAD: hızlan → koş → frenle → kısa dur → (çoğunlukla) ters yöne. Kenarda da önce frenler, asla anında dönmez.
      if (S.tim <= 0) { if (S.ph === 'run') { S.ph = 'brake'; } else if (S.ph === 'stop') { S.ph = 'run'; S.tim = rnd(.55 - .02 * L, 1.25 - .05 * L); if (S.nextDir) { S.dir = S.nextDir; S.nextDir = 0; } else if (Math.random() < .72) S.dir *= -1; } }
      if (S.ph === 'run' && ((b.x > lim - 1 && S.dir > 0) || (b.x < -lim + 1 && S.dir < 0))) { S.ph = 'brake'; S.nextDir = -S.dir; }
      if (S.ph === 'run') b.v = botAccel(b.v, S.dir * S.vmax, dt); else if (S.ph === 'brake') { b.v = approach(b.v, 0, 75 * dt); if (b.v === 0) { S.ph = 'stop'; S.tim = rnd(.22 - .01 * L, .55 - .02 * L); } } }
    b.x += b.v * dt; placeBot(b);
    const on = headTrackOn(b); setHeadGlow(b, on); S.d.tot += dt; if (S.mdown) S.d.held += dt; if (on) S.d.on += dt;
    if (kind === 'accel' && S.ph === 'stop') { S.d.stopT += dt; if (on) S.d.stopOn += dt; }
    trackSample(S, b, dt, on);
    if (on) { S._tk = (S._tk || 0) + dt; if (S._tk > .12) { S._tk = 0; snd('tick'); } }
    S.score = Math.round(S.d.on / Math.max(.01, S.d.tot) * 1000) / 10; S.stat = 'kafada';
  },
  result(S) {
    const d = S.d, fb = []; trackFeedback(S, fb);
    if (kind === 'accel' && d.stopT > 1) { const sp = d.stopOn / d.stopT; fb.push(sp > .6 ? ['Bot durduğu anların %' + Math.round(sp * 100) + '\'inde kafadaydın. Hareket okuman iyi.'] : ['Bot durduğu anların sadece %' + Math.round(sp * 100) + '\'inde kafadaydın. Yavaşladığını erken gör ve sen de frene bas. Durduğu an genelde ateş ettiği andır.', 1]); }
    return { rows: [['%' + f1(S.score), 'kafada'], ['%' + Math.round(d.held / Math.max(.01, d.tot) * 100), 'tık basılı'], ...(kind === 'accel' ? [['%' + Math.round(d.stopOn / Math.max(.01, d.stopT) * 100), 'duruşta kafada']] : [])], fb };
  }
})),

/* ---------------- SWITCHING ---------------- */
{ id: 'switching', name: 'Gerilim Yönetimi (Switching)', cat: 'switch', icon: '🔄', short: 'Üç rakip ADAD yapıyor, silah otomatik Vandal. Giderken hafif kas, varınca bırak, kafaya ilk mermiyi koy, sonrakine geç.', len: '60 sn', dur: 60, fire: 'auto', hi: true, unit: 'kill', baseSpread: FIRST,
  goal: L => GOALS.switching[L - 1],
  init(S) { S.d = { kills: 0, sw: [], heads: 0, shots: 0, near: 0, on: 0 }; S.bots = []; S.since = null; for (let i = 0; i < 3; i++) this.spawn(S, i * 25 - 25); lookAt(headPos(S.bots[1], V1)); },
  spawn(S, yd) {
    if (yd == null) { let k = 0; do { yd = rnd(-40, 40); k++; } while ((Math.abs(yd - aimY()) < 22 || S.bots.some(b => Math.abs(b.yaw0 - yd) < 12)) && k < 40); }
    const dist = rnd(9, 14), x = -Math.sin(yd * D2R) * dist, z = -Math.cos(yd * D2R) * dist;
    const b = makeBot(x, z); b.yaw0 = yd; b.ox = x; b.v = 0; b.dir = Math.random() < .5 ? -1 : 1; b.tim = rnd(.3, .9); addHits(b.parts); S.bots.push(b);
  },
  update(S, dt) {
    const L = S.lvl, vm = botSpeed(L);
    for (const b of S.bots) { b.tim -= dt; if (b.tim <= 0) { b.dir = Math.random() < .75 ? -b.dir : b.dir; b.tim = rnd(.55 - .03 * L, 1.3 - .06 * L); } if (b.x > b.ox + 2.5) b.dir = -1; if (b.x < b.ox - 2.5) b.dir = 1; b.v = botAccel(b.v, b.dir * vm, dt); b.x += b.v * dt; placeBot(b); }
    let near = false; for (const b of S.bots) if (angTo(headPos(b, V1)) < 3) near = true; if (near) S.d.near += dt;
    const h = aimHitPart(); if (h && h.part === 'head') S.d.on += dt;
    const av = S.d.sw.length ? S.d.sw.reduce((a, b) => a + b, 0) / S.d.sw.length : 0;
    S.stat = S.d.kills + ' kill · geçiş ' + Math.round(av * 1000) + ' ms';
  },
  autoFire(S) {
    const r = rifle(S); S.d.shots++; const b = r.h && r.h.t; if (!b || !b.alive || !S.bots.includes(b)) return;
    if (r.h.part === 'head') S.d.heads++;
    if (damage(b, r.h.part)) { rmTarget(b); S.bots = S.bots.filter(x => x !== b); S.d.kills++; S.score = S.d.kills; if (S.since != null) S.d.sw.push(S.t - S.since); S.since = S.t; later(() => this.spawn(S), .3); }
  },
  result(S) {
    const d = S.d, av = d.sw.length ? d.sw.reduce((a, b) => a + b, 0) / d.sw.length : 0, eff = d.on / Math.max(.01, d.near), bpk = d.shots / Math.max(1, d.kills), fb = [];
    fb.push(av < .6 ? ['Kill\'ler arası ortalama geçişin ' + Math.round(av * 1000) + ' ms. Hızlı ve kararlı.'] : ['Kill\'ler arası ortalama geçişin ' + Math.round(av * 1000) + ' ms. İkinci rakibe giderken hafif kas, varınca bırak. Kolun bir öncekinde kilitli kalıyorsa geçişler uzar.', 1]);
    fb.push(bpk < 2.2 ? ['Kill başına ' + f1(bpk) + ' mermi. İlk mermilerin kafaya gidiyor.'] : ['Kill başına ' + f1(bpk) + ' mermi harcadın. Gövdeye 4 mermi gerekir, kafaya 1. Geçişte nişangahı kafa hizasında taşı, tetiğe kafaya vardığında bas.', 1]);
    fb.push(eff > .55 ? ['Kafanın yakınındayken sürenin %' + Math.round(eff * 100) + '\'inde tam kafadaydın. Varınca gevşeyebiliyorsun.'] : ['Kafanın yakınındayken sürenin sadece %' + Math.round(eff * 100) + '\'inde tam kafadaydın. Rakibe gelince hâlâ kasıyorsun: varınca bırak ve hızına uy.', 1]);
    return { rows: [[d.kills, 'kill'], [Math.round(av * 1000) + ' ms', 'ort. geçiş'], [f1(bpk), 'mermi / kill'], ['%' + Math.round(d.heads / Math.max(1, d.shots) * 100), 'kafa oranı']], fb };
  } },
/* ---------------- REFLEKS ---------------- */
{ id: 'reflex', name: 'Ani Hedef (İlk Mermi)', cat: 'refleks', icon: '⏱️', short: 'Range\'deki atış testi gibi: rakip bilmediğin bir yerde belirir ve kısa süre sonra kaybolur. 25 rakip. Gör, düz git, kafaya tek mermi.', len: '~40 sn', fire: 'tap', hi: true, unit: 'puan', baseSpread: FIRST,
  goal: L => GOALS.reflex[L - 1],
  init(S) { S.d = { hits: 0, miss: 0, esc: 0, body: 0, rt: [], ht: [] }; S.left = 25; S.wait = .8; S.cur = null; },
  update(S, dt) {
    const c = S.cur; S.hudTime = (25 - S.left) + '/25';
    if (!c) { S.wait -= dt; if (S.wait <= 0 && S.left > 0) { let ty, k = 0; do { ty = rnd(-38, 38); k++; } while (Math.abs(ty - aimY()) < 10 && k < 30); S.cur = standBot(ty, rnd(8, 20), pickUp()); S.cur.life = Math.max(.75, 1.5 - .07 * S.lvl); S.cur.rt = null; S.left--; } else if (S.left <= 0) finish(); return; }
    const age = S.t - c.born; if (c.rt == null && S.aimSpd > 45) c.rt = age;
    if (age >= c.life) { rmTarget(c); S.cur = null; S.d.esc++; S.wait = rnd(.35, .9); snd('bad'); }
  },
  shot(S, r) {
    const c = S.cur;
    if (c && r.h && r.h.t === c && r.h.part === 'head') { const t = S.t - c.born; S.d.hits++; S.d.ht.push(t); if (c.rt != null) S.d.rt.push(c.rt); const pts = Math.round(clamp(100 - (t * 1000 - 250) / 8, 10, 100)); S.score += pts; damage(c, 'head'); toast('+' + pts, '#c8ff3a'); rmTarget(c); S.cur = null; S.wait = rnd(.35, .9); }
    else { S.d.miss++; if (c && r.h && r.h.t === c) { S.d.body++; snd('body'); hitMark(0); } }
    S.stat = S.d.hits + ' kafa';
  },
  result(S) {
    const d = S.d, av = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0, fb = [];
    const rt = av(d.rt) * 1000, ht = av(d.ht) * 1000;
    fb.push(['Ortalama ilk tepkin (fare harekete geçene kadar) ' + Math.round(rt) + ' ms, kafaya varıp vurman ' + Math.round(ht) + ' ms. Aradaki ' + Math.round(ht - rt) + ' ms flick ve isabet süren.' + (rt > 280 ? ' Tepki yavaşsa uyku, su ve odağı kontrol et. Sens yükseltmek çözüm değil.' : '')]);
    if (d.miss > 4) fb.push([d.miss + ' ıska (' + d.body + ' tanesi gövde): kafaya varmadan tıklıyorsun. Hızlı ama emin ol.', 1]);
    if (d.esc > 3) fb.push([d.esc + ' rakip kayboldu. Nişangahı ekranın ortasında sakin tut, çevresel görüşünü kullan.', 1]);
    return { rows: [[S.score, 'puan'], [d.hits + '/25', 'kafa'], [Math.round(rt) + ' ms', 'ilk tepki'], [Math.round(ht) + ' ms', 'vuruş süresi']], fb };
  } },
{ id: 'reaction', name: 'Tepki Süresi (Peek)', cat: 'refleks', icon: '🚦', short: 'Nişangahın köşede hazır. Rakip duvarın arkasından koşarak çıkar: gördüğün an tıkla. Fareyi oynatma. 5 tur, günün nabzı.', len: '~25 sn', fire: 'tap', hi: false, unit: 'ms', noLvl: true, quiet: true, baseSpread: FIRST,
  goal: () => 255,
  init(S) { S.d = { r: [], early: 0, hit: 0, lost: 0 }; S.round = 0; this.arm(S); },
  arm(S) {
    clearEnv(); S.hits = []; S.blockers = [];
    const s = Math.random() < .5 ? 1 : -1, D = rnd(9, 13), e = s * rnd(1.2, 2.5);
    const w = box(22, 5, .6, e + s * 11, 2.5, -D); w.userData = { part: 'wall' }; S.blockers.push(w); S.hits.push(w);
    box(40, 6, .6, 0, 3, -D - 7, MAT.dark);
    const b = makeBot(e + s * 1.3, -D - 1.3); placeBot(b); addHits(b.parts);
    S.R = { b, s, e, ph: 'wait', go: S.t + rnd(1.3, 3.4), seen: null };
    lookAt(V1.set(e - s * .35, 1.62, -D - 1.3)); S.hudTime = S.round + '/5';
  },
  update(S, dt) {
    const R = S.R; if (!R || R.ph === 'x') return; const b = R.b;
    if (R.ph === 'wait' && S.t >= R.go) R.ph = 'run';
    if (R.ph === 'run' || R.ph === 'go') { b.x -= R.s * RUN * dt; placeBot(b);
      if (R.seen == null && visible(headPos(b, V1))) { R.seen = performance.now(); R.seenT = S.t; R.ph = 'go'; }
      if ((b.x - (R.e - R.s * 6)) * R.s < 0) { R.ph = 'x'; S.d.lost++; toast('Tıklamadın', '#ff6b6b'); snd('bad'); later(() => this.arm(S), .7); } }
  },
  shot(S, r) {
    const R = S.R; if (!R || R.ph === 'x') return;
    if (R.ph !== 'go') { S.d.early++; toast('Erken! Önce gör', '#ffd23a'); snd('bad'); R.ph = 'x'; later(() => this.arm(S), .7); return; }
    const ms = TEST ? (S.t - R.seenT) * 1000 : performance.now() - R.seen; S.d.r.push(ms); S.round++; R.ph = 'x';
    if (r.h && r.h.t === R.b) { S.d.hit++; damage(R.b, 'head'); rmTarget(R.b); }
    toast(Math.round(ms) + ' ms', '#c8ff3a');
    S.score = Math.round(S.d.r.reduce((a, b) => a + b, 0) / S.d.r.length);
    if (S.round >= 5) later(() => finish(), .65); else later(() => this.arm(S), .75);
  },
  result(S) {
    if (!S.d.r.length) S.score = 999;
    const r = S.d.r, best = r.length ? Math.min(...r) : 0, fb = [], z = rtZ(S.score), h = scd('reaction').hist.slice(-10).map(x => x.s).sort((a, b) => a - b), med = h.length >= 3 ? h[h.length >> 1] : null;
    fb.push(['Ortalaman ' + S.score + ' ms. Bu, yaklaşık ' + rankName(z) + ' seviyesinin tipik tepki süresi. (Ortalama bir insanın tepki süresi 250-275 ms civarı; profesyoneller 200 ms\'nin altına iner.)']);
    if (med != null) fb.push(S.score > med * 1.08 ? ['Kendi ortalamanın (' + Math.round(med) + ' ms) %' + Math.round((S.score / med - 1) * 100) + ' üstündesin: bugün yorgunsun ya da uykusuzsun. Bugün hafif çalış, ağır antrenmanı yarına bırak. Yorgunken yapılan tekrar daha az kalıcı olur.', 1] : ['Kendi ortalamana (' + Math.round(med) + ' ms) göre normal ya da iyi bir gündesin. Tam antrenmana hazırsın.']);
    if (S.d.early) fb.push([S.d.early + ' kez erken tıkladın. Ritmi tahmin etme, rakibi gör.', 1]);
    return { rows: [[S.score + ' ms', 'ortalama'], [Math.round(best) + ' ms', 'en iyi'], [S.d.hit + '/' + r.length, 'isabet'], [S.d.early, 'erken tık']], fb };
  } },
/* ---------------- PLACEMENT ---------------- */
{ id: 'hold', name: 'Açı Tutma ve Ses', cat: 'placement', icon: '🎧', short: 'Duvarın arkasından bot çıkar. Koşma sesi varsa nişangahı geniş, yoksa dar koy. Jiggle\'a mermi harcama.', len: '12 tur', fire: 'tap', hi: true, unit: 'puan', baseSpread: FIRST, rounds: 12,
  goal: () => 65,
  init(S) { S.d = { pts: [], run: [], walk: [], v: [], jigShots: 0, jig: 0, fail: 0, kills: 0 }; S.round = 0; this.newRound(S); },
  newRound(S) {
    clearEnv(); S.hits = []; S.blockers = []; S.round++; if (S.round > 12) return finish();
    const L = S.lvl, s = Math.random() < .5 ? 1 : -1, D = rnd(9, 12) + L * .5, e = s * rnd(1.5, 3.5);
    const typ = Math.random() < .2 ? 'jig' : Math.random() < .5 ? 'run' : 'walk'; const up = typ !== 'jig' && Math.random() < .25 ? .9 : 0;
    const w = box(22, 5, .6, e + s * 11, 2.5, -D); S.blockers.push(w); w.userData = { part: 'wall' }; S.hits.push(w);
    box(40, 6, .6, 0, 3, -D - 7, MAT.dark);
    if (up) box(14, up, 1.6, e - s * 1, up / 2, -D - 1.3, MAT.crate);
    const sp = typ === 'walk' ? WALK : RUN; const pre = rnd(1.6, 3.2);
    const x0 = typ === 'walk' ? e + s * 1.6 : e + s * (1 + sp * pre);
    const b = makeBot(x0, -D - 1.3, up); placeBot(b); addHits(b.parts);
    S.R = { b, s, e, D, typ, up, sp, t: 0, start: typ === 'walk' ? pre - .7 : 0, seen: null, done: false, dir: -s, stepT: 0, jigBack: false, shots: 0, stopT: null };
    S.hudTime = S.round + '/12';
    yaw = 0; pitch = 0; lookAt(V1.set(e - s * 3, 1.6, -D)); // sahne açılınca duvarın ortasına bak
  },
  update(S, dt) {
    const R = S.R; if (!R || R.done) return; R.t += dt; const b = R.b;
    if (R.t >= R.start && b.alive) {
      if (R.typ === 'walk') { const stopX = R.e - R.s * .9; if ((b.x - stopX) * R.s > 0) b.x -= R.s * R.sp * dt; else if (R.stopT == null) R.stopT = R.t; }
      else if (R.typ === 'jig') { const out = R.e - R.s * .4, back = R.e + R.s * 1.6; if (!R.jigBack) { b.x -= R.s * R.sp * dt; if ((b.x - out) * R.s <= 0) R.jigBack = true; } else { b.x += R.s * R.sp * dt; if ((b.x - back) * R.s >= 0) { R.done = true; const ok = R.shots === 0; S.d.jig++; if (ok) { S.d.pts.push(60); toast('Jiggle\'a mermi harcamadın ✓', '#c8ff3a'); } else { S.d.jigShots += R.shots; S.d.pts.push(20); toast('Jiggle\'a mermi harcadın', '#ffd23a'); } later(() => this.newRound(S), 0.9); } } }
      else b.x -= R.s * R.sp * dt;
      if (R.typ !== 'walk' && Math.random() < 1) { R.stepT -= dt; const dEdge = (b.x - R.e) * R.s; if (R.stepT <= 0 && dEdge > -1 && (R.typ === 'run' || R.typ === 'jig' && !R.jigBack && R.jsnd)) { R.stepT = .3; R.foot = -(R.foot || 1); const fp = new THREE.Vector3(b.x, b.y + .05, b.z + R.foot * .12); const occ = !visibleFrom(cam.position, V3.set(b.x, b.y + 1.1, b.z), S.blockers); snd('step', 0, 1.3, fp, occ); } }
      placeBot(b);
      const hp = headPos(b, V1);
      if (R.seen == null && visible(hp)) { R.seen = R.t; const [ey] = ypOf(V2.set(R.e, hp.y, -R.D)); const [, hpp] = ypOf(hp); R.gap = (aimY() - ey) * R.s; R.vErr = aimP() - hpp; R.pre = angTo(hp); }
      if (R.typ === 'run' && (b.x - (R.e - R.s * 4.5)) * R.s < 0) { this.fail(S, 'Kaçtı'); }
      if (R.typ === 'walk' && R.stopT != null && R.t - R.stopT > eRT(S.lvl) + .2) { hurt(b); this.fail(S, 'Seni vurdu'); }
    }
    if (R.typ === 'jig') R.jsnd = R.jsnd ?? Math.random() < .5;
  },
  fail(S, why) { const R = S.R; if (R.done) return; R.done = true; S.d.fail++; S.d.pts.push(0); this.logGap(S); toast(why, '#ff6b6b'); later(() => this.newRound(S), 1); },
  logGap(S) { const R = S.R; if (R.gap == null || R.typ === 'jig') return; (R.typ === 'run' ? S.d.run : S.d.walk).push(R.gap); S.d.v.push(R.vErr); },
  shot(S, r) {
    const R = S.R; if (!R || R.done) return; R.shots++;
    if (r.h && r.h.t === R.b && R.b.alive) {
      if (damage(R.b, r.h.part)) {
        rmTarget(R.b); R.done = true;
        if (R.typ === 'jig') { S.d.jig++; S.d.pts.push(70); toast('Jiggle\'ı indirdin', '#c8ff3a'); }
        else { const kt = R.t - (R.seen ?? R.t); const p = Math.round(clamp(110 - kt * 110 - Math.max(0, (R.pre || 0) - 1.2) * 6, 20, 100)); S.d.pts.push(p); S.d.kills++; this.logGap(S); toast(Math.round(kt * 1000) + ' ms · +' + p, '#c8ff3a'); }
        later(() => this.newRound(S), 0.85);
      }
    }
    S.score = Math.round(S.d.pts.reduce((a, b) => a + b, 0) / Math.max(1, S.d.pts.length));
  },
  result(S) {
    const d = S.d, av = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null, fb = [];
    const rg = av(d.run), wg = av(d.walk), ve = av(d.v.map(Math.abs));
    if (rg != null) fb.push(rg < 1.2 ? ['Koşan botlarda nişangahın duvar kenarına ortalama ' + f1(rg) + '° uzaktaydı: çok dar. Koşma sesi duyuyorsan iki parmak kadar (yaklaşık 2-4°) aç, 200 ms tepki süresine yer kalsın.', 1] : rg > 5 ? ['Koşan botlarda nişangahın kenardan ' + f1(rg) + '° uzaktaydı. Biraz fazla geniş: bot nişangahına gelmeden kaçabilir.', 1] : ['Koşan botlara verdiğin boşluk ortalama ' + f1(rg) + '°. Tam olması gereken aralıkta.']);
    if (wg != null) fb.push(wg > 2.5 ? ['Sessiz (yürüyen) botlarda nişangahın kenardan ' + f1(wg) + '° uzaktaydı. Ses yoksa rakip adım adım temizliyordur: bir parmak boşluk yeterli, durduğu an vurursun.', 1] : wg < 0 ? ['Sessiz botlarda nişangahın duvarın üstündeydi. Kenara yakın ama dışında tut.', 1] : ['Sessiz botlarda boşluğun ' + f1(wg) + '°. İyi: dar ve kenarda.']);
    if (ve != null) fb.push(ve > 1.5 ? ['Kafa hizası hatan ortalama ' + f1(ve) + '°. Kutunun üstünden çıkan botlarda hizayı yükseltmeyi unutma.', 1] : ['Kafa hizan ortalama ' + f1(ve) + '° sapmayla iyi.']);
    if (d.jigShots) fb.push(['Jiggle peek\'lere ' + d.jigShots + ' mermi harcadın. Bilgi almak için çıkıp kaçana sakin kal.', 1]);
    return { rows: [[S.score, 'ort. tur puanı'], [d.kills, 'kill'], [d.fail, 'kaçan / vuran'], [rg != null ? f1(rg) + '°' : '–', 'koşana boşluk']], fb };
  } },

{ id: 'placement', name: 'Kapı Temizleme (Pizza)', cat: 'placement', icon: '🍕', short: 'Kapının önünden A/D ile kendin geç (Shift: yürü). Oda dilim dilim açılır. Nişangah kenarda ve kafa hizasında; rakibi görünce dur ve vur.', len: '8 tur', fire: 'tap', hi: true, unit: 'puan', baseSpread: FIRST, rounds: 8, move: 'x', bounds: [-4.5, 4.8, 0, 0],
  goal: () => 65,
  init(S) { S.d = { pts: [], pre: [], wall: 0, empty: 0, dead: 0, kills: 0, bots: 0 }; S.round = 0; this.newRound(S); },
  newRound(S) {
    clearEnv(); S.hits = []; S.blockers = []; S.round++; if (S.round > 8) return finish();
    const Rd = rnd(9, 15), back = -5.3 - Rd;
    const add = (m) => { m.userData = { part: 'wall' }; S.blockers.push(m); S.hits.push(m); return m; };
    add(box(20, 4.5, .6, -11.1, 2.25, -5)); add(box(20, 4.5, .6, 11.1, 2.25, -5)); add(box(2.2, 1.7, .6, 0, 3.65, -5));
    box(24, 4.5, .5, 0, 2.25, back, MAT.dark); box(.5, 4.5, Rd, -12, 2.25, -5.3 - Rd / 2, MAT.dark); box(.5, 4.5, Rd, 12, 2.25, -5.3 - Rd / 2, MAT.dark);
    const n = Math.random() < .15 ? 0 : Math.random() < .6 ? 1 : 2; S.bots = [];
    for (let i = 0; i < n; i++) {
      for (let k = 0; k < 60; k++) {
        const up = Math.random() < .25 ? 1.2 : 0, x = rnd(-10, 10), z = up ? rnd(-8.5, back + .8) : rnd(-6.8, back + .8); /* yüksekteki botlar kapıya çok yakın doğmasın */ const hp = new THREE.Vector3(x, up + 1.62, z);
        if (visibleFrom(new THREE.Vector3(-4.5, 1.6, 0), hp, S.blockers) || visibleFrom(new THREE.Vector3(-3.6, 1.6, 0), hp, S.blockers)) continue;
        let ok = false; for (let px = -3.2; px <= 4.5; px += .3) if (visibleFrom(new THREE.Vector3(px, 1.6, 0), hp, S.blockers)) { ok = true; break; }
        if (!ok || S.bots.some(o => Math.hypot(o.x - x, o.z - z) < 2.5)) continue;
        if (up) add(box(1.4, up, 1.4, x, up / 2, z, MAT.crate));
        const b = makeBot(x, z, up); placeBot(b); addHits(b.parts); b.seen = null; S.bots.push(b); break;
      }
    }
    S.d.bots += S.bots.length;
    P.x = -4.5; P.vx = 0; S.r0 = S.t; S.roundEnd = false;
    cam.position.set(P.x, 1.6, 0); lookAt(V1.set(-1.15, 1.6, -5.4));
    S.hudTime = S.round + '/8';
  },
  update(S, dt) {
    if (S.roundEnd) return;
    const L = S.lvl; let vis = false;
    for (const b of S.bots) { if (!b.alive) continue; placeBot(b); const hp = headPos(b, V1);
      if (visible(hp)) { vis = true; if (b.seen == null) { b.seen = S.t; const pe = angTo(hp); S.d.pre.push(pe); b.pre = pe; ray.set(cam.position, aimDir(V2)); const h = ray.intersectObjects(S.blockers, false)[0]; if (h && h.distance < cam.position.distanceTo(hp)) { S.d.wall++; b.wall = true; } }
        if (S.t - b.seen > eKill(L) + .17) { hurt(b); rmTarget(b); S.d.dead++; S.d.pts.push(0); toast('Seni vurdu', '#ff6b6b'); } } }
    S.stat = P.x < -4 && S.t - S.r0 < 1.5 ? 'D ile kapının önünden geç · Shift: yürü' : (spd() > MOVE_OK ? 'hareketlisin: ateş için dur' : '');
    if ((P.x >= 4.4 && !vis) || S.t - S.r0 > 18) { S.roundEnd = true; for (const b of S.bots) if (b.alive && b.seen == null) S.d.bots--; later(() => this.newRound(S), 0.5); }
  },
  shot(S, r) {
    const b = r.h && r.h.t;
    if (!S.bots.some(x => x.alive && x.seen != null)) { S.d.empty++; }
    if (b && b.alive && b.parts) { if (damage(b, r.h.part)) { rmTarget(b); S.d.kills++; const kt = S.t - (b.seen ?? S.t); const p = Math.round(clamp(100 - Math.max(0, (b.pre || 0) - 1.5) * 6 - Math.max(0, kt - .3) * 90, 15, 100)); /* insan tepkisi (~0,3 sn) ve kafanın kendi genişliği cezasız */ S.d.pts.push(p); toast('Ön nişan ' + f1(b.pre || 0) + '° · +' + p, b.pre < 3 ? '#c8ff3a' : '#ffd23a'); } }
    S.score = Math.round(S.d.pts.reduce((a, c) => a + c, 0) / Math.max(1, S.d.pts.length));
  },
  result(S) {
    const d = S.d, pre = d.pre.length ? d.pre.reduce((a, b) => a + b, 0) / d.pre.length : 0, fb = [];
    fb.push(pre < 3 ? ['Botlar göründüğü anda nişangahın kafaya ortalama ' + f1(pre) + '° uzaktaydı. Bu çok iyi bir placement: flick\'e neredeyse hiç gerek kalmıyor.'] : pre < 6 ? ['Ortalama ön nişan hatan ' + f1(pre) + '°. Kenara daha yakın kal ve kafa hizasını mesafeye göre ayarla.', 1] : ['Ortalama ön nişan hatan ' + f1(pre) + '°. Her bota flick atmak zorunda kalıyorsun. Nişangahı yürürken kapının açılan kenarında, kafa hizasında tut.', 1]);
    if (d.wall) fb.push([d.wall + ' bot göründüğünde nişangahın duvarın üstündeydi. Duvara yakın ama üstünde olma.', 1]);
    if (d.empty > 2) fb.push(['Görünür bot yokken ' + d.empty + ' mermi attın. Boş odada sakin kal.', 1]);
    return { rows: [[S.score, 'ort. puan'], [d.kills + '/' + d.bots, 'kill'], [f1(pre) + '°', 'ön nişan hatası'], [d.dead, 'seni vuran']], fb };
  } },

{ id: 'panic', name: 'Panik Sprey Kırıcı', cat: 'placement', icon: '🔥', short: 'Silah otomatik. İlk isabetten önce boşa giden her mermi panik mermisi. Önce emin ol, sonra ateş et.', len: '15 bot', fire: 'auto', hi: true, unit: 'puan', baseSpread: FIRST, rounds: 15,
  goal: () => 70,
  init(S) { S.d = { pts: [], panic: 0, shots: 0, first: 0, dead: 0, kills: 0 }; S.n = 0; S.wait = .8; S.b = null; S.ri = 0; S.lastShot = -1; },
  update(S, dt) {
    const b = S.b;
    if (!b) { S.wait -= dt; if (S.wait <= 0) { if (S.n >= 15) return finish(); S.n++; const yd = rnd(-35, 35), dist = rnd(10, 20); const nb = makeBot(-Math.sin(yd * D2R) * dist, -Math.cos(yd * D2R) * dist); nb.born = S.t; nb.ox = nb.x; nb.v = (Math.random() < .5 ? -1 : 1) * rnd(.5, 1) * botSpeed(S.lvl) * .6; nb.miss = 0; nb.hit = false; addHits(nb.parts); S.b = nb; } S.hudTime = S.n + '/15'; return; }
    if (Math.abs(b.x - b.ox) > 1.6) b.v = -Math.sign(b.x - b.ox) * Math.abs(b.v); b.x += b.v * dt; placeBot(b);
    if (S.t - b.born > eKill(S.lvl) + .4) { hurt(b); rmTarget(b); S.b = null; S.wait = .8; S.d.dead++; S.d.pts.push(0); toast('Önce o vurdu', '#ff6b6b'); }
  },
  autoFire(S) {
    const b = S.b; const r = rifle(S); S.d.shots++;
    if (!b) return;
    if (r.h && r.h.t === b) { if (!b.hit) { b.hit = true; if (b.miss === 0) S.d.first++; } if (damage(b, r.h.part)) { rmTarget(b); S.b = null; S.wait = .7; S.d.kills++; const p = Math.max(10, 100 - b.miss * 20); S.d.pts.push(p); toast(b.miss ? b.miss + ' panik mermisi · +' + p : 'Temiz · +' + p, b.miss ? '#ffd23a' : '#c8ff3a'); } }
    else if (!b.hit) { b.miss++; S.d.panic++; }
    S.score = Math.round(S.d.pts.reduce((a, c) => a + c, 0) / Math.max(1, S.d.pts.length));
    S.stat = S.d.panic + ' panik mermisi';
  },
  result(S) {
    const d = S.d, disc = 1 - d.panic / Math.max(1, d.shots), fr = d.first / Math.max(1, d.kills + d.dead), fb = [];
    fb.push(d.panic > 8 ? ['İlk isabetten önce ' + d.panic + ' mermi boşa gitti. Rakibi görünce önce nişangahı getir ve emin ol. Sprey kontrolü ancak ilk mermi tuttuktan sonra işe yarar.', 1] : ['Toplam ' + d.panic + ' panik mermisi. Disiplinli ateş ediyorsun.']);
    fb.push(['İlk merminin isabet oranı %' + Math.round(fr * 100) + '. İlk mermiyi yiyen rakip yavaşlar ve avantaj sana geçer.', fr < .6]);
    if (d.dead > 3) fb.push([d.dead + ' kez önce o vurdu. Disiplin yavaşlık demek değil: tereddüt etme, emin olduğun an ateş et.', 1]);
    return { rows: [[S.score, 'ort. puan'], ['%' + Math.round(disc * 100), 'disiplin'], ['%' + Math.round(fr * 100), 'ilk mermi'], [d.panic, 'panik mermisi']], fb };
  } },

/* ---------------- HAREKET ---------------- */
{ id: 'counterstrafe', name: 'Dur-Vur (Counter-Strafe)', cat: 'hareket', icon: '👟', short: 'A/D ile koşarken nişanı kafaya getir, ters tuşla dur ve tek mermi at. Hareketliyken atılan mermi sapar.', len: '60 sn', dur: 60, fire: 'tap', hi: true, unit: 'puan', move: 'x', baseSpread: FIRST, bounds: [-5, 5, 0, 0],
  goal: L => (18 + 1.5 * L) * 100,
  init(S) { S.d = { kills: 0, mv: 0, shots: 0, hits: 0, sts: [], dead: 0 }; S.b = null; S.runT = 0; S.stopAt = null; S.lastMove = -9; },
  update(S, dt) {
    const s = spd(); if (s > 3) { S.runT += dt; S.lastMove = S.t; S.stopAt = null; } else { if (s < MOVE_OK && S.stopAt == null && S.t - S.lastMove < .7) S.stopAt = S.t; if (s < .5) S.runT = 0; }
    const b = S.b;
    if (!b) { S.stat = 'Koşmaya başla, bot öyle çıkar'; if (S.runT > .25 && Math.random() < dt * 4) { const nb = makeBot(rnd(-6, 6), -rnd(10, 18)); nb.born = S.t; nb.v = S.lvl >= 4 ? (Math.random() < .5 ? -1 : 1) * WALK * .5 : 0; nb.ox = nb.x; addHits(nb.parts); placeBot(nb); S.b = nb; } return; }
    if (Math.abs(b.x - b.ox) > 1.5) b.v = -b.v; b.x += b.v * dt; placeBot(b);
    if (S.t - b.born > eKill(S.lvl) + .6) { hurt(b); rmTarget(b); S.b = null; S.d.dead++; S.score -= 50; toast('Geç kaldın', '#ff6b6b'); }
  },
  shot(S, r) {
    S.d.shots++;
    if (r.moving) { S.d.mv++; S.score -= 25; toast('Hareketliyken ateş!', '#ff6b6b'); }
    const b = S.b;
    if (b && r.h && r.h.t === b) { S.d.hits++; if (damage(b, r.h.part)) { rmTarget(b); S.b = null; S.d.kills++; S.score += 100; if (!r.moving && S.stopAt != null) { const st = S.t - S.stopAt; S.d.sts.push(st); toast('Dur→ateş ' + Math.round(st * 1000) + ' ms', st < .15 ? '#c8ff3a' : '#ffd23a'); } } }
    S.stat = S.d.kills + ' kill · ' + S.d.mv + ' hareketli atış';
  },
  result(S) {
    const d = S.d, st = d.sts.length ? d.sts.reduce((a, b) => a + b, 0) / d.sts.length : 0, fb = [];
    fb.push(d.mv > 2 ? [d.mv + ' mermiyi hareket halindeyken attın. Valorant\'ta bu mermiler sapar. Ateş anında dur.', 1] : ['Hareketliyken neredeyse hiç ateş etmedin. Disiplin tamam.']);
    if (d.sts.length) fb.push(st < .16 ? ['Durduğun anla ateş ettiğin an arası ortalama ' + Math.round(st * 1000) + ' ms. Nişanı hareket ederken getirmişsin.'] : ['Durduktan sonra ateş etmen ortalama ' + Math.round(st * 1000) + ' ms sürdü. Durup sonra nişan arıyorsun. Nişangahı hareket ederken kafaya getir, durduğun an ateş et.', 1]);
    if (d.dead > 3) fb.push([d.dead + ' bot seni vurdu. Hareket ederken nişanı hazırla ki durduğun an iş bitmiş olsun.', 1]);
    return { rows: [[d.kills, 'kill'], [d.mv, 'hareketli atış'], [Math.round(st * 1000) + ' ms', 'dur→ateş'], ['%' + Math.round(d.hits / Math.max(1, d.shots) * 100), 'isabet']], fb };
  } },

{ id: 'tapmove', name: 'Hareketli Kafa Takibi', cat: 'hareket', icon: '👣', short: 'Uzun A/D adımları atarken nişangahı botun kafasında tut, durunca tek mermi. Isınmanın ilk adımı.', len: '45 sn', dur: 45, fire: 'tap', hi: true, unit: 'puan', move: 'x', baseSpread: FIRST, bounds: [-5, 5, 0, 0],
  goal: () => 55,
  init(S) { S.d = { mt: 0, mon: 0, ss: 0, sh: 0, mv: 0, short: 0, seg: 0 }; S.segStart = 0; S.segDir = 0; this.place(S); lookAt(headPos(S.b, V1)); },
  place(S) { if (S.b) rmTarget(S.b); const L = S.lvl; S.b = makeBot(rnd(-4, 4), -(9 + L * .7)); addHits(S.b.parts); placeBot(S.b); S.nextPlace = S.t + 10; },
  update(S, dt) {
    if (S.t > S.nextPlace) this.place(S);
    const s = spd(); placeBot(S.b);
    if (s > 2) { S.d.mt += dt; const h = aimHitPart(); const on = !!(h && h.t === S.b && h.part === 'head'); setHeadGlow(S.b, on); if (on) S.d.mon += dt; } else setHeadGlow(S.b, false);
    const dir = Math.sign(P.vx); if (dir !== 0 && dir !== S.segDir) { if (S.segDir !== 0) { const len = Math.abs(P.x - S.segStart); S.d.seg++; if (len < 1.5) S.d.short++; } S.segDir = dir; S.segStart = P.x; }
    S.score = Math.round((S.d.mon / Math.max(.01, S.d.mt)) * 70 + (S.d.ss / Math.max(1, S.d.sh)) * 30); S.stat = 'hareketteyken kafada %' + Math.round(S.d.mon / Math.max(.01, S.d.mt) * 100);
  },
  shot(S, r) { if (r.moving) { S.d.mv++; toast('Önce dur', '#ff6b6b'); return; } S.d.sh++; if (r.h && r.h.t === S.b && r.h.part === 'head') { S.d.ss++; snd('head'); hitMark(1); } },
  result(S) {
    const d = S.d, on = d.mon / Math.max(.01, d.mt), fb = [];
    fb.push(on > .5 ? ['Hareket ederken sürenin %' + Math.round(on * 100) + '\'inde kafadaydın. Hareket ve fare uyumu iyi.'] : ['Hareket ederken sürenin yalnızca %' + Math.round(on * 100) + '\'inde kafadaydın. Kolunu gevşet, bu bir takip çalışması: adım atarken farenle hedefin göreli hareketine uy.', 1]);
    if (d.short > d.seg * .4) fb.push(['Adımlarının ' + d.short + ' tanesi 1,5 m\'den kısaydı. Bu senaryoda uzun ve sakin adımlar istiyoruz.', 1]);
    if (d.mv) fb.push([d.mv + ' kez hareket ederken tıkladın. Durunca tek mermi.', 1]);
    return { rows: [['%' + Math.round(on * 100), 'harekette kafada'], [d.ss + '/' + d.sh, 'durunca kafa'], [d.short, 'kısa adım']], fb };
  } },

{ id: 'duel', name: 'Sıra Tabanlı Düello', cat: 'hareket', icon: '⚔️', short: 'Rakip ADAD yapar, durunca ateş eder. Onun ateşi sırasında yön değiştir (nişanı seni kaçırsın), mermisi bitip toparlanırken dur ve vur.', len: '60 sn', dur: 60, fire: 'tap', hi: true, unit: 'puan', move: 'x', baseSpread: FIRST, bounds: [-5, 5, 0, 0],
  goal: L => Math.round((8 + .6 * L) * 100),
  init(S) { S.d = { kills: 0, taken: 0, dodged: 0, mvShots: 0, recK: 0, firstK: 0, myMv: 0 }; S.px = []; this.spawn(S); lookAt(headPos(S.b, V1)); },
  spawn(S) { const b = makeBot(rnd(-4, 4), -(11 + .5 * S.lvl)); b.ph = 'move'; b.pt = rnd(.5, 1.2); b.dir = Math.random() < .5 ? -1 : 1; b.flip = rnd(.25, .6); b.v = 0; addHits(b.parts); S.b = b; },
  // rakibin nişanı: seni eRT kadar gecikmeyle görür, o anki hızınla nereye gideceğini tahmin eder
  aimX(S) { const L = S.lvl, lag = eRT(L), at = (t) => { let best = S.px[0]; for (const p of S.px) if (p[0] <= t) best = p; return best ? best[1] : P.x; }; const x1 = at(S.t - lag), x0 = at(S.t - lag - .1); return x1 + (x1 - x0) / .1 * lag; },
  update(S, dt) {
    S.px.push([S.t, P.x]); while (S.px.length && S.px[0][0] < S.t - 1) S.px.shift();
    const b = S.b; if (!b) return; b.pt -= dt; const L = S.lvl;
    if (b.ph === 'move') { b.flip -= dt; if (b.flip <= 0) { b.dir = -b.dir; b.flip = rnd(.22, .6); } if (Math.abs(b.x) > 5) b.dir = -Math.sign(b.x); b.v = botAccel(b.v, b.dir * botSpeed(L + 2), dt); if (b.pt <= 0) b.ph = 'stop'; }
    else if (b.ph === 'stop') { b.v = botAccel(b.v, 0, dt * 3); if (Math.abs(b.v) < MOVE_OK) { b.ph = 'aim'; b.pt = eRT(L) + .08; } }
    else b.v = botAccel(b.v, 0, dt * 3);
    if (b.ph === 'aim' && b.pt <= 0) { b.ph = 'fire'; b.shots = 0; b.hitMe = false; b.pt = 0; }
    if (b.ph === 'fire' && b.pt <= 0) {
      const err = Math.abs(P.x - this.aimX(S)), hit = err < .32; b.shots++; b.pt = FIRE_DT;
      const mz = V2.set(b.x + .3, 1.35, b.z + .3); snd('shot', 0, .9, mz.clone()); pop(mz, '#ffd27a', .07);
      if (hit && !b.hitMe) { b.hitMe = true; S.d.taken++; hurt(b); toast('Vuruldun: tahmin edilebilir hareket', '#ff6b6b'); }
      if (b.shots >= 3) { if (!b.hitMe) { S.d.dodged++; toast('Kaçırdı ✓ şimdi senin sıran', '#c8ff3a'); } b.ph = 'rec'; b.pt = .45; }
    }
    if (b.ph === 'rec' && b.pt <= 0) { b.ph = 'move'; b.pt = rnd(.5, 1.2); b.flip = rnd(.2, .5); b.dir = Math.random() < .55 ? -b.dir : b.dir; }
    b.x += b.v * dt; placeBot(b);
    if (Math.abs(b.v) > 3) { b.stepT = (b.stepT || 0) - dt; if (b.stepT <= 0) { b.stepT = .3; b.foot = -(b.foot || 1); snd('step', 0, 1, new THREE.Vector3(b.x + b.foot * .12, .05, b.z)); } }
    S.score = S.d.kills * 100 - S.d.taken * 50; S.stat = S.d.kills + ' kill · ' + S.d.taken + ' kez vuruldun';
  },
  shot(S, r) {
    const b = S.b; if (!b) return;
    if (r.moving) S.d.myMv++;
    if (b.ph === 'move') S.d.mvShots++;
    if (r.h && r.h.t === b && damage(b, r.h.part)) { if (b.ph === 'rec') S.d.recK++; if (b.ph === 'stop' || b.ph === 'aim') S.d.firstK++; rmTarget(b); S.b = null; S.d.kills++; later(() => this.spawn(S), .55); }
  },
  result(S) {
    const d = S.d, fb = [];
    fb.push(d.taken > d.dodged ? ['Rakibin ' + (d.taken + d.dodged) + ' ateşinin ' + d.taken + ' tanesini yedin. Rakip durunca ateş eder: o an ya ondan önce vur ya da yön değiştir. Aynı yöne sabit koşmak da tahmin edilebilir, onu da vurur.', 1] : ['Rakibin ' + (d.taken + d.dodged) + ' ateşinden ' + d.dodged + ' tanesini hareketle boşa çıkardın. Sıraya saygı tamam.']);
    fb.push(['Kill\'lerinin ' + d.recK + ' tanesi rakibin toparlanma anında, ' + d.firstK + ' tanesi o ateş etmeden önceydi. En güvenli pencere toparlanma anı.']);
    if (d.mvShots > 4) fb.push([d.mvShots + ' mermiyi rakip kayarken attın. Zor hedefe mermi harcayıp sırayı ona veriyorsun.', 1]);
    if (d.myMv > 2) fb.push([d.myMv + ' mermiyi sen hareket ederken attın. Valorant\'ta hızın %27,5\'in üstündeyken mermi sapar: ateş anında dur.', 1]);
    return { rows: [[d.kills, 'kill'], [d.taken, 'yediğin'], [d.dodged, 'kaçtığın'], [d.recK, 'sıranda kill']], fb };
  } },
{ id: 'longstrafe', name: 'Uzun Strafe (Uzak Mesafe)', cat: 'hareket', icon: '🔭', short: 'Uzak bot. Fareyle kovalama: nişangahı ters tarafa koy, yürü, kafadan geçerken dur ve vur.', len: '60 sn', dur: 60, fire: 'tap', hi: true, unit: 'puan', move: 'x', baseSpread: FIRST, bounds: [-7, 7, 0, 0],
  goal: L => 1200 + 50 * L,
  init(S) { S.d = { kills: 0, mv: 0, chase: [], shots: 0 }; this.spawn(S); },
  spawn(S) { const dist = 22 + S.lvl * .8; const s = Math.random() < .5 ? -1 : 1; const b = makeBot(clamp(P.x + s * rnd(1.5, 4), -8, 8), -dist); addHits(b.parts); placeBot(b); b.chase = 0; S.b = b; },
  update(S, dt) { const b = S.b; if (!b) return; placeBot(b); if (spd() > 2) b.chase += S.mouseDelta; S.stat = S.d.kills + ' kill'; },
  shot(S, r) {
    S.d.shots++; if (r.moving) { S.d.mv++; S.score -= 25; toast('Hareketliyken ateş!', '#ff6b6b'); }
    const b = S.b; if (b && r.h && r.h.t === b && damage(b, r.h.part)) { S.d.chase.push(b.chase); if (b.chase > 3) toast('Fareyle kovaladın (' + f1(b.chase) + '°)', '#ffd23a'); rmTarget(b); S.b = null; S.d.kills++; S.score += 100; later(() => this.spawn(S), 0.35); }
  },
  result(S) {
    const d = S.d, ch = d.chase.length ? d.chase.reduce((a, b) => a + b, 0) / d.chase.length : 0, fb = [];
    fb.push(ch > 3 ? ['Hareket ederken fareyle ortalama ' + f1(ch) + '° düzeltme yaptın. Uzak mesafede kafayı fareyle kovalama: nişangahı hizala, adımla kafaya getir.', 1] : ['Hareket ederken fareyi az kullandın (ort. ' + f1(ch) + '°). Uzun strafe mantığını oturtmuşsun.']);
    if (d.mv) fb.push([d.mv + ' mermiyi hareket ederken attın.', 1]);
    return { rows: [[d.kills, 'kill'], [f1(ch) + '°', 'harekette fare'], [d.mv, 'hareketli atış']], fb };
  } },

{ id: 'nomouse', name: 'Faresiz Hizalama', cat: 'hareket', icon: '🎮', short: 'Fare kilitli. Sadece A/D ile kayıp nişangahı kafaya hizala ve dur. Peek\'te nerede duracağını öğretir.', len: '60 sn', dur: 60, fire: 'tap', hi: true, unit: 'kill', move: 'x', noMouse: true, baseSpread: FIRST, bounds: [-10, 10, 0, 0],
  goal: L => 16 + L,
  init(S) { S.d = { kills: 0, over: 0, mv: 0 }; yaw = 0; pitch = 0; this.spawn(S); },
  spawn(S) { const s = Math.random() < .5 ? -1 : 1; const b = makeBot(clamp(P.x + s * rnd(1.5, 5), -9, 9), -(10 + S.lvl * .6)); b.v = S.lvl >= 5 ? rnd(-1, 1) * .3 * (S.lvl - 4) : 0; b.ox = b.x; addHits(b.parts); placeBot(b); b.side = Math.sign(P.x - b.x); S.b = b; },
  update(S, dt) { yaw = 0; pitch = 0; const b = S.b; if (!b) return; if (Math.abs(b.x - b.ox) > 1.2) b.v = -b.v; b.x += b.v * dt; placeBot(b); const sd = Math.sign(P.x - b.x); if (sd && b.side && sd !== b.side && Math.abs(P.x - b.x) > .14) { S.d.over++; b.side = sd; } else if (sd) b.side = b.side || sd; S.stat = S.d.over + ' kez geçtin'; },
  shot(S, r) { if (r.moving) { S.d.mv++; toast('Durunca at', '#ff6b6b'); } const b = S.b; if (b && r.h && r.h.t === b && r.h.part === 'head') { damage(b, 'head'); rmTarget(b); S.d.kills++; S.score = S.d.kills; S.b = null; later(() => this.spawn(S), 0.25); } else if (b && r.h && r.h.t === b) { snd('body'); hitMark(0); toast('Sadece kafa', '#ffd23a'); } },
  result(S) { const d = S.d, fb = []; fb.push(d.over > d.kills * .5 ? ['Hedefi ' + d.over + ' kez geçtin. Tuşu bıraktıktan sonra karakter biraz daha kayar: ters tuşla erken frenle.', 1] : ['Sadece ' + d.over + ' kez geçtin. Durma mesafeni iyi hissediyorsun.']); if (d.mv) fb.push([d.mv + ' mermiyi hareket ederken attın.', 1]); return { rows: [[d.kills, 'kill'], [d.over, 'hedefi geçme'], [d.mv, 'hareketli atış']], fb }; } },

{ id: 'botcount', name: 'Isınma Ölçer (30 Bot)', cat: 'refleks', icon: '🤖', short: 'Range\'deki gibi 30 bot sırayla çıkar, ADAD yapar ve kaybolur. Vandal: kafa tek, gövde dört mermi. Ortalamana ulaştıysan ısındın.', len: '30 bot', fire: 'tap', hi: true, unit: 'bot', move: 'x', baseSpread: FIRST, bounds: [-6, 6, 0, 0],
  goal: L => Math.round(18 + .8 * L),
  init(S) { S.d = { kills: 0, mv: 0, shots: 0 }; S.n = 0; S.wait = .7; S.b = null; },
  update(S, dt) {
    const b = S.b;
    if (!b) { S.wait -= dt; if (S.wait <= 0) { if (S.n >= 30) return finish(); S.n++; const yd = rnd(-38, 38), dist = rnd(8, 20); const nb = makeBot(-Math.sin(yd * D2R) * dist, -Math.cos(yd * D2R) * dist); nb.born = S.t; nb.dir = Math.random() < .5 ? -1 : 1; nb.v = 0; nb.tim = rnd(.2, .5); addHits(nb.parts); S.b = nb; } S.hudTime = S.n + '/30'; return; }
    b.tim -= dt; if (b.tim <= 0) { b.dir *= -1; b.tim = rnd(.25, .6); } b.v = botAccel(b.v, b.dir * botSpeed(S.lvl + 1), dt); b.x += b.v * dt; placeBot(b);
    if (S.t - b.born > 1.6 - .05 * S.lvl) { rmTarget(b); S.b = null; S.wait = .25; }
  },
  shot(S, r) { S.d.shots++; if (r.moving) S.d.mv++; const b = S.b; if (b && r.h && r.h.t === b && damage(b, r.h.part)) { rmTarget(b); S.b = null; S.wait = .25; S.d.kills++; S.score = S.d.kills; } S.stat = S.d.kills + ' kill'; },
  result(S) { const d = S.d, h = scd('botcount').hist.slice(-10), av = h.length ? h.reduce((a, b) => a + b.s, 0) / h.length : null, fb = []; if (av != null) fb.push(S.score >= av ? ['Son ortalaman ' + f1(av) + '. Bugün ' + S.score + ' yaptın: ısınmışsın, maça hazırsın.'] : ['Son ortalaman ' + f1(av) + ', bugün ' + S.score + '. Henüz ısınmamışsın: bir tur hareketli kafa takibi ya da flick daha yap.', 1]); else fb.push(['İlk ölçümün. Birkaç gün sonra kendi ortalamanı göreceksin.']); if (d.mv > 3) fb.push([d.mv + ' mermiyi hareket ederken attın.', 1]); return { rows: [[d.kills + '/30', 'bot'], ['%' + Math.round(d.kills / Math.max(1, d.shots) * 100), 'verim']], fb }; } },
/* ---------------- YENİ: OYUN MEKANİKLERİ ---------------- */
{ id: 'flash', name: 'Kör Dodge\'lama (Flaş Kaçırma)', cat: 'oyun', icon: '💡', short: 'Köşeden flaş fırlatılır. Sesini duyunca sırtını dön, patlayınca geri dön ve flaşla çıkan rakibi vur.', len: '10 tur', fire: 'tap', hi: true, unit: 'puan', baseSpread: FIRST, rounds: 10,
  goal: () => 65,
  init(S) { S.d = { pts: [], blind: [], back: [], kills: 0, dead: 0, early: 0 }; S.round = 0; this.newRound(S); },
  newRound(S) {
    clearEnv(); S.hits = []; S.blockers = []; S.round++; flashOv(0); if (S.round > 10) return finish();
    const L = S.lvl, s = Math.random() < .5 ? 1 : -1, D = rnd(9, 12), e = s * rnd(1.5, 3);
    const w = box(22, 5, .6, e + s * 11, 2.5, -D); w.userData = { part: 'wall' }; S.blockers.push(w); S.hits.push(w);
    box(40, 6, .6, 0, 3, -D - 7, MAT.dark);
    const b = makeBot(e + s * 1.6, -D - 1.3); placeBot(b); addHits(b.parts);
    const pop = Math.random() < .2 + .03 * L;
    S.R = { b, s, e, D, t: 0, throwAt: rnd(1.2, 2.6), T: pop ? .42 : .8, ph: 'wait', pop, fl: null, popT: null, seen: null, done: false, amt: 0, backT: null };
    S.hudTime = S.round + '/10'; lookAt(V1.set(e - s * 2.5, 1.6, -D));
  },
  update(S, dt) {
    const R = S.R; if (!R || R.done) return; R.t += dt; const b = R.b;
    if (S.blindT > 0) { S.blindT -= dt; flashOv(Math.min(1, S.blindT / .7) * R.amt); }
    if (R.ph === 'wait' && R.t >= R.throwAt) {
      R.ph = 'fly'; R.ft = 0; const m = new THREE.Mesh(GEO.ball, MAT.flash); m.scale.setScalar(.09); env.add(m); R.fl = m;
      R.p0 = new THREE.Vector3(R.e + R.s * .8, 1.9, -R.D - .9); R.p2 = new THREE.Vector3(R.e - R.s * rnd(1.5, 3.5), rnd(2.3, 3.3), -R.D + rnd(2, 4)); R.p1 = R.p0.clone().lerp(R.p2, .5); R.p1.y += 1.4;
      snd('fthrow', 0, 1.2, R.p0, true); R.aimAtThrow = aimY();
    }
    if (R.ph === 'fly') {
      R.ft += dt; const k = Math.min(1, R.ft / R.T), u = 1 - k; R.fl.position.set(0, 0, 0).addScaledVector(R.p0, u * u).addScaledVector(R.p1, 2 * u * k).addScaledVector(R.p2, k * k);
      if (k >= 1) {
        R.ph = 'pop'; R.popT = R.t; env.remove(R.fl); snd('fpop', 0, 1.4, R.p2); pop(R.p2, '#ffffff', .5);
        const a = angTo(R.p2); R.amt = a <= 60 ? 1 : a >= 100 ? 0 : 1 - (a - 60) / 40; R.ang = a; S.d.blind.push(R.amt);
        if (R.amt > 0) { S.blindT = 1.9 * R.amt; flashOv(R.amt); }
        toast(R.amt < .15 ? 'Dodge\'ladın ✓' : R.amt < .6 ? 'Yarım kör' : 'KÖR OLDUN', R.amt < .15 ? '#c8ff3a' : '#ff6b6b');
        R.peekAt = R.t + rnd(.15, .4);
      }
    }
    if (R.ph === 'pop') {
      if (R.backT == null) { const [ey] = ypOf(V2.set(R.e, 1.6, -R.D)); if (Math.abs(aimY() - ey) < 15) R.backT = R.t - R.popT; }
      if (R.t >= R.peekAt && b.alive) { const stopX = R.e - R.s * 1; if ((b.x - stopX) * R.s > 0) b.x -= R.s * RUN * dt; placeBot(b);
        if (R.seen == null && visible(headPos(b, V1))) R.seen = R.t;
        if (R.seen != null && R.t - R.seen > eKill(S.lvl) + .2) { hurt(b); this.end(S, 0, 'Seni vurdu'); S.d.dead++; } }
    }
  },
  end(S, p, msg) { const R = S.R; if (R.done) return; R.done = true; const dodge = Math.round((1 - R.amt) * 40); const tot = Math.min(100, p + dodge); S.d.pts.push(tot); if (R.backT != null) S.d.back.push(R.backT); if (msg) toast(msg + ' · +' + tot, p ? '#c8ff3a' : '#ff6b6b'); S.score = Math.round(S.d.pts.reduce((a, c) => a + c, 0) / S.d.pts.length); later(() => this.newRound(S), 1.1); },
  shot(S, r) {
    const R = S.R; if (!R || R.done) return;
    if (R.ph !== 'pop') S.d.early++;
    if (r.h && r.h.t === R.b && R.b.alive && damage(R.b, r.h.part)) { rmTarget(R.b); S.d.kills++; const kt = R.t - (R.seen ?? R.t); this.end(S, Math.round(clamp(65 - kt * 50, 25, 60)), 'İndirdin'); }
  },
  result(S) {
    const d = S.d, av = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0, fb = [];
    const dodged = d.blind.filter(x => x < .15).length, bk = av(d.back);
    fb.push(dodged >= d.blind.length * .7 ? ['Flaşların ' + dodged + '/' + d.blind.length + ' tanesini kaçırdın. Fırlatma sesine iyi tepki veriyorsun.'] : ['Flaşların sadece ' + dodged + '/' + d.blind.length + ' tanesini kaçırdın. Fırlatma sesini duyar duymaz flaşa en az 90° sırtını dön. Yarım dönüş yetmez.', 1]);
    if (d.back.length) fb.push(bk < .45 ? ['Flaş patladıktan sonra köşeye ortalama ' + Math.round(bk * 1000) + ' ms\'de geri döndün. Rakip tam bu anda flaşla çıkıyor; hızlısın.'] : ['Flaş patladıktan sonra köşeye geri dönmen ortalama ' + Math.round(bk * 1000) + ' ms sürdü. Rakip flaşın hemen ardından çıkar: patlama sesini duyduğun an geri dön.', 1]);
    if (d.dead > 2) fb.push([d.dead + ' kez flaştan sonra çıkan rakip seni vurdu. Geri dönerken nişangahı köşenin kafa hizasına getir, rakibi aramaya çalışma.', 1]);
    fb.push(['Sens\'ini flaş dodge\'lamak için yükseltme. Kanalın dediği gibi orta ve düşük sensle de dönebilirsin; yüksek sens sadece vurmanı zorlaştırır.']);
    flashOv(0);
    return { rows: [[S.score, 'ort. tur puanı'], [dodged + '/' + d.blind.length, 'kaçırılan flaş'], [Math.round(bk * 1000) + ' ms', 'geri dönüş'], [d.kills, 'kill']], fb };
  } },

{ id: 'peek', name: 'Gir-Çık ile Bilgi Al', cat: 'oyun', icon: '👀', short: 'Siperden kısa bir adımla çık, açıyı tutan rakibi gör ve o tepki vermeden geri gir. Gir-çık bilgi içindir, vurmak için değil.', len: '10 tur', fire: 'tap', hi: true, unit: 'puan', move: 'x', baseSpread: FIRST, bounds: [-2.6, 2.6, 0, 0], rounds: 10,
  goal: () => 65,
  init(S) { S.d = { pts: [], exp: [], hurt: 0, kills: 0, wide: 0 }; S.round = 0; this.newRound(S); },
  newRound(S) {
    clearEnv(); S.hits = []; S.blockers = []; S.round++; if (S.round > 10) return finish();
    const w = box(10, 4, .6, -5, 2, -3); w.userData = { part: 'wall' }; S.blockers.push(w); S.hits.push(w);
    box(36, 6, .6, 4, 3, -24, MAT.dark);
    const up = Math.random() < .25 ? 1.2 : 0, ex = rnd(2.5, 10), ez = -rnd(12, 20);
    if (up) box(1.6, up, 1.6, ex, up / 2, ez, MAT.crate);
    const b = makeBot(ex, ez, up); placeBot(b); addHits(b.parts);
    P.x = -1.8; P.vx = 0; cam.position.set(P.x, 1.6, 0); lookAt(V1.set(1.5, 1.6, -12)); S.R = { b, exp: 0, seen: false, hidT: 0, done: false, react: eRT(S.lvl) + .03, maxX: -9 };
    S.hudTime = S.round + '/10';
  },
  update(S, dt) {
    const R = S.R; if (!R || R.done) return; const b = R.b; placeBot(b); R.maxX = Math.max(R.maxX, P.x);
    if (b.alive && visible(headPos(b, V1))) { R.exp += dt; R.seen = true; R.hidT = 0; if (R.exp >= R.react) { hurt(b); S.d.hurt++; this.end(S, 0, 'Fazla kaldın, vuruldun'); } }
    else if (R.seen) { R.hidT += dt; if (R.hidT > .35) { S.d.exp.push(R.exp); const p = Math.round(clamp(110 - R.exp * 220, 40, 100)); this.end(S, p, 'Bilgi aldın · ' + Math.round(R.exp * 1000) + ' ms göründün'); } }
    S.stat = R.seen ? 'görüldün: ' + Math.round(R.exp * 1000) + ' ms' : 'D ile kısa çık, A ile geri gir';
  },
  end(S, p, msg) { const R = S.R; if (R.done) return; R.done = true; S.d.pts.push(p); toast(msg + ' · +' + p, p ? '#c8ff3a' : '#ff6b6b'); S.score = Math.round(S.d.pts.reduce((a, c) => a + c, 0) / S.d.pts.length); later(() => this.newRound(S), 0.9); },
  shot(S, r) { const R = S.R; if (!R || R.done) return; if (r.h && r.h.t === R.b && R.b.alive && damage(R.b, r.h.part)) { rmTarget(R.b); S.d.kills++; this.end(S, 80, 'İndirdin'); } },
  result(S) {
    const d = S.d, ex = d.exp.length ? d.exp.reduce((a, b) => a + b, 0) / d.exp.length : 0, fb = [];
    if (d.exp.length) fb.push(ex < .2 ? ['Bilgi aldığın turlarda ortalama ' + Math.round(ex * 1000) + ' ms göründün. Rakibin tepki süresinin altında kalıyorsun.'] : ['Ortalama ' + Math.round(ex * 1000) + ' ms göründün. Rakibin tepki süresi 200-300 ms civarında; görür görmez ters tuşla geri gir.', 1]);
    if (d.hurt > 2) fb.push([d.hurt + ' turda fazla kalıp vuruldun. Gir-çık bir hareket, açıda durmak değil. Rakibi gördüğün an geri dön.', 1]);
    fb.push(['Kanaldan: gir-çık bilgi içindir, rakibi vurmak için değil. Vurmak için çıkacaksan geri kaçma: peek attığın yöne devam et, çünkü rakip nişangahını genelde duracağın yerin biraz gerisine koyar. Bir de anlık görüldüysen aynı yerden tekrar çıkma, bir adım yer değiştir.']);
    return { rows: [[S.score, 'ort. tur puanı'], [Math.round(ex * 1000) + ' ms', 'ort. görünme'], [d.hurt, 'vuruldun'], [d.kills, 'kill']], fb };
  } },

{ id: 'spray', name: 'Sprey Kontrolü (Range Duvarı)', cat: 'oyun', icon: '🌧️', short: 'Valorant Range\'deki gibi duvara sprey at, mermi izleri kalır. Fareyi aşağı çekerek mermileri ilk merminin çevresinde, gövde genişliğinde tut. Ctrl/C ile eğil.', len: '45 sn', dur: 45, fire: 'auto', hi: true, unit: '%', baseSpread: FIRST, crouch: true, holes: true,
  goal: () => 55,
  init(S) {
    S.d = { n: 0, in: 0, bursts: 0, long: 0, cr: 0, first: 0 }; S.D = 7 + .8 * S.lvl; S.bi = 0;
    const w = box(30, 8, .5, 0, 4, -S.D - .25, this.WM || (this.WM = new THREE.MeshStandardMaterial({ color: '#7d8a99', roughness: .9 }))); w.userData = { part: 'wall' }; S.hits.push(w);
    const mk = new THREE.Mesh(new THREE.RingGeometry(.05, .075, 24), new THREE.MeshBasicMaterial({ color: '#c8ff3a' })); mk.position.set(0, 1.45, -S.D + .01); env.add(mk);
    lookAt(V1.set(0, 1.45, -S.D));
  },
  hole(S, p, first) { const H = this.H || (this.H = { g1: new THREE.CircleGeometry(.045, 12), g: new THREE.CircleGeometry(.035, 10), m1: new THREE.MeshBasicMaterial({ color: '#ffd23a' }), m: new THREE.MeshBasicMaterial({ color: '#0a0c10' }), rg: new THREE.RingGeometry(.24, .26, 40), rm: new THREE.MeshBasicMaterial({ color: '#c8ff3a', transparent: true, opacity: .8 }) }); const m = new THREE.Mesh(first ? H.g1 : H.g, first ? H.m1 : H.m); m.position.set(p.x, p.y, -S.D + .012); env.add(m); (S.marks = S.marks || []).push(m); },
  update(S, dt) {
    if (!S.mdown && S.bi > 0 && S.t - S.lastShot > .15) {
      S.d.bursts++; if (S.bi > 14) S.d.long++; S.bi = 0;
      if (S.c0 && this.H) { const ring = new THREE.Mesh(this.H.rg, this.H.rm); ring.position.set(S.c0.x, S.c0.y, -S.D + .015); env.add(ring); S.marks.push(ring); }
      const ms = S.marks || []; S.marks = []; later(() => { for (const m of ms) env.remove(m); }, 1.6);
    }
    S.stat = (S.crouch > .5 ? 'eğik · ' : '') + S.d.bursts + ' sprey';
  },
  autoFire(S) {
    const cr = S.crouch > .5, r = rifle(S); if (r.i === 0) S.c0 = null; S.bi = r.i + 1;
    if (!r.wall) return;
    if (r.i === 0) { S.c0 = r.wall.clone(); if (Math.hypot(r.wall.x, r.wall.y - 1.45) < .2) S.d.first++; }
    this.hole(S, r.wall, r.i === 0);
    if (r.i < 12 && S.c0) { S.d.n++; if (cr) S.d.cr++; if (Math.hypot(r.wall.x - S.c0.x, r.wall.y - S.c0.y) < .25) S.d.in++; }
    S.score = Math.round(S.d.in / Math.max(1, S.d.n) * 1000) / 10;
  },
  result(S) {
    const d = S.d, acc = d.in / Math.max(1, d.n), fb = [];
    fb.push(acc > .55 ? ['Spreylerinin ilk 12 mermisinin %' + Math.round(acc * 100) + '\'i ilk merminin çevresinde, gövde genişliğindeydi. Geri tepmeyi iyi dengeliyorsun.'] : ['Spreylerinin ilk 12 mermisinin sadece %' + Math.round(acc * 100) + '\'i gövde genişliğinde kaldı. 4. mermiden sonra Vandal hızla tırmanır: fareyi ateşle aynı anda, sabit bir hızla aşağı çek. 10. mermiden sonra sağa-sola savrulur, onu da yatayda düzelt.', 1]);
    fb.push(d.cr / Math.max(1, d.n) > .5 ? ['Spreylerin çoğunda eğildin: tepme yaklaşık %20 azalır. Yakın-orta mesafede ilk mermi tuttuktan sonra doğru kullanım.'] : ['Ctrl (veya C) ile eğilmeyi dene: tepme yaklaşık %20 azalır. Ama uzaktaki rakibe eğilip sprey atmak seni kolay hedef yapar.']);
    if (d.long > 2) fb.push([d.long + ' kez 14 mermiden uzun taradın. Sprey ilerledikçe isabet düşer: kısa sprey at, bırak, toparla. Kanaldan: sprey ancak ilk mermi tuttuysa mantıklı.', 1]);
    return { rows: [['%' + f1(S.score), 'ilk 12 mermi gövdede'], [d.bursts, 'sprey'], ['%' + Math.round(d.cr / Math.max(1, d.n) * 100), 'eğilerek'], [f1(S.D) + ' m', 'mesafe']], fb };
  } },
{ id: 'vertical', name: 'Dikey Hedefler (Düşen Rakip)', cat: 'takip', icon: '🪂', short: 'Rakipler yüksekten atlar ya da havaya sıçrar. Nişangahı aşağı-yukarı takip ettir, havadayken vur.', len: '60 sn', dur: 60, fire: 'tap', hi: true, unit: 'puan', baseSpread: FIRST,
  goal: L => 1800 + 150 * L,
  init(S) { S.d = { kills: 0, air: 0, hurt: 0, shots: 0, hits: 0 }; S.wait = .6; S.b = null; box(26, 5, 2, 0, 2.5, -15.2); lookAt(V1.set(0, 3, -13)); },
  update(S, dt) {
    const b = S.b, g = 12;
    if (!b) { S.wait -= dt; if (S.wait <= 0) { const drop = Math.random() < .55; const nb = drop ? makeBot(rnd(-9, 9), -13.9, 5) : makeBot(rnd(-8, 8), -rnd(8, 12), 0); nb.vy = drop ? rnd(0, 1.5) : rnd(7.5, 9); nb.vz = drop ? rnd(1.5, 3) : 0; nb.land = null; nb.air = true; addHits(nb.parts); placeBot(nb); S.b = nb; } return; }
    if (b.air) { b.vy -= g * dt; b.y += b.vy * dt; b.z += b.vz * dt; if (b.y <= 0 && b.vy < 0) { b.y = 0; b.air = false; b.land = S.t; } placeBot(b); }
    else if (S.t - b.land > eKill(S.lvl)) { hurt(b); S.d.hurt++; S.score -= 50; rmTarget(b); S.b = null; S.wait = .4; toast('Yere indi ve vurdu', '#ff6b6b'); }
    S.stat = S.d.kills + ' kill · ' + S.d.air + ' havada';
  },
  shot(S, r) { S.d.shots++; const b = S.b; if (b && r.h && r.h.t === b) { S.d.hits++; if (damage(b, r.h.part)) { const air = b.air; rmTarget(b); S.b = null; S.wait = .35; S.d.kills++; if (air) { S.d.air++; S.score += 150; toast('Havada +150', '#c8ff3a'); } else S.score += 100; } } },
  result(S) {
    const d = S.d, fb = [], ar = d.air / Math.max(1, d.kills);
    fb.push(ar > .6 ? ['Kill\'lerinin %' + Math.round(ar * 100) + '\'i rakip havadayken. Dikey takibin iyi.'] : ['Kill\'lerinin sadece %' + Math.round(ar * 100) + '\'i havada. Rakip yere inmeden vurmak için nişangahı düşüşle birlikte aşağı kaydır; yere inmesini bekleme.', 1]);
    if (d.hits / Math.max(1, d.shots) < .5) fb.push(['İsabetin %' + Math.round(d.hits / Math.max(1, d.shots) * 100) + '. Düşen hedefte nişangahı hedefin hızına uydur, sonra tıkla: önden flick atma.', 1]);
    if (d.hurt > 3) fb.push([d.hurt + ' rakip yere inip seni vurdu.', 1]);
    return { rows: [[d.kills, 'kill'], [d.air, 'havada'], ['%' + Math.round(d.hits / Math.max(1, d.shots) * 100), 'isabet'], [d.hurt, 'vuruldun']], fb };
  } }
];
const SCM = Object.fromEntries(SC.map(s => [s.id, s]));
// Akış sırası (kanalın önerisi: clicking → mikro → takip → switching, sonra placement ve hareket)
const ORDER = ['reaction', 'flick', 'pathing', 'doubletap', 'reflex', 'micro', 'track_smooth', 'track_reactive', 'track_accel', 'vertical', 'switching', 'hold', 'placement', 'panic', 'flash', 'peek', 'spray', 'counterstrafe', 'tapmove', 'duel', 'longstrafe', 'nomouse', 'botcount'];
SC.sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));


/* ================= RANK TAHMİNİ =================
   Seviye L, L. rank'ın rakiplerine karşılık gelir (Sv1 Demir … Sv9 Radyant). Bir senaryoda Sv L hedefini geçmek,
   o rank'ın rakiplerini yenebildiğin anlamına gelir: z = (L-1) + skor/hedef (0-10 arası sürekli ölçek).
   Tepki süresi ayrıca ölçeklenir: ~273 ms (ortalama insan) ≈ Altın 1, ~200 ms ≈ Radyant. Tahmindir, gerçek rank'ın yerine geçmez. */
const rtZ = ms => clamp((310 - ms) / 12, 0, 9.6);
function rankName(z) { if (z >= 8) return 'Radyant'; const i = clamp(Math.floor(z), 0, 7); return RANKS[i] + ' ' + (1 + Math.min(2, Math.floor((z - i) * 3))); }
// ρ: bir alt rank'taki oyuncunun aynı seviyede hedefin ne kadarını yaptığı (simülasyondan). skor/hedef oranı ρ…1 arası, rank'ın içindeki yeri verir.
function zOf(def, h) { if (def.noLvl) return rtZ(h.s); const g = def.goal(h.l), r = def.hi ? h.s / g : g / Math.max(1, h.s), rho = RHO[def.id] ?? .6; return clamp(h.l - 1 + clamp((r - rho) / (1 - rho), 0, 2), 0, 10); }
function scZ(id) { const def = SCM[id], h = (DB.sc[id] || {}).hist || []; if (!h.length) return null; let w = 0, sum = 0, k = 1; for (let i = h.length - 1; i >= 0 && i >= h.length - 6; i--) { sum += zOf(def, h[i]) * k; w += k; k *= .6; } return sum / w; }
const CATW = { flick: 1, mikro: 1, takip: 1, switch: .8, refleks: .6, placement: 1.4, hareket: 1.2, oyun: 1 };
function rankEst() {
  const cats = {}; let n = 0;
  for (const s of SC) { const z = scZ(s.id); if (z == null) continue; n += Math.min(3, DB.sc[s.id].hist.length); (cats[s.cat] = cats[s.cat] || []).push(z); }
  const cz = {}; let W = 0, Z = 0;
  for (const c in cats) { cz[c] = cats[c].reduce((a, b) => a + b, 0) / cats[c].length; W += CATW[c]; Z += CATW[c] * cz[c]; }
  const pr = DB.set.rank; if (pr >= 0) { const w0 = 4 / (1 + n / 6); W += w0; Z += w0 * (pr + .5); }
  const nc = Object.keys(cz).length;
  return { z: W ? Z / W : null, cz, n, nc, conf: n < 8 || nc < 4 ? 'düşük' : n < 25 || nc < 7 ? 'orta' : 'yüksek' };
}
function rankRecs(est) {
  const z = est.z ?? 0, next = Math.min(9, Math.floor(z) + 1), out = [];
  const cats = Object.keys(CATS).map(c => [c, est.cz[c]]).sort((a, b) => (a[1] ?? -1) - (b[1] ?? -1));
  for (const [c, cz] of cats) {
    if (out.length >= 3) break; if (cz != null && cz >= next) continue;
    const list = SC.filter(s => s.cat === c && !s.noLvl && s.id !== 'botcount').map(s => [s, scZ(s.id)]).sort((a, b) => (a[1] ?? -1) - (b[1] ?? -1));
    if (!list.length) continue; const [s, sz] = list[0], d = scd(s.id);
    out.push({ s, c, cz, sz, lvl: d.lvl, need: next, goal: s.goal(Math.min(10, next)) });
  }
  return { next, out };
}
function renderRank() {
  const est = rankEst(), el = $('#rankCard'); if (!el) return;
  if (est.z == null) { el.innerHTML = `<div class="rk0"><b>Henüz tahmin yok.</b> Günlük antrenmanı bir kez bitir ya da Ayarlar'dan rankını seç. İlk tahmin birkaç oyundan sonra çıkar, oynadıkça netleşir.</div>`; return; }
  const z = est.z, i = clamp(Math.floor(z), 0, 8), col = RCOL[i], sub = z >= 8 ? 1 : (z - i) * 3 % 1, rr = est.cz, R = rankRecs(est);
  const nextName = R.next >= 9 ? 'Radyant üstü' : RANKS[R.next];
  el.innerHTML = `<div class="rk-top" style="--rc:${col}"><div class="rk-badge">${esc(rankName(z))}</div><div class="rk-meta"><span class="tag">TAHMİNİ RANK · GÜVEN: ${est.conf.toLocaleUpperCase('tr-TR')} (${est.n} ölçüm, ${est.nc}/8 bölge)</span>
    <div class="bar"><i style="width:${Math.round((z >= 8 ? 1 : sub) * 100)}%;background:${col}"></i></div><small>${z >= 8 ? 'Zirvedesin. Şimdi tutarlılık.' : 'Bir sonraki kademeye %' + Math.round((1 - sub) * 100) + ' kaldı'}</small></div></div>
    <div class="rk-path"><h4>${esc(nextName)} için yol haritası</h4><p class="muted">Bir rank'a çıkmak, her bölgede o rank'ın rakiplerini yenebilmek demek. En çok puanı en zayıf bölgen getirir:</p>
    <ol>${R.out.map(o => `<li><b>${o.s.icon} ${esc(o.s.name)}</b> <span class="muted">· ${esc(CATS[o.c].n)}: ${o.cz == null ? 'henüz ölçülmedi' : esc(rankName(o.cz))}</span><br><span>Hedef: <b>Seviye ${o.need} (${esc(lvRank(o.need))} rakipler)</b> ${o.s.unit === '%' ? '%' + f1(o.goal) : o.goal + ' ' + esc(o.s.unit)}. Şu anki seviyen: ${o.lvl}. Oyun seni oraya adım adım çıkarır.</span> <button class="btn sm" data-start="${o.s.id}">Oyna ›</button></li>`).join('') || '<li>Tüm bölgelerin bu rank\'ın üstünde. Tutarlılık için günlük antrenmana devam.</li>'}</ol>
    <details><summary>Bu tahmin nasıl hesaplanıyor?</summary><p class="muted">Her seviye bir rank'ın rakiplerine göre ayarlı: rakibin tepki ve vurma süresi (Demir ~300/530 ms, Radyant ~200/310 ms), hareket hızı (düşük rank'lar yürür, yüksekler 5,4 m/s koşar ve ADAD yapar) ve aim senaryolarında o rank'taki modellenmiş oyuncunun skoru. Bir seviyenin hedefini geçtiğinde o rank'ın rakiplerini yenebiliyorsun demektir. Bölge tahmini son oyunlarının ağırlıklı ortalaması, genel tahmin de bölgelerin ağırlıklı ortalaması (placement ve hareket oyunda daha belirleyici olduğu için daha ağır). Gerçek rank takım oyunu, harita bilgisi ve iletişimle de belirlenir; bu sadece mekanik becerinin tahmini.</p></details></div>`;
}

/* ================= OTURUM ================= */
let DQ = null; // günlük kuyruk
let SENS = null; // sens testi
let lastT = 0;

function normOf(def, s, lvl) { const g = def.goal(lvl); const r = def.hi ? s / g : g / Math.max(1, s); return clamp(((def.noLvl ? 7 : lvl - 1) + Math.min(1.2, Math.max(0, r))) / 10.2 * 100, 0, 100); }

function startScenario(id, o = {}) {
  const def = SCM[id]; if (!def) return;
  if (matchMedia('(pointer:coarse)').matches && !matchMedia('(pointer:fine)').matches && !TEST) { alertBox('Bu antrenman fare ve klavye ister. Bilgisayardan açınca tüm senaryolar çalışır.'); return; }
  closeDetail(); flashOv(0);
  clearEnv(); for (const f of FXL) scene.remove(f.m); FXL.length = 0;
  const lvl = o.lvl || scd(id).lvl;
  S = { id, def, lvl, t: 0, dur: o.dur ?? def.dur, score: 0, stat: '', hits: [], blockers: [], mdown: false, aimSpd: 0, mouseDelta: 0, tm: [], kp: 0, ky: 0, ri: 0, lastShot: -9, crouch: 0, move: def.move, bounds: def.bounds, baseSpread: def.baseSpread || 0, quiet: def.quiet, mult: o.mult || 1, o };
  P.x = 0; P.z = 0; P.vx = P.vz = 0; yaw = 0; pitch = 0; cam.position.set(0, 1.6, 0);
  def.init.call(def, S);
  $('#game').classList.add('on'); resize(); sizeXH();
  $('#hName').textContent = def.name; $('#hLvl').textContent = def.noLvl ? CATS[def.cat].n : 'Seviye ' + lvl + ' (' + lvRank(lvl) + ') · ' + CATS[def.cat].n;
  $('#hScore').textContent = '0'; $('#hStat').textContent = ''; $('#cue').innerHTML = ''; $('#react').classList.remove('on');
  STATE = 'brief'; showBrief();
}
function showBrief() {
  const def = S.def, g = G[S.def.id] || {}, dq = DQ ? `<div class="ct">GÜNLÜK ANTRENMAN · ${DQ.i + 1}/${DQ.list.length}</div>` : SENS ? `<div class="ct">SENS TESTİ · ${SENS.i + 1}/3</div>` : `<div class="ct">${esc(UP(CATS[def.cat].n))}${def.noLvl ? '' : ' · SEVİYE ' + S.lvl}</div>`;
  const keysTxt = def.crouch ? 'Sol tık basılı: otomatik ateş · Ctrl veya C: eğil' : def.noMouse ? 'Fare kilitli · A / D: hareket · Sol tık: ateş' : def.move ? 'Fare: nişan · A / D: hareket · Sol tık: ateş' : def.fire === 'hold' ? 'Sol tıkı basılı tutarak takip et' : def.fire === 'auto' ? 'Sol tık basılı: otomatik ateş' : 'Sol tık: ateş';
  ov(`<div class="ovb">${dq}<h2>${def.icon} ${esc(def.name)}</h2><p>${esc(def.short)}</p>${def.id === 'hold' || def.id === 'duel' || def.id === 'flash' ? '<p class="pbn" style="margin-top:8px">🎧 Kulaklık tak: ayak sesleri 3D, botun gerçek konumundan geliyor. Önde, arkada, sağda, solda ve duvar arkasında farklı duyulur.</p>' : ''}
  <div class="fb">${(g.odak || []).slice(0, 3).map(x => `<div>${esc(x)}</div>`).join('')}</div>
  <div class="acts"><button class="btn pri" data-a="go">🎯 Tıkla ve başla</button>${SENS ? '' : '<button class="btn" data-a="guide">📖 Rehberi oku</button>'}<button class="btn ghost" data-a="quit">Çık</button></div>
  <div class="keys">${keysTxt} · ESC: duraklat · Hassasiyet: ${f2(DB.set.sens * S.mult)} @ ${DB.set.dpi} DPI</div></div>`);
}
function ov(html) { const o = $('#ov'); o.innerHTML = html; o.classList.add('on'); }
function ovOff() { $('#ov').classList.remove('on'); $('#ov').innerHTML = ''; }

function lock() {
  ac();
  if (TEST) { onLocked(); return; }
  try { const r = cvs.requestPointerLock(DB.set.raw ? { unadjustedMovement: true } : undefined); if (r && r.catch) r.catch(() => { try { const r2 = cvs.requestPointerLock(); if (r2 && r2.catch) r2.catch(() => toast('Bir saniye bekleyip tekrar tıkla', '#ffd23a')); } catch (e) { } }); } catch (e) { try { cvs.requestPointerLock() } catch (e2) { } }
}
function onLocked() {
  if (STATE === 'brief') { ovOff(); STATE = 'count'; let n = TEST ? 0 : 3; const step = () => { if (STATE !== 'count') return; if (n === 0) { ovOff(); STATE = 'run'; snd('go'); cueCycle(); return; } ov(`<div class="count">${n}</div>`); snd('beep'); n--; setTimeout(step, 650); }; step(); }
  else if (STATE === 'pause') { ovOff(); STATE = 'run'; }
}
function onUnlocked() { if (STATE === 'run' || STATE === 'count') { STATE = 'pause'; S.mdown = false; ov(`<div class="ovb"><div class="ct">DURAKLATILDI</div><h2>${esc(S.def.name)}</h2><div class="acts"><button class="btn pri" data-a="resume">Devam et</button><button class="btn" data-a="restart">Baştan başla</button><button class="btn ghost" data-a="quit">Çık</button></div></div>`); } }
document.addEventListener('pointerlockchange', () => { if (document.pointerLockElement === cvs) onLocked(); else onUnlocked(); });
let cueTO = 0, cueI = 0;
function cueCycle() { clearTimeout(cueTO); const c = (G[S.def.id] || {}).cue || []; if (!c.length) return; const e = $('#cue'); e.innerHTML = '<b>ODAK</b>' + esc(c[cueI++ % c.length]); e.style.opacity = 1; cueTO = setTimeout(() => { if (STATE === 'run' || STATE === 'pause') { e.style.opacity = 0; setTimeout(() => STATE === 'run' && cueCycle(), 1600); } }, 5200); }

function finish() {
  if (!S || STATE === 'done') return; STATE = 'done'; S.mdown = false;
  if (document.pointerLockElement) document.exitPointerLock();
  const def = S.def; const r = def.result.call(def, S); const score = S.score;
  $('#react').classList.remove('on'); $('#cue').style.opacity = 0; fxc.clearRect(0, 0, fx.width, fx.height);
  if (SENS) { SENS.res[SENS.i] = { m: S.mult, s: score }; SENS.i++; if (SENS.i < 3) return startScenario('track_accel', { lvl: 5, dur: TEST ? 1 : 25, mult: SENS.ms[SENS.i] }); return sensResult(); }
  const d = scd(def.id), lvl = S.lvl, prevBest = d.best[lvl], n = normOf(def, score, lvl), est0 = rankEst();
  const same = d.hist.filter(h => h.l === lvl).slice(-5).map(h => h.s), prevAvg = same.length >= 2 ? same.reduce((a, b) => a + b, 0) / same.length : null;
  const isPB = prevBest == null || (def.hi ? score > prevBest : score < prevBest);
  if (isPB) d.best[lvl] = score;
  d.hist.push({ d: dayStr(), s: score, l: lvl, n: Math.round(n) }); if (d.hist.length > 60) d.hist.shift();
  if (DB.today.d !== dayStr()) DB.today = { d: dayStr(), sec: 0 }; DB.today.sec += S.t;
  /* Uyarlanır zorluk (Challenge Point / %85 kuralı): hedefi rahat geçersen 2-3 basamak, geçersen 1 basamak yukarı;
     iki kez üst üste hedefin %70'inin altında kalırsan 1 basamak aşağı. Böylece hep öğrenmenin en hızlı olduğu bölgede kalırsın. */
  const g = def.goal(lvl), ratio = def.hi ? score / g : g / Math.max(1, score), pass = ratio >= 1; let up = 0, down = false;
  if (!def.noLvl && d.lvl === lvl) {
    if (pass) { d.lvl = Math.min(10, lvl + (ratio >= 1.5 ? 3 : ratio >= 1.2 ? 2 : 1)); up = d.lvl - lvl; d.low = 0; }
    else if (ratio < .7) { d.low = (d.low || 0) + 1; if (d.low >= 2 && lvl > 1) { d.lvl = lvl - 1; down = true; d.low = 0; } }
    else d.low = 0;
  }
  const est1 = rankEst(), dz = est0.z != null && est1.z != null ? est1.z - est0.z : null;
  const trend = prevAvg != null && prevAvg !== 0 ? (def.hi ? (score - prevAvg) / Math.abs(prevAvg) : (prevAvg - score) / prevAvg) : null;
  if (DB.today.sec > 1800) r.fb.push(['Bugün ' + Math.round(DB.today.sec / 60) + ' dakikadır çalışıyorsun. Araştırmalar kısa ve her güne yayılmış antrenmanın, tek seferde uzun antrenmandan daha kalıcı olduğunu gösteriyor. Yarın devam et.', 1]);
  dispatchEvent(new CustomEvent('il',{detail:{sen:1,sure:Math.round(S.t),gec:pass&&!def.noLvl?1:0,rekor:isPB&&prevBest!=null?1:0,_sv:d.lvl,_bit:1}}));
  if (DQ) { DQ.res.push({ id: def.id, s: score, unit: def.unit, n }); if (!DB.daily.done.includes(def.id)) DB.daily.done.push(def.id); }
  save();
  const goalTxt = def.noLvl ? 'Hedef: ' + g + ' ' + def.unit + ' altı' : 'Seviye ' + lvl + ' (' + lvRank(lvl) + ') hedefi: ' + (def.unit === '%' ? '%' + f1(g) : g + ' ' + def.unit);
  const next = DQ ? (DQ.i + 1 < DQ.list.length ? `<button class="btn pri" data-a="dnext">Sıradaki: ${esc(SCM[DQ.list[DQ.i + 1]].name)} ›</button>` : `<button class="btn pri" data-a="ddone">Günü tamamla ✓</button>`) : `<button class="btn pri" data-a="restart">Tekrar oyna</button>`;
  ov(`<div class="ovb"><div class="ct">${DQ ? 'GÜNLÜK ' + (DQ.i + 1) + '/' + DQ.list.length + ' · ' : ''}${esc(UP(def.name))}</div>
   <div class="big">${def.unit === '%' ? '%' + f1(score) : score}${def.unit !== '%' ? `<small style="font-size:20px;color:var(--mut)"> ${def.unit}</small>` : ''}</div>
   <div class="pbn">${up ? '⬆ Seviye ' + lvl + ' → ' + d.lvl + ' (' + lvRank(d.lvl) + ' rakipler)' + (up > 1 ? '. Hedefi rahat geçtin, ' + up + ' basamak atladın.' : '. Kolaylaştıkça zorlaştırıyoruz.') : down ? '↘ Seviye ' + lvl + ' → ' + d.lvl + '. İki kez hedefin çok altında kaldın: öğrenme, başarı oranı %70-85 civarındayken en hızlı. Temeli burada oturt.' : isPB && prevBest != null ? '★ Bu seviyedeki en iyi sonucun' : prevBest != null ? 'Bu seviyede en iyin: ' + prevBest : ''}</div>
   <p class="muted" style="margin-top:4px">${goalTxt}${pass ? ' ✓' : ''}${trend != null ? ' · son oyunlarına göre <b style="color:' + (trend >= 0 ? 'var(--ac)' : '#ffb547') + '">' + (trend >= 0 ? '+' : '') + Math.round(trend * 100) + '%</b>' : ''}</p>
   ${est1.z != null ? `<p class="muted">Tahmini rank: <b style="color:${RCOL[clamp(Math.floor(est1.z), 0, 8)]}">${rankName(est1.z)}</b>${dz != null && Math.abs(dz) >= .005 ? ' <span style="color:' + (dz > 0 ? 'var(--ac)' : '#ffb547') + '">(' + (dz > 0 ? '+' : '') + Math.round(dz * 100) + ' puan)</span>' : ''}</p>` : ''}
   <div class="rows">${r.rows.map(x => `<div><b>${esc(x[0])}</b><span>${esc(x[1])}</span></div>`).join('')}</div>
   <div class="fb">${r.fb.map(x => `<div class="${x[1] ? 'w' : ''}">${esc(x[0])}</div>`).join('')}</div>
   <div class="acts">${next}${DQ ? '<button class="btn" data-a="restart">Tekrar</button>' : ''}<button class="btn" data-a="guide">📖 Rehber</button><button class="btn ghost" data-a="quit">${DQ ? 'Günlüğü bırak' : 'Çık'}</button></div></div>`);
}
function exitGame() { flashOv(0); if (document.pointerLockElement) document.exitPointerLock(); STATE = 'off'; clearTimeout(cueTO); $('#game').classList.remove('on'); ovOff(); clearEnv(); S = null; DQ = null; SENS = null; renderAll(); }

$('#ov').addEventListener('click', e => {
  const a = e.target.closest('[data-a]'); if (!a) return; const k = a.dataset.a;
  if (k === 'go' || k === 'resume') lock();
  else if (k === 'restart') { const id = S.id, o = S.o; if (DQ) DQ.res = DQ.res.filter(x => x.id !== id); startScenario(id, o); }
  else if (k === 'quit') exitGame();
  else if (k === 'guide') { const id = S.id; exitGame(); openDetail(id); }
  else if (k === 'dnext') { DQ.i++; startScenario(DQ.list[DQ.i], { dur: DQ.durs[DQ.i] }); }
  else if (k === 'ddone') dailyDone();
  else if (k === 'share') shareDaily();
  else if (k === 'sapply') { DB.set.sens = +a.dataset.s; save(); toast('Yeni sens: ' + f2(DB.set.sens), '#c8ff3a'); exitGame(); }
});

/* Girdi */
document.addEventListener('mousemove', e => {
  if (STATE !== 'run' || !S || (!TEST && document.pointerLockElement !== cvs)) return;
  if (S.def.noMouse) return;
  const k = DB.set.sens * S.mult * 0.07 * D2R;
  yaw -= e.movementX * k; pitch = clamp(pitch - e.movementY * k, -89 * D2R, 89 * D2R);
  S.mouseDelta += Math.hypot(e.movementX, e.movementY) * k * R2D;
});
document.addEventListener('mousedown', e => {
  if (STATE !== 'run' || !S || e.button !== 0) return;
  S.mdown = true; const def = S.def;
  if (def.fire === 'tap') { if (S.cd > 0) return; S.cd = .09; const r = fire(); def.shot && def.shot.call(def, S, r); }
});
document.addEventListener('mouseup', e => { if (e.button === 0 && S) S.mdown = false; });
document.addEventListener('keydown', e => { if (STATE === 'run' || STATE === 'count') { keys[e.code] = true; if (['Space', 'KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyC', 'ControlLeft', 'ShiftLeft', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault(); } if (e.key === 'Escape') { if (STATE === 'brief' || STATE === 'done') exitGame(); else if ($('#detail').classList.contains('on')) closeDetail(); } });
document.addEventListener('keyup', e => { keys[e.code] = false; });
window.addEventListener('blur', () => { for (const k in keys) keys[k] = false; });

/* Döngü */
let prevY = 0, prevP = 0;
function frame(now) {
  requestAnimationFrame(frame);
  const ms = now - lastT, dt = Math.min(.05, ms / 1000 || 0); lastT = now;
  if (!$('#game').classList.contains('on')) return; if (TEL) { telBas(); tk(ms); }
  fxc.clearRect(0, 0, fx.width, fx.height);
  if (S && STATE === 'run') { tick(dt); if (S && STATE === 'run' && S.def.draw) S.def.draw.call(S.def, S, dt); }
  prevY = yaw; prevP = pitch;
  if (S) { camSync(); updListener(); if (STATE === 'run') { $('#hTime').textContent = S.hudTime || (S.dur ? fmtT(Math.max(0, S.dur - S.t)) : ''); const sc = S.def.unit === '%' ? '%' + f1(S.score) : S.score; $('#hScore').textContent = sc; $('#hStat').textContent = S.stat || ''; } }
  fxUpdate(dt);
  cizim();
}
function camSync() { cam.rotation.set(pitch + KP(), yaw + KY(), 0); cam.updateMatrixWorld(); }
function tick(dt) {
  S.t += dt; S.cd = (S.cd || 0) - dt;
  if (S.tm.length) { const due = S.tm.filter(x => x.t <= S.t); if (due.length) { S.tm = S.tm.filter(x => x.t > S.t); for (const x of due) { x.fn(); if (!S || STATE !== 'run') return; } } }
  const da = Math.hypot((yaw - prevY) * R2D, (pitch - prevP) * R2D); S.aimSpd = S.aimSpd * .5 + (da / Math.max(dt, .001)) * .5;
  if (S.move) moveUpdate(dt);
  S.crouch = S.def.crouch ? approach(S.crouch, keys.ControlLeft || keys.ControlRight || keys.KeyC ? 1 : 0, 7 * dt) : 0;
  cam.position.set(P.x, 1.6 - S.crouch * .42, P.z);
  if ((S.kp || S.ky) && S.t - S.lastShot > FIRE_DT * 1.4) { const k = Math.exp(-dt / .09); S.kp *= k; S.ky *= k; if (Math.abs(S.kp) < .01) S.kp = 0; if (Math.abs(S.ky) < .01) S.ky = 0; }
  camSync();
  S.def.update.call(S.def, S, dt);
  if (!S || STATE !== 'run') return;
  if (S.def.fire === 'auto' && S.mdown && (S.cd || 0) <= 0) { S.cd = FIRE_DT; S.def.autoFire.call(S.def, S); }
  S.mouseDelta = 0;
  if (S.dur && S.t >= S.dur) finish();
}
const fmtT = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
function resize() {
  const w = innerWidth, h = innerHeight; renderer.setPixelRatio(Math.min(TEL ? TELK[tk?.k || 0][1] : 2, window.devicePixelRatio || 1) * DB.set.q); renderer.setSize(w, h, false);
  cam.aspect = w / h; cam.fov = 2 * Math.atan(Math.tan(103 / 2 * D2R) / cam.aspect) * R2D; cam.updateProjectionMatrix();
  const d = window.devicePixelRatio || 1; fx.width = w * d; fx.height = h * d;
}
addEventListener('resize', () => { if ($('#game').classList.contains('on')) resize(); });
requestAnimationFrame(frame);

/* ================= GÜNLÜK ================= */
function dayIndex() { return Math.floor(new Date(dayStr() + 'T00:00:00').getTime() / 864e5); }
function catScores() {
  const out = {}; for (const c in CATS) out[c] = [];
  for (const s of SC) { const h = scd(s.id).hist; if (h.length) out[s.cat].push(h[h.length - 1].n); }
  const res = {}; for (const c in out) res[c] = out[c].length ? out[c].reduce((a, b) => a + b, 0) / out[c].length : null; return res;
}
function dailyPlan() {
  const di = dayIndex();
  const list = [['reaction'], ['tapmove', 40], ['flick', 50], ['micro', 50], [['track_smooth', 'track_reactive', 'track_accel', 'vertical'][di % 4], 50], ['switching', 50], [['hold', 'placement', 'panic'][di % 3]], [['counterstrafe', 'duel', 'longstrafe', 'nomouse', 'doubletap'][di % 5], 50], [['flash', 'peek', 'spray'][di % 3], 45]];
  const cs = rankEst().cz; let weak = null, wv = 99; for (const c in cs) if (cs[c] < wv) { wv = cs[c]; weak = c; }
  if (weak) { const cand = SC.filter(s => s.cat === weak && !list.some(l => l[0] === s.id) && s.id !== 'botcount' && s.id !== 'reaction'); if (cand.length) list.push([cand[di % cand.length].id, 45, 'weak']); }
  return list;
}
function startDaily() {
  if (DB.daily.date !== dayStr()) { DB.daily.date = dayStr(); DB.daily.done = []; save(); }
  const plan = dailyPlan(); DQ = { list: plan.map(p => p[0]), durs: plan.map(p => p[1]), i: 0, res: [] };
  const first = DQ.list.findIndex(id => !DB.daily.done.includes(id)); DQ.i = first < 0 ? 0 : first;
  startScenario(DQ.list[DQ.i], { dur: DQ.durs[DQ.i] });
}
function dailyDone() {
  const t = dayStr(); if (!DB.daily.days.includes(t)) DB.daily.days.push(t); DB.daily.days = DB.daily.days.slice(-120); save(); dispatchEvent(new CustomEvent('il',{detail:{plan:1}}));
  const st = streak();
  ov(`<div class="ovb"><div class="ct">GÜNLÜK ANTRENMAN TAMAM</div><h2>🔥 ${st} günlük seri</h2><p>Şimdi Valorant'ı aç ve sırayla 3 Deathmatch, 3 TDM gir. Aim trainer kası öğretir, oyun aktarır. Su içmeyi unutma.</p>
   <div class="rows">${DQ.res.map(r => `<div><b>${r.unit === '%' ? '%' + f1(r.s) : r.s}</b><span>${esc(SCM[r.id].name)}</span></div>`).join('')}</div>
   <div class="acts"><button class="btn pri" data-a="share">Paylaş</button><button class="btn ghost" data-a="quit">Kapat</button></div></div>`);
}
function streak() { const set = new Set(DB.daily.days); let n = 0; const d = new Date(); if (!set.has(dayStr(d))) d.setDate(d.getDate() - 1); while (set.has(dayStr(d))) { n++; d.setDate(d.getDate() - 1); } return n; }
function shareCard() {
  return new Promise(res => {
    const c = document.createElement('canvas'); c.width = 1080; c.height = 1350; const x = c.getContext('2d');
    x.fillStyle = '#0A0E13'; x.fillRect(0, 0, 1080, 1350);
    x.strokeStyle = 'rgba(255,255,255,.05)'; for (let i = 0; i < 1080; i += 54) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 1350); x.stroke(); } for (let i = 0; i < 1350; i += 54) { x.beginPath(); x.moveTo(0, i); x.lineTo(1080, i); x.stroke(); }
    x.fillStyle = '#C8FF3A'; x.font = '600 34px "Chakra Petch", sans-serif'; x.fillText('KAFA HİZASI · GÜNLÜK AIM', 80, 120);
    x.fillStyle = '#fff'; x.font = '700 110px "Chakra Petch", sans-serif'; x.fillText(streak() + ' gün', 80, 260);
    x.fillStyle = '#8B98A8'; x.font = '500 36px Rubik, sans-serif'; x.fillText('üst üste antrenman serisi', 80, 315);
    let y = 420; const rs = (DQ && DQ.res) || [];
    for (const r of rs.slice(0, 9)) { x.fillStyle = '#121821'; x.fillRect(80, y - 58, 920, 84); x.fillStyle = '#E8EEF4'; x.font = '500 34px Rubik, sans-serif'; x.fillText(SCM[r.id].name, 110, y - 4); x.fillStyle = '#C8FF3A'; x.font = '700 40px "Chakra Petch", sans-serif'; const v = r.unit === '%' ? '%' + f1(r.s) : r.s + ' ' + r.unit; x.textAlign = 'right'; x.fillText(v, 970, y - 2); x.textAlign = 'left'; y += 96; }
    x.fillStyle = '#8B98A8'; x.font = '500 30px Rubik, sans-serif'; x.fillText('tassamet47.github.io/kafa-hizasi', 80, 1290);
    c.toBlob(b => res(new File([b], 'kafa-hizasi.png', { type: 'image/png' })), 'image/png');
  });
}
function shareDaily() { if (window.HG1X) HG1X.share({ heading: 'Antrenmanını paylaş', title: 'Kafa Hizası', text: streak() + ' gündür her gün aim antrenmanı yapıyorum. Valorant sensinle birebir çalışan ücretsiz aim okulu:', url: 'https://tassamet47.github.io/kafa-hizasi/', image: shareCard }); }

/* ================= SENS TESTİ ================= */
function startSensTest() {
  const s = DB.set.sens, ms = [1, (s - .02) / s, (s + .02) / s].sort(() => Math.random() - .5);
  SENS = { ms, i: 0, res: [] }; startScenario('track_accel', { lvl: 5, dur: TEST ? 1 : 25, mult: ms[0] });
}
function sensResult() {
  const s = DB.set.sens, res = SENS.res.map(r => ({ sens: Math.round(s * r.m * 1000) / 1000, s: r.s })).sort((a, b) => a.sens - b.sens);
  const best = res.reduce((a, b) => b.s > a.s ? b : a); const mine = res.find(r => Math.abs(r.sens - s) < 1e-6);
  const close = best.s - mine.s < 2; const rec = close ? s : best.sens;
  ov(`<div class="ovb"><div class="ct">SENS TESTİ SONUCU</div><h2>${close ? 'Sensin yerinde' : 'Önerilen: ' + f2(rec)}</h2>
  <div class="cmp">${res.map(r => `<div class="${r === best ? 'best' : ''}"><b>%${f1(r.s)}</b><span class="muted">${f2(r.sens)}${Math.abs(r.sens - s) < 1e-6 ? ' (şu anki)' : ''}</span></div>`).join('')}</div>
  <div class="fb"><div>${close ? 'Üç hassasiyet arasında belirgin fark yok. Sensini değiştirmek için bir sebep yok. Değişikliği aiminde değil, alışkanlıklarında ara.' : 'En iyi takibi ' + f2(best.sens) + ' ile yaptın (' + f1(best.s - mine.s) + ' puan fark). Değiştirmeden önce testi birkaç gün daha tekrarla. Tek bir sonuçla karar verme.'}</div><div class="w">Hatırlatma: Maçta adam vuramadın diye sens değiştirme. Değişiklik ±0,02 gibi küçük adımlarla ve bir amaçla olsun.</div></div>
  <div class="acts">${close ? '' : `<button class="btn pri" data-a="sapply" data-s="${rec}">${f2(rec)} olarak kaydet</button>`}<button class="btn ghost" data-a="quit">Kapat</button></div></div>`);
  STATE = 'done';
}


/* ================= BİLİMSEL TEMEL ================= */
const SCIENCE = [
  { i: '🎯', h: 'Zorluk hep senin seviyende', p: 'Motor öğrenmede en hızlı ilerleme, görev ne çok kolay ne çok zorken olur (Challenge Point çerçevesi, Guadagnoli ve Lee 2004). Öğrenme algoritmaları üzerine yapılan bir çalışma, en verimli zorluğun yaklaşık %85 başarı olduğunu hesapladı. Bu oran insanlar için kesin değil, sadece yaklaşık bir yön veriyor.', u: 'Hedefi geçince seviye 1 basamak, rahat geçince 2-3 basamak artar. İki kez üst üste hedefin %70\'inin altında kalırsan 1 basamak düşer. Böylece her oyun seni zorlar ama ezmez.', src: [['Challenge point framework', 'https://en.wikipedia.org/wiki/Challenge_point_framework'], ['Wilson ve ark. 2019, The Eighty Five Percent Rule (Nature Communications)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6831579']] },
  { i: '📅', h: 'Kısa ve her gün', p: '63 çalışmayı birleştiren bir meta-analiz, aralıklı (dağıtılmış) pratiğin tek seferde yığılmış pratikten belirgin şekilde daha iyi performans getirdiğini buldu (etki büyüklüğü 0,46). Bazı yeni çalışmalar seri hareketlerde tersini de gösterdi, yani bu bir eğilim, mutlak kural değil.', u: 'Günlük antrenman ~10-12 dakika. Bir günde 30 dakikayı geçince sonuç ekranı yarına bırakmanı önerir. Seri sayacı her gün az çalışmayı ödüllendirir.', src: [['Donovan ve Radosevich 1999, aralıklı ve yığılmış pratik meta-analizi', 'https://www.gwern.net/docs/spaced-repetition/1999-donovan.pdf']] },
  { i: '🔀', h: 'Karışık sıra', p: 'Aynı hareketi bloklar halinde tekrar etmek o an daha iyi hissettirir. Farklı becerileri karışık sırayla çalışmak ise o an daha zor gelir ama kalıcılığı ve aktarımı artırır (bağlamsal girişim etkisi, Shea ve Morgan 1979).', u: 'Günlük plan flick, mikro, takip, switching, placement, hareket ve oyun mekaniğini tek seansta karıştırır. Takip, placement ve hareket bölümleri her gün değişir. Ayrıca en zayıf bölgenden bir senaryo eklenir.', src: [['Shea ve Morgan 1979, bağlamsal girişim etkisi (J. Exp. Psychol.)', '']] },
  { i: '🎮', h: 'Sadece oyunda karşına çıkan durumlar', p: 'Aim trainer\'ların ölçüm aracı olarak güvenilir olduğu gösterildi. Ama aim trainer çalışmasının maç performansını artırdığını kanıtlayan kontrollü bir deney henüz yok. Genel antrenmandan spora aktarım iddiaları da kanıtlanmış değil. Beceri, en çok çalıştığın duruma benzeyen durumlara aktarılır.', u: 'Bu yüzden havada top, parlayan hedef, yapay uyarı halkası yok. Hedefler yerde ya da kutu üstünde duran rakipler. Hızlar Valorant\'takiyle aynı: koşu 5,4 m/s, yürüme ~3,3 m/s, isabet eşiği hızın %27,5\'i. Silah Vandal: kafa tek, gövde 4 mermi, saniyede 9,75 mermi. Antrenmandan sonra 3 Deathmatch önerilir ki aktarım oyunda tamamlansın.', src: [['KovaaK\'s güvenilirlik pilot çalışması (2024)', 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10925653/'], ['Valorant Vandal ve hız değerleri (Fandom)', 'https://valorant.fandom.com/wiki/Vandal'], ['Vandal hasar ve atış hızı (Liquipedia)', 'https://liquipedia.net/valorant/Vandal'], ['Hareket isabet eşiği %27,5 (topluluk rehberi)', 'https://boostpirate.com/guides/valorant-movement-guide']] },
  { i: '🔕', h: 'Az ve özet geri bildirim', p: 'Hareket sırasında sürekli geri bildirim (örneğin hedef üstündeyken parlayan kafa) o anki performansı yükseltir ama sen ona bağımlı olursun ve geri bildirim yokken düşersin (rehberlik hipotezi, Salmoni, Schmidt ve Walter 1984).', u: 'Oyun içinde sadece Valorant\'ta da olan geri bildirim var: vuruş sesi, kafa sesi, ölüm. Analiz (geçme mi kısa kalma mı, geride mi önde mi) tur sonunda özet olarak gelir.', src: [['Salmoni, Schmidt ve Walter 1984, rehberlik hipotezi (Psychological Bulletin)', '']] },
  { i: '👁️', h: 'Dikkat hedefte, bileğinde değil', p: 'Dikkati vücut hareketine değil hareketin sonucuna vermek (dış odak) birçok sporda öğrenmeyi artırıyor (OPTIMAL teorisi, Wulf ve Lewthwaite 2016). Dürüst olmak gerekirse Aim Lab\'de yapılan bir deney bu etkiyi bulamadı.', u: 'Oyun içindeki "odak" ipuçları hep dışarıyı gösterir: nişangahı kenara koy, kafa hizasında tut, rakip durunca vur. Teknik açıklamalar (kol, bilek) rehberde, oyun öncesinde.', src: [['Wulf ve Lewthwaite 2016, OPTIMAL teorisi', 'https://pubmed.ncbi.nlm.nih.gov/26833314/'], ['Lamers ve O\'Connor 2023, Aim Lab\'de dikkat odağı (PLOS ONE)', 'https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0288937']] },
  { i: '📈', h: 'Gelişimini görmek', p: 'Başaracağına dair beklentinin artması ve seçim özgürlüğü, öğrenmeyi kendi başına iyileştiriyor (OPTIMAL teorisinin diğer iki ayağı).', u: 'Her oyundan sonra son oyunlarına göre değişimin (%), tahmini rank değişimin ve seviye ilerlemen gösterilir. Senaryoları ve seviyeyi istediğin gibi seçebilirsin. Günlük plan sadece bir öneri.', src: [['Wulf ve Lewthwaite 2021, OPTIMAL güncel değerlendirme', 'https://gwulf.faculty.unlv.edu/wp-content/uploads/2021/11/Wulf_Lewthwaite_OPTIMAL_Current_Directions_2021.pdf']] },
  { i: '😴', h: 'Uyku ve yorgunluk', p: 'Uykunun motor beceriyi kendi başına artırıp artırmadığı tartışmalı. Bir kısım çalışma uykunun sadece unutmayı engellediğini gösteriyor. Yorgunken yapılan tekrar ise hem performansı hem öğrenmeyi düşürür.', u: 'Günün ilk testi olan Tepki Süresi kendi ortalamanla karşılaştırılır. %8\'den yavaşsan hafif bir gün geçirmen önerilir. Gelişimini aynı günün içinde değil, günler arasında ölç.', src: [['Rickard ve ark. 2008, uyku ve motor öğrenme', 'https://mechanism.ucsd.edu/bill/teaching/f16/cogs200/2008%20-%20Rickard%20et%20al%20-%20sleep%20and%20motor%20learning.pdf']] },
  { i: '🏅', h: 'Rank tahmini nasıl yapılıyor?', p: 'Riot\'a göre ortalama bir insanın tepki süresi ~247 ms. Ortalama Valorant rankı Gümüş 3 ile Altın arasında. Tracker verilerinde kafa vuruş oranı Demir\'de ~%12, Radyant\'ta ~%31. Aim trainer skorunu rank\'a bağlayan resmi bir veri seti yok. Bu yüzden tahmin, seviyeleri rank\'ların rakip davranışına (tepki süresi, hız, hareket) göre ayarlayıp hangi rank\'ın rakiplerini yenebildiğine bakarak yapılıyor.', u: 'Seviye 1 = Demir rakipleri … Seviye 9 = Radyant rakipleri. Bir seviyenin hedefini geçtiğinde o rank\'ı yenebiliyorsun demektir. Tahmin her oyunla güncellenir ve ne kadar emin olduğunu da söyler.', src: [['Riot: Peeker\'s advantage ve tepki süresi', 'https://playvalorant.com/en-us/news/game-updates/04-on-peeker-s-advantage-ranked'], ['Tracker.gg: rank\'a göre kafa vuruş oranı', 'https://tracker.gg/valorant/articles/is-your-headshot-rate-actually-good-for-your-rank'], ['Ortalama Valorant rankı', 'https://earlygame.com/valorant/average-rank']] },
];

/* ================= ARAYÜZ ================= */
function alertBox(t) { const d = $('#detailBody'); d.innerHTML = `<button class="dx" data-x>×</button><h2 style="margin-bottom:10px">Fare gerekli</h2><p>${esc(t)}</p>`; $('#detail').classList.add('on'); }
function lastOf(id) { const h = scd(id).hist; return h.length ? h[h.length - 1] : null; }
function card(s) {
  const d = scd(s.id), l = lastOf(s.id), c = CATS[s.cat].c, best = d.best[d.lvl] ?? d.best[d.lvl - 1];
  return `<button class="card" style="--c:${c}" data-open="${s.id}"><span class="ct">${s.icon} ${esc(UP(CATS[s.cat].n))}</span><h3>${esc(s.name)}</h3><p>${esc(s.short)}</p>
  <span class="cm"><span>⏱ <b>${esc(s.len)}</b></span>${s.noLvl ? '' : `<span class="lv">Sv ${d.lvl} · ${lvRank(d.lvl)}</span>`}${l ? `<span>son <b>${s.unit === '%' ? '%' + f1(l.s) : l.s}</b></span>` : '<span>henüz oynanmadı</span>'}</span></button>`;
}
function renderHome() {
  const e = DB.set.dpi * DB.set.sens;
  $('#sensLine').innerHTML = `<span>DPI <b>${DB.set.dpi}</b></span><span>Sens <b>${f2(DB.set.sens)}</b></span><span>eDPI <b>${Math.round(e)}</b></span><span>cm/360 <b>${f1(cm360())}</b></span><button class="btn sm" data-go="set">Ayarla</button>`;
  if (DB.daily.date !== dayStr()) { DB.daily.date = dayStr(); DB.daily.done = []; save(); }
  const plan = dailyPlan(), done = DB.daily.done, all = plan.every(p => done.includes(p[0])), todayDone = DB.daily.days.includes(dayStr());
  const days = []; for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); days.push(DB.daily.days.includes(dayStr(d))); }
  const mins = Math.round(plan.reduce((a, p) => a + (p[1] || 60), 0) / 60 + 1.5);
  $('#dailyCard').innerHTML = `<span class="tag">BUGÜNÜN ANTRENMANI · ~${mins} DK</span><h3>🔥 ${streak()} günlük seri</h3><div class="streak">${days.map(x => `<i class="${x ? 'on' : ''}"></i>`).join('')}</div>
  <ol>${plan.map(p => `<li class="${done.includes(p[0]) ? 'done' : ''}">${esc(SCM[p[0]].name)}${p[2] ? '<em>zayıf yönün</em>' : ''}</li>`).join('')}</ol>
  <button class="btn pri wide" id="dStart">${todayDone ? '✓ Bugün tamamlandı · tekrar yap' : done.length && !all ? 'Kaldığın yerden devam et ›' : 'Günlük antrenmanı başlat ›'}</button>
  <p class="note">Sıra kanaldaki önerilen düzende: tepki ölçümü → hareketli ısınma → flick → mikro → takip → switching → placement → hareket. Takip, placement ve hareket bölümleri her gün değişir.</p>`;
  $('#dStart').onclick = startDaily;
  const cs = rankEst().cz; const vals = Object.values(cs); const mn = vals.length > 1 ? Math.min(...vals) : null;
  $('#profile').innerHTML = Object.entries(CATS).map(([k, c]) => `<div class="pb ${cs[k] != null && cs[k] === mn ? 'weak' : ''}"><b>${esc(c.n)}<span style="color:${cs[k] == null ? 'inherit' : RCOL[clamp(Math.floor(cs[k]), 0, 8)]}">${cs[k] == null ? '–' : esc(rankName(cs[k]))}</span></b><div class="bar"><i style="width:${(cs[k] || 0) * 10}%;background:${c.c}"></i></div><small>${cs[k] == null ? 'henüz ölçülmedi' : cs[k] === mn ? 'en zayıf bölgen: en çok buradan kazanırsın' : 'son oyunlarına göre'}</small></div>`).join('');
  renderRank();
  $('#homeCards').innerHTML = ['flick', 'micro', 'track_accel', 'switching', 'hold', 'placement', 'counterstrafe', 'duel'].map(id => card(SCM[id])).join('');
}
let chip = 'all';
function renderList() {
  $('#chips').innerHTML = [['all', 'Tümü']].concat(Object.entries(CATS).map(([k, c]) => [k, c.n])).map(([k, n]) => `<button data-chip="${k}" class="${chip === k ? 'on' : ''}">${esc(n)}</button>`).join('');
  $('#allCards').innerHTML = SC.filter(s => chip === 'all' || s.cat === chip).map(card).join('');
}
function renderRules() { $('#rules').innerHTML = RULES.map(r => `<div class="rule"><h3>${r.i} ${esc(r.h)}</h3><p>${esc(r.p)}</p><a href="https://www.youtube.com/watch?v=${r.yt}" target="_blank" rel="noopener">▶ ${esc(YT[r.yt] || 'Videoyu izle')}</a></div>`).join(''); }
function renderScience() { $('#science').innerHTML = SCIENCE.map(r => `<div class="rule"><h3>${r.i} ${esc(r.h)}</h3><p>${esc(r.p)}</p><p class="muted" style="margin-top:6px"><b>Sitede:</b> ${esc(r.u)}</p>${(r.src || []).map(x => x[1] ? `<a href="${x[1]}" target="_blank" rel="noopener">↗ ${esc(x[0])}</a>` : `<span class="muted">· ${esc(x[0])}</span>`).join('<br>')}</div>`).join(''); }
function renderAll() { renderHome(); renderList(); renderRules(); renderScience(); }

function openDetail(id) {
  const s = SCM[id], g = G[id] || {}, d = scd(id), c = CATS[s.cat].c;
  const hist = d.hist.slice(-20), mx = Math.max(1, ...hist.map(h => h.n));
  const li = a => (a || []).map(x => `<li>${esc(x)}</li>`).join('');
  $('#detailBody').innerHTML = `<button class="dx" data-x aria-label="Kapat">×</button>
  <div class="dh" style="--c:${c}"><div class="ic">${s.icon}</div><div><div class="ct">${esc(UP(CATS[s.cat].n))} · ${esc(UP(s.len))}</div><h2>${esc(s.name)}</h2></div></div>
  <div class="dstart">${s.noLvl ? '' : `<div class="lvsel">Seviye <button data-lv="-1">−</button><b id="lvv">${d.lvl}</b><button data-lv="1">+</button></div>`}<span class="sp muted">${s.noLvl ? '' : 'Seviye ' + d.lvl + ' = ' + lvRank(d.lvl) + ' rakipler. Hedef: ' + (s.unit === '%' ? '%' + f1(s.goal(d.lvl)) : s.goal(d.lvl) + ' ' + s.unit) + '. Hedefi geçince seviye artar, iki kez çok altında kalırsan bir düşer.'}</span><button class="btn pri" data-start="${id}">🎯 Başla</button></div>
  ${hist.length ? `<div class="gs"><h4>Son ${hist.length} deneme</h4><div class="spark">${hist.map((h, i) => `<i class="${i === hist.length - 1 ? 'l' : ''}" style="height:${Math.max(6, h.n / mx * 100)}%" title="${h.d} · ${h.s}"></i>`).join('')}</div></div>` : ''}
  <div class="gs"><h4>Ne işe yarar?</h4><p>${esc(g.ne || s.short)}</p></div>
  <div class="gs"><h4>Nasıl yapılır?</h4><ol>${li(g.nasil)}</ol></div>
  <div class="gs"><h4>Neye odaklanmalısın?</h4><ul>${li(g.odak)}</ul></div>
  <div class="gs bad"><h4>Sık yapılan hatalar</h4><ul>${li(g.hata)}</ul></div>
  <div class="gs tr"><h4>Oyunda / Polygon'da nasıl çalışırsın?</h4><p>${esc(g.oyun || '')}</p></div>
  <div class="gs"><h4>Kaynak videolar</h4><div class="yt">${(g.yt || []).map(v => `<a href="https://www.youtube.com/watch?v=${v}" target="_blank" rel="noopener">${esc(YT[v] || v)}</a>`).join('')}</div></div>`;
  $('#detail').classList.add('on'); $('#detail').scrollTop = 0; $('#detail').dataset.id = id;
}
function closeDetail() { $('#detail').classList.remove('on'); }
$('#detail').addEventListener('click', e => {
  if (e.target === $('#detail') || e.target.closest('[data-x]')) return closeDetail();
  const st = e.target.closest('[data-start]'); if (st) return startScenario(st.dataset.start);
  const lv = e.target.closest('[data-lv]'); if (lv) { const id = $('#detail').dataset.id, d = scd(id); d.lvl = clamp(d.lvl + +lv.dataset.lv, 1, 10); save(); openDetail(id); renderAll(); }
});
document.addEventListener('click', e => {
  const o = e.target.closest('[data-open]'); if (o) return openDetail(o.dataset.open);
  const g = e.target.closest('[data-go]'); if (g) return showView(g.dataset.go);
  const st = e.target.closest('[data-start]'); if (st && !e.target.closest('#detail')) return startScenario(st.dataset.start);
  const c = e.target.closest('[data-chip]'); if (c) { chip = c.dataset.chip; renderList(); }
});
function showView(v) { $$('.view').forEach(x => x.classList.toggle('on', x.id === 'v-' + v)); $$('#nav button').forEach(b => b.classList.toggle('on', b.dataset.v === v)); scrollTo({ top: 0, behavior: 'smooth' }); }
$('#nav').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (b) showView(b.dataset.v); });

/* Ayarlar */
function bindSettings() {
  const st = DB.set;
  $('#sDpi').value = st.dpi; $('#sSens').value = st.sens; $('#sRaw').checked = st.raw; $('#sRank').value = String(st.rank);
  $('#sRank').onchange = () => { st.rank = +$('#sRank').value; for (const sc of SC) { const d = scd(sc.id); if (!d.hist.length) d.lvl = st.rank >= 0 ? st.rank + 1 : 1; } save(); renderAll(); };
  $('#dpiQuick').innerHTML = [400, 800, 1200, 1600, 3200].map(v => `<button data-dpi="${v}">${v}</button>`).join('') + '<span style="flex:1"></span>' + ['-0.02', '+0.02'].map(v => `<button data-sd="${v}">sens ${v.replace('.', ',')}</button>`).join('');
  const upd = () => {
    const e = st.dpi * st.sens, cm = cm360();
    $('#oEdpi').textContent = Math.round(e); $('#oCm').textContent = f1(cm); $('#oIn').textContent = f1(cm / 2.54);
    const pos = v => clamp((v - 100) / (700 - 100) * 100, 0, 100);
    $('.gok').style.left = pos(200) + '%'; $('.gok').style.width = (pos(320) - pos(200)) + '%'; $('.gz').style.left = pos(320) + '%'; $('.gz').style.width = (pos(480) - pos(320)) + '%';
    $('#gNeedle').style.left = pos(e) + '%';
    $('#sensAdvice').innerHTML = e < 200 ? 'eDPI ' + Math.round(e) + ': önerilen aralığın altında. Çok düşük sens, büyük dönüşlerde kolunu yorar. Kanaldaki öneri 800 DPI\'da 0,25-0,6 arası.' : e <= 320 ? 'eDPI ' + Math.round(e) + ': kanalın en çok önerdiği aralıkta (800 DPI\'da 0,25-0,4). Bu sensle kol ve bilek kontrolü dengeli olur.' : e <= 480 ? 'eDPI ' + Math.round(e) + ': önerilen aralığın üst kısmında. Kanaldaki tavsiye 800 DPI\'da 0,4\'ün üstüne çıkmamak. Mikro düzeltmelerde titriyorsan düşürmeyi düşün.' : 'eDPI ' + Math.round(e) + ': önerilen aralığın üstünde. Yüksek sens küçük kas hareketlerini büyütür, tutarlılık zorlaşır. Arkana hızlı dönmek için değil, rakibi vurmak için ayarla.';
    $('#cDpi2').value = st.dpi; conv(); renderHome();
  };
  const conv = () => { const y = +$('#cGame').value, s = +$('#cSens').value, d = +$('#cDpi').value; const v = s * d * y / (0.07 * st.dpi); $('#cOut').textContent = isFinite(v) && v > 0 ? f2(Math.round(v * 1000) / 1000) : '–'; $('#cOut').dataset.v = v; };
  $('#sDpi').oninput = () => { const v = +$('#sDpi').value; if (v >= 100) { st.dpi = v; save(); upd(); } };
  $('#sSens').oninput = () => { const v = +$('#sSens').value; if (v > 0) { st.sens = v; save(); upd(); } };
  $('#sRaw').onchange = () => { st.raw = $('#sRaw').checked; save(); };
  $('#dpiQuick').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.dpi) { st.dpi = +b.dataset.dpi; } else { st.sens = Math.max(.01, Math.round((st.sens + +b.dataset.sd) * 1000) / 1000); } $('#sDpi').value = st.dpi; $('#sSens').value = st.sens; save(); upd(); };
  ['cGame', 'cSens', 'cDpi'].forEach(id => $('#' + id).oninput = conv);
  $('#cApply').onclick = () => { const v = +$('#cOut').dataset.v; if (v > 0) { st.sens = Math.round(v * 1000) / 1000; $('#sSens').value = st.sens; save(); upd(); } };
  $('#sensTest').onclick = startSensTest;
  // nişangah
  const xh = st.xh, pv = $('#xhPrev');
  $('#xC').value = xh.c; $('#xO').value = xh.o; $('#xL').value = xh.l; $('#xT').value = xh.t; $('#xG').value = xh.g; $('#xD').checked = !!xh.d;
  const xu = () => { xh.c = $('#xC').value; xh.o = +$('#xO').value; xh.l = +$('#xL').value; xh.t = +$('#xT').value; xh.g = +$('#xG').value; xh.d = $('#xD').checked ? 1 : 0; $('#xLv').textContent = xh.l; $('#xTv').textContent = xh.t; $('#xGv').textContent = xh.g; drawXH(pv); save(); };
  ['xC', 'xO', 'xL', 'xT', 'xG', 'xD'].forEach(id => $('#' + id).oninput = $('#' + id).onchange = xu); xu();
  // görünüm
  const seg = $('#enemySeg'); const segU = () => $$('#enemySeg button').forEach(b => b.classList.toggle('on', b.dataset.c === st.enemy)); segU();
  seg.onclick = e => { const b = e.target.closest('button'); if (!b) return; st.enemy = b.dataset.c; applyEnemyColor(); save(); segU(); };
  $('#vV').value = st.vol; $('#vVv').textContent = '%' + Math.round(st.vol * 100); $('#vV').oninput = () => { st.vol = +$('#vV').value; $('#vVv').textContent = '%' + Math.round(st.vol * 100); save(); snd('head'); };
  $('#sndTest').onclick = () => { const a = ac(); if (!a) return; updListener(new THREE.Vector3(0, 1.6, 0), new THREE.Quaternion());
    const dirs = [['Ön', 0], ['Sağ ön', 45], ['Sağ', 90], ['Sağ arka', 135], ['Arka', 180], ['Sol arka', 225], ['Sol', 270], ['Sol ön', 315]]; let i = 0;
    const nx = () => { if (i >= dirs.length) { $('#sndOut').textContent = 'Bitti. Yönleri doğru duyduysan hazırsın.'; return; } const [n, d] = dirs[i++]; $('#sndOut').textContent = '🔊 ' + n; const r = d * D2R; for (let k = 0; k < 4; k++) setTimeout(() => snd('step', 0, 1.2, new THREE.Vector3(Math.sin(r) * 6 + (k % 2 ? .12 : -.12), .05, -Math.cos(r) * 6)), k * 300); setTimeout(nx, 1700); }; nx(); };
  $('#gQ').value = String(st.q); $('#gQ').onchange = () => { st.q = +$('#gQ').value; save(); };
  $('#resetAll').onclick = () => { if (confirm('Tüm skorlar, seviyeler ve seri silinsin mi? Ayarların korunur.')) { DB.sc = {}; DB.daily = { date: '', done: [], days: [] }; save(); renderAll(); } };
  upd();
}

/* Mobil notu */
if (!(matchMedia('(pointer:coarse)').matches && !matchMedia('(pointer:fine)').matches)) $('#mobNote').style.display = 'none';

bindSettings(); renderAll();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => { });

/* test kancaları */
window.__kh = {
  DB, SC, start: startScenario, finish, daily: startDaily, sens: startSensTest, get S() { return S }, get STATE() { return STATE },
  aim(y, p) { yaw = y * D2R; pitch = p * D2R; }, get yaw() { return yaw * R2D }, get pitch() { return pitch * R2D }, get P() { return P },
  tick(dt) { if (S && STATE === 'run') { tick(dt); scene.updateMatrixWorld(); prevY = yaw; prevP = pitch; if (S) camSync(); } }, run() { if (STATE === 'brief') { ovOff(); STATE = 'run'; } }, down(v) { if (S) { if (v) document.dispatchEvent(new MouseEvent('mousedown', { button: 0 })); else S.mdown = false; } }, aimAt(v) { lookAt(v) }, headOf: b => headPos(b, new THREE.Vector3()), click() { document.dispatchEvent(new MouseEvent('mousedown', { button: 0 })); document.dispatchEvent(new MouseEvent('mouseup', { button: 0 })); }, go() { lock(); }, keys
};
