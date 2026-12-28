import * as THREE from 'three';
import './style.css';
import loreData from './data/lore.json';
import dialogueData from './data/dialogues.json';
import { Soundscape } from './engine/audio.js';
import { buildWorld } from './engine/world.js';

// ============================================================================
// RENDERER & HARDWARE SCALABILITY PRESETS (LOW -> ULTRA)
// ============================================================================
const canvas = document.getElementById('game-canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.42;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
scene.background = new THREE.Color('#090d12');
scene.fog = new THREE.FogExp2('#0c131b', 0.022);

const camera = new THREE.PerspectiveCamera(66, window.innerWidth / window.innerHeight, 0.1, 140);
camera.rotation.order = 'YXZ';

const sound = new Soundscape();
const world = buildWorld(scene);

const PRESETS = {
  low:    { pixelRatio: 0.75, shadows: false, rainVisible: true,  rainOpacity: 0.25, fogDensity: 0.026 },
  medium: { pixelRatio: 1.0,  shadows: true,  rainVisible: true,  rainOpacity: 0.36, fogDensity: 0.023 },
  high:   { pixelRatio: Math.min(window.devicePixelRatio || 1, 1.5), shadows: true, rainVisible: true, rainOpacity: 0.45, fogDensity: 0.020 },
  ultra:  { pixelRatio: Math.min(window.devicePixelRatio || 1, 2.0), shadows: true, rainVisible: true, rainOpacity: 0.54, fogDensity: 0.018 }
};
let currentPreset = 'high';

function applyPreset(name) {
  currentPreset = name;
  const p = PRESETS[name] || PRESETS.high;
  renderer.setPixelRatio(p.pixelRatio);
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.shadowMap.enabled = p.shadows;
  scene.fog.density = p.fogDensity;
  if (world.dynamic.rainPoints) {
    world.dynamic.rainPoints.visible = p.rainVisible;
    world.dynamic.rainPoints.material.opacity = p.rainOpacity;
  }
  document.querySelectorAll('.preset-buttons button').forEach(btn => {
    btn.classList.toggle('selected', btn.dataset.preset === name);
  });
}
applyPreset('high');
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  applyPreset(currentPreset);
});

// ============================================================================
// GAME STATE
// ============================================================================
const state = {
  mode: 'title', // 'title' | 'triptych' | 'playing' | 'modal'
  sync: 88.9,
  architectEye: false,
  drankWine: false,
  flags: {},
  collectedArtifacts: new Set(),
  currentZone: 'apartment',
  enteredBookshopOnce: false,
  brownoutActive: false,
  brownoutClock: 18, // First brownout triggers ~14s after play starts
  harmonizerAlertCooldown: 0,
  kioskUses: 0,
  playerPos: new THREE.Vector3(0.4, 1.65, 1.8),
  yaw: 0.05,
  pitch: -0.02,
  triptychId: null,
  triptychStep: 0,
  keypadInput: ''
};

// ============================================================================
// DOM REFS
// ============================================================================
const elTitle = document.getElementById('title-screen');
const elTriptych = document.getElementById('triptych-overlay');
const elHud = document.getElementById('hud');
const elZone = document.getElementById('hud-zone');
const elObj = document.getElementById('hud-objective');
const elSync = document.getElementById('hud-sync');
const elSyncBar = document.getElementById('hud-sync-bar');
const elSyncCard = document.getElementById('sync-card');
const elSyncStatus = document.getElementById('hud-sync-status');
const elPillArch = document.getElementById('pill-architect');
const elPillLedger = document.getElementById('pill-ledger');
const elReticle = document.getElementById('reticle');
const elInteract = document.getElementById('interact-prompt');
const elIpTitle = document.getElementById('ip-title');
const elIpSub = document.getElementById('ip-sub');
const elEchoFeed = document.getElementById('echo-feed');
const elBrownout = document.getElementById('brownout-banner');
const elClickToLook = document.getElementById('click-to-look');

