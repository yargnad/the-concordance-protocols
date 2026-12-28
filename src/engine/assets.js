import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';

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

/**
 * Uniformly scales an imported glTF model to a target real-world height (meters)
 * and grounds its bounding box bottom cleanly at y = 0.
 */
function normalizeToHeight(root, targetHeight, yawOffset = 0) {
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
      obj.castShadow = true;
      obj.receiveShadow = true;
      if (obj.material) {
        obj.material.envMapIntensity = 0.85;
      }
    }
  });

  wrapper.add(root);
  return wrapper;
}

/**
 * Applies a subtle noir material tint while preserving the original UV-mapped
 * albedo, normal, and roughness/metallic PBR textures.
 */
function tintRigMaterials(root, hexColor, roughnessAdd = 0.0) {
  const tint = new THREE.Color(hexColor);
  root.traverse((obj) => {
    if (obj.isMesh && obj.material) {
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      const cloned = mats.map((m) => {
        const c = m.clone();
        if (c.color) c.color.multiply(tint);
        if (typeof c.roughness === 'number') {
          c.roughness = Math.min(1.0, Math.max(0.15, c.roughness + roughnessAdd));
        }
        return c;
      });
      obj.material = Array.isArray(obj.material) ? cloned : cloned[0];
    }
  });
}

/**
 * Poses Mixamo/Michelle humanoid arms into a natural relaxed standing posture
 * instead of a T-pose or dance loop.
 */
function applyRelaxedStandingPose(root) {
  const bones = {};
  root.traverse((obj) => {
    if (obj.isBone) bones[obj.name.toLowerCase()] = obj;
  });
  for (const [name, bone] of Object.entries(bones)) {
    if (name.includes('leftarm') && !name.includes('fore')) {
      bone.rotation.z = -1.18;
      bone.rotation.x = 0.12;
    } else if (name.includes('rightarm') && !name.includes('fore')) {
      bone.rotation.z = 1.18;
      bone.rotation.x = 0.12;
    } else if (name.includes('leftforearm')) {
      bone.rotation.y = 0.15;
      bone.rotation.z = -0.14;
    } else if (name.includes('rightforearm')) {
      bone.rotation.y = -0.15;
      bone.rotation.z = 0.14;
    }
  }
  return bones;
}

function hidePlaceholderChildren(group) {
  for (const child of group.children) {
    // Keep lights & volumetric cones attached to the character group (e.g. Harmonizer scanner cone/light)
    if (child.isLight || child.userData?.keepOnUpgrade) continue;
    child.visible = false;
  }
}

/**
 * Asynchronously upgrades all placeholder characters & key interior/exterior props
 * with real high-poly UV-mapped CC0 glTF/GLB assets and skeletal AnimationMixers.
 */
