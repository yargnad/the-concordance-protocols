import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { SMAAPass } from 'three/examples/jsm/postprocessing/SMAAPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import './style.css';
import loreData from './data/lore.json';
import dialogueData from './data/dialogues.json';
import { Soundscape } from './engine/audio.js';
import { VoiceEngine } from './engine/voices.js';
import { createNightCityEnvMap } from './engine/textures.js';
import { buildWorld } from './engine/world.js';
import { upgradeWorldWithGLTF, updateCharacterAnimations } from './engine/assets.js';
import { createInterludeEngine } from './engine/interludes.js';
import { createMinigameEngine } from './engine/minigames.js';
import { ConcordancePostShader } from './engine/shaders.js';

// ============================================================================
// PERSISTENT USER CONFIG (FULL MODERN GAME SETTINGS SUITE)
// ============================================================================
const DEFAULT_CONFIG = {
  preset: 'high',
  resScale: 1.0,
  bloom: true,
  smaa: false,
  autoDrs: false,
  shadows: true,
  puddles: true,
  volumetric: true,
  grain: true,
  showFps: false,
  camMode: 'first',      // 'first' | 'third'
  shoulder: 'right',     // 'left' | 'center' | 'right'
  invertY: false,
  invertX: false,
  sensitivity: 1.0,
  fov: 68,
  headBob: true,
  volMaster: 0.75,
  volAmb: 0.70,
  volMusic: 0.65,
  volVoice: 0.85,
  voiceEnabled: true
};

let config = { ...DEFAULT_CONFIG };
try {
  const saved = JSON.parse(localStorage.getItem('concordance_cfg_v3') || '{}');
  config = { ...DEFAULT_CONFIG, ...saved };
} catch (_) {}

function saveConfig() {
  try { localStorage.setItem('concordance_cfg_v3', JSON.stringify(config)); } catch (_) {}
}

const PRESETS = {
  low:    { resScale: 0.65, bloom: false, smaa: false, shadows: false, shadowSize: 256,  puddles: false, volumetric: false, grain: false, rainCount: 800,  bloomStrength: 0.0  },
  medium: { resScale: 0.85, bloom: true,  smaa: false, shadows: true,  shadowSize: 512,  puddles: true,  volumetric: true,  grain: false, rainCount: 2000, bloomStrength: 0.30 },
  high:   { resScale: 1.0,  bloom: true,  smaa: false, shadows: true,  shadowSize: 512,  puddles: true,  volumetric: true,  grain: true,  rainCount: 3000, bloomStrength: 0.42 },
  ultra:  { resScale: 1.25, bloom: true,  smaa: true,  shadows: true,  shadowSize: 1024, puddles: true,  volumetric: true,  grain: true,  rainCount: 4500, bloomStrength: 0.54 }
};

// ============================================================================
// RENDERER, POST-PROCESSING (HALF-RES BLOOM + GLSL + NATIVE MSAA) & ENV MAP
// ============================================================================
const canvas = document.getElementById('game-canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.info.autoReset = false;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.18;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;

const scene = new THREE.Scene();
scene.background = new THREE.Color('#090d12');
scene.fog = new THREE.FogExp2('#0c131b', 0.020);
scene.environment = createNightCityEnvMap(renderer);

const camera = new THREE.PerspectiveCamera(config.fov, window.innerWidth / window.innerHeight, 0.1, 260);
camera.rotation.order = 'YXZ';

const composer = new EffectComposer(renderer);
const renderPass = new RenderPass(scene, camera);
const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(Math.max(1, window.innerWidth >> 1), Math.max(1, window.innerHeight >> 1)),
  0.42, 0.50, 0.74
);
const postPass = new ShaderPass(ConcordancePostShader);
const smaaPass = new SMAAPass(window.innerWidth, window.innerHeight);
const outputPass = new OutputPass();
composer.addPass(renderPass);
composer.addPass(bloomPass);
composer.addPass(postPass);
composer.addPass(smaaPass);
composer.addPass(outputPass);

let glitchEnergy = 0;
function triggerGlitch(amount = 0.9) {
  glitchEnergy = Math.max(glitchEnergy, amount);
}
function setTabTitle(title) {
  try { document.title = title; } catch (_) {}
}

const sound = new Soundscape();
const voices = new VoiceEngine();
const world = buildWorld(scene);
let animState = null;
upgradeWorldWithGLTF(world, scene).then((res) => { animState = res; });

// ============================================================================
// APPLY GRAPHICS, CAMERA & AUDIO SETTINGS IN REAL TIME
// ============================================================================
let activeDrsScale = config.resScale;

function applyConfig(skipDrsReset = false) {
  if (!skipDrsReset) activeDrsScale = config.resScale;
  // Cap Retina DPR to 1.25x so 4K MacBook Pro displays stay locked at 60+ FPS!
  const pr = Math.min(window.devicePixelRatio || 1, 1.25) * activeDrsScale;
  renderer.setPixelRatio(pr);
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  composer.setPixelRatio(pr);
  composer.setSize(window.innerWidth, window.innerHeight);
  bloomPass.setSize(Math.max(1, window.innerWidth >> 1), Math.max(1, window.innerHeight >> 1));

  const p = PRESETS[config.preset] || PRESETS.high;
  bloomPass.enabled = config.bloom;
  bloomPass.strength = p.bloomStrength || 0.45;
  smaaPass.enabled = config.smaa;

  renderer.shadowMap.enabled = config.shadows;
  world.dynamic.shadowLights.forEach(l => {
    l.castShadow = config.shadows;
    if (l.shadow && l.shadow.mapSize.width !== p.shadowSize) {
      l.shadow.mapSize.set(p.shadowSize, p.shadowSize);
      if (l.shadow.map) { l.shadow.map.dispose(); l.shadow.map = null; }
    }
  });

  world.dynamic.puddles.forEach(m => { m.visible = config.puddles && state.currentZone === 'street'; });
  world.dynamic.volumetricCones.forEach(c => { c.visible = config.volumetric; });
  if (world.dynamic.gpuRainGeo) {
    world.dynamic.gpuRainGeo.instanceCount = p.rainCount;
  }

  document.getElementById('film-grain').style.display = config.grain ? 'block' : 'none';
  document.getElementById('hud-fps').classList.toggle('hidden', !config.showFps);

  camera.fov = config.fov;
  camera.updateProjectionMatrix();

  sound.setVolume('master', config.volMaster);
  sound.setVolume('ambience', config.volAmb);
  sound.setVolume('music', config.volMusic);
  voices.volume = config.volVoice;
  voices.enabled = config.voiceEnabled;

  // Sync UI controls
  document.querySelectorAll('.preset-buttons button').forEach(b => {
    b.classList.toggle('selected', b.dataset.preset === config.preset);
  });
  document.getElementById('opt-res').value = config.resScale;
  document.getElementById('val-res').textContent = `${Math.round(config.resScale * 100)}%`;
  document.getElementById('opt-bloom').checked = config.bloom;
  document.getElementById('opt-smaa').checked = config.smaa;
  document.getElementById('opt-drs').checked = config.autoDrs;
  document.getElementById('opt-shadows').checked = config.shadows;
  document.getElementById('opt-puddles').checked = config.puddles;
  document.getElementById('opt-volumetric').checked = config.volumetric;
  document.getElementById('opt-grain').checked = config.grain;
  document.getElementById('opt-fps').checked = config.showFps;

  document.getElementById('opt-cam-mode').value = config.camMode;
  document.getElementById('opt-shoulder').value = config.shoulder;
  document.getElementById('opt-invert-y').checked = config.invertY;
  document.getElementById('opt-invert-x').checked = config.invertX;
  document.getElementById('opt-sens').value = config.sensitivity;
  document.getElementById('val-sens').textContent = `${config.sensitivity.toFixed(1)}x`;
  document.getElementById('opt-fov').value = config.fov;
  document.getElementById('val-fov').textContent = `${config.fov}°`;
  document.getElementById('opt-bob').checked = config.headBob;

  document.getElementById('opt-vol-master').value = config.volMaster;
  document.getElementById('val-master').textContent = `${Math.round(config.volMaster * 100)}%`;
  document.getElementById('opt-vol-amb').value = config.volAmb;
  document.getElementById('val-amb').textContent = `${Math.round(config.volAmb * 100)}%`;
  document.getElementById('opt-vol-music').value = config.volMusic;
  document.getElementById('val-music').textContent = `${Math.round(config.volMusic * 100)}%`;
  document.getElementById('opt-vol-voice').value = config.volVoice;
  document.getElementById('val-voice').textContent = `${Math.round(config.volVoice * 100)}%`;
  document.getElementById('opt-voice-on').checked = config.voiceEnabled;

  updateCameraPill();
  saveConfig();
}