const elDlgModal = document.getElementById('dialogue-modal');
const elArtModal = document.getElementById('artifact-modal');
const elKeyModal = document.getElementById('keypad-modal');
const elLedgerModal = document.getElementById('ledger-modal');
const elSettingsModal = document.getElementById('settings-modal');

// ============================================================================
// ECHO FEED & SYNC SCORE SYSTEM
// ============================================================================
function pushEcho(text, style = '') {
  const div = document.createElement('div');
  div.className = `echo-msg ${style}`;
  div.textContent = text;
  elEchoFeed.appendChild(div);
  while (elEchoFeed.children.length > 4) elEchoFeed.removeChild(elEchoFeed.firstChild);
  setTimeout(() => {
    div.style.opacity = '0';
    div.style.transition = 'opacity 0.6s';
    setTimeout(() => div.remove(), 650);
  }, 7500);
}

function adjustSync(delta, reason = '') {
  state.sync = Math.max(78.0, Math.min(96.0, +(state.sync + delta).toFixed(1)));
  elSync.textContent = `${state.sync.toFixed(1)}%`;
  elSyncBar.style.width = `${state.sync}%`;
  elSyncCard.classList.remove('warn', 'ascendant');

  if (state.sync < 85.0) {
    elSyncCard.classList.add('warn');
    elSyncStatus.textContent = 'WARNING: COOPERATIVE RE-TRAINING RISK';
    sound.playEchoChime(true);
    pushEcho(`ECHO ALERT: Sync Score dropped to ${state.sync.toFixed(1)}%. Log a civic micro-task at Kiosk CRM-114 to avoid Re-Training flag.`, 'warn');
  } else if (state.sync > 92.0) {
    elSyncCard.classList.add('ascendant');
    elSyncStatus.textContent = 'THRESHOLD EXCEEDED: ASCENDANT REVIEW QUEUED';
    sound.playEchoChime(false);
    pushEcho(`ECHO: Sync Score ${state.sync.toFixed(1)}%. Ascendant Wellness Review invitation queued for Zephyr Annex.`, '');
  } else {
    elSyncStatus.textContent = 'TOLERANCE BAND: 85.0% — 92.0%';
    if (reason) pushEcho(`ECHO: ${reason} (${delta >= 0 ? '+' : ''}${delta.toFixed(1)}% Sync)`, '');
  }
}

function updateObjective() {
  if (state.flags.book_bought) {
    elObj.textContent = 'Return to Jonas\'s apartment and sit at the reading chair with The Ego Tunnel.';
  } else if (state.flags.has_ego_tunnel) {
    elObj.textContent = 'Bring The Ego Tunnel to Miles Bainbridge at the front counter.';
  } else if (state.flags.met_elara) {
    elObj.textContent = 'Follow the warm storefront glow down the wet street to Bainbridge Books.';
  } else {
    elObj.textContent = 'Step out of Building 04 into the Old District for your 20:30 date with Elara (or inspect the apartment first).';
  }
  elPillLedger.textContent = `[L] LEDGER (${state.collectedArtifacts.size}/11)`;
}

function updateArchitectUI() {
  if (state.drankWine) {
    state.architectEye = false;
    elPillArch.textContent = '[F] ARCHITECT\'S EYE: DULLED (WINE)';
    elPillArch.classList.remove('active');
  } else {
    elPillArch.textContent = `[F] ARCHITECT'S EYE: ${state.architectEye ? 'ACTIVE' : 'OFF'}`;
    elPillArch.classList.toggle('active', state.architectEye);
  }
}

// ============================================================================
// LIVE 3D TRIPTYCH CUTSCENE SYSTEM
// ============================================================================
function startTriptych(id) {
  const data = loreData.triptychs[id];
  if (!data) return;
  state.mode = 'triptych';
  state.triptychId = id;
  state.triptychStep = 0;

  if (document.pointerLockElement) document.exitPointerLock();
  elTitle.classList.remove('active');
  elHud.classList.remove('active');
  elTriptych.classList.add('active');

  document.getElementById('t-title').textContent = data.title;
  data.panels.forEach((p, idx) => {
    document.getElementById(`t-era-${idx}`).textContent = p.era;
    document.getElementById(`t-lbl-${idx}`).textContent = p.label;
  });
  document.getElementById('chorus-text').textContent = data.lines[0];
  document.getElementById('chorus-next-hint').textContent =
    data.lines.length > 1 ? 'CLICK OR PRESS [SPACE] TO CONTINUE' : 'CLICK OR PRESS [SPACE] TO ENTER';
}

