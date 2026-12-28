import * as THREE from 'three';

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
  tex.anisotropy = 4;
  return tex;
}

// Smooth Tadao-Ando / Gattaca architectural concrete (subtle form-ties, slight dust, NO heavy water stains)
export function createArchitecturalConcrete(repeatX = 2, repeatY = 2) {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#484a49';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle tonal clouding
  for (let i = 0; i < 180; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const r = 20 + Math.random() * 75;
    const v = 64 + Math.floor(Math.random() * 22);
    const g = ctx.createRadialGradient(x, y, 2, x, y, r);
    g.addColorStop(0, `rgba(${v},${v + 1},${v},0.16)`);
    g.addColorStop(1, 'rgba(65,67,66,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // Fine grain
  const img = ctx.getImageData(0, 0, 512, 512);
  for (let i = 0; i < img.data.length; i += 4) {
    const n = (Math.random() - 0.5) * 14;
    img.data[i] = Math.max(0, Math.min(255, img.data[i] + n));
    img.data[i + 1] = Math.max(0, Math.min(255, img.data[i + 1] + n));
    img.data[i + 2] = Math.max(0, Math.min(255, img.data[i + 2] + n));
  }
  ctx.putImageData(img, 0, 0);

  // Architectural formwork panel seams + form-tie dots
  ctx.strokeStyle = 'rgba(22,24,24,0.45)';
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, 254, 254);
  ctx.strokeRect(257, 1, 254, 254);
  ctx.strokeRect(1, 257, 254, 254);
  ctx.strokeRect(257, 257, 254, 254);

  ctx.fillStyle = 'rgba(20,22,22,0.55)';
  const ties = [[42, 42], [212, 42], [42, 212], [212, 212], [298, 42], [468, 42], [298, 212], [468, 212], [42, 298], [212, 298], [42, 468], [212, 468], [298, 298], [468, 298], [298, 468], [468, 468]];
  for (const [tx, ty] of ties) {
    ctx.beginPath();
    ctx.arc(tx, ty, 3.2, 0, Math.PI * 2);
    ctx.fill();
  }

  const map = toTex(c, repeatX, repeatY, true);
  const bump = toTex(c, repeatX, repeatY, false);
  return { map, bumpMap: bump, bumpScale: 0.015, roughness: 0.78, metalness: 0.05 };
}

// Rich dark walnut architectural paneling
export function createWalnutPanel(repeatX = 2, repeatY = 2) {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#332015';
  ctx.fillRect(0, 0, 512, 512);

  for (let y = 0; y < 512; y += 2) {
    const wave = Math.sin(y * 0.045) * 10;
    const tone = 42 + Math.floor(Math.sin(y * 0.12 + wave * 0.1) * 12 + Math.random() * 6);
    ctx.fillStyle = `rgb(${tone + 14}, ${Math.floor(tone * 0.68)}, ${Math.floor(tone * 0.42)})`;
    ctx.fillRect(0, y, 512, 2);
  }
  // Vertical panel grooves
  ctx.fillStyle = 'rgba(12,7,4,0.65)';
  for (let x = 0; x < 512; x += 128) {
    ctx.fillRect(x, 0, 3, 512);
  }
  ctx.fillRect(0, 255, 512, 3);

  const map = toTex(c, repeatX, repeatY, true);
  const bump = toTex(c, repeatX, repeatY, false);
  return { map, bumpMap: bump, bumpScale: 0.012, roughness: 0.48, metalness: 0.06 };
}

// Wet rain-slicked asphalt with specular puddles
export function createWetAsphalt(repeatX = 6, repeatY = 14) {
  const diff = makeCanvas(512, 512);
  const dctx = diff.getContext('2d');
  dctx.fillStyle = '#181b1f';
  dctx.fillRect(0, 0, 512, 512);

  const rough = makeCanvas(512, 512);
  const rctx = rough.getContext('2d');
  rctx.fillStyle = '#a8a8a8';
  rctx.fillRect(0, 0, 512, 512);

  // Aggregate noise
  for (let i = 0; i < 6000; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const v = 18 + Math.floor(Math.random() * 24);
    dctx.fillStyle = `rgb(${v},${v + 2},${v + 4})`;
    dctx.fillRect(x, y, 2, 2);
  }

  // Dark mirror-smooth puddles in roughness map
  for (let i = 0; i < 18; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const rx = 28 + Math.random() * 85;
    const ry = 18 + Math.random() * 65;
    const g = rctx.createRadialGradient(x, y, 4, x, y, Math.max(rx, ry));
    g.addColorStop(0, 'rgba(18,18,18,0.95)');
    g.addColorStop(0.65, 'rgba(42,42,42,0.75)');
    g.addColorStop(1, 'rgba(168,168,168,0)');
    rctx.fillStyle = g;
    rctx.beginPath();
    rctx.ellipse(x, y, rx, ry, Math.random() * Math.PI, 0, Math.PI * 2);
    rctx.fill();

    dctx.fillStyle = 'rgba(10,12,15,0.28)';
    dctx.beginPath();
    dctx.ellipse(x, y, rx * 0.9, ry * 0.9, 0, 0, Math.PI * 2);
    dctx.fill();
  }

  // Faint road center dashes
  dctx.fillStyle = 'rgba(130,122,95,0.22)';
  dctx.fillRect(250, 30, 10, 140);
  dctx.fillRect(250, 280, 10, 140);

  return {
    map: toTex(diff, repeatX, repeatY, true),
    roughnessMap: toTex(rough, repeatX, repeatY, false),
    bumpMap: toTex(diff, repeatX, repeatY, false),
    bumpScale: 0.02,
    roughness: 0.72,
    metalness: 0.18
  };
}

// Aged oak floorboards for Bainbridge Books
export function createBookshopWood(repeatX = 3, repeatY = 4) {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#3b2718';
  ctx.fillRect(0, 0, 512, 512);
  const plankW = 64;
  for (let i = 0; i < 8; i++) {
    const shade = 48 + Math.floor(Math.random() * 22);
    ctx.fillStyle = `rgb(${shade + 16}, ${Math.floor(shade * 0.72)}, ${Math.floor(shade * 0.44)})`;
    ctx.fillRect(i * plankW + 1, 0, plankW - 2, 512);
    ctx.fillStyle = 'rgba(15,9,5,0.5)';
    ctx.fillRect(i * plankW, 0, 2, 512);
    const joint = Math.floor(Math.random() * 440) + 30;
    ctx.fillRect(i * plankW, joint, plankW, 2);
  }
  const map = toTex(c, repeatX, repeatY, true);
  return { map, bumpMap: toTex(c, repeatX, repeatY, false), bumpScale: 0.018, roughness: 0.62, metalness: 0.04 };
}

// Procedural packed vintage book spines texture for Bainbridge Books shelves
export function createBookshelfTexture() {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#140d08';
  ctx.fillRect(0, 0, 512, 512);

  const palette = ['#4e2c21', '#2c3832', '#3d3326', '#5c4128', '#29303c', '#4b2323', '#61533b', '#2b241d', '#6e4c2e'];
  const shelfRows = 4;
  const rowH = 128;

  for (let r = 0; r < shelfRows; r++) {
    const baseY = r * rowH;
    // Wooden shelf plank
    ctx.fillStyle = '#2d1c11';
    ctx.fillRect(0, baseY + rowH - 12, 512, 12);
    ctx.fillStyle = 'rgba(255,210,150,0.08)';
    ctx.fillRect(0, baseY + rowH - 12, 512, 2);

    let x = 6;
    while (x < 498) {
      const bw = 12 + Math.floor(Math.random() * 18);
      const bh = 74 + Math.floor(Math.random() * 34);
      const col = palette[Math.floor(Math.random() * palette.length)];
      ctx.fillStyle = col;
      ctx.fillRect(x, baseY + rowH - 12 - bh, bw - 1, bh);

      // Subtle worn gold/cream spine band
      ctx.fillStyle = 'rgba(225,205,165,0.28)';
      ctx.fillRect(x + 2, baseY + rowH - 12 - bh + 12, bw - 5, 3);
      ctx.fillRect(x + 2, baseY + rowH - 28, bw - 5, 2);

      // Spine highlight
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fillRect(x + 1, baseY + rowH - 12 - bh, 2, bh);
      x += bw + (Math.random() < 0.08 ? 8 : 1);
    }
  }
  const map = toTex(c, 1, 1, true);
  return { map, bumpMap: toTex(c, 1, 1, false), bumpScale: 0.03, roughness: 0.75, metalness: 0.02 };
}

// Impossible analog chalkboard sign outside Bainbridge Books
export function createChalkboardTexture() {
  const c = makeCanvas(512, 640);
  const ctx = c.getContext('2d');
  // Wooden frame
  ctx.fillStyle = '#3b2617';
  ctx.fillRect(0, 0, 512, 640);
  // Slate board
  ctx.fillStyle = '#1b1f22';
  ctx.fillRect(28, 28, 456, 584);

  // Dusty chalk smudges
  for (let i = 0; i < 40; i++) {
    ctx.fillStyle = 'rgba(220,225,220,0.025)';
    ctx.beginPath();
    ctx.arc(60 + Math.random() * 390, 60 + Math.random() * 520, 20 + Math.random() * 55, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = 'rgba(235, 232, 220, 0.88)';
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

  ctx.fillStyle = 'rgba(245, 212, 152, 0.92)';
  ctx.fillText('THE KEY', 256, 360);
  ctx.fillText('HAS THE QUESTIONS.', 256, 406);

  ctx.fillStyle = 'rgba(210, 215, 210, 0.55)';
  ctx.font = '18px monospace';
  ctx.fillText('ANALOG ARCHIVES · OPEN LATE', 256, 540);

  return toTex(c, 1, 1, true);
}

// Sterile Gattaca-style CD Sync-Kiosk / Digital Debutante screen
export function createKioskScreenTexture() {
  const c = makeCanvas(512, 768);
  const ctx = c.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 0, 768);
  grad.addColorStop(0, '#dbe6ec');
  grad.addColorStop(1, '#9fb3be');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 768);

  ctx.fillStyle = '#152028';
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

// Distant facade windows texture for rainy brutalist skyline
export function createSkylineWindowTexture() {
  const c = makeCanvas(256, 512);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#13181e';
  ctx.fillRect(0, 0, 256, 512);

  for (let y = 16; y < 496; y += 26) {
    for (let x = 14; x < 240; x += 28) {
      const lit = Math.random();
      if (lit < 0.22) {
        ctx.fillStyle = lit < 0.08 ? 'rgba(235,182,112,0.55)' : 'rgba(165,192,212,0.38)';
      } else {
        ctx.fillStyle = 'rgba(24,31,39,0.9)';
      }
      ctx.fillRect(x, y, 16, 14);
    }
  }
  return toTex(c, 1, 1, true);
}
