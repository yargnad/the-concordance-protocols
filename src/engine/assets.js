import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const loader = new GLTFLoader();
const cache = new Map();

function loadGLTF(url) {
  if (cache.has(url)) return cache.get(url);
  const p = new Promise((resolve, reject) => {
    loader.load(url, resolve, undefined, reject);
  });
  cache.set(url, p);
  return p;
}

function normalizeToHeight(root, targetHeight, yawOffset = 0, castShadow = false) {
  const wrapper = new THREE.Group();
  root.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(root);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);

  const scale = size.y > 0.0001 ? targetHeight / size.y : 1.0;
  root.scale.multiplyScalar(scale);
  root.position.set(
    -center.x * scale,
    -box.min.y * scale,
    -center.z * scale
  );
  root.rotation.y += yawOffset;

  root.traverse((obj) => {
    if (obj.isMesh) {
      obj.castShadow = castShadow;
      obj.receiveShadow = true;
      if (obj.material) {
        obj.material.envMapIntensity = 0.65;
      }
    }
  });

  wrapper.add(root);
  return wrapper;
}

/**
 * Loads only grounded, noir-appropriate photoscanned CC0 Poly Haven props
 * (characters use our bespoke photoreal-textured noir sculpted characters in world.js
 * — no cartoon/Gumby placeholder rigs, no ornate white sofas, no empty walk-through shelves).
 */
export async function upgradeWorldWithGLTF(world, scene) {
  const propSpecs = [
    // Jonas's Apartment (grounded dark noir furniture)
    { url: './models/props/ArmChair_01/ArmChair_01_1k.gltf', height: 0.96, pos: [2.35, 0, -2.3], rotY: -0.55, hideKey: 'aptChair' },
    { url: './models/props/CoffeeTable_01/CoffeeTable_01_1k.gltf', height: 0.44, pos: [0.2, 0, -2.2], rotY: 0, hideKey: 'aptCoffeeTable' },
    { url: './models/props/desk_lamp_arm_01/desk_lamp_arm_01_1k.gltf', height: 0.54, pos: [5.28, 0.86, -2.8], rotY: -Math.PI / 2, hideKey: 'aptLampMesh' },

    // 4th Street Old District
    { url: './models/props/korean_public_payphone_01/korean_public_payphone_01_1k.gltf', height: 2.25, pos: [-9.2, 0, 22.0], rotY: Math.PI / 2 },
    { url: './models/props/metal_trash_can/metal_trash_can_1k.gltf', height: 0.88, pos: [-6.4, 0, 29.5], rotY: 0.4 },
    { url: './models/props/modular_street_seating/modular_street_seating_1k.gltf', height: 0.56, pos: [7.6, 0, 29.0], rotY: -Math.PI / 2 },
    { url: './models/props/Barrel_01/Barrel_01_1k.gltf', height: 0.92, pos: [14.2, 0, 15.6], rotY: 0.5 },

    // Bainbridge Books & Secret Archive
    { url: './models/props/book_encyclopedia_set_01/book_encyclopedia_set_01_1k.gltf', height: 0.28, pos: [-13.25, 1.0, 41.9], rotY: 0.25 },
    { url: './models/props/vintage_radio_transceiver/vintage_radio_transceiver_1k.gltf', height: 0.34, pos: [-14.3, 0.82, 34.2], rotY: 0.0, hideKey: 'archiveTapeMesh' }
  ];

  await Promise.allSettled(propSpecs.map((spec) =>
    loadGLTF(spec.url).then((gltf) => {
      const clone = gltf.scene.clone(true);
      const wrapped = normalizeToHeight(clone, spec.height, spec.rotY || 0, false);
      wrapped.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
      scene.add(wrapped);
      if (spec.hideKey && world.dynamic.placeholders?.[spec.hideKey]) {
        const ph = world.dynamic.placeholders[spec.hideKey];
        if (Array.isArray(ph)) ph.forEach(m => { m.visible = false; });
        else ph.visible = false;
      }
    }).catch(e => console.warn(`Prop GLTF load skipped (${spec.url}):`, e))
  ));

  return { ready: true };
}

/**
 * Subtle organic breathing & head-tracking for our bespoke photoreal-textured NPCs.
 */
export function updateCharacterAnimations(_animState, _dt, elapsed, _isMoving, playerPos, world) {
  if (!world || !playerPos) return;
  const npcs = [
    { group: world.dynamic.claraMesh, phase: 0.2 },
    { group: world.dynamic.milesMesh, phase: 1.5 },
    { group: world.dynamic.elenaMesh, phase: 2.8 }
  ];
  for (const npc of npcs) {
    if (!npc.group) continue;
    npc.group.position.y = Math.sin(elapsed * 1.8 + npc.phase) * 0.008;
    const head = npc.group.userData?.headGroup;
    if (head) {
      const dx = playerPos.x - npc.group.position.x;
      const dz = playerPos.z - npc.group.position.z;
      const dist = Math.hypot(dx, dz);
      if (dist < 5.2) {
        const worldAngle = Math.atan2(dx, dz);
        let rel = worldAngle - npc.group.rotation.y;
        while (rel > Math.PI) rel -= Math.PI * 2;
        while (rel < -Math.PI) rel += Math.PI * 2;
        head.rotation.y = THREE.MathUtils.clamp(rel * 0.65, -0.6, 0.6);
      } else {
        head.rotation.y *= 0.92;
      }
    }
  }
}