function advanceTriptych() {
  if (state.mode !== 'triptych') return;
  const data = loreData.triptychs[state.triptychId];
  state.triptychStep++;
  if (state.triptychStep < data.lines.length) {
    document.getElementById('chorus-text').textContent = data.lines[state.triptychStep];
    if (state.triptychStep === data.lines.length - 1) {
      document.getElementById('chorus-next-hint').textContent =
        state.triptychId === 'ending' ? 'CLICK OR PRESS [SPACE] TO KEEP EXPLORING' : 'CLICK OR PRESS [SPACE] TO BEGIN NIGHT I';
    }
  } else {
    finishTriptych();
  }
}

function finishTriptych() {
  const endedId = state.triptychId;
  if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  elTriptych.classList.remove('active');
  elHud.classList.add('active');
  state.mode = 'playing';
  elClickToLook.classList.remove('hidden');
  updateObjective();
  updateArchitectUI();

  if (endedId === 'opening') {
    sound.playEchoChime(false);
    pushEcho('ECHO: Good evening, Jonas. Sync Score steady at 88.9%. Scheduled date with Elara V. in 4 minutes. Civic Micro-Task #402 remains overdue.', '');
  } else if (endedId === 'ending') {
    pushEcho('NIGHT I COMPLETE — You may keep exploring the Old District for missed artifacts, or press [L] to review your Ledger.', 'hau');
  }
}

elTriptych.addEventListener('click', (e) => {
  if (e.target.id === 'btn-skip-triptych') return;
  advanceTriptych();
});
document.getElementById('btn-skip-triptych').addEventListener('click', finishTriptych);

// ============================================================================
// MODALS: ARTIFACT, DIALOGUE, KEYPAD, LEDGER, SETTINGS
// ============================================================================
function openModal(el) {
  state.mode = 'modal';
  if (document.pointerLockElement) document.exitPointerLock();
  el.classList.remove('hidden');
}
function closeAllModals() {
  [elDlgModal, elArtModal, elKeyModal, elLedgerModal, elSettingsModal].forEach(m => m.classList.add('hidden'));
  if (state.mode === 'modal') {
    state.mode = 'playing';
    updateObjective();
  }
}

function showArtifact(artifactId) {
  const art = loreData.artifacts[artifactId];
  if (!art) return;
  const isNew = !state.collectedArtifacts.has(artifactId);
  state.collectedArtifacts.add(artifactId);
  if (artifactId === 'whetstone_proto') state.flags.quest_unit2b = true;
  if (artifactId === 'mercy_bleed_log') state.flags.quest_brownout = true;
  if (artifactId === 'clara_margins') state.flags.quest_margins = true;

  document.getElementById('art-cat').textContent = art.category;
  document.getElementById('art-title').textContent = art.title;
  document.getElementById('art-loc').textContent = art.location;
  document.getElementById('art-body').textContent = art.body;
  openModal(elArtModal);
  if (isNew) sound.playEchoChime(false);
  updateObjective();
}

function startDialogue(dialogueId) {
  const dlg = dialogueData[dialogueId];
  if (!dlg) return;
  let nodeId = dlg.start;
  const firstNode = dlg.nodes[nodeId];
  if (firstNode && firstNode.conditionFlag) {
    nodeId = state.flags[firstNode.conditionFlag] ? firstNode.trueNode : firstNode.falseNode;
  }
  renderDialogueNode(dlg, nodeId);
  openModal(elDlgModal);
}