export async function upgradeWorldWithGLTF(world, scene) {
  const animState = {
    mixers: [],
    jonas: null,
    harmonizer: null,
    pedestrians: [],
    npcs: [], // { group, bones, baseY, phase }
    loadedCount: 0,
    totalCount: 15
  };

  // 1. Load & swap Rigged Skeletal Characters (Soldier, CesiumMan, Michelle)
  const charJobs = [
    // 3B-Model Harmonizer -> Soldier.glb (68 bones, full PBR tactical armor + Walk/Idle animations!)
    loadGLTF('./models/chars/soldier.glb').then((gltf) => {
      if (!world.dynamic.harmonizer) return;
      hidePlaceholderChildren(world.dynamic.harmonizer);
      const clone = SkeletonUtils.clone(gltf.scene);
      tintRigMaterials(clone, '#6a7888', -0.08); // dark matte slate Concordance tactical armor
      const wrapped = normalizeToHeight(clone, 1.84, Math.PI);
      world.dynamic.harmonizer.add(wrapped);

      const mixer = new THREE.AnimationMixer(clone);
      const walkClip = gltf.animations.find(a => a.name.toLowerCase().includes('walk')) || gltf.animations[0];
      const idleClip = gltf.animations.find(a => a.name.toLowerCase().includes('idle'));
      if (walkClip) {
        const act = mixer.clipAction(walkClip);
        act.timeScale = 0.92;
        act.play();
        animState.harmonizer = { mixer, walkAction: act, idleAction: idleClip ? mixer.clipAction(idleClip) : null };
      }
      animState.mixers.push(mixer);
      animState.loadedCount++;
    }).catch(e => console.warn('Soldier GLB load skipped:', e)),

    // Jonas (3rd-person), Miles & Street Pedestrians -> CesiumMan.glb (UV-mapped jacket + walk cycle)
    loadGLTF('./models/chars/cesium_man.glb').then((gltf) => {
      // Jonas 3rd-person playable avatar
      if (world.dynamic.jonasAvatar) {
        hidePlaceholderChildren(world.dynamic.jonasAvatar);
        const clone = SkeletonUtils.clone(gltf.scene);
        tintRigMaterials(clone, '#5e6b78', 0.08); // muted dark slate-charcoal noir jacket
        const wrapped = normalizeToHeight(clone, 1.80, 0);
        world.dynamic.jonasAvatar.add(wrapped);
        const mixer = new THREE.AnimationMixer(clone);
        const walkClip = gltf.animations[0];
        let action = null;
        if (walkClip) {
          action = mixer.clipAction(walkClip);
          action.play();
          action.paused = true;
          action.time = 0.0;
        }
        animState.jonas = { mixer, action, mesh: wrapped };
        animState.mixers.push(mixer);
      }

      // Miles Bainbridge (warm tweed tint behind Bainbridge counter)
      if (world.dynamic.milesMesh) {
        hidePlaceholderChildren(world.dynamic.milesMesh);
        const clone = SkeletonUtils.clone(gltf.scene);
        tintRigMaterials(clone, '#94826e', 0.12); // warm weathered tweed/brown
        const wrapped = normalizeToHeight(clone, 1.78, 0);
        world.dynamic.milesMesh.add(wrapped);
        animState.npcs.push({ group: world.dynamic.milesMesh, rig: wrapped, phase: 1.4 });
      }

      // 4th Street Ambient Pedestrians
      for (let i = 0; i < world.dynamic.pedestrians.length; i++) {
        const ped = world.dynamic.pedestrians[i];
        hidePlaceholderChildren(ped.group);
        const clone = SkeletonUtils.clone(gltf.scene);
        tintRigMaterials(clone, i % 2 === 0 ? '#505c68' : '#6c6056', 0.1);
        const wrapped = normalizeToHeight(clone, 1.76, 0);
        ped.group.add(wrapped);
        const mixer = new THREE.AnimationMixer(clone);
        if (gltf.animations[0]) {
          const act = mixer.clipAction(gltf.animations[0]);
          act.timeScale = 0.85 + i * 0.12;
          act.play();
        }
        animState.mixers.push(mixer);
      }
      animState.loadedCount++;
    }).catch(e => console.warn('CesiumMan GLB load skipped:', e)),

    // Clara & Elena -> Michelle.glb (67 bones, realistic UV-mapped female humanoid)
    loadGLTF('./models/chars/michelle.glb').then((gltf) => {
      // Clara Bainbridge (warm bookstore knit tones)
      if (world.dynamic.claraMesh) {
        hidePlaceholderChildren(world.dynamic.claraMesh);
        const clone = SkeletonUtils.clone(gltf.scene);
        tintRigMaterials(clone, '#b8a898', 0.08);
        const wrapped = normalizeToHeight(clone, 1.68, 0);
        const bones = applyRelaxedStandingPose(clone);
        world.dynamic.claraMesh.add(wrapped);
        animState.npcs.push({ group: world.dynamic.claraMesh, rig: wrapped, bones, phase: 0.2 });
      }
      // Elena V. (cool pale Gattaca overcoat tones under overpass)
      if (world.dynamic.elenaMesh) {
        hidePlaceholderChildren(world.dynamic.elenaMesh);
        const clone = SkeletonUtils.clone(gltf.scene);
        tintRigMaterials(clone, '#8ea0b2', 0.05);
        const wrapped = normalizeToHeight(clone, 1.72, 0);
        const bones = applyRelaxedStandingPose(clone);
        world.dynamic.elenaMesh.add(wrapped);
        animState.npcs.push({ group: world.dynamic.elenaMesh, rig: wrapped, bones, phase: 2.7 });
      }
      animState.loadedCount++;
    }).catch(e => console.warn('Michelle GLB load skipped:', e))
  ];

  // 2. Load & place Photoscanned High-Poly CC0 Poly Haven Environment Props
  const propSpecs = [
    // Jonas's Apartment (exact coordinates matching world.js!)
    { url: './models/props/ArmChair_01/ArmChair_01_1k.gltf', height: 0.96, pos: [2.35, 0, -2.3], rotY: -0.55, hideKey: 'aptChair' },
    { url: './models/props/Sofa_01/Sofa_01_1k.gltf', height: 0.88, pos: [-0.3, 0, -0.55], rotY: Math.PI, hideKey: 'aptSofa' },
    { url: './models/props/CoffeeTable_01/CoffeeTable_01_1k.gltf', height: 0.44, pos: [0.2, 0, -2.2], rotY: 0, hideKey: 'aptCoffeeTable' },
    { url: './models/props/desk_lamp_arm_01/desk_lamp_arm_01_1k.gltf', height: 0.54, pos: [5.28, 0.86, -2.8], rotY: -Math.PI / 2, hideKey: 'aptLampMesh' },
    { url: './models/props/wine_bottles_01/wine_bottles_01_1k.gltf', height: 0.34, pos: [0.45, 0.45, -2.1], rotY: 0.4 },
    { url: './models/props/book_encyclopedia_set_01/book_encyclopedia_set_01_1k.gltf', height: 0.28, pos: [5.25, 0.86, -1.65], rotY: Math.PI / 2 },

    // 4th Street Old District
    { url: './models/props/korean_public_payphone_01/korean_public_payphone_01_1k.gltf', height: 2.25, pos: [-9.2, 0, 22.0], rotY: Math.PI / 2 },
    { url: './models/props/metal_trash_can/metal_trash_can_1k.gltf', height: 0.88, pos: [-6.4, 0, 29.5], rotY: 0.4 },
    { url: './models/props/metal_trash_can/metal_trash_can_1k.gltf', height: 0.88, pos: [6.4, 0, 38.5], rotY: 1.9 },
    { url: './models/props/modular_street_seating/modular_street_seating_1k.gltf', height: 0.56, pos: [7.6, 0, 29.0], rotY: -Math.PI / 2 },
    { url: './models/props/Barrel_01/Barrel_01_1k.gltf', height: 0.92, pos: [14.2, 0, 15.6], rotY: 0.5 },
    { url: './models/props/Barrel_01/Barrel_01_1k.gltf', height: 0.92, pos: [15.1, 0, 16.2], rotY: 2.1 },

    // Bainbridge Books & Secret Archive
    { url: './models/props/book_encyclopedia_set_01/book_encyclopedia_set_01_1k.gltf', height: 0.30, pos: [-13.25, 1.0, 41.9], rotY: 0.25 },
    { url: './models/props/desk_lamp_arm_01/desk_lamp_arm_01_1k.gltf', height: 0.50, pos: [-13.35, 1.0, 39.75], rotY: 2.4 },
    { url: './models/props/Shelf_01/Shelf_01_1k.gltf', height: 2.15, pos: [-12.1, 0, 48.8], rotY: Math.PI },
    { url: './models/props/vintage_radio_transceiver/vintage_radio_transceiver_1k.gltf', height: 0.34, pos: [-14.3, 0.82, 34.2], rotY: 0.0, hideKey: 'archiveTapeMesh' }
  ];

  const propJobs = propSpecs.map((spec) =>
    loadGLTF(spec.url).then((gltf) => {
      const clone = gltf.scene.clone(true);
      const wrapped = normalizeToHeight(clone, spec.height, spec.rotY || 0);
      wrapped.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
      scene.add(wrapped);
      if (spec.hideKey && world.dynamic.placeholders?.[spec.hideKey]) {
        const ph = world.dynamic.placeholders[spec.hideKey];
        if (Array.isArray(ph)) ph.forEach(m => { m.visible = false; });
        else ph.visible = false;
      }
      animState.loadedCount++;
    }).catch(e => console.warn(`Prop GLTF load skipped (${spec.url}):`, e))
  );

  await Promise.allSettled([...charJobs, ...propJobs]);
  return animState;
}

