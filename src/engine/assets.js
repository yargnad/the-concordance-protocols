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
 * Tints ONLY clothing/hair materials by name while keeping realistic skin, eyes,
 * and facial normal/color maps completely natural and photorealistic!
 */
function styleHumanMaterials(root, { outfitTint = null, hairTint = null, hideMeshNames = [] } = {}) {
  const oCol = outfitTint ? new THREE.Color(outfitTint) : null;
  const hCol = hairTint ? new THREE.Color(hairTint) : null;
  root.traverse((obj) => {
    if (!obj.isMesh) return;
    if (hideMeshNames.some((n) => obj.name.toLowerCase().includes(n.toLowerCase()))) {
      obj.visible = false;
      return;
    }
    if (!obj.material) return;
    const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
    const next = mats.map((m) => {
      const c = m.clone();
      const mn = ((c.name || '') + ' ' + (obj.name || '')).toLowerCase();
      if (oCol && (mn.includes('outfit') || mn.includes('look') || mn.includes('top') || mn.includes('bottom') || mn.includes('shoe') || mn.includes('shirt') || mn.includes('pant'))) {
        if (c.color) c.color.multiply(oCol);
        if (typeof c.roughness === 'number') c.roughness = Math.min(1, Math.max(0.55, c.roughness));
      } else if (hCol && mn.includes('hair')) {
        if (c.color) c.color.multiply(hCol);
      }
      return c;
    });
    obj.material = Array.isArray(obj.material) ? next : next[0];
  });
}

/**
 * Mathematically lowers a rigged humanoid's arms from T-pose/A-pose into a natural
 * relaxed standing posture using world-space arm direction vectors (immune to local
 * bone roll — arms ALWAYS hang naturally down by the sides, never bent backward!).
 */
function relaxHumanArms(root, targetDownAngle = 1.25) {
  root.updateMatrixWorld(true);
  const bones = {};
  root.traverse((obj) => {
    if (obj.isBone) bones[obj.name] = obj;
  });

  function lowerArm(armName, foreName, isLeft) {
    const arm = bones[armName];
    const fore = bones[foreName];
    if (!arm || !fore) return;
    const pArm = new THREE.Vector3();
    const pFore = new THREE.Vector3();
    arm.getWorldPosition(pArm);
    fore.getWorldPosition(pFore);
    const curDir = pFore.clone().sub(pArm).normalize();
    // Desired relaxed arm vector: mostly down (-Y), slightly outward (±X) and slightly forward (+Z)
    const desired = new THREE.Vector3(isLeft ? 0.16 : -0.16, -0.98, 0.06).normalize();
    const dot = THREE.MathUtils.clamp(curDir.dot(desired), -1, 1);
    const angle = Math.acos(dot);
    if (angle < 0.15) return; // Already relaxed!

    const worldAxis = new THREE.Vector3().crossVectors(curDir, desired).normalize();
    if (worldAxis.lengthSq() < 0.001) return;
    const clampedAngle = Math.min(angle, targetDownAngle);
    const qWorldDelta = new THREE.Quaternion().setFromAxisAngle(worldAxis, clampedAngle);

    // Convert world delta quaternion into arm's parent local space
    const parentWorldQ = new THREE.Quaternion();
    if (arm.parent) arm.parent.getWorldQuaternion(parentWorldQ);
    const invParentQ = parentWorldQ.clone().invert();
    const qLocalDelta = invParentQ.multiply(qWorldDelta).multiply(parentWorldQ);
    arm.quaternion.premultiply(qLocalDelta);
    arm.updateMatrixWorld(true);
  }

  lowerArm('LeftArm', 'LeftForeArm', true);
  lowerArm('RightArm', 'RightForeArm', false);

  // Cache base bone quaternions for procedural idle breathing & walking stride
  const baseQ = {};
  for (const k of ['LeftArm', 'RightArm', 'LeftUpLeg', 'RightUpLeg', 'LeftLeg', 'RightLeg', 'Head', 'Spine2']) {
    if (bones[k]) baseQ[k] = bones[k].quaternion.clone();
  }
  return { bones, baseQ };
}

function hidePlaceholderChildren(group) {
  for (const child of group.children) {
    if (child.isLight || child.userData?.keepOnUpgrade) continue;
    child.visible = false;
  }
}

/**
 * Loads photorealistic rigged human GLB characters (AvatarSDK male, Avaturn female,
 * ReadyPlayerMe Brunette female) + grounded noir CC0 Poly Haven environment props.
 */