function renderDialogueNode(dlg, nodeId) {
  const node = dlg.nodes[nodeId];
  if (!node) {
    closeAllModals();
    return;
  }
  if (node.setFlag) {
    state.flags[node.setFlag] = true;
    if (node.setFlag === 'book_bought') {
      pushEcho('ECHO: Purchase logged — "Civic Poetry Anthology (Standard Ed.)" // 0.00 Credits. Rain-scanner variance ignored.', '');
    }
  }
  document.getElementById('dlg-speaker').textContent = dlg.speaker;
  document.getElementById('dlg-meta').textContent = dlg.meta;
  document.getElementById('dlg-text').textContent = node.text;

  const choicesEl = document.getElementById('dlg-choices');
  choicesEl.innerHTML = '';
  node.choices.forEach(ch => {
    const btn = document.createElement('button');
    btn.className = 'dlg-choice-btn';
    btn.textContent = ch.label;
    btn.addEventListener('click', () => {
      if (ch.syncDelta) adjustSync(ch.syncDelta);
      if (ch.next) renderDialogueNode(dlg, ch.next);
      else closeAllModals();
    });
    choicesEl.appendChild(btn);
  });
}

// UNIT 2B KEYPAD (Code: 1147)
const keypadGrid = document.getElementById('keypad-grid');
['1','2','3','4','5','6','7','8','9','CLR','0','ENT'].forEach(key => {
  const b = document.createElement('button');
  b.textContent = key;
  b.addEventListener('click', () => handleKeypadKey(key));
  keypadGrid.appendChild(b);
});

function openKeypad() {
  if (state.flags.unit2b_open) {
    pushEcho('Unit 2B is already unlocked. Step inside.', '');
    return;
  }
  state.keypadInput = '';
  updateKeypadDisplay();
  document.getElementById('keypad-msg').textContent = 'Enter 4-digit Directorate override code (check Jonas\'s 2057 conduit & the hallway notice board).';
  openModal(elKeyModal);
}
function updateKeypadDisplay() {
  const chars = state.keypadInput.padEnd(4, '_').split('').join(' ');
  document.getElementById('keypad-display').textContent = chars;
}
function handleKeypadKey(k) {
  if (k === 'CLR') {
    state.keypadInput = '';
    sound.playKeypadBeep(null);
  } else if (k === 'ENT') {
    if (state.keypadInput === '1147') {
      sound.playKeypadBeep(true);
      state.flags.unit2b_open = true;
      // Slide open Unit 2B door and remove collider
      world.dynamic.unit2bDoor.position.z += 1.75;
      world.dynamic.unit2bSeal.visible = false;
      const idx = world.colliders.indexOf(world.dynamic.unit2bCollider);
      if (idx !== -1) world.colliders.splice(idx, 1);
      adjustSync(-1.1, 'Unscheduled ingress anomaly detected near Unit 2B');
      closeAllModals();
      pushEcho('SEAL DISENGAGED — Unit 2B is open. Mind your Sync Score.', 'hau');
    } else {
      sound.playKeypadBeep(false);
      document.getElementById('keypad-msg').textContent = 'ACCESS DENIED — Sync variance logged (-0.4%).';
      adjustSync(-0.4);
      state.keypadInput = '';
    }
  } else if (state.keypadInput.length < 4) {
    state.keypadInput += k;
    sound.playKeypadBeep(null);
  }
  updateKeypadDisplay();
}