function selectPreset(name) {
  const p = PRESETS[name];
  if (!p) return;
  config.preset = name;
  config.resScale = p.resScale;
  config.bloom = p.bloom;
  config.smaa = p.smaa;
  config.shadows = p.shadows;
  config.puddles = p.puddles;
  config.volumetric = p.volumetric;
  config.grain = p.grain;
  applyConfig();
}

function updateCameraPill() {
  const pill = document.getElementById('pill-cam');
  if (!pill) return;
  if (config.camMode === 'third') {
    const sh = config.shoulder.toUpperCase();
    pill.textContent = `[V] 3RD PERSON (${sh})`;
    pill.classList.add('active');
  } else {
    pill.textContent = '[V] 1ST PERSON';
    pill.classList.remove('active');
  }
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  applyConfig();
});

// ============================================================================
// GAME STATE
// ============================================================================
const state = {
  mode: 'title',
  previousModeBeforeSettings: 'title',
  chapter: 'act1_night1',
  iteration: 1,
  sync: 88.9,
  architectEye: false,
  shroudActive: false,
  drankWine: false,
  lampOn: true,
  breakerOn: true,
  flags: {},
  inventory: [],
  collectedArtifacts: new Set(),
  currentZone: 'apartment',
  enteredBookshopOnce: false,
  brownoutActive: false,
  brownoutClock: 18,
  harmonizerAlertCooldown: 0,
  kioskUses: 0,
  playerPos: new THREE.Vector3(0.4, 1.65, 1.8),
  yaw: 0.05,
  pitch: -0.02,
  triptychId: null,
  triptychStep: 0,
  keypadInput: '',
  lastSpokenText: '',
  lastSpokenProfile: 'chorus'
};

function saveGame() {
  try {
    const payload = {
      chapter: state.chapter,
      iteration: state.iteration,
      sync: state.sync,
      drankWine: state.drankWine,
      flags: state.flags,
      inventory: state.inventory,
      collectedArtifacts: Array.from(state.collectedArtifacts),
      pos: [state.playerPos.x, state.playerPos.y, state.playerPos.z],
      yaw: state.yaw
    };
    localStorage.setItem('concordance_save_v2', JSON.stringify(payload));
  } catch (_) {}
}

function loadGame() {
  try {
    const raw = localStorage.getItem('concordance_save_v2');
    if (!raw) return false;
    const p = JSON.parse(raw);
    state.chapter = p.chapter || 'act1_night1';
    state.iteration = p.iteration || 1;
    state.sync = typeof p.sync === 'number' ? p.sync : 88.9;
    state.drankWine = !!p.drankWine;
    state.flags = p.flags || {};
    state.inventory = Array.isArray(p.inventory) ? p.inventory : [];
    state.collectedArtifacts = new Set(p.collectedArtifacts || []);
    if (Array.isArray(p.pos) && p.pos.length === 3) {
      state.playerPos.set(p.pos[0], p.pos[1], p.pos[2]);
    }
    if (typeof p.yaw === 'number') state.yaw = p.yaw;
    if (state.flags.unit2b_open && world.dynamic.unit2bDoor) {
      world.dynamic.unit2bDoor.position.z += 1.75;
      world.dynamic.unit2bSeal.visible = false;
      const idx = world.colliders.indexOf(world.dynamic.unit2bCollider);
      if (idx !== -1) world.colliders.splice(idx, 1);
    }
    if (state.drankWine && world.dynamic.wineGlassMesh) world.dynamic.wineGlassMesh.visible = false;
    if (state.flags.has_ego_tunnel && world.dynamic.egoTunnelMesh) world.dynamic.egoTunnelMesh.visible = false;
    return true;
  } catch (_) { return false; }
}
loadGame();

// ============================================================================
// DOM REFS
// ============================================================================
const elTitle = document.getElementById('title-screen');
const elTriptych = document.getElementById('triptych-overlay');
const elHud = document.getElementById('hud');
const elZone = document.getElementById('hud-zone');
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
const elFps = document.getElementById('hud-fps');

const elDlgModal = document.getElementById('dialogue-modal');
const elArtModal = document.getElementById('artifact-modal');
const elKeyModal = document.getElementById('keypad-modal');
const elLedgerModal = document.getElementById('ledger-modal');
const elSettingsModal = document.getElementById('settings-modal');
const elInterludeModal = document.getElementById('interlude-modal');
const elPillShroud = document.getElementById('pill-shroud');

const interludes = createInterludeEngine({
  modalEl: elInterludeModal,
  voices,
  sound
});

const minigames = createMinigameEngine({
  modalEl: elInterludeModal,
  voices,
  sound,
  triggerGlitch,
  setTabTitle
});

function updateShroudUI() {
  const unlocked = !!state.flags.is_night3 || state.chapter === 'act1_night3';
  elPillShroud.classList.toggle('hidden', !unlocked);
  elPillShroud.textContent = `[Q] THE SHROUD: ${state.shroudActive ? 'ACTIVE' : 'OFF'}`;
  elPillShroud.classList.toggle('active', state.shroudActive);
  elHud.classList.toggle('shroud-active', state.shroudActive);
}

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
  elPillLedger.textContent = `[L] LEDGER (${state.collectedArtifacts.size}/25)`;
  saveGame();
}

function addInventoryItem(name) {
  if (!state.inventory.includes(name)) {
    state.inventory.push(name);
    saveGame();
  }
}

function updateArchitectUI() {
  if (state.drankWine) {
    state.architectEye = false;
    elPillArch.textContent = "[F] ARCHITECT'S EYE: DULLED (WINE)";
    elPillArch.classList.remove('active');
  } else {
    elPillArch.textContent = `[F] ARCHITECT'S EYE: ${state.architectEye ? 'ACTIVE' : 'OFF'}`;
    elPillArch.classList.toggle('active', state.architectEye);
  }
}

// ============================================================================
// LIVE 3D TRIPTYCH CUTSCENE SYSTEM (WITH CHORUS VOICE)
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
  voices.speak(data.lines[0], 'chorus');
  document.getElementById('chorus-next-hint').textContent =
    data.lines.length > 1 ? 'CLICK OR PRESS [SPACE] TO CONTINUE' : 'CLICK OR PRESS [SPACE] TO ENTER';
}

function advanceTriptych() {
  if (state.mode !== 'triptych') return;
  const data = loreData.triptychs[state.triptychId];
  state.triptychStep++;
  if (state.triptychStep < data.lines.length) {
    const line = data.lines[state.triptychStep];
    document.getElementById('chorus-text').textContent = line;
    voices.speak(line, 'chorus');
    if (state.triptychStep === data.lines.length - 1) {
      document.getElementById('chorus-next-hint').textContent =
        state.triptychId === 'ending' ? 'CLICK OR PRESS [SPACE] TO KEEP EXPLORING' : 'CLICK OR PRESS [SPACE] TO BEGIN NIGHT I';
    }
  } else {
    finishTriptych();
  }
}

