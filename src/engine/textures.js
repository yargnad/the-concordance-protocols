import * as THREE from 'three';

const loader = new THREE.TextureLoader();

function loadPBR(url, repeatX = 1, repeatY = 1) {
  const tex = loader.load(url);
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

export function createArchitecturalConcrete(repeatX = 2, repeatY = 2) {
  const map = loadPBR('./textures/concrete.jpg', repeatX, repeatY);
  return { map, bumpMap: map, bumpScale: 0.018, roughness: 0.72, metalness: 0.06 };
}

export function createWalnutPanel(repeatX = 2, repeatY = 2) {
  const map = loadPBR('./textures/walnut.jpg', repeatX, repeatY);
  return { map, bumpMap: map, bumpScale: 0.015, roughness: 0.42, metalness: 0.08 };
}

export function createWetAsphalt(repeatX = 3, repeatY = 9) {
  const map = loadPBR('./textures/asphalt.jpg', repeatX, repeatY);
  // Procedural specular puddle roughness mask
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
    g.addColorStop(0, 'rgba(12,12,12,0.96)');
    g.addColorStop(0.65, 'rgba(34,34,34,0.75)');
    g.addColorStop(1, 'rgba(156,156,156,0)');
    rctx.fillStyle = g;
    rctx.beginPath();
    rctx.ellipse(x, y, rx, ry, Math.random() * Math.PI, 0, Math.PI * 2);
    rctx.fill();
  }
  return {
    map,
    roughnessMap: toTex(rough, repeatX, repeatY, false),
    bumpMap: map,
    bumpScale: 0.025,
    roughness: 0.48,
    metalness: 0.28,
    clearcoat: 0.65,
    clearcoatRoughness: 0.14
  };
}

export function createBookshopWood(repeatX = 3, repeatY = 4) {
  const map = loadPBR('./textures/oakfloor.jpg', repeatX, repeatY);
  return { map, bumpMap: map, bumpScale: 0.02, roughness: 0.54, metalness: 0.05 };
}

export function createBookshelfTexture(repeatX = 2, repeatY = 1) {
  const map = loadPBR('./textures/bookshelf.jpg', repeatX, repeatY);
  return { map, bumpMap: map, bumpScale: 0.032, roughness: 0.72, metalness: 0.04 };
}

export function createBrutalistFacade(repeatX = 3, repeatY = 2) {
  const map = loadPBR('./textures/facade.jpg', repeatX, repeatY);
  return { map, bumpMap: map, bumpScale: 0.028, roughness: 0.78, metalness: 0.1 };
}

// Impossible analog chalkboard sign outside Bainbridge Books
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
  ctx.beginPath();
  ctx.moveTo(85, 132);
  ctx.lineTo(427, 132);
  ctx.stroke();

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

// Sterile Gattaca-style CD Sync-Kiosk / Digital Debutante screen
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

// Rain-streaked procedural night environment map for realistic wet/metal PBR reflections
export function createNightCityEnvMap(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color('#0c141d');

  // Subtle amber street reflection bands + cool sky dome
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