function openLedger() {
  const qEl = document.getElementById('ledger-quests');
  const quests = [
    { name: 'UNIT 2B: SEALED ARCHITECT', done: !!state.flags.quest_unit2b },
    { name: 'BROWNOUT BLEED: MERCY-AI', done: !!state.flags.quest_brownout },
    { name: 'CLARA\'S MARGIN NOTES', done: !!state.flags.quest_margins }
  ];
  qEl.innerHTML = quests.map(q =>
    `<div class="quest-chip ${q.done ? 'done' : ''}">${q.done ? '✓ ' : '○ '}${q.name}</div>`
  ).join('');

  const listEl = document.getElementById('ledger-list');
  if (state.collectedArtifacts.size === 0) {
    listEl.innerHTML = '<div class="ledger-item-sub">No artifacts logged yet. Inspect objects with [E] or toggle Architect\'s Eye [F] to spot hidden seams.</div>';
  } else {
    listEl.innerHTML = '';
    state.collectedArtifacts.forEach(id => {
      const a = loreData.artifacts[id];
      if (!a) return;
      const item = document.createElement('div');
      item.className = 'ledger-item';
      item.innerHTML = `<div class="ledger-item-title">${a.title}</div><div class="ledger-item-sub">${a.category} · ${a.location}</div>`;
      item.addEventListener('click', () => {
        elLedgerModal.classList.add('hidden');
        showArtifact(id);
      });
      listEl.appendChild(item);
    });
  }
  openModal(elLedgerModal);
}

// ============================================================================
// INTERACTIONS
// ============================================================================
let focusedInteractable = null;

function triggerInteract(item) {
  if (!item) return;
  if (item.type === 'artifact') {
    showArtifact(item.artifactId);
  } else if (item.type === 'dialogue') {
    startDialogue(item.dialogueId);
  } else if (item.type === 'keypad') {
    openKeypad();
  } else if (item.type === 'toast') {
    pushEcho(item.toastText, 'hau');
  } else if (item.type === 'wine') {
    if (state.drankWine) {
      pushEcho('The apathic wine glass is empty.', '');
      return;
    }
    state.drankWine = true;
    world.dynamic.wineGlassMesh.visible = false;
    adjustSync(1.2, 'Biometrics calmed by apathic wine');
    updateArchitectUI();
    pushEcho('A dull, velvety warmth settles behind your eyes. Echo biometrics stabilized—but your Architect\'s Eye is fogged for tonight.', '');
  } else if (item.type === 'kiosk') {
    state.kioskUses++;
    sound.playKeypadBeep(true);
    adjustSync(2.2, `Civic Micro-Task #40${state.kioskUses + 1} verified at Kiosk CRM-114`);
  } else if (item.type === 'brownout_terminal') {
    if (state.brownoutActive || state.flags.quest_brownout) {
      showArtifact('mercy_bleed_log');
    } else {
      sound.playKeypadBeep(false);
      pushEcho('UTILITY JUNCTION LOCKED: Directorate encryption active. Wait for the streetlamps to dip during a municipal brownout.', 'warn');
    }
  } else if (item.type === 'ego_tunnel') {
    state.flags.has_ego_tunnel = true;
    world.dynamic.egoTunnelMesh.visible = false;
    showArtifact('ego_tunnel');
  } else if (item.type === 'read_book') {
    if (!state.flags.book_bought) {
      pushEcho('You sit for a moment, listening to the rain. Nothing new to read yet—head out into the Old District.', '');
      return;
    }
    // NIGHT 1 CLIMAX — HAU-734's silent 0.04s packet drop!
    sound.playHauGlitch();
    pushEcho('ECHO TELEMETRY // NIGHTLY UPLOAD ... [PACKET DROPPED: 0.04s — TITLE REDACTED BY LOCAL SUB-PROCESS]', 'hau');
    setTimeout(() => startTriptych('ending'), 1400);
  }
}

// ============================================================================
// INPUT & FIRST-PERSON CONTROLLER
// ============================================================================
const keys = {};
window.addEventListener('keydown', (e) => {
  keys[e.code] = true;
  if (state.mode === 'triptych') {
    if (e.code === 'Space' || e.code === 'Enter') advanceTriptych();
    return;
  }
  if (e.code === 'Escape') {
    if (state.mode === 'modal') closeAllModals();
    else if (state.mode === 'playing') openModal(elSettingsModal);
    return;
  }
  if (state.mode === 'modal') {
    if (e.code === 'KeyE' && !elArtModal.classList.contains('hidden')) closeAllModals();
    if (e.code === 'KeyL' && !elLedgerModal.classList.contains('hidden')) closeAllModals();
    return;
  }
  if (state.mode !== 'playing') return;

  if (e.code === 'KeyE' && focusedInteractable) {
    triggerInteract(focusedInteractable);
  } else if (e.code === 'KeyF') {
    if (state.drankWine) {
      pushEcho('Apathic wine has dulled your Architect\'s Eye for tonight.', '');
    } else {
      state.architectEye = !state.architectEye;
      sound.playEchoChime(false);
      updateArchitectUI();
    }
  } else if (e.code === 'KeyL') {
    openLedger();
  } else if (e.code === 'KeyP') {
    openModal(elSettingsModal);
  }
});
window.addEventListener('keyup', (e) => { keys[e.code] = false; });

