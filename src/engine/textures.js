import * as THREE from 'three';
import { synthesizeNormalAndRoughness } from './pbrGenerator.js';

const loader = new THREE.TextureLoader();

function loadPBR(url, repeatX = 1, repeatY = 1, normalStrength = 2.2, baseRough = 0.65, onMapsReady = null) {
  const tex = loader.load(url, (loaded) => {
    if (loaded.image && onMapsReady) {
      try {
        const { normalMap, roughnessMap } = synthesizeNormalAndRoughness(loaded.image, normalStrength, false, baseRough);
        normalMap.repeat.set(repeatX, repeatY);
        roughnessMap.repeat.set(repeatX, repeatY);
        normalMap.anisotropy = 8;
        roughnessMap.anisotropy = 8;
        onMapsReady(normalMap, roughnessMap);
      } catch (_) {}
    }
  });
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function makeCanvas(w = 512, h = 512) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function toTex(canvas, repeatX = 1, repeatY = 1, isSRGB = true) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  if (isSRGB) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

export function attachSynthesizedMaps(material, url, repeatX, repeatY, normalStrength = 2.2, baseRough = 0.65, keepExistingRoughness = false) {
  material.map = loadPBR(url, repeatX, repeatY, normalStrength, baseRough, (normalMap, roughnessMap) => {
    material.normalMap = normalMap;
    material.normalScale = new THREE.Vector2(0.85, 0.85);
    if (!keepExistingRoughness) {
      material.roughnessMap = roughnessMap;
    }
    material.needsUpdate = true;
  });
  return material;
}

export function createArchitecturalConcrete(repeatX = 2, repeatY = 2) {
  const mat = new THREE.MeshStandardMaterial({ roughness: 0.78, metalness: 0.06 });
  return attachSynthesizedMaps(mat, './textures/concrete.jpg', repeatX, repeatY, 2.4, 0.72);
}

export function createWalnutPanel(repeatX = 2, repeatY = 2) {
  const mat = new THREE.MeshStandardMaterial({ roughness: 0.48, metalness: 0.08 });
  return attachSynthesizedMaps(mat, './textures/walnut.jpg', repeatX, repeatY, 2.2, 0.44);
}

export function createWetAsphalt(repeatX = 3, repeatY = 9) {
  const rough = makeCanvas(512, 512);
  const rctx = rough.getContext('2d');
  rctx.fillStyle = '#9c9c9c';
  rctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 20; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const rx = 32 + Math.random() * 90;
    const ry = 24 + Math.random() * 75;
    const g = rctx.createRadialGradient(x, y, 4, x, y, Math.max(rx, ry));
    g.addColorStop(0, 'rgba(10,10,10,0.96)');
    g.addColorStop(0.65, 'rgba(32,32,32,0.75)');
    g.addColorStop(1, 'rgba(156,156,156,0)');
    rctx.fillStyle = g;
    rctx.beginPath();
    rctx.ellipse(x, y, rx, ry, Math.random() * Math.PI, 0, Math.PI * 2);
    rctx.fill();
  }
  const mat = new THREE.MeshPhysicalMaterial({
    roughnessMap: toTex(rough, repeatX, repeatY, false),
    roughness: 0.46,
    metalness: 0.3,
    clearcoat: 0.72,
    clearcoatRoughness: 0.12
  });
  return attachSynthesizedMaps(mat, './textures/asphalt.jpg', repeatX, repeatY, 3.0, 0.45, true);
}

export function createBookshopWood(repeatX = 3, repeatY = 4) {
  const mat = new THREE.MeshStandardMaterial({ roughness: 0.56, metalness: 0.05 });
  return attachSynthesizedMaps(mat, './textures/oakfloor.jpg', repeatX, repeatY, 2.5, 0.52);
}

export function createBookshelfTexture(repeatX = 2, repeatY = 1) {
  const mat = new THREE.MeshStandardMaterial({ roughness: 0.74, metalness: 0.04 });
  return attachSynthesizedMaps(mat, './textures/bookshelf.jpg', repeatX, repeatY, 3.2, 0.68);
}