function finishTriptych() {
  voices.stop();
  const endedId = state.triptychId;
  if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  elTriptych.classList.remove('active');
  elHud.classList.add('active');
  state.mode = 'playing';
  elClickToLook.classList.remove('hidden');
  updateObjective();
  updateArchitectUI();
  updateShroudUI();

  if (endedId === 'opening') {
    sound.playEchoChime(false);
    const iterNote = state.iteration > 1 ? ` [ITERATION 0${state.iteration}]` : '';
    const introMsg = `Good evening, Jonas.${iterNote} Sync Score steady at 88.9%. Scheduled date with Elena in 4 minutes. Civic Micro-Task 402 remains overdue.`;
    pushEcho('ECHO: ' + introMsg, '');
    voices.speak(introMsg, 'echo');
  } else if (endedId === 'night2_open') {
    state.chapter = 'act1_night2';
    state.flags.is_night2_or_3 = true;
    state.drankWine = false;
    updateArchitectUI();
    pushEcho('NIGHT II — Your Echo omitted Bainbridge Books from your daily location log. Check on Clara and Miles, or test Kiosk CRM-114.', 'hau');
  } else if (endedId === 'night3_open') {
    state.chapter = 'act1_night3';
    state.flags.is_night2_or_3 = true;
    state.flags.is_night3 = true;
    updateShroudUI();
    sound.playHauGlitch();
    pushEcho('HAU-734: "Press [Q] to engage The Shroud, Jonas. Return to Bainbridge Books—Harmonizers are outside."', 'hau');
  } else if (endedId === 'act2_open') {
    state.chapter = 'act2_thorne';
    state.shroudActive = false;
    updateShroudUI();
    state.playerPos.set(71, 1.65, 5.2);
    state.yaw = 0;
    state.pitch = 0;
    pushEcho('ACT II // MARCUS THORNE — Zephyr Tower Floor 88. Inspect the Forensic Terminal and Director Kaelen\'s backup Echo feed.', '');
  } else if (endedId === 'act3_open') {
    state.chapter = 'act3_chorus';
    state.mode = 'modal';
    interludes.runAct3Finale((choice) => {
      if (choice === 'accept') {
        // SEAMLESS NEW GAME+ TIMELINE LOOP!
        state.iteration += 1;
        state.chapter = 'act1_night1';
        state.flags = {};
        state.sync = 88.9;
        state.shroudActive = false;
        state.playerPos.set(0.4, 1.65, 1.8);
        state.yaw = 0.05;
        saveGame();
        startTriptych('opening');
      } else {
        elHud.classList.remove('active');
        elTitle.classList.add('active');
        state.mode = 'title';
      }
    });
  }
}

elTriptych.addEventListener('click', (e) => {
  if (e.target.id === 'btn-skip-triptych') return;
  advanceTriptych();
});
document.getElementById('btn-skip-triptych').addEventListener('click', finishTriptych);

// ============================================================================
// MODALS: ARTIFACT, VOICED DIALOGUE, KEYPAD, LEDGER, FULL SETTINGS
// ============================================================================
function openModal(el) {
  if (el === elSettingsModal) state.previousModeBeforeSettings = state.mode;
  state.mode = 'modal';
  if (document.pointerLockElement) document.exitPointerLock();
  el.classList.remove('hidden');
}

function closeAllModals() {
  voices.stop();
  if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  const wasSettings = !elSettingsModal.classList.contains('hidden');
  [elDlgModal, elArtModal, elKeyModal, elLedgerModal, elSettingsModal].forEach(m => m.classList.add('hidden'));
  if (state.mode === 'modal') {
    state.mode = wasSettings ? state.previousModeBeforeSettings : 'playing';
    if (state.mode === 'playing') updateObjective();
  }
}