let isDragging = false;
let lastMouseX = 0;
let lastMouseY = 0;

canvas.addEventListener('mousedown', (e) => {
  if (state.mode !== 'playing') return;
  isDragging = true;
  lastMouseX = e.clientX;
  lastMouseY = e.clientY;
});
window.addEventListener('mouseup', () => { isDragging = false; });

canvas.addEventListener('dblclick', () => {
  if (state.mode === 'playing' && !document.pointerLockElement) {
    canvas.requestPointerLock?.();
  }
});

let lockGraceUntil = 0;
document.addEventListener('pointerlockchange', () => {
  const locked = document.pointerLockElement === canvas;
  if (locked) lockGraceUntil = performance.now() + 180;
  elClickToLook.classList.toggle('hidden', locked || state.mode !== 'playing');
});

document.addEventListener('mousemove', (e) => {
  if (state.mode !== 'playing') return;
  if (document.pointerLockElement === canvas) {
    if (performance.now() < lockGraceUntil) return;
    const dx = Math.max(-55, Math.min(55, e.movementX));
    const dy = Math.max(-55, Math.min(55, e.movementY));
    state.yaw -= dx * 0.0022;
    state.pitch = Math.max(-0.85, Math.min(0.85, state.pitch - dy * 0.0022));
  } else if (isDragging) {
    const dx = Math.max(-60, Math.min(60, e.clientX - lastMouseX));
    const dy = Math.max(-60, Math.min(60, e.clientY - lastMouseY));
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
    state.yaw -= dx * 0.0032;
    state.pitch = Math.max(-0.85, Math.min(0.85, state.pitch - dy * 0.0032));
  }
});

// UI Buttons
document.querySelectorAll('#title-presets button, #pause-presets button').forEach(btn => {
  btn.addEventListener('click', () => applyPreset(btn.dataset.preset));
});
document.getElementById('btn-start').addEventListener('click', () => {
  sound.init();
  startTriptych('opening');
});
document.getElementById('btn-close-artifact').addEventListener('click', closeAllModals);
document.getElementById('btn-close-keypad').addEventListener('click', closeAllModals);
document.getElementById('btn-close-ledger').addEventListener('click', closeAllModals);
document.getElementById('btn-resume').addEventListener('click', closeAllModals);
document.getElementById('btn-toggle-audio').addEventListener('click', (e) => {
  sound.setMuted(!sound.muted);
  e.target.textContent = `AUDIO: ${sound.muted ? 'OFF' : 'ON'}`;
});

// ============================================================================
// COLLISION & ZONE DETECTION
// ============================================================================
function canMoveTo(nx, nz) {
  const r = 0.36;
  for (const c of world.colliders) {
    if (nx + r > c.minX && nx - r < c.maxX && nz + r > c.minZ && nz - r < c.maxZ) {
      return false;
    }
  }
  return true;
}

function detectZone(x, z) {
  if (z < 4) return { id: 'apartment', label: "JONAS'S APARTMENT · 3F", surface: 'concrete' };
  if (z < 14 && x > 6) return { id: 'unit2b', label: 'UNIT 2B · SEALED ARCHITECT', surface: 'concrete' };
  if (z < 14) return { id: 'hallway', label: 'BUILDING 04 · HALLWAY', surface: 'concrete' };
  if (x < -11 && z >= 38 && z <= 50) return { id: 'bookshop', label: 'BAINBRIDGE BOOKS · SANCTUARY', surface: 'wood' };
  return { id: 'street', label: 'OLD DISTRICT · 4TH STREET', surface: 'wet' };
}

