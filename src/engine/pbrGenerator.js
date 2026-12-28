import * as THREE from 'three';

// Synthesizes real Tangent-Space Normal Maps and Specular Roughness Maps
// from loaded 2D albedo textures using a Sobel gradient operator on an offscreen canvas.
// Gives every concrete form-tie, walnut plank groove, asphalt grain, and book spine true 3D micro-relief!

export function synthesizeNormalAndRoughness(image, strength = 2.4, invertRoughness = false, baseRough = 0.65) {
  const size = Math.min(512, image.width || 512);
  const srcCanvas = document.createElement('canvas');
  srcCanvas.width = size;
  srcCanvas.height = size;
  const sctx = srcCanvas.getContext('2d', { willReadFrequently: true });
  sctx.drawImage(image, 0, 0, size, size);
  const srcData = sctx.getImageData(0, 0, size, size).data;

  // Luminance heightfield
  const lum = new Float32Array(size * size);
  for (let i = 0, p = 0; i < srcData.length; i += 4, p++) {
    lum[p] = (srcData[i] * 0.299 + srcData[i + 1] * 0.587 + srcData[i + 2] * 0.114) / 255.0;
  }

  const normCanvas = document.createElement('canvas');
  normCanvas.width = size;
  normCanvas.height = size;
  const nctx = normCanvas.getContext('2d');
  const normImg = nctx.createImageData(size, size);
  const nd = normImg.data;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rctx = roughCanvas.getContext('2d');
  const roughImg = rctx.createImageData(size, size);
  const rd = roughImg.data;

  const sample = (x, y) => {
    const wx = (x + size) % size;
    const wy = (y + size) % size;
    return lum[wy * size + wx];
  };

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      // 3x3 Sobel kernel
      const tl = sample(x - 1, y - 1);
      const t  = sample(x,     y - 1);
      const tr = sample(x + 1, y - 1);
      const l  = sample(x - 1, y);
      const r  = sample(x + 1, y);
      const bl = sample(x - 1, y + 1);
      const b  = sample(x,     y + 1);
      const br = sample(x + 1, y + 1);

      const dX = (tr + 2.0 * r + br) - (tl + 2.0 * l + bl);
      const dY = (bl + 2.0 * b + br) - (tl + 2.0 * t + tr);

      let nx = -dX * strength;
      let ny = -dY * strength;
      let nz = 1.0;
      const len = Math.hypot(nx, ny, nz) || 1.0;
      nx /= len; ny /= len; nz /= len;

      const idx = (y * size + x) * 4;
      nd[idx]     = Math.round((nx * 0.5 + 0.5) * 255);
      nd[idx + 1] = Math.round((ny * 0.5 + 0.5) * 255);
      nd[idx + 2] = Math.round((nz * 0.5 + 0.5) * 255);
      nd[idx + 3] = 255;

      // Specular roughness variation derived from luminance micro-contrast
      const h = lum[y * size + x];
      const roughVal = invertRoughness
        ? Math.max(0.08, Math.min(0.95, baseRough - (h - 0.5) * 0.35))
        : Math.max(0.08, Math.min(0.95, baseRough + (0.5 - h) * 0.35));
      const rv = Math.round(roughVal * 255);
      rd[idx] = rd[idx + 1] = rd[idx + 2] = rv;
      rd[idx + 3] = 255;
    }
  }

  nctx.putImageData(normImg, 0, 0);
  rctx.putImageData(roughImg, 0, 0);

  const normalMap = new THREE.CanvasTexture(normCanvas);
  normalMap.wrapS = THREE.RepeatWrapping;
  normalMap.wrapT = THREE.RepeatWrapping;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;

  return { normalMap, roughnessMap };
}