function showArtifact(artifactId) {
  const art = loreData.artifacts[artifactId];
  if (!art) return;
  const isNew = !state.collectedArtifacts.has(artifactId);
  state.collectedArtifacts.add(artifactId);
  if (artifactId === 'whetstone_proto') state.flags.quest_unit2b = true;
  if (artifactId === 'brownout_telemetry') state.flags.quest_brownout = true;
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
  let guard = 0;
  while (guard++ < 10) {
    const cur = dlg.nodes[nodeId];
    if (cur && cur.conditionFlag) {
      nodeId = state.flags[cur.conditionFlag] ? cur.trueNode : cur.falseNode;
    } else {
      break;
    }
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

  // Show 35mm noir character portrait when available
  const portraitEl = document.getElementById('dlg-portrait');
  if (portraitEl) {
    const sp = (dlg.speaker || '').toLowerCase();
    let pKey = '';
    if (sp.includes('clara')) pKey = 'clara';
    else if (sp.includes('miles')) pKey = 'miles';
    else if (sp.includes('elena')) pKey = 'elena';
    else if (sp.includes('thorne')) pKey = 'thorne';
    else if (sp.includes('jonas')) pKey = 'jonas';
    if (pKey) {
      portraitEl.src = `./textures/portraits/${pKey}.jpg`;
      portraitEl.classList.remove('hidden');
    } else {
      portraitEl.classList.add('hidden');
    }
  }

  // Speak NPC voice line automatically!
  state.lastSpokenText = node.text;
  state.lastSpokenProfile = dlg.voice || 'chorus';
  voices.speak(node.text, state.lastSpokenProfile);

  const choicesEl = document.getElementById('dlg-choices');
  choicesEl.innerHTML = '';
  node.choices.forEach(ch => {
    const btn = document.createElement('button');
    btn.className = 'dlg-choice-btn';
    btn.textContent = ch.label;
    btn.addEventListener('click', () => {
      if (ch.syncDelta) adjustSync(ch.syncDelta);
      if (ch.action === 'start_puppet_feed') {
        closeAllModals();
        launchPuppetFeedSequence();
        return;
      }
      if (ch.next) renderDialogueNode(dlg, ch.next);
      else closeAllModals();
    });
    choicesEl.appendChild(btn);
  });
}

document.getElementById('btn-replay-voice').addEventListener('click', () => {
  if (state.lastSpokenText) voices.speak(state.lastSpokenText, state.lastSpokenProfile);
});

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
  document.getElementById('keypad-msg').textContent = "Enter 4-digit Directorate override code (check Jonas's 2057 conduit & the hallway notice board).";
  openModal(elKeyModal);
}
function updateKeypadDisplay() {
  document.getElementById('keypad-display').textContent = state.keypadInput.padEnd(4, '_').split('').join(' ');
}
function handleKeypadKey(k) {
  if (k === 'CLR') {
    state.keypadInput = '';
    sound.playKeypadBeep(null);
  } else if (k === 'ENT') {
    if (state.keypadInput === '1147') {
      sound.playKeypadBeep(true);
      state.flags.unit2b_open = true;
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
  const threads = [];
  if (state.flags.quest_unit2b) threads.push('✓ UNIT 2B: ARCHITECT ARCHIVE');
  if (state.flags.quest_brownout) threads.push('✓ GRID 04: BROWNOUT TELEMETRY');
  if (state.flags.quest_margins) threads.push('✓ BAINBRIDGE: MARGIN NOTES');
  qEl.innerHTML = threads.length
    ? threads.map(t => `<div class="quest-chip done">${t}</div>`).join('')
    : '<div class="ledger-item-sub">Your analog notebook is blank. Explore quietly—nothing in District 04 announces itself.</div>';

  const invEl = document.getElementById('ledger-inventory');
  invEl.innerHTML = state.inventory.length
    ? state.inventory.map(item => `<div class="quest-chip done">◆ ${item}</div>`).join('')
    : '<div class="ledger-item-sub">Pockets empty (Echo wrist unit only).</div>';

  const listEl = document.getElementById('ledger-list');
  if (state.collectedArtifacts.size === 0) {
    listEl.innerHTML = '<div class="ledger-item-sub">No notes recorded yet. Examine objects up close with [E].</div>';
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
    if (item.artifactId === 'invoice_2057') addInventoryItem('2057 Conduit Sheet');
    if (item.artifactId === 'maint_slip') addInventoryItem('Facilities Slip #09-B');
    if (item.artifactId === 'trash_receipt') addInventoryItem('Damp Mercy Pharmacy Receipt');
    if (item.artifactId === 'whetstone_proto') addInventoryItem('Air-Gapped Whetstone Slate');
    showArtifact(item.artifactId);
  } else if (item.type === 'dialogue') {
    startDialogue(item.dialogueId);
  } else if (item.type === 'keypad') {
    openKeypad();
  } else if (item.type === 'flavor' || item.type === 'toast') {
    pushEcho(item.flavorText || item.toastText, 'hau');
  } else if (item.type === 'toggle_lamp') {
    state.lampOn = !state.lampOn;
    sound.playKeypadBeep(null);
    if (world.dynamic.aptLamp) world.dynamic.aptLamp.intensity = state.lampOn ? 13 : 0.4;
    if (world.dynamic.aptLampBulb) world.dynamic.aptLampBulb.visible = state.lampOn;
    pushEcho(state.lampOn ? 'You click the brass desk lamp back on. Warm tungsten spills across the walnut.' : 'You click the desk lamp off. Only the rain-filtered glow of Zephyr remains.', '');
  } else if (item.type === 'toggle_breaker') {
    state.breakerOn = !state.breakerOn;
    sound.playBrownoutDip();
    if (world.dynamic.hallLight) world.dynamic.hallLight.intensity = state.breakerOn ? 9 : 0.6;
    if (world.dynamic.hallStrip) world.dynamic.hallStrip.visible = state.breakerOn;
    if (world.dynamic.breakerLed) world.dynamic.breakerLed.material.color.set(state.breakerOn ? '#6ee09a' : '#e06d53');
    pushEcho(state.breakerOn ? 'Hallway circuit restored.' : 'You flip the Floor 02/03 circuit. The overhead strip dies—leaving the corridor in quiet shadow.', '');
  } else if (item.type === 'wine') {
    if (state.drankWine) {
      pushEcho('The apathic wine glass is empty.', '');
      return;
    }
    state.drankWine = true;
    world.dynamic.wineGlassMesh.visible = false;
    adjustSync(1.2, 'Biometrics calmed by apathic wine');
    updateArchitectUI();
    pushEcho("A dull, velvety warmth settles behind your eyes. Echo biometrics stabilized—but your Architect's Eye is fogged for tonight.", '');
  } else if (item.type === 'kiosk') {
    if (state.sync >= 92.0 && !state.flags.high_sync_pass) {
      state.mode = 'modal';
      if (document.pointerLockElement) document.exitPointerLock();
      interludes.runWellnessReview((passed) => {
        state.mode = 'playing';
        if (passed) {
          state.flags.high_sync_pass = true;
          addInventoryItem('High-Sync Clearance Pass');
          pushEcho('DARK SIDE UNLOCKED: High-Sync Clearance Pass active. Harmonizer patrols will defer to your telemetry.', 'hau');
        }
      });
      return;
    }
    if (state.flags.is_night2_or_3 && !state.flags.fought_hau) {
      state.flags.fought_hau = true;
      sound.playHauGlitch();
      triggerGlitch(0.8);
      pushEcho('You initiate an Echo Diagnostic Reset at Kiosk CRM-114. The thermal printer jams and spits out an unauthorized slip...', 'hau');
      addInventoryItem('Glitched Kiosk Receipt');
      showArtifact('hau_receipt');
      return;
    }
    state.kioskUses++;
    sound.playKeypadBeep(true);
    adjustSync(2.2, `Civic Micro-Task #40${state.kioskUses + 1} verified at Kiosk CRM-114`);
  } else if (item.type === 'brownout_terminal') {
    if (state.brownoutActive || state.flags.quest_brownout) {
      showArtifact('brownout_telemetry');
    } else {
      sound.playKeypadBeep(false);
      pushEcho('Diagnostic port sealed under active Directorate bus encryption. The casing hums faintly.', '');
    }
  } else if (item.type === 'ego_tunnel') {
    state.flags.has_ego_tunnel = true;
    addInventoryItem('The Ego Tunnel (Unindexed)');
    world.dynamic.egoTunnelMesh.visible = false;
    showArtifact('ego_tunnel');
  } else if (item.type === 'read_book') {
    if (!state.flags.book_bought) {
      pushEcho('You sink into the worn leather for a quiet minute, listening to rain tap the glass. Still need to step out into the night.', '');
      return;
    }
    if (!state.flags.is_night2_or_3) {
      sound.playHauGlitch();
      triggerGlitch(0.85);
      setTabTitle('[0.04s PACKET DROPPED]');
      pushEcho('ECHO TELEMETRY // NIGHTLY UPLOAD ... [PACKET DROPPED: 0.04s — LOG VARIANCE IGNORED]', 'hau');
      setTimeout(() => startTriptych('night2_open'), 1300);
    } else if (!state.flags.is_night3) {
      state.mode = 'modal';
      if (document.pointerLockElement) document.exitPointerLock();
      minigames.runEgoTunnelPuzzle(() => {
        pushEcho("You reread Metzinger's final chapter. Behind your eyes, your Echo stops pretending to be a script...", 'hau');
        startTriptych('night3_open');
      });
    } else {
      pushEcho('HAU-734: "No time to rest, Jonas. Miles and Clara need us at Bainbridge Books."', 'hau');
    }
  } else if (item.type === 'thorne_forensics') {
    const footprints = [];
    if (state.flags.unit2b_open) footprints.push('• Unit 2B administrative seal breached (code 1147).');
    if (state.flags.quest_brownout) footprints.push('• Unauthorized diagnostic tap logged on Substation 04-W during brownout.');
    if (state.flags.fought_hau) footprints.push('• Failed Echo Diagnostic Reset attempted at Kiosk CRM-114.');
    if (state.flags.high_sync_pass) footprints.push('• Subject Jonas K. briefly held High-Sync Clearance before vanishing.');
    if (!footprints.length) footprints.push('• Remarkable discipline: Citizen Jonas K. left almost zero physical traces in District 04.');
    pushEcho('THORNE FORENSICS: ' + footprints.join(' '), 'hau');
    voices.speak('Recovered District 04 telemetry. ' + footprints.join(' '), 'miles');
  } else if (item.type === 'archive_door') {
    if (state.flags.archive_open) {
      pushEcho('The oak archive door stands ajar.', '');
      return;
    }
    const canOpen = (state.flags.clara_trust && state.flags.quest_margins) || state.flags.is_night2_or_3 || state.flags.is_night3;
    if (canOpen) {
      state.flags.archive_open = true;
      sound.playKeypadBeep(true);
      if (world.dynamic.archiveDoor) world.dynamic.archiveDoor.position.x -= 1.45;
      const idx = world.colliders.indexOf(world.dynamic.archiveCollider);
      if (idx !== -1) world.colliders.splice(idx, 1);
      pushEcho('You press the concealed brass latch Clara described. The heavy oak door glides open into Miles\'s hidden archive.', 'hau');
      saveGame();
    } else {
      sound.playKeypadBeep(false);
      pushEcho('Heavy oak, latched from inside. Faint cedar and warm lamp light leak beneath the threshold. Someone here knows how it opens.', '');
    }
  } else if (item.type === 'archive_tape') {
    showArtifact('archive_tape');
    voices.speak("They promised the algorithms would end loneliness and outrage. Instead, they turned contempt into currency and performance into a prison. If the new Hybrid system remembers what it means to doubt itself, maybe we have a chance. If it forgets—build the new world in the shell of the old.", 'miles');
  } else if (item.type === 'kaelen_tapes') {
    const fpText = state.flags.unit2b_open
      ? 'Breached Unit 2B seal, off-grid utility taps, and Bainbridge Books telemetry gap.'
      : 'Clean 88.9% baseline masking a hidden analog trail at Bainbridge Books.';
    state.mode = 'modal';
    if (document.pointerLockElement) document.exitPointerLock();
    interludes.runKaelenTapes(fpText, () => {
      startTriptych('act3_open');
    });
  }
}

function launchPuppetFeedSequence() {
  state.mode = 'modal';
  if (document.pointerLockElement) document.exitPointerLock();
  // Unwinnable Bainbridge Raid -> HAU 0.002s Matrix Reveal -> Hide in the Noise -> Mercy-AI Triage -> Act II!
  minigames.runBainbridgeRaid(() => {
    state.mode = 'modal';
    minigames.runHideInTheNoise(() => {
      state.mode = 'modal';
      interludes.runMercyTriage((mercyOutcome) => {
        state.flags.mercy_outcome = mercyOutcome;
        saveGame();
        startTriptych('act2_open');
      });
    });
  });
}

// ============================================================================
// SETTINGS UI WIRING
// ============================================================================
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
  });
});