export async function upgradeWorldWithGLTF(world, scene) {
  const animState = {
    humans: [], // { role, group, rig, bones, baseQ, phase, isWalker }
    ready: false
  };

  // 1. Photorealistic Rigged Human Characters
  const charJobs = [
    // CLARA BAINBRIDGE -> brunette.glb (13.3k tris, realistic brunette woman, dark knit tint)
    loadGLTF('./models/humans/brunette.glb').then((gltf) => {
      if (world.dynamic.claraMesh) {
        hidePlaceholderChildren(world.dynamic.claraMesh);
        const clone = SkeletonUtils.clone(gltf.scene);
        styleHumanMaterials(clone, { outfitTint: '#484a50', hideMeshNames: ['glasses'] });
        const wrapped = normalizeToHeight(clone, 1.67, 0, false);
        const rigData = relaxHumanArms(clone, 1.35);
        world.dynamic.claraMesh.add(wrapped);
        animState.humans.push({ role: 'clara', group: world.dynamic.claraMesh, rig: wrapped, ...rigData, phase: 0.3, isWalker: false });
      }
      // Second 4th Street Pedestrian (female passerby in dark raincoat)
      if (world.dynamic.pedestrians[1]) {
        const ped = world.dynamic.pedestrians[1];
        hidePlaceholderChildren(ped.group);
        const clone = SkeletonUtils.clone(gltf.scene);
        styleHumanMaterials(clone, { outfitTint: '#2a3038', hideMeshNames: ['glasses'] });
        const wrapped = normalizeToHeight(clone, 1.68, 0, false);
        const rigData = relaxHumanArms(clone, 1.35);
        ped.group.add(wrapped);
        animState.humans.push({ role: 'ped1', group: ped.group, rig: wrapped, ...rigData, phase: 1.9, isWalker: true });
      }
    }).catch(e => console.warn('brunette.glb load failed:', e)),

    // ELENA V. -> avaturn.glb (31.2k tris, photorealistic distinct female human, dark slate overcoat tint)
    loadGLTF('./models/humans/avaturn.glb').then((gltf) => {
      if (world.dynamic.elenaMesh) {
        hidePlaceholderChildren(world.dynamic.elenaMesh);
        const clone = SkeletonUtils.clone(gltf.scene);
        styleHumanMaterials(clone, { outfitTint: '#46525e' });
        const wrapped = normalizeToHeight(clone, 1.71, 0, false);
        const rigData = relaxHumanArms(clone, 1.45);
        world.dynamic.elenaMesh.add(wrapped);
        animState.humans.push({ role: 'elena', group: world.dynamic.elenaMesh, rig: wrapped, ...rigData, phase: 2.6, isWalker: false });
      }
    }).catch(e => console.warn('avaturn.glb load failed:', e)),

    // JONAS VANCE (3rd-Person), MILES BAINBRIDGE & Pedestrian 0 -> avatarsdk.glb (48.7k tris photorealistic male!)
    loadGLTF('./models/humans/avatarsdk.glb').then((gltf) => {
      if (world.dynamic.jonasAvatar) {
        hidePlaceholderChildren(world.dynamic.jonasAvatar);
        const clone = SkeletonUtils.clone(gltf.scene);
        styleHumanMaterials(clone, { outfitTint: '#3b434c' });
        const wrapped = normalizeToHeight(clone, 1.80, 0, true);
        const rigData = relaxHumanArms(clone, 1.45);
        world.dynamic.jonasAvatar.add(wrapped);
        animState.humans.push({ role: 'jonas', group: world.dynamic.jonasAvatar, rig: wrapped, ...rigData, phase: 0, isWalker: false });
      }
      if (world.dynamic.milesMesh) {
        hidePlaceholderChildren(world.dynamic.milesMesh);
        const clone = SkeletonUtils.clone(gltf.scene);
        styleHumanMaterials(clone, { outfitTint: '#5c4b3c', hairTint: '#b8bec4' });
        const wrapped = normalizeToHeight(clone, 1.77, 0, false);
        const rigData = relaxHumanArms(clone, 1.45);
        world.dynamic.milesMesh.add(wrapped);
        animState.humans.push({ role: 'miles', group: world.dynamic.milesMesh, rig: wrapped, ...rigData, phase: 1.4, isWalker: false });
      }
      if (world.dynamic.pedestrians[0]) {
        const ped = world.dynamic.pedestrians[0];
        hidePlaceholderChildren(ped.group);
        const clone = SkeletonUtils.clone(gltf.scene);
        styleHumanMaterials(clone, { outfitTint: '#2c3238' });
        const wrapped = normalizeToHeight(clone, 1.78, 0, false);
        const rigData = relaxHumanArms(clone, 1.45);
        ped.group.add(wrapped);
        animState.humans.push({ role: 'ped0', group: ped.group, rig: wrapped, ...rigData, phase: 0.7, isWalker: true });
      }
    }).catch(e => console.warn('avatarsdk.glb load failed:', e))
  ];

  // 2. Grounded Noir Photoscanned CC0 Poly Haven Props
  const propSpecs = [
    { url: './models/props/ArmChair_01/ArmChair_01_1k.gltf', height: 0.96, pos: [2.35, 0, -2.3], rotY: -0.55, hideKey: 'aptChair' },
    { url: './models/props/CoffeeTable_01/CoffeeTable_01_1k.gltf', height: 0.44, pos: [0.2, 0, -2.2], rotY: 0, hideKey: 'aptCoffeeTable' },
    { url: './models/props/desk_lamp_arm_01/desk_lamp_arm_01_1k.gltf', height: 0.54, pos: [5.28, 0.86, -2.8], rotY: -Math.PI / 2, hideKey: 'aptLampMesh' },
    { url: './models/props/korean_public_payphone_01/korean_public_payphone_01_1k.gltf', height: 2.25, pos: [-9.2, 0, 22.0], rotY: Math.PI / 2 },
    { url: './models/props/metal_trash_can/metal_trash_can_1k.gltf', height: 0.88, pos: [-6.4, 0, 29.5], rotY: 0.4 },
    { url: './models/props/modular_street_seating/modular_street_seating_1k.gltf', height: 0.56, pos: [7.6, 0, 29.0], rotY: -Math.PI / 2 },
    { url: './models/props/Barrel_01/Barrel_01_1k.gltf', height: 0.92, pos: [14.2, 0, 15.6], rotY: 0.5 },
    { url: './models/props/book_encyclopedia_set_01/book_encyclopedia_set_01_1k.gltf', height: 0.28, pos: [-13.25, 1.0, 41.9], rotY: 0.25 },
    { url: './models/props/vintage_radio_transceiver/vintage_radio_transceiver_1k.gltf', height: 0.34, pos: [-14.3, 0.82, 34.2], rotY: 0.0, hideKey: 'archiveTapeMesh' }
  ];

  const propJobs = propSpecs.map((spec) =>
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
  );

  await Promise.allSettled([...charJobs, ...propJobs]);
  animState.ready = true;
  return animState;
}