export function createBrutalistFacade(repeatX = 3, repeatY = 2) {
  const mat = new THREE.MeshStandardMaterial({ color: new THREE.Color('#7a848c'), roughness: 0.78, metalness: 0.1 });
  return attachSynthesizedMaps(mat, './textures/facade.jpg', repeatX, repeatY, 2.8, 0.76);
}

export function createChalkboardTexture() {
  const c = makeCanvas(512, 640);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#3b2617';
  ctx.fillRect(0, 0, 512, 640);
  ctx.fillStyle = '#191d20';
  ctx.fillRect(28, 28, 456, 584);

  for (let i = 0; i < 40; i++) {
    ctx.fillStyle = 'rgba(220,225,220,0.025)';
    ctx.beginPath();
    ctx.arc(60 + Math.random() * 390, 60 + Math.random() * 520, 20 + Math.random() * 55, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = 'rgba(238, 234, 222, 0.9)';
  ctx.textAlign = 'center';
  ctx.font = 'bold 34px Georgia, serif';
  ctx.fillText('BAINBRIDGE BOOKS', 256, 108);

  ctx.strokeStyle = 'rgba(235, 232, 220, 0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(85, 132); ctx.lineTo(427, 132); ctx.stroke();

  ctx.font = 'italic 30px Georgia, serif';
  ctx.fillText('THE CAGE', 256, 220);
  ctx.fillText('HAS THE ANSWERS.', 256, 266);

  ctx.fillStyle = 'rgba(248, 214, 152, 0.94)';
  ctx.fillText('THE KEY', 256, 360);
  ctx.fillText('HAS THE QUESTIONS.', 256, 406);

  ctx.fillStyle = 'rgba(210, 215, 210, 0.58)';
  ctx.font = '18px monospace';
  ctx.fillText('ANALOG ARCHIVES · OPEN LATE', 256, 540);

  return toTex(c, 1, 1, true);
}

export function createKioskScreenTexture() {
  const c = makeCanvas(512, 768);
  const ctx = c.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 0, 768);
  grad.addColorStop(0, '#e0ecf2');
  grad.addColorStop(1, '#a5bac6');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 768);

  ctx.fillStyle = '#142029';
  ctx.font = '600 22px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('CONCORDANCE DIRECTORATE', 256, 72);

  ctx.font = '300 16px monospace';
  ctx.fillStyle = '#334854';
  ctx.fillText('CIVIC SYNC KIOSK // CRM-114', 256, 104);

  ctx.strokeStyle = 'rgba(21,32,40,0.25)';
  ctx.strokeRect(48, 148, 416, 320);

  ctx.fillStyle = '#152028';
  ctx.font = '600 30px system-ui, sans-serif';
  ctx.fillText('HARMONY IS CLARITY', 256, 240);

  ctx.font = '18px system-ui, sans-serif';
  ctx.fillStyle = '#253844';
  ctx.fillText('TONIGHT: DIGITAL DEBUTANTE GALA', 256, 310);
  ctx.fillText('"Optimize Your Personal Brand', 256, 352);
  ctx.fillText('of Rigorous Compliance"', 256, 382);

  ctx.fillStyle = '#152028';
  ctx.fillRect(96, 530, 320, 64);
  ctx.fillStyle = '#eaf2f6';
  ctx.font = '600 20px monospace';
  ctx.fillText('[E] LOG CIVIC MICRO-TASK', 256, 569);

  ctx.fillStyle = '#314450';
  ctx.font = '14px monospace';
  ctx.fillText('TOLERANCE BAND: 85.0% — 92.0%', 256, 680);

  return toTex(c, 1, 1, true);
}

export function createNightCityEnvMap(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color('#0c141d');

  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(20, 16, 12),
    new THREE.MeshBasicMaterial({ color: '#1b2b3b', side: THREE.BackSide })
  );
  envScene.add(sky);

  const amberStrip = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 2.5),
    new THREE.MeshBasicMaterial({ color: '#ffb866', side: THREE.DoubleSide })
  );
  amberStrip.position.set(0, 2, -10);
  envScene.add(amberStrip);

  const coolStrip = new THREE.Mesh(
    new THREE.PlaneGeometry(12, 4),
    new THREE.MeshBasicMaterial({ color: '#a8cbe0', side: THREE.DoubleSide })
  );
  coolStrip.position.set(-10, 6, 4);
  coolStrip.rotation.y = Math.PI / 2;
  envScene.add(coolStrip);

  const rt = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  return rt.texture;
}