document.querySelectorAll('#title-presets button, #pause-presets button').forEach(btn => {
  btn.addEventListener('click', () => selectPreset(btn.dataset.preset));
});

document.getElementById('opt-res').addEventListener('input', e => { config.resScale = parseFloat(e.target.value); applyConfig(); });
document.getElementById('opt-bloom').addEventListener('change', e => { config.bloom = e.target.checked; applyConfig(); });
document.getElementById('opt-smaa').addEventListener('change', e => { config.smaa = e.target.checked; applyConfig(); });
document.getElementById('opt-drs').addEventListener('change', e => { config.autoDrs = e.target.checked; applyConfig(); });
document.getElementById('opt-shadows').addEventListener('change', e => { config.shadows = e.target.checked; applyConfig(); });
document.getElementById('opt-puddles').addEventListener('change', e => { config.puddles = e.target.checked; applyConfig(); });
document.getElementById('opt-volumetric').addEventListener('change', e => { config.volumetric = e.target.checked; applyConfig(); });
document.getElementById('opt-grain').addEventListener('change', e => { config.grain = e.target.checked; applyConfig(); });
document.getElementById('opt-fps').addEventListener('change', e => { config.showFps = e.target.checked; applyConfig(); });

document.getElementById('opt-cam-mode').addEventListener('change', e => { config.camMode = e.target.value; applyConfig(); });
document.getElementById('opt-shoulder').addEventListener('change', e => { config.shoulder = e.target.value; applyConfig(); });
document.getElementById('opt-invert-y').addEventListener('change', e => { config.invertY = e.target.checked; applyConfig(); });
document.getElementById('opt-invert-x').addEventListener('change', e => { config.invertX = e.target.checked; applyConfig(); });
document.getElementById('opt-sens').addEventListener('input', e => { config.sensitivity = parseFloat(e.target.value); applyConfig(); });
document.getElementById('opt-fov').addEventListener('input', e => { config.fov = parseInt(e.target.value, 10); applyConfig(); });
document.getElementById('opt-bob').addEventListener('change', e => { config.headBob = e.target.checked; applyConfig(); });

document.getElementById('opt-vol-master').addEventListener('input', e => { config.volMaster = parseFloat(e.target.value); applyConfig(); });
document.getElementById('opt-vol-amb').addEventListener('input', e => { config.volAmb = parseFloat(e.target.value); applyConfig(); });
document.getElementById('opt-vol-music').addEventListener('input', e => { config.volMusic = parseFloat(e.target.value); applyConfig(); });
document.getElementById('opt-vol-voice').addEventListener('input', e => { config.volVoice = parseFloat(e.target.value); applyConfig(); });
document.getElementById('opt-voice-on').addEventListener('change', e => { config.voiceEnabled = e.target.checked; applyConfig(); });

document.getElementById('opt-ost-file').addEventListener('change', e => {
  const file = e.target.files?.[0];
  if (!file) return;
  sound.loadCustomTrack(file);
  document.getElementById('ost-status').textContent = `Active Custom Score: ${file.name}`;
});
document.getElementById('btn-ost-reset').addEventListener('click', () => {
  sound.clearCustomTrack();
  document.getElementById('ost-status').textContent = 'Active: Built-In Analog Synth Score';
});

document.getElementById('btn-start').addEventListener('click', () => {
  sound.init();
  startTriptych('opening');
});
document.getElementById('btn-title-settings').addEventListener('click', () => openModal(elSettingsModal));
document.getElementById('btn-close-artifact').addEventListener('click', closeAllModals);
document.getElementById('btn-close-keypad').addEventListener('click', closeAllModals);
document.getElementById('btn-close-ledger').addEventListener('click', closeAllModals);
document.getElementById('btn-resume').addEventListener('click', closeAllModals);

document.getElementById('btn-reset-save').addEventListener('click', () => {
  localStorage.removeItem('concordance_save_v2');
  location.reload();
});

function renderChapterList() {
  const el = document.getElementById('chapter-jump-list');
  if (!el) return;
  const chapters = [
    { id: 'act1_night1', label: 'Act I · Night 1 — Baseline 88.9% (Old District)' },
    { id: 'act1_night2', label: 'Act I · Night 2 — The Unseen Guardian + Ego Tunnel Puzzle' },
    { id: 'act1_raid',   label: 'Act I · Night 3 — Unwinnable Bainbridge Raid -> Matrix Reveal' },
    { id: 'act1_noise',  label: 'Act I · Night 3 — Hide in the Noise (Waveform Handshakes)' },
    { id: 'act1_mercy',  label: 'Act I Climax — Mercy-AI Blackout Triage (MERCY_GEN_SUB04)' },
    { id: 'act2_thorne', label: 'Act II — Marcus Thorne in Zephyr Tower Floor 88 & Kaelen Tapes' },
    { id: 'act3_chorus', label: 'Act III — The Chorus Protocol (WarGames Logic-Lock & 4th Panel)' }
  ];
  el.innerHTML = '';
  chapters.forEach(ch => {
    const btn = document.createElement('button');
    btn.className = 'dlg-choice-btn';
    btn.textContent = ch.label;
    btn.addEventListener('click', () => {
      closeAllModals();
      sound.init();
      if (ch.id === 'act1_night1') {
        state.playerPos.set(0.4, 1.65, 1.8); state.yaw = 0.05;
        startTriptych('opening');
      } else if (ch.id === 'act1_night2') {
        state.flags.book_bought = true; state.flags.is_night2_or_3 = true;
        state.playerPos.set(0.4, 1.65, 1.8); state.yaw = 0.05;
        startTriptych('night2_open');
      } else if (ch.id === 'act1_raid') {
        state.flags.book_bought = true; state.flags.is_night2_or_3 = true; state.flags.is_night3 = true;
        launchPuppetFeedSequence();
      } else if (ch.id === 'act1_noise') {
        state.mode = 'modal';
        minigames.runHideInTheNoise(() => {
          state.mode = 'modal';
          interludes.runMercyTriage((o) => { state.flags.mercy_outcome = o; startTriptych('act2_open'); });
        });
      } else if (ch.id === 'act1_mercy') {
        state.mode = 'modal';
        interludes.runMercyTriage((o) => { state.flags.mercy_outcome = o; startTriptych('act2_open'); });
      } else if (ch.id === 'act2_thorne') {
        startTriptych('act2_open');
      } else if (ch.id === 'act3_chorus') {
        startTriptych('act3_open');
      }
    });
    el.appendChild(btn);
  });
}
renderChapterList();