// ============================================================================
// MAIN ANIMATION LOOP
// ============================================================================
let lastTime = performance.now();
let elapsed = 0;

function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  elapsed += dt;

  // Animate 3D rain streaks
  if (world.dynamic.rainGeo) {
    const pos = world.dynamic.rainGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      let y = pos.getY(i) - dt * 13.5;
      if (y < 0) y = 14;
      pos.setY(i, y);
    }
    pos.needsUpdate = true;
  }

  // Subtle Zephyr beacon pulse
  if (world.dynamic.zephyrBeacon) {
    world.dynamic.zephyrBeacon.intensity = 26 + Math.sin(elapsed * 0.9) * 4;
  }

  // City Brownout Cycle (every 30s, dips for 9s)
  if (state.mode === 'playing') {
    state.brownoutClock += dt;
    const cycle = state.brownoutClock % 32;
    const shouldDip = cycle > 23;
    if (shouldDip !== state.brownoutActive) {
      state.brownoutActive = shouldDip;
      elBrownout.classList.toggle('hidden', !shouldDip);
      if (shouldDip) {
        sound.playBrownoutDip();
        if (state.currentZone === 'street') {
          pushEcho('MUNICIPAL POWER DIP DETECTED — Street scanners & utility encryption momentarily degraded.', 'hau');
        }
      }
    }
    const dimFactor = state.brownoutActive ? (0.28 + Math.random() * 0.14) : 1.0;
    for (const sl of world.dynamic.streetLights) {
      sl.light.intensity = sl.baseIntensity * dimFactor;
      sl.cone.material.opacity = 0.075 * dimFactor;
    }
    if (world.dynamic.utilityLight) {
      world.dynamic.utilityLight.intensity = state.brownoutActive ? (3.5 + Math.sin(elapsed * 16) * 1.5) : 0.35;
    }
  }

  // Patrolling 3B-Model Harmonizer along 4th Street
  if (world.dynamic.harmonizer) {
    const hz = 31 + Math.sin(elapsed * 0.34) * 9.5;
    const facingSouth = Math.cos(elapsed * 0.34) >= 0;
    world.dynamic.harmonizer.position.set(-1.5, 0, hz);
    world.dynamic.harmonizer.rotation.y = facingSouth ? 0 : Math.PI;

    const coneOpacity = state.brownoutActive ? 0.025 : 0.11;
    world.dynamic.harmonizerCone.material.opacity = coneOpacity;

    // Check if player walks directly into Harmonizer scan cone while not in brownout
    if (state.mode === 'playing' && !state.brownoutActive && state.currentZone === 'street') {
      state.harmonizerAlertCooldown = Math.max(0, state.harmonizerAlertCooldown - dt);
      const dx = state.playerPos.x - (-1.5);
      const dz = state.playerPos.z - hz;
      const forwardDot = facingSouth ? dz : -dz;
      if (forwardDot > 0.5 && forwardDot < 5.8 && Math.abs(dx) < 1.9 && state.harmonizerAlertCooldown <= 0) {
        state.harmonizerAlertCooldown = 6.5;
        adjustSync(-0.9, 'Harmonizer 3B-unit proximity scan logged irregular gait');
      }
    }
  }

  // Highlight 2057 Walnut Service Conduit during Opening Triptych OR Architect's Eye
  if (world.dynamic.conduitGlow) {
    const showHint = (state.mode === 'triptych' && state.triptychId === 'opening') || state.architectEye;
    world.dynamic.conduitGlow.intensity = showHint ? (2.6 + Math.sin(elapsed * 4) * 0.8) : 0;
  }

  // Camera & Movement by Mode
  if (state.mode === 'title') {
    camera.position.set(Math.sin(elapsed * 0.18) * 0.6, 1.72, 1.6);
    camera.lookAt(-0.4, 1.85, -14);
  } else if (state.mode === 'triptych') {
    // Slow-motion live horizontal drift across Jonas's apartment (Past -> Present)
    const drift = Math.sin(elapsed * 0.25) * 1.1;
    camera.position.set(1.2 - drift, 1.68, 2.3);
    camera.lookAt(0.4 - drift * 0.4, 1.65, -8);
  } else if (state.mode === 'playing') {
    // Keyboard look fallback (Arrow keys)
    if (keys['ArrowLeft']) state.yaw += 1.75 * dt;
    if (keys['ArrowRight']) state.yaw -= 1.75 * dt;
    if (keys['ArrowUp']) state.pitch = Math.min(1.2, state.pitch + 1.2 * dt);
    if (keys['ArrowDown']) state.pitch = Math.max(-1.2, state.pitch - 1.2 * dt);

    const forward = new THREE.Vector3(-Math.sin(state.yaw), 0, -Math.cos(state.yaw));
    const right = new THREE.Vector3(Math.cos(state.yaw), 0, -Math.sin(state.yaw));
    const move = new THREE.Vector3();
    if (keys['KeyW']) move.add(forward);
    if (keys['KeyS']) move.sub(forward);
    if (keys['KeyD']) move.add(right);
    if (keys['KeyA']) move.sub(right);

    const speed = keys['ShiftLeft'] ? 4.8 : 3.2;
    let moving = false;
    if (move.lengthSq() > 0.001) {
      move.normalize().multiplyScalar(speed * dt);
      const nx = state.playerPos.x + move.x;
      const nz = state.playerPos.z + move.z;
      if (canMoveTo(nx, state.playerPos.z)) { state.playerPos.x = nx; moving = true; }
      if (canMoveTo(state.playerPos.x, nz)) { state.playerPos.z = nz; moving = true; }
    }

    // Zone detection & dynamic rain muffling + shop bell!
    const zInfo = detectZone(state.playerPos.x, state.playerPos.z);
    if (zInfo.id !== state.currentZone) {
      const prev = state.currentZone;
      state.currentZone = zInfo.id;
      elZone.textContent = zInfo.label;
      sound.setEnvironment(zInfo.id);
      if (zInfo.id === 'bookshop' && prev === 'street') {
        sound.playShopBell();
        if (!state.enteredBookshopOnce) {
          state.enteredBookshopOnce = true;
          pushEcho('A brass shop bell chimes above the door. In the back stacks, someone freezes and shoves a book behind a shelf.', 'hau');
        }
      }
    }

    // Material-aware footsteps & subtle head-bob
    if (moving) {
      sound.stepTimer += dt;
      if (sound.stepTimer > 0.44) {
        sound.stepTimer = 0;
        sound.playFootstep(zInfo.surface);
      }
    }
    const bob = moving ? Math.sin(elapsed * 9.5) * 0.032 : 0;
    camera.position.set(state.playerPos.x, 1.65 + bob, state.playerPos.z);
    camera.rotation.set(state.pitch, state.yaw, 0, 'YXZ');

    // Find closest looked-at interactable
    const camDir = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
    let best = null;
    let bestScore = Infinity;
    for (const item of world.interactables) {
      if (item.mesh && !item.mesh.visible) continue;
      const dist = camera.position.distanceTo(item.pos);
      if (dist > item.radius) continue;
      const toItem = item.pos.clone().sub(camera.position).normalize();
      const dot = camDir.dot(toItem);
      if (dot > 0.62) {
        const score = dist * (1.2 - dot);
        if (score < bestScore) { bestScore = score; best = item; }
      }
    }
    focusedInteractable = best;
    elReticle.classList.toggle('focus', !!best);
    if (best) {
      elIpTitle.textContent = best.label;
      elIpSub.textContent = best.sublabel;
      elInteract.classList.remove('hidden');
    } else {
      elInteract.classList.add('hidden');
    }
  }

  renderer.render(scene, camera);
}

requestAnimationFrame(animate);