const _tmpQ = new THREE.Quaternion();
const _axisX = new THREE.Vector3(1, 0, 0);
const _axisY = new THREE.Vector3(0, 1, 0);

/**
 * Procedural skeletal breathing, head-tracking toward Jonas, and smooth walking stride
 * for our photorealistic rigged GLB humans (Clara, Elena, Miles, Jonas, Pedestrians).
 */
export function updateCharacterAnimations(animState, _dt, elapsed, isMoving, playerPos) {
  if (!animState || !animState.humans) return;

  for (const h of animState.humans) {
    const walking = h.isWalker || (h.role === 'jonas' && isMoving);
    const stride = walking ? Math.sin(elapsed * 6.4 + h.phase) : 0;

    // Subtle chest breathing
    if (h.bones.Spine2 && h.baseQ.Spine2) {
      _tmpQ.setFromAxisAngle(_axisX, Math.sin(elapsed * 1.8 + h.phase) * 0.025);
      h.bones.Spine2.quaternion.copy(h.baseQ.Spine2).multiply(_tmpQ);
    }

    // Walking leg & arm swing (smoothly returns to relaxed standing pose when stopped)
    if (h.bones.LeftUpLeg && h.baseQ.LeftUpLeg) {
      _tmpQ.setFromAxisAngle(_axisX, stride * 0.36);
      h.bones.LeftUpLeg.quaternion.copy(h.baseQ.LeftUpLeg).multiply(_tmpQ);
    }
    if (h.bones.RightUpLeg && h.baseQ.RightUpLeg) {
      _tmpQ.setFromAxisAngle(_axisX, -stride * 0.36);
      h.bones.RightUpLeg.quaternion.copy(h.baseQ.RightUpLeg).multiply(_tmpQ);
    }
    if (h.bones.LeftLeg && h.baseQ.LeftLeg) {
      _tmpQ.setFromAxisAngle(_axisX, Math.max(0, -stride) * 0.42);
      h.bones.LeftLeg.quaternion.copy(h.baseQ.LeftLeg).multiply(_tmpQ);
    }
    if (h.bones.RightLeg && h.baseQ.RightLeg) {
      _tmpQ.setFromAxisAngle(_axisX, Math.max(0, stride) * 0.42);
      h.bones.RightLeg.quaternion.copy(h.baseQ.RightLeg).multiply(_tmpQ);
    }

    // Subtle head-tracking toward Jonas for stationary NPCs (Clara, Elena, Miles)
    if (!h.isWalker && h.role !== 'jonas' && h.bones.Head && h.baseQ.Head && playerPos) {
      const dx = playerPos.x - h.group.position.x;
      const dz = playerPos.z - h.group.position.z;
      const dist = Math.hypot(dx, dz);
      if (dist < 5.0) {
        const worldAngle = Math.atan2(dx, dz);
        let rel = worldAngle - h.group.rotation.y;
        while (rel > Math.PI) rel -= Math.PI * 2;
        while (rel < -Math.PI) rel += Math.PI * 2;
        const yaw = THREE.MathUtils.clamp(rel * 0.55, -0.55, 0.55);
        _tmpQ.setFromAxisAngle(_axisY, yaw);
        h.bones.Head.quaternion.copy(h.baseQ.Head).multiply(_tmpQ);
      } else {
        h.bones.Head.quaternion.copy(h.baseQ.Head);
      }
    }
  }
}