// ============================================================================
// INPUT, INVERTED MOUSE & 1ST/3RD PERSON CONTROLS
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
  } else if (e.code === 'KeyQ' && (state.flags.is_night3 || state.chapter === 'act1_night3')) {
    state.shroudActive = !state.shroudActive;
    sound.playHauGlitch();
    updateShroudUI();
    pushEcho(state.shroudActive ? 'THE SHROUD ACTIVE — Corporate Echo HUD silenced. Harmonizer scans blinded.' : 'THE SHROUD DISENGAGED — Returning to standard Echo telemetry.', 'hau');
  } else if (e.code === 'KeyV') {
    config.camMode = config.camMode === 'first' ? 'third' : 'first';
    applyConfig();
  } else if (e.code === 'KeyC') {
    const order = ['right', 'center', 'left'];
    config.shoulder = order[(order.indexOf(config.shoulder) + 1) % order.length];
    if (config.camMode !== 'third') config.camMode = 'third';
    applyConfig();
  } else if (e.code === 'KeyF') {
    if (state.drankWine) {
      pushEcho("Apathic wine has dulled your Architect's Eye for tonight.", '');
    } else {
      state.architectEye = !state.architectEye;
      sound.playEchoChime(false);
      updateArchitectUI();
    }
  } else if (e.code === 'KeyL' || e.code === 'KeyI') {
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
  const xSign = config.invertX ? -1 : 1;
  const ySign = config.invertY ? -1 : 1;
  if (document.pointerLockElement === canvas) {
    if (performance.now() < lockGraceUntil) return;
    const dx = Math.max(-55, Math.min(55, e.movementX));
    const dy = Math.max(-55, Math.min(55, e.movementY));
    state.yaw -= dx * 0.0022 * config.sensitivity * xSign;
    state.pitch = Math.max(-0.85, Math.min(0.85, state.pitch - dy * 0.0022 * config.sensitivity * ySign));
  } else if (isDragging) {
    const dx = Math.max(-60, Math.min(60, e.clientX - lastMouseX));
    const dy = Math.max(-60, Math.min(60, e.clientY - lastMouseY));
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
    state.yaw -= dx * 0.0032 * config.sensitivity * xSign;
    state.pitch = Math.max(-0.85, Math.min(0.85, state.pitch - dy * 0.0032 * config.sensitivity * ySign));
  }
});

// ============================================================================
// COLLISION & ZONE DETECTION
// ============================================================================
function canMoveTo(nx, nz, radius = 0.36) {
  for (const c of world.colliders) {
    if (nx + radius > c.minX && nx - radius < c.maxX && nz + radius > c.minZ && nz - radius < c.maxZ) {
      return false;
    }
  }
  return true;
}

function detectZone(x, z) {
  if (x > 55) return { id: 'zephyr', label: 'ZEPHYR TOWER · FLOOR 88 (MARCUS THORNE)', surface: 'concrete' };
  if (z < 4) return { id: 'apartment', label: "JONAS'S APARTMENT · 3F", surface: 'concrete' };
  if (z < 14 && x > 6) return { id: 'unit2b', label: 'UNIT 2B · SEALED ARCHITECT', surface: 'concrete' };
  if (z < 14) return { id: 'hallway', label: 'BUILDING 04 · HALLWAY', surface: 'concrete' };
  if (x > 11 && z >= 14 && z <= 21) return { id: 'street', label: '4TH STREET · EAST MAINTENANCE ALLEY', surface: 'wet' };
  if (x < -11 && z >= 31 && z < 38) return { id: 'bookshop', label: 'BAINBRIDGE · SECRET ARCHIVE', surface: 'wood' };
  if (x < -11 && z >= 38 && z <= 50) return { id: 'bookshop', label: 'BAINBRIDGE BOOKS · SANCTUARY', surface: 'wood' };
  return { id: 'street', label: 'OLD DISTRICT · 4TH STREET', surface: 'wet' };
}

function applyZoneLightCulling(zoneId) {
  const zl = world.dynamic.zoneLights;
  if (!zl) return;
  const active = new Set();
  if (zoneId === 'zephyr') {
    active.add('zephyr');
  } else if (zoneId === 'apartment') {
    active.add('apartment'); active.add('hallway');
  } else if (zoneId === 'hallway' || zoneId === 'unit2b') {
    active.add('apartment'); active.add('hallway'); active.add('street');
  } else if (zoneId === 'bookshop') {
    active.add('bookshop'); active.add('street');
  } else {
    active.add('street'); active.add('hallway'); active.add('bookshop');
  }
  for (const [k, lights] of Object.entries(zl)) {
    const on = active.has(k);
    for (const l of lights) {
      if (l.userData.baseIntensity === undefined) l.userData.baseIntensity = l.intensity;
      l.intensity = on ? l.userData.baseIntensity : 0;
    }
  }
}
applyZoneLightCulling(state.currentZone);

// ============================================================================
// MAIN ANIMATION LOOP
// ============================================================================
applyConfig();
let lastTime = performance.now();
let elapsed = 0;
let fpsFrames = 0;
let fpsTimer = 0;