// Warm weathered amber storefront fascia sign for Bainbridge Books
export function createBainbridgeSignTexture() {
  const c = makeCanvas(512, 128);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#17110c';
  ctx.fillRect(0, 0, 512, 128);
  ctx.strokeStyle = 'rgba(235,186,118,0.55)';
  ctx.lineWidth = 3;
  ctx.strokeRect(10, 10, 492, 108);
  ctx.fillStyle = '#f5cb8c';
  ctx.textAlign = 'center';
  ctx.font = '600 40px Georgia, serif';
  ctx.fillText('BAINBRIDGE BOOKS', 256, 72);
  ctx.fillStyle = 'rgba(220,196,158,0.75)';
  ctx.font = '14px monospace';
  ctx.fillText('EST. 2049 · RARE & ANALOG VOLUMES', 256, 102);
  return toTex(c, 1, 1, true);
}

// Warm Blade Runner neon-amber sign for closed Synth-Broth Noodle Counter
export function createNoodleSignTexture() {
  const c = makeCanvas(512, 128);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#141110';
  ctx.fillRect(0, 0, 512, 128);
  ctx.strokeStyle = 'rgba(255,168,78,0.6)';
  ctx.lineWidth = 2;
  ctx.strokeRect(8, 8, 496, 112);
  ctx.fillStyle = '#ffb55e';
  ctx.textAlign = 'center';
  ctx.font = 'bold 36px system-ui, sans-serif';
  ctx.fillText('SYNTH-BROTH · NOODLES', 256, 68);
  ctx.fillStyle = '#d9784a';
  ctx.font = '15px monospace';
  ctx.fillText('CLOSED · RE-OPENS 06:00 // DISTRICT 04', 256, 100);
  return toTex(c, 1, 1, true);
}

// Sleek Gattaca-style Digital Debutante Gala street poster
export function createDebutantePosterTexture() {
  const c = makeCanvas(384, 512);
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, '#d9e5ec');
  g.addColorStop(1, '#7c94a3');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 384, 512);

  // Minimalist Ascendant silhouette circle
  ctx.fillStyle = '#1e2c36';
  ctx.beginPath(); ctx.arc(192, 195, 76, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#eaf3f8';
  ctx.beginPath(); ctx.arc(192, 175, 24, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(192, 248, 46, Math.PI, 0); ctx.fill();

  ctx.fillStyle = '#122029';
  ctx.textAlign = 'center';
  ctx.font = '600 18px monospace';
  ctx.fillText('CHANNEL 01 TONIGHT', 192, 54);
  ctx.font = '700 28px system-ui, sans-serif';
  ctx.fillText('DIGITAL DEBUTANTE', 192, 330);
  ctx.font = '400 16px system-ui, sans-serif';
  ctx.fillText('96.4% SYNC · ZERO FRICTION', 192, 366);
  ctx.fillText('"JUICE YOUR BASELINE"', 192, 396);

  // Scratched graffiti in lower corner
  ctx.fillStyle = 'rgba(20,24,28,0.65)';
  ctx.font = 'italic 16px Georgia, serif';
  ctx.fillText('WHO WATCHES?', 285, 486);
  return toTex(c, 1, 1, true);
}

// Brushed steel apartment door number plate
export function createUnitPlateTexture(unitLabel) {
  const c = makeCanvas(128, 64);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#252b30';
  ctx.fillRect(0, 0, 128, 64);
  ctx.strokeStyle = '#9aa6b0';
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, 120, 56);
  ctx.fillStyle = '#e6eef5';
  ctx.textAlign = 'center';
  ctx.font = '600 32px monospace';
  ctx.fillText(unitLabel, 64, 44);
  return toTex(c, 1, 1, true);
}