/**
 * Per-frame skeletal animation & subtle NPC idle breathing / look-at update.
 */
export function updateCharacterAnimations(animState, dt, elapsed, isMoving, playerPos) {
  if (!animState) return;

  // Toggle Jonas's skeletal walk cycle cleanly on/off
  if (animState.jonas && animState.jonas.action) {
    animState.jonas.action.paused = !isMoving;
    if (!isMoving) {
      animState.jonas.action.time = 0.0;
    }
  }

  for (const mixer of animState.mixers) {
    mixer.update(dt);
  }

  // Subtle organic breathing & head turn toward Jonas when nearby
  for (const npc of animState.npcs) {
    if (npc.rig) {
      npc.rig.position.y = Math.sin(elapsed * 1.9 + npc.phase) * 0.008;
    }
    if (npc.bones && playerPos) {
      const head = npc.bones['mixamorighead'] || npc.bones['head'];
      if (head) {
        const dx = playerPos.x - npc.group.position.x;
        const dz = playerPos.z - npc.group.position.z;
        const dist = Math.hypot(dx, dz);
        if (dist < 5.0) {
          const worldAngle = Math.atan2(dx, dz);
          let rel = worldAngle - npc.group.rotation.y;
          while (rel > Math.PI) rel -= Math.PI * 2;
          while (rel < -Math.PI) rel += Math.PI * 2;
          head.rotation.y = THREE.MathUtils.clamp(rel * 0.55, -0.55, 0.55);
        } else {
          head.rotation.y *= 0.92;
        }
      }
    }
  }
}