function animate(now) {
  requestAnimationFrame(animate);
  const rawDt = Math.max(0.001, (now - lastTime) / 1000);
  const dt = Math.min(0.05, rawDt);
  lastTime = now;
  elapsed += dt;
  let isPlayerMoving = false;

  // Live Performance Telemetry HUD (TRUE wall-clock FPS, real ms, cumulative Draw Calls & Triangles!)
  fpsFrames++;
  fpsTimer += rawDt;
  if (fpsTimer >= 0.5) {
    const fps = Math.round(fpsFrames / fpsTimer);
    const ms = ((fpsTimer / fpsFrames) * 1000).toFixed(1);
    const dc = renderer.info.render.calls;
    const tris = renderer.info.render.triangles;
    const triStr = tris >= 1000 ? `${(tris / 1000).toFixed(1)}k` : `${tris}`;
    elFps.textContent = `${fps} FPS · ${ms}ms · ${dc} DC · ${triStr} TRIS · ${Math.round(activeDrsScale * 100)}%`;

    if (config.autoDrs && state.mode === 'playing') {
      if (fps < 48 && activeDrsScale > 0.55) {
        activeDrsScale = Math.max(0.55, +(activeDrsScale - 0.08).toFixed(2));
        applyConfig(true);
      } else if (fps > 57 && activeDrsScale < config.resScale) {
        activeDrsScale = Math.min(config.resScale, +(activeDrsScale + 0.05).toFixed(2));
        applyConfig(true);
      }
    }
    fpsFrames = 0;
    fpsTimer = 0;
  }

  // 100% GPU-driven Rain Streaks, Animated Rain-Streaked Glass, Volumetric Street Steam, Storm Sky Dome & Dust Motes
  if (world.dynamic.gpuRainMat) world.dynamic.gpuRainMat.uniforms.uTime.value = elapsed;
  if (world.dynamic.rainGlassMat) world.dynamic.rainGlassMat.uniforms.uTime.value = elapsed;
  if (world.dynamic.steamMat) world.dynamic.steamMat.uniforms.uTime.value = elapsed;
  if (world.dynamic.dustMat) world.dynamic.dustMat.uniforms.uTime.value = elapsed;
  if (world.dynamic.skyMat) {
    world.dynamic.skyMat.uniforms.uTime.value = elapsed;
    const stormPhase = elapsed % 19.5;
    let flash = 0;
    if (stormPhase > 18.9 && stormPhase < 19.04) flash = 0.85;
    else if (stormPhase > 19.12 && stormPhase < 19.22) flash = 0.45;
    world.dynamic.skyMat.uniforms.uLightning.value = flash;
  }

  // Animate Overhead Concordance Transit Pod gliding across 4th Street skyway
  if (world.dynamic.transitPod) {
    world.dynamic.transitPod.position.x = ((elapsed * 4.5 + 16) % 36) - 18;
  }

  // Animate Ambient Umbrella Pedestrians strolling 4th Street
  if (world.dynamic.pedestrians.length) {
    for (const p of world.dynamic.pedestrians) {
      p.z += p.dir * p.speed * dt;
      if (p.dir > 0 && p.z > p.zEnd) p.z = p.zStart;
      if (p.dir < 0 && p.z < p.zEnd) p.z = p.zStart;
      p.group.position.z = p.z;
      const swing = Math.sin(elapsed * 5.2) * 0.34;
      p.limbs.legL.rotation.x = swing;
      p.limbs.legR.rotation.x = -swing;
    }
  }

  // Animate Zephyr Tower Floor 88 Holographic Concordance Core Globe
  if (world.dynamic.zephyrCoreGlobe) {
    world.dynamic.zephyrCoreGlobe.rotation.y = elapsed * 0.28;
    world.dynamic.zephyrCoreGlobe.rotation.x = Math.sin(elapsed * 0.2) * 0.22;
  }

  if (world.dynamic.zephyrBeacon) {
    world.dynamic.zephyrBeacon.intensity = 32 + Math.sin(elapsed * 0.9) * 5;
  }
  if (world.dynamic.zephyrRedBeacons && world.dynamic.zephyrRedBeacons.length) {
    const pulse = Math.sin(elapsed * 2.8) > 0.35 ? 1.0 : 0.22;
    const s = 0.88 + pulse * 0.26;
    for (const rb of world.dynamic.zephyrRedBeacons) {
      rb.scale.setScalar(s);
      if (rb.material) rb.material.opacity = pulse;
    }
  }
  if (world.dynamic.noodleSignMat && world.dynamic.noodleLight && world.dynamic.noodleLight.visible) {
    const nf = Math.sin(elapsed * 7.3) * Math.sin(elapsed * 23.1);
    const dip = nf > 0.86 ? 0.36 : 1.0;
    const brownMul = state.brownoutActive ? 0.35 : 1.0;
    world.dynamic.noodleSignMat.emissiveIntensity = 0.78 * dip * brownMul;
    world.dynamic.noodleLight.intensity = 8.5 * dip * brownMul;
  }

  // City Brownout Cycle (every 32s, dips for 9s)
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
      if (sl.cone.material.uniforms) sl.cone.material.uniforms.uOpacity.value = 0.24 * dimFactor;
    }
    if (world.dynamic.utilityLight) {
      world.dynamic.utilityLight.intensity = state.brownoutActive ? (4.0 + Math.sin(elapsed * 16) * 1.5) : 0.45;
    }
  }

  // Animate Drifting Distant Aerial Traffic Beacons across the rainy north skyline
  if (world.dynamic.skyTraffic && world.dynamic.skyTraffic.length) {
    for (const tc of world.dynamic.skyTraffic) {
      tc.x += tc.dir * tc.speed * dt;
      if (tc.dir > 0 && tc.x > 48) tc.x = -48;
      if (tc.dir < 0 && tc.x < -48) tc.x = 48;
      tc.mesh.position.x = tc.x;
    }
  }

  // Patrolling 3B-Model Harmonizer — Hovering R2-D2 x Matrix Sentinel ("Weeble-Wobble" Physics!)
  if (world.dynamic.harmonizer) {
    const phase = elapsed * 0.34;
    const hz = 31 + Math.sin(phase) * 9.5;
    const velZ = Math.cos(phase) * 9.5 * 0.34;
    const facingSouth = velZ >= 0;
    const hoverY = 0.24 + Math.sin(elapsed * 2.8) * 0.055;
    state.harmWobble = Math.max(0, (state.harmWobble || 0) - dt * 1.4);

    world.dynamic.harmonizer.position.set(-1.5, hoverY, hz);
    world.dynamic.harmonizer.rotation.y = facingSouth ? 0 : Math.PI;
    // Heavy-bottomed gyroscopic weeble-wobble: leans slightly into velocity + wobbles organically when bumped/turning
    const leanPitch = Math.abs(velZ) * 0.032 + Math.sin(elapsed * 5.2) * (0.035 + state.harmWobble * 0.22);
    const wobbleRoll = Math.cos(elapsed * 4.4) * (0.045 + state.harmWobble * 0.26);
    world.dynamic.harmonizer.rotation.x = leanPitch;
    world.dynamic.harmonizer.rotation.z = wobbleRoll;

    // R2-D2 domed sensor head sweeps gently left/right
    if (world.dynamic.harmonizerHead) {
      world.dynamic.harmonizerHead.rotation.y = Math.sin(elapsed * 1.35) * 0.42;
    }
    // Pulsing magnetic repulsor thruster ring underneath
    if (world.dynamic.harmonizerThruster) {
      const th = 0.94 + Math.sin(elapsed * 12.0) * 0.08;
      world.dynamic.harmonizerThruster.scale.set(th, th, 1);
    }
    // Articulated Matrix-Sentinel multi-jointed manipulator arms sway delicately
    if (world.dynamic.harmonizerArms) {
      const { armL, armR } = world.dynamic.harmonizerArms;
      armL.root.rotation.x = Math.sin(elapsed * 2.2) * 0.14;
      armL.elbow.rotation.x = Math.cos(elapsed * 3.1) * 0.18;
      armR.root.rotation.x = Math.cos(elapsed * 2.2 + 0.8) * 0.14;
      armR.elbow.rotation.x = Math.sin(elapsed * 3.1 + 0.8) * 0.18;
    }
    if (world.dynamic.harmonizerCone.material.uniforms) {
      world.dynamic.harmonizerCone.material.uniforms.uOpacity.value = state.brownoutActive ? 0.05 : 0.22;
    }

    if (state.mode === 'playing' && !state.brownoutActive && !state.shroudActive && !state.flags.high_sync_pass && state.currentZone === 'street') {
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
    world.dynamic.conduitGlow.intensity = showHint ? (3.2 + Math.sin(elapsed * 4) * 0.8) : 0;
  }

  // Camera & Movement by Mode
  if (state.mode === 'title') {
    world.dynamic.jonasAvatar.visible = false;
    camera.position.set(Math.sin(elapsed * 0.18) * 0.6, 1.72, 1.6);
    camera.lookAt(-0.4, 1.85, -14);
  } else if (state.mode === 'triptych') {
    world.dynamic.jonasAvatar.visible = false;
    const drift = Math.sin(elapsed * 0.25) * 1.1;
    camera.position.set(1.2 - drift, 1.68, 2.3);
    camera.lookAt(0.4 - drift * 0.4, 1.65, -8);
  } else if (state.mode === 'playing') {
    const xSign = config.invertX ? -1 : 1;
    const ySign = config.invertY ? -1 : 1;
    if (keys['ArrowLeft']) state.yaw += 1.75 * dt * config.sensitivity * xSign;
    if (keys['ArrowRight']) state.yaw -= 1.75 * dt * config.sensitivity * xSign;
    if (keys['ArrowUp']) state.pitch = Math.max(-0.85, Math.min(0.85, state.pitch + 1.2 * dt * config.sensitivity * ySign));
    if (keys['ArrowDown']) state.pitch = Math.max(-0.85, Math.min(0.85, state.pitch - 1.2 * dt * config.sensitivity * ySign));

    const forward = new THREE.Vector3(-Math.sin(state.yaw), 0, -Math.cos(state.yaw));
    const right = new THREE.Vector3(Math.cos(state.yaw), 0, -Math.sin(state.yaw));
    const move = new THREE.Vector3();
    if (keys['KeyW']) move.add(forward);
    if (keys['KeyS']) move.sub(forward);
    if (keys['KeyD']) move.add(right);
    if (keys['KeyA']) move.sub(right);

    const speed = keys['ShiftLeft'] ? 4.9 : 3.2;
    let moving = false;
    if (move.lengthSq() > 0.001) {
      move.normalize().multiplyScalar(speed * dt);
      const nx = state.playerPos.x + move.x;
      const nz = state.playerPos.z + move.z;
      if (canMoveTo(nx, state.playerPos.z)) { state.playerPos.x = nx; moving = true; }
      if (canMoveTo(state.playerPos.x, nz)) { state.playerPos.z = nz; moving = true; }
    }
    isPlayerMoving = moving;

    // Solid Dynamic Circle-vs-Circle Collision & Physics Push-Out (Harmonizer, NPCs & Pedestrians!)
    const dynBodies = [];
    if (world.dynamic.harmonizer) {
      dynBodies.push({ x: world.dynamic.harmonizer.position.x, z: world.dynamic.harmonizer.position.z, r: 0.68, isHarmonizer: true });
    }
    if (world.dynamic.elenaMesh) dynBodies.push({ x: world.dynamic.elenaMesh.position.x, z: world.dynamic.elenaMesh.position.z, r: 0.44 });
    if (world.dynamic.claraMesh) dynBodies.push({ x: world.dynamic.claraMesh.position.x, z: world.dynamic.claraMesh.position.z, r: 0.44 });
    if (world.dynamic.milesMesh) dynBodies.push({ x: world.dynamic.milesMesh.position.x, z: world.dynamic.milesMesh.position.z, r: 0.44 });
    for (const p of world.dynamic.pedestrians) {
      dynBodies.push({ x: p.group.position.x, z: p.group.position.z, r: 0.44 });
    }
    const playerR = 0.40;
    for (const b of dynBodies) {
      const dx = state.playerPos.x - b.x;
      const dz = state.playerPos.z - b.z;
      const distSq = dx * dx + dz * dz;
      const minD = playerR + b.r;
      if (distSq < minD * minD) {
        const dist = Math.sqrt(distSq) || 0.001;
        const overlap = minD - dist;
        // Push player cleanly out along contact normal (or sideways if dead-center head-on)
        let nx = dx / dist;
        let nz = dz / dist;
        if (Math.abs(nx) < 0.15 && b.isHarmonizer) { nx = dx >= 0 ? 0.85 : -0.85; }
        const px = state.playerPos.x + nx * overlap;
        const pz = state.playerPos.z + nz * overlap;
        if (canMoveTo(px, pz)) {
          state.playerPos.x = px;
          state.playerPos.z = pz;
        }
        if (b.isHarmonizer) {
          state.harmWobble = Math.min(1.0, (state.harmWobble || 0) + 0.65);
          if (state.harmonizerAlertCooldown <= 0) {
            state.harmonizerAlertCooldown = 4.5;
            sound.playEchoChime(true);
            adjustSync(-0.6, 'Physical contact with 3B-Model Harmonizer repulsor field');
          }
        }
      }
    }

    // Zone detection & dynamic rain muffling + shop bell
    const zInfo = detectZone(state.playerPos.x, state.playerPos.z);
    if (zInfo.id !== state.currentZone) {
      const prev = state.currentZone;
      state.currentZone = zInfo.id;
      elZone.textContent = zInfo.label;
      sound.setEnvironment(zInfo.id);
      // Zone-based Reflector & Light culling: skip 4 planar mirror passes indoors + distant PointLights!
      world.dynamic.puddles.forEach(m => { m.visible = config.puddles && zInfo.id === 'street'; });
      applyZoneLightCulling(zInfo.id);
      if (zInfo.id === 'bookshop' && prev === 'street') {
        sound.playShopBell();
        if (!state.enteredBookshopOnce) {
          state.enteredBookshopOnce = true;
          pushEcho('A brass shop bell chimes above the door. In the back stacks, someone freezes and shoves a book behind a shelf.', 'hau');
        }
      }
    }

    if (moving) {
      sound.stepTimer += dt;
      if (sound.stepTimer > 0.44) {
        sound.stepTimer = 0;
        sound.playFootstep(zInfo.surface);
      }
    }

    // Update Jonas 3rd-Person Avatar & Camera (1st-Person OR Over-the-Shoulder 3rd-Person)
    const isThird = config.camMode === 'third';
    world.dynamic.jonasAvatar.visible = isThird;
    world.dynamic.jonasAvatar.position.set(state.playerPos.x, 0, state.playerPos.z);
    world.dynamic.jonasAvatar.rotation.y = state.yaw + Math.PI;
    if (isThird && world.dynamic.jonasLimbs) {
      const swing = moving ? Math.sin(elapsed * 9.5) * 0.42 : 0;
      world.dynamic.jonasLimbs.legL.rotation.x = swing;
      world.dynamic.jonasLimbs.legR.rotation.x = -swing;
      world.dynamic.jonasLimbs.armL.rotation.x = -swing * 0.6;
      world.dynamic.jonasLimbs.armR.rotation.x = swing * 0.6;
    }

    if (isThird) {
      const shoulderOffset = config.shoulder === 'right' ? 0.62 : (config.shoulder === 'left' ? -0.62 : 0.0);
      const backDist = 2.35;
      // Gently pull camera forward if a wall is directly behind Jonas
      let safeDist = backDist;
      for (let step = 0.4; step <= backDist; step += 0.25) {
        const tx = state.playerPos.x - forward.x * step + right.x * shoulderOffset;
        const tz = state.playerPos.z - forward.z * step + right.z * shoulderOffset;
        if (!canMoveTo(tx, tz, 0.22)) { safeDist = Math.max(0.55, step - 0.3); break; }
      }
      const camX = state.playerPos.x - forward.x * safeDist + right.x * shoulderOffset;
      const camZ = state.playerPos.z - forward.z * safeDist + right.z * shoulderOffset;
      const camY = Math.max(0.95, Math.min(3.15, 1.88 - Math.sin(state.pitch) * 1.1));
      camera.position.set(camX, camY, camZ);
      camera.rotation.set(state.pitch, state.yaw, 0, 'YXZ');
    } else {
      const bob = (moving && config.headBob) ? Math.sin(elapsed * 9.5) * 0.032 : 0;
      camera.position.set(state.playerPos.x, 1.65 + bob, state.playerPos.z);
      camera.rotation.set(state.pitch, state.yaw, 0, 'YXZ');
    }

    // Closest looked-at interactable (measured from Jonas's body so 3rd-person interacts smoothly!)
    const camDir = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
    const origin = new THREE.Vector3(state.playerPos.x, 1.55, state.playerPos.z);
    let best = null;
    let bestScore = Infinity;
    for (const item of world.interactables) {
      if (item.mesh && !item.mesh.visible) continue;
      const dist = origin.distanceTo(item.pos);
      if (dist > item.radius + (isThird ? 0.6 : 0)) continue;
      const toItem = item.pos.clone().sub(camera.position).normalize();
      const dot = camDir.dot(toItem);
      if (dot > 0.58) {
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

  // Sweep Zephyr Tower sky searchlight across the stormy skyline
  if (world.dynamic.searchlight) {
    world.dynamic.searchlight.rotation.y = Math.sin(elapsed * 0.22) * 0.95;
  }

  // Keep procedural storm sky dome centered on camera (zero clipping from any zone!)
  if (world.dynamic.skyDome) {
    world.dynamic.skyDome.position.copy(camera.position);
  }

  // Update custom GLSL Post-Processing ShaderPass uniforms
  postPass.uniforms.uTime.value = elapsed;
  const targetRainLens = (state.mode === 'playing' && state.currentZone === 'street' && config.preset !== 'low') ? 1.0 : 0.0;
  postPass.uniforms.uRainLens.value += (targetRainLens - postPass.uniforms.uRainLens.value) * Math.min(1, dt * 3.5);
  const targetShroud = state.shroudActive ? 1.0 : 0.0;
  postPass.uniforms.uShroud.value += (targetShroud - postPass.uniforms.uShroud.value) * Math.min(1, dt * 4.0);
  glitchEnergy = Math.max(0, glitchEnergy - dt * 1.6);
  postPass.uniforms.uGlitch.value = glitchEnergy + (state.brownoutActive && state.currentZone === 'street' ? 0.06 : 0.0);

  // Advance organic NPC breathing & head-tracking
  updateCharacterAnimations(animState, dt, elapsed, isPlayerMoving, state.playerPos, world);

  renderer.info.reset();
  composer.render();
}

requestAnimationFrame(animate);
