import * as THREE from 'three';
import {
  createArchitecturalConcrete,
  createWalnutPanel,
  createWetAsphalt,
  createBookshopWood,
  createBookshelfTexture,
  createBrutalistFacade,
  createChalkboardTexture,
  createKioskScreenTexture
} from './textures.js';

export function buildWorld(scene) {
  const colliders = [];
  const interactables = [];
  const dynamic = {
    streetLights: [],
    puddles: [],
    shadowLights: [],
    volumetricCones: [],
    rainPoints: null,
    rainGeo: null,
    harmonizer: null,
    harmonizerCone: null,
    harmonizerLight: null,
    conduitGlow: null,
    utilityLight: null,
    unit2bDoor: null,
    unit2bCollider: null,
    unit2bSeal: null,
    egoTunnelMesh: null,
    wineGlassMesh: null,
    claraMesh: null,
    elenaMesh: null,
    milesMesh: null,
    zephyrBeacon: null,
    jonasAvatar: null,
    jonasLimbs: null
  };

  // Photorealistic PBR Materials
  const concreteMat = new THREE.MeshStandardMaterial(createArchitecturalConcrete(3, 2));
  const darkConcreteMat = new THREE.MeshStandardMaterial({
    ...createArchitecturalConcrete(4, 3),
    color: new THREE.Color('#6b7278'),
    roughness: 0.82
  });
  const facadeMat = new THREE.MeshStandardMaterial({
    ...createBrutalistFacade(4, 2),
    color: new THREE.Color('#7a848c')
  });
  const walnutMat = new THREE.MeshStandardMaterial(createWalnutPanel(2, 2));
  const steelMat = new THREE.MeshStandardMaterial({ color: '#8f98a0', roughness: 0.28, metalness: 0.84 });
  const darkMetalMat = new THREE.MeshStandardMaterial({ color: '#1e2228', roughness: 0.38, metalness: 0.78 });
  const leatherMat = new THREE.MeshStandardMaterial({ color: '#452a1b', roughness: 0.48, metalness: 0.08 });
  const asphaltMat = new THREE.MeshPhysicalMaterial(createWetAsphalt(3, 9));
  const sidewalkMat = new THREE.MeshStandardMaterial({
    ...createArchitecturalConcrete(5, 14),
    color: new THREE.Color('#5a6066'),
    roughness: 0.34,
    metalness: 0.22
  });
  const bookshopFloorMat = new THREE.MeshStandardMaterial(createBookshopWood(3, 4));
  const bookshelfMat = new THREE.MeshStandardMaterial(createBookshelfTexture(2, 1));
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: '#a9c3d4',
    transparent: true,
    opacity: 0.2,
    roughness: 0.08,
    metalness: 0.12,
    clearcoat: 1.0
  });
  const puddleMat = new THREE.MeshPhysicalMaterial({
    color: '#10161e',
    roughness: 0.04,
    metalness: 0.45,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    transparent: true,
    opacity: 0.88
  });

  function addBox(w, h, d, x, y, z, mat, collide = false, castShadow = false, receiveShadow = true) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = castShadow;
    mesh.receiveShadow = receiveShadow;
    scene.add(mesh);
    if (collide) {
      const col = { minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2 };
      colliders.push(col);
      return { mesh, collider: col };
    }
    return { mesh, collider: null };
  }

  function registerInteractable(def) {
    interactables.push(def);
  }

  // Articulated Noir Character Builder (used for Jonas in 3rd-person + NPCs)
  function createCharacter(x, z, coatColor, accentColor, rotY = 0) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.rotation.y = rotY;

    const coatMat = new THREE.MeshStandardMaterial({ color: coatColor, roughness: 0.65, metalness: 0.1 });
    const skinMat = new THREE.MeshStandardMaterial({ color: '#c8a790', roughness: 0.62 });
    const accMat = new THREE.MeshStandardMaterial({ color: accentColor, roughness: 0.48 });

    // Coat torso & flared lower coat
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.26, 0.92, 14), coatMat);
    torso.position.y = 1.02;
    torso.castShadow = true;
    g.add(torso);

    const shoulders = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.14, 0.22), coatMat);
    shoulders.position.y = 1.42;
    shoulders.castShadow = true;
    g.add(shoulders);

    // Legs (pivoted at hip for walking animation)
    const legGeo = new THREE.CylinderGeometry(0.075, 0.065, 0.72, 10);
    const legL = new THREE.Mesh(legGeo, darkMetalMat);
    legL.position.set(-0.1, 0.36, 0);
    legL.castShadow = true;
    const legR = legL.clone();
    legR.position.x = 0.1;
    g.add(legL, legR);

    // Arms
    const armGeo = new THREE.CylinderGeometry(0.055, 0.048, 0.62, 10);
    const armL = new THREE.Mesh(armGeo, coatMat);
    armL.position.set(-0.27, 1.1, 0);
    armL.castShadow = true;
    const armR = armL.clone();
    armR.position.x = 0.27;
    g.add(armL, armR);

    // Turned-up collar
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.045, 8, 16), accMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 1.49;
    g.add(collar);

    // Head & hair
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.135, 16, 16), skinMat);
    head.position.y = 1.66;
    head.castShadow = true;
    g.add(head);

    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.142, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.56), accMat);
    hair.position.y = 1.68;
    g.add(hair);

    scene.add(g);
    return { group: g, limbs: { legL, legR, armL, armR } };
  }

  // Jonas playable 3rd-person avatar (hidden in 1st-person, visible in 3rd-person!)
  const jonas = createCharacter(0.4, 1.8, '#232930', '#3d2e24', Math.PI);
  jonas.group.visible = false;
  dynamic.jonasAvatar = jonas.group;
  dynamic.jonasLimbs = jonas.limbs;

  // =========================================================================
  // GLOBAL LIGHTING & SKYLINE (ZEPHYR TOWER + MISTY CITY)
  // =========================================================================
  const ambient = new THREE.AmbientLight('#4e647a', 0.9);
  const hemi = new THREE.HemisphereLight('#8cb0cc', '#222830', 0.9);
  scene.add(ambient, hemi);

  const moonDir = new THREE.DirectionalLight('#9cc0de', 1.15);
  moonDir.position.set(-14, 34, 16);
  moonDir.castShadow = true;
  moonDir.shadow.mapSize.set(1024, 1024);
  moonDir.shadow.camera.near = 2;
  moonDir.shadow.camera.far = 90;
  moonDir.shadow.camera.left = -28;
  moonDir.shadow.camera.right = 28;
  moonDir.shadow.camera.top = 32;
  moonDir.shadow.camera.bottom = -32;
  moonDir.shadow.bias = -0.0005;
  scene.add(moonDir);
  dynamic.shadowLights.push(moonDir);

  // Distant brutalist skyline blocks using generated facade texture
  const skylineCoords = [
    [-36, 18, -32, 14, 36, 12],
    [-20, 14, -38, 12, 28, 12],
    [20, 16, -36, 14, 32, 12],
    [38, 20, -30, 14, 40, 12],
    [-44, 14, -8, 14, 28, 18],
    [44, 15, -6, 14, 30, 18]
  ];
  for (const [bx, by, bz, bw, bh, bd] of skylineCoords) {
    addBox(bw, bh, bd, bx, by, bz, facadeMat, false, false, false);
  }

  // THE ZEPHYR TOWER — Colossal sterile bone-white brutalist monolith
  const zephyrGroup = new THREE.Group();
  zephyrGroup.position.set(-1.5, 0, -44);
  const zephyrMat = new THREE.MeshStandardMaterial({
    color: '#d8e3ec',
    emissive: '#7696ad',
    emissiveIntensity: 0.9,
    roughness: 0.35,
    metalness: 0.22,
    fog: false
  });
  const zBase = new THREE.Mesh(new THREE.BoxGeometry(16, 22, 12), zephyrMat);
  zBase.position.y = 11;
  const zMid = new THREE.Mesh(new THREE.BoxGeometry(12, 34, 10), zephyrMat);
  zMid.position.y = 36;
  const zCrown = new THREE.Mesh(new THREE.BoxGeometry(8.5, 14, 8), zephyrMat);
  zCrown.position.y = 58;
  const zSlit = new THREE.Mesh(
    new THREE.BoxGeometry(1.1, 52, 10.4),
    new THREE.MeshBasicMaterial({ color: '#f2f9ff', fog: false })
  );
  zSlit.position.y = 34;
  zephyrGroup.add(zBase, zMid, zCrown, zSlit);
  scene.add(zephyrGroup);

  const zephyrGlow = new THREE.PointLight('#b8d8ee', 34, 120, 1.1);
  zephyrGlow.position.set(-1.5, 42, -32);
  scene.add(zephyrGlow);
  dynamic.zephyrBeacon = zephyrGlow;

  // =========================================================================
  // ZONE 1: JONAS'S 3RD-FLOOR APARTMENT (x: -6..6, z: -6..4)
  // =========================================================================
  addBox(12, 0.2, 10, 0, -0.1, -1, concreteMat, false, false, true);
  addBox(12, 0.2, 10, 0, 3.6, -1, concreteMat, false, false, false);

  // West wall (concrete) + East wall (dark walnut paneling)
  addBox(0.3, 3.6, 10, -6, 1.8, -1, concreteMat, true, false, true);
  addBox(0.3, 3.6, 10, 6, 1.8, -1, walnutMat, true, false, true);

  // Subtle woven rug under coffee table
  addBox(4.2, 0.03, 3.0, 0.5, 0.015, -2.1, new THREE.MeshStandardMaterial({ color: '#2b2521', roughness: 0.92 }), false, false, true);

  // North wall with huge floor-to-ceiling rain window framing Zephyr Tower
  addBox(2.2, 3.6, 0.35, -4.9, 1.8, -6, concreteMat, true);
  addBox(2.2, 3.6, 0.35, 4.9, 1.8, -6, concreteMat, true);
  addBox(7.6, 0.75, 0.35, 0, 0.375, -6, concreteMat, true);
  addBox(7.6, 0.55, 0.35, 0, 3.325, -6, concreteMat, false);
  addBox(7.6, 2.3, 0.08, 0, 1.9, -6, glassMat, false);
  addBox(0.08, 2.3, 0.16, -1.8, 1.9, -6, darkMetalMat, false);
  addBox(0.08, 2.3, 0.16, 1.8, 1.9, -6, darkMetalMat, false);

  // South wall with doorway to Hallway (opening at x: -1.1..1.1, z: 4)
  addBox(4.9, 3.6, 0.3, -3.55, 1.8, 4, concreteMat, true);
  addBox(4.9, 3.6, 0.3, 3.55, 1.8, 4, concreteMat, true);
  addBox(2.2, 1.1, 0.3, 0, 3.05, 4, concreteMat, false);

  // Walnut & brushed-steel architect's desk along East wall
  addBox(1.1, 0.08, 4.2, 5.25, 0.82, -2.1, walnutMat, true, true);
  addBox(1.05, 0.14, 4.1, 5.25, 0.72, -2.1, steelMat, false, true);

  // Warm architect's desk lamp
  const lampStand = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.08, 0.55, 8), darkMetalMat);
  lampStand.position.set(5.35, 1.1, -2.8);
  const lampShade = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.18, 12, 1, true), darkMetalMat);
  lampShade.position.set(5.2, 1.38, -2.8);
  lampShade.rotation.z = 0.35;
  const lampBulb = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 10), new THREE.MeshBasicMaterial({ color: '#ffdfaa' }));
  lampBulb.position.set(5.16, 1.32, -2.8);
  scene.add(lampStand, lampShade, lampBulb);

  const aptLamp = new THREE.PointLight('#ffbd73', 13, 15, 1.4);
  aptLamp.position.set(4.85, 1.35, -2.8);
  aptLamp.castShadow = true;
  scene.add(aptLamp);
  dynamic.shadowLights.push(aptLamp);

  const windowFill = new THREE.PointLight('#84a9c4', 7.5, 15, 1.3);
  windowFill.position.set(0, 2.3, -4.4);
  const westFill = new THREE.PointLight('#7394ad', 5.5, 12, 1.3);
  westFill.position.set(-4.2, 2.0, -1.2);
  scene.add(windowFill, westFill);

  // Hidden 2057 Walnut Service Conduit
  const conduitPanel = addBox(0.08, 0.55, 0.65, 5.82, 1.45, -1.2, steelMat, false).mesh;
  const conduitGlow = new THREE.PointLight('#f5c07a', 0.0, 4.0, 1.6);
  conduitGlow.position.set(5.55, 1.45, -1.2);
  scene.add(conduitGlow);
  dynamic.conduitGlow = conduitGlow;
  registerInteractable({
    id: 'conduit_2057',
    label: '2057 Walnut Service Conduit',
    sublabel: '[E] Pry open recessed Team Hybrid panel',
    mesh: conduitPanel,
    pos: new THREE.Vector3(5.6, 1.35, -1.2),
    radius: 2.5,
    type: 'artifact',
    artifactId: 'invoice_2057'
  });

  // Low mid-century coffee table + magazines + apathic wine
  addBox(2.2, 0.42, 1.15, 0.2, 0.21, -2.2, walnutMat, true, true);
  addBox(2.26, 0.06, 1.2, 0.2, 0.44, -2.2, steelMat, false);
  const magMat = new THREE.MeshStandardMaterial({ color: '#c4bdb0', roughness: 0.82 });
  const mag1 = addBox(0.32, 0.025, 0.42, -0.35, 0.48, -2.1, magMat).mesh;
  mag1.rotation.y = 0.25;
  const mag2 = addBox(0.3, 0.02, 0.4, -0.1, 0.48, -2.35, new THREE.MeshStandardMaterial({ color: '#8a857b', roughness: 0.85 })).mesh;
  mag2.rotation.y = -0.35;

  const wineGroup = new THREE.Group();
  wineGroup.position.set(0.75, 0.47, -2.05);
  const wBase = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.01, 12), glassMat);
  const wStem = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.14, 8), glassMat);
  wStem.position.y = 0.07;
  const wBowl = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.035, 0.12, 12), glassMat);
  wBowl.position.y = 0.19;
  const wLiquid = new THREE.Mesh(
    new THREE.CylinderGeometry(0.052, 0.036, 0.06, 12),
    new THREE.MeshStandardMaterial({ color: '#f0e7be', emissive: '#594e2a', emissiveIntensity: 0.25, transparent: true, opacity: 0.78, roughness: 0.12 })
  );
  wLiquid.position.y = 0.17;
  wineGroup.add(wBase, wStem, wBowl, wLiquid);
  scene.add(wineGroup);
  dynamic.wineGlassMesh = wineGroup;

  registerInteractable({
    id: 'apathic_wine',
    label: 'Glass of Apathic Wine',
    sublabel: "[E] Sip to calm Echo biometrics (dulls Architect's Eye)",
    mesh: wineGroup,
    pos: new THREE.Vector3(0.75, 0.65, -2.05),
    radius: 2.3,
    type: 'wine'
  });

  // Worn Leather Reading Chair
  addBox(1.05, 0.45, 0.95, 2.35, 0.225, -2.3, leatherMat, true, true);
  addBox(1.05, 0.75, 0.22, 2.35, 0.72, -1.9, leatherMat, false, true);
  const chairRef = addBox(0.18, 0.55, 0.95, 2.82, 0.45, -2.3, leatherMat, false).mesh;
  registerInteractable({
    id: 'reading_chair',
    label: 'Reading Chair & Warm Lamp',
    sublabel: '[E] Sit and read (Bring a book from Bainbridge Books)',
    mesh: chairRef,
    pos: new THREE.Vector3(2.35, 0.9, -2.3),
    radius: 2.6,
    type: 'read_book'
  });

  // Wall Echo Terminal (West wall)
  addBox(0.12, 0.95, 1.35, -5.82, 1.55, -1.5, darkMetalMat, false);
  const termScreen = addBox(0.05, 0.76, 1.15, -5.75, 1.55, -1.5, new THREE.MeshStandardMaterial({
    color: '#d4e8f5',
    emissive: '#78a5c2',
    emissiveIntensity: 0.85,
    roughness: 0.18
  }), false).mesh;
  registerInteractable({
    id: 'wall_terminal',
    label: 'Apartment Echo Console',
    sublabel: '[E] Read Daily Baseline Brief & Messages',
    mesh: termScreen,
    pos: new THREE.Vector3(-5.6, 1.55, -1.5),
    radius: 2.6,
    type: 'artifact',
    artifactId: 'wall_terminal'
  });

  // =========================================================================
  // ZONE 2: BUILDING 04 HALLWAY (x: -6..6, z: 4..14) + UNIT 2B (x: 6..13, z: 8..14.5)
  // =========================================================================
  addBox(12, 0.2, 10, 0, -0.1, 9, darkConcreteMat, false);
  addBox(12, 0.2, 10, 0, 3.6, 9, darkConcreteMat, false);
  addBox(0.3, 3.6, 10, -6, 1.8, 9, darkConcreteMat, true);
  addBox(0.3, 3.6, 6.6, 6, 1.8, 7.3, darkConcreteMat, true);
  addBox(0.3, 3.6, 1.6, 6, 1.8, 13.2, darkConcreteMat, true);
  addBox(0.3, 1.1, 1.8, 6, 3.05, 11.5, darkConcreteMat, false);

  const hallStrip = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.06, 4.5), new THREE.MeshBasicMaterial({ color: '#d8ebf7' }));
  hallStrip.position.set(0, 3.47, 9);
  scene.add(hallStrip);
  const hallLight = new THREE.PointLight('#a6c2d4', 9, 15, 1.4);
  hallLight.position.set(0, 3.2, 9);
  scene.add(hallLight);

  // South Building Exit Wall (opening at x: -1.3..1.3, z: 14)
  addBox(4.7, 3.6, 0.35, -3.65, 1.8, 14, darkConcreteMat, true);
  addBox(4.7, 3.6, 0.35, 3.65, 1.8, 14, darkConcreteMat, true);
  addBox(2.6, 1.0, 0.35, 0, 3.1, 14, darkConcreteMat, false);

  // Unit 3A Occupied Door
  const door3a = addBox(0.14, 2.35, 1.15, -5.82, 1.18, 8, steelMat, false).mesh;
  registerInteractable({
    id: 'unit_3a',
    label: 'Unit 3A — Occupied Apartment',
    sublabel: '[E] Knock / Test Handle',
    mesh: door3a,
    pos: new THREE.Vector3(-5.6, 1.3, 8),
    radius: 2.4,
    type: 'dialogue',
    dialogueId: 'neighbor_3a'
  });

  // Maintenance Notice Board
  const boardMesh = addBox(0.1, 0.85, 1.2, 5.82, 1.55, 7.2, walnutMat, false).mesh;
  addBox(0.04, 0.32, 0.26, 5.76, 1.58, 7.2, magMat, false);
  registerInteractable({
    id: 'maint_board',
    label: 'Building 04 Notice Board',
    sublabel: '[E] Inspect CD Maintenance Slip #09-B',
    mesh: boardMesh,
    pos: new THREE.Vector3(5.6, 1.55, 7.2),
    radius: 2.5,
    type: 'artifact',
    artifactId: 'maint_slip'
  });

  // Unit 2B Sealed Door + Keypad
  const u2b = addBox(0.18, 2.5, 1.8, 6, 1.25, 11.5, steelMat, true);
  dynamic.unit2bDoor = u2b.mesh;
  dynamic.unit2bCollider = u2b.collider;
  const sealStrip = addBox(0.24, 0.14, 1.6, 5.95, 1.35, 11.5, new THREE.MeshBasicMaterial({ color: '#ff7a4d' }), false).mesh;
  dynamic.unit2bSeal = sealStrip;
  registerInteractable({
    id: 'unit_2b_keypad',
    label: 'Unit 2B — Directorate Sealed Door',
    sublabel: '[E] Access 4-Digit Override Keypad',
    mesh: sealStrip,
    pos: new THREE.Vector3(5.6, 1.35, 11.5),
    radius: 2.6,
    type: 'keypad'
  });

  // Unit 2B Interior Room
  addBox(7, 0.2, 6.5, 9.5, -0.1, 11.25, concreteMat, false);
  addBox(7, 0.2, 6.5, 9.5, 3.6, 11.25, concreteMat, false);
  addBox(0.3, 3.6, 6.5, 13, 1.8, 11.25, concreteMat, true);
  addBox(7, 3.6, 0.3, 9.5, 1.8, 8, concreteMat, true);
  addBox(7, 3.6, 0.3, 9.5, 1.8, 14.5, concreteMat, true);
  const u2bLight = new THREE.PointLight('#d8ab74', 7.5, 11, 1.5);
  u2bLight.position.set(9.8, 2.6, 11.2);
  scene.add(u2bLight);

  addBox(1.1, 0.78, 2.4, 11.8, 0.39, 11.2, walnutMat, true);
  const journalMesh = addBox(0.35, 0.05, 0.45, 11.7, 0.81, 10.6, new THREE.MeshStandardMaterial({ color: '#7a452a', roughness: 0.75 })).mesh;
  registerInteractable({
    id: 'unit2b_journal',
    label: "E. Vance's Analog Journal",
    sublabel: '[E] Read Unit 2B Journal',
    mesh: journalMesh,
    pos: new THREE.Vector3(11.4, 0.9, 10.6),
    radius: 2.4,
    type: 'artifact',
    artifactId: 'unit2b_journal'
  });

  const whetstoneMesh = addBox(0.28, 0.04, 0.36, 11.7, 0.81, 11.8, new THREE.MeshStandardMaterial({
    color: '#e6e0cf',
    emissive: '#8f866d',
    emissiveIntensity: 0.5,
    roughness: 0.55
  })).mesh;
  registerInteractable({
    id: 'whetstone_proto',
    label: "Offline E-Ink Device — 'The Whetstone'",
    sublabel: '[E] Inspect Air-Gapped Prototype',
    mesh: whetstoneMesh,
    pos: new THREE.Vector3(11.4, 0.9, 11.8),
    radius: 2.4,
    type: 'artifact',
    artifactId: 'whetstone_proto'
  });

  // =========================================================================
  // ZONE 3: RAIN-SLICKED OLD DISTRICT STREET (x: -10..10, z: 14..52)
  // =========================================================================
  addBox(12, 0.2, 42, 0, -0.14, 34, asphaltMat, false);
  addBox(5, 0.26, 42, -8.5, -0.08, 34, sidewalkMat, false);
  addBox(5, 0.26, 42, 8.5, -0.08, 34, sidewalkMat, false);

  // Specular wet mirror puddles along the street
  const puddleCoords = [[-2.4, 20, 3.2, 2.2], [2.6, 25, 2.8, 3.6], [-1.8, 34, 3.8, 2.6], [1.9, 42, 3.0, 2.8], [-3.2, 46, 2.5, 2.2]];
  for (const [px, pz, pw, pd] of puddleCoords) {
    const pMesh = new THREE.Mesh(new THREE.CircleGeometry(1, 20), puddleMat);
    pMesh.rotation.x = -Math.PI / 2;
    pMesh.scale.set(pw * 0.5, pd * 0.5, 1);
    pMesh.position.set(px, -0.03, pz);
    scene.add(pMesh);
    dynamic.puddles.push(pMesh);
  }

  // Brutalist street facades with generated architectural window textures
  addBox(5.5, 12, 0.5, -8.75, 6, 14, facadeMat, true);
  addBox(5.5, 12, 0.5, 8.75, 6, 14, facadeMat, true);
  addBox(12, 8.4, 0.5, 0, 7.8, 14, facadeMat, false);
  addBox(1, 16, 40, 11.5, 8, 34, facadeMat, true);
  addBox(24, 1.2, 0.6, 0, 0.6, 53.5, darkMetalMat, true);
  addBox(1, 16, 24, -11, 8, 26, facadeMat, true);
  addBox(1, 16, 4, -11, 8, 52, facadeMat, true);
  addBox(1, 12, 12, -11, 9.6, 44, facadeMat, false);

  // Warm Sodium-Vapor Streetlamps with volumetric light cones
  const coneMat = new THREE.MeshBasicMaterial({
    color: '#ffbe70',
    transparent: true,
    opacity: 0.085,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const lampPositions = [[-6.8, 20], [6.8, 20], [-6.8, 32], [6.8, 32], [-6.8, 46], [6.8, 46]];
  for (const [lx, lz] of lampPositions) {
    addBox(0.14, 5.4, 0.14, lx, 2.7, lz, darkMetalMat, true, true);
    const armX = lx < 0 ? lx + 0.75 : lx - 0.75;
    addBox(1.5, 0.1, 0.12, armX, 5.35, lz, darkMetalMat, false);
    const bulb = new THREE.Mesh(
      new THREE.BoxGeometry(0.48, 0.14, 0.28),
      new THREE.MeshBasicMaterial({ color: '#ffdea8' })
    );
    bulb.position.set(armX + (lx < 0 ? 0.5 : -0.5), 5.25, lz);
    scene.add(bulb);

    const pLight = new THREE.PointLight('#ffaa55', 18, 24, 1.4);
    pLight.position.set(bulb.position.x, 4.9, lz);
    scene.add(pLight);

    const cone = new THREE.Mesh(new THREE.ConeGeometry(3.4, 5.2, 18, 1, true), coneMat.clone());
    cone.position.set(bulb.position.x, 2.6, lz);
    scene.add(cone);

    dynamic.streetLights.push({ light: pLight, bulb, cone, baseIntensity: 18 });
    dynamic.volumetricCones.push(cone);
  }

  // Sterile Gattaca-white CD Sync-Kiosk (CRM-114)
  const kioskTex = createKioskScreenTexture();
  addBox(1.3, 2.6, 1.1, 9.2, 1.3, 23, new THREE.MeshStandardMaterial({ color: '#d8e2e8', roughness: 0.25, metalness: 0.25 }), true, true);
  const kioskScreen = addBox(0.08, 1.7, 0.85, 8.52, 1.45, 23, new THREE.MeshStandardMaterial({
    map: kioskTex,
    emissive: '#b4d4e6',
    emissiveMap: kioskTex,
    emissiveIntensity: 0.72,
    roughness: 0.18
  }), false).mesh;
  const kioskLight = new THREE.PointLight('#d4eaf7', 9, 12, 1.4);
  kioskLight.position.set(7.8, 1.9, 23);
  scene.add(kioskLight);

  registerInteractable({
    id: 'sync_kiosk',
    label: 'CD Sync-Kiosk // CRM-114',
    sublabel: '[E] Log Civic Micro-Task #402 (+2.2% Sync)',
    mesh: kioskScreen,
    pos: new THREE.Vector3(8.2, 1.45, 23),
    radius: 2.9,
    type: 'kiosk'
  });

  // Curbside Utility Junction (District 04 Brownout Telemetry)
  const utilBox = addBox(0.75, 1.35, 0.9, -9.8, 0.72, 27.5, darkMetalMat, true, true).mesh;
  const utilLight = new THREE.PointLight('#ff6b35', 0.45, 6, 1.5);
  utilLight.position.set(-9.1, 1.1, 27.5);
  scene.add(utilLight);
  dynamic.utilityLight = utilLight;

  registerInteractable({
    id: 'utility_junction',
    label: 'Municipal Utility Junction 04-W',
    sublabel: '[E] Tap Diagnostic Port (Wait for City Brownout)',
    mesh: utilBox,
    pos: new THREE.Vector3(-9.2, 1.0, 27.5),
    radius: 2.7,
    type: 'brownout_terminal'
  });

  // Elena V. under Rain-Sheltered Overpass Alcove (East sidewalk, z = 34)
  addBox(3.4, 0.22, 4.6, 9.2, 3.2, 34, steelMat, false);
  const alcoveLight = new THREE.PointLight('#e2eff7', 11, 12, 1.4);
  alcoveLight.position.set(8.8, 2.9, 34);
  scene.add(alcoveLight);
  const elena = createCharacter(9.1, 34, '#d2dae0', '#262b30', -Math.PI / 2);
  dynamic.elenaMesh = elena.group;
  registerInteractable({
    id: 'elena_npc',
    label: 'Elena V. (SYNC 94.2%)',
    sublabel: '[E] Speak with Elena',
    mesh: elena.group,
    pos: new THREE.Vector3(9.1, 1.4, 34),
    radius: 3.0,
    type: 'dialogue',
    dialogueId: 'elena'
  });

  // Patrolling 3B-Model Harmonizer Unit
  const harm = createCharacter(0, 29, '#191d22', '#8fa8b8', 0);
  const visor = new THREE.Mesh(
    new THREE.BoxGeometry(0.22, 0.045, 0.14),
    new THREE.MeshBasicMaterial({ color: '#b8ebff' })
  );
  visor.position.set(0, 1.67, 0.11);
  harm.group.add(visor);

  const scanCone = new THREE.Mesh(
    new THREE.ConeGeometry(2.2, 6.2, 18, 1, true),
    new THREE.MeshBasicMaterial({
      color: '#9ad8ff',
      transparent: true,
      opacity: 0.12,
      depthWrite: false,
      side: THREE.DoubleSide
    })
  );
  scanCone.rotation.x = -Math.PI / 2;
  scanCone.position.set(0, 1.45, 3.2);
  harm.group.add(scanCone);

  const harmLight = new THREE.PointLight('#8ad0ff', 6.5, 11, 1.5);
  harmLight.position.set(0, 1.6, 1.8);
  harm.group.add(harmLight);

  dynamic.harmonizer = harm.group;
  dynamic.harmonizerLimbs = harm.limbs;
  dynamic.harmonizerCone = scanCone;
  dynamic.harmonizerLight = harmLight;
  dynamic.volumetricCones.push(scanCone);

  // =========================================================================
  // ZONE 4: BAINBRIDGE BOOKS (Exterior x = -11, Interior x: -21..-11, z: 38..50)
  // =========================================================================
  // Dark storefront awning
  addBox(1.8, 0.16, 11.6, -10.1, 3.45, 44, darkMetalMat, false);

  // Impossible Analog Chalkboard A-Frame Sign
  const chalkTex = createChalkboardTexture();
  const chalkMat = new THREE.MeshStandardMaterial({ map: chalkTex, roughness: 0.82 });
  const chalkBoard = addBox(0.12, 1.28, 0.92, -8.2, 0.68, 41.2, chalkMat, true, true).mesh;
  chalkBoard.rotation.y = 0.28;
  registerInteractable({
    id: 'chalkboard_sign',
    label: 'Weathered Wooden Chalkboard',
    sublabel: '[E] Read Chalkboard Sign',
    mesh: chalkBoard,
    pos: new THREE.Vector3(-8.2, 0.9, 41.2),
    radius: 2.6,
    type: 'toast',
    toastText: 'Chalkboard: "THE CAGE HAS THE ANSWERS. THE KEY HAS THE QUESTIONS." — Your Echo briefly tries to filter the chalk as visual clutter.'
  });

  // Bainbridge Storefront Glass & Doorway (opening at z: 43.2..45.2)
  addBox(0.2, 3.6, 5.2, -11, 1.8, 40.6, glassMat, true);
  addBox(0.2, 3.6, 4.8, -11, 1.8, 47.6, glassMat, true);
  addBox(0.25, 1.0, 2.0, -11, 3.1, 44.2, walnutMat, false);

  addBox(10, 0.2, 12, -16, -0.1, 44, bookshopFloorMat, false);
  addBox(10, 0.2, 12, -16, 3.6, 44, walnutMat, false);
  addBox(0.3, 3.6, 12, -21, 1.8, 44, walnutMat, true);
  addBox(10, 3.6, 0.3, -16, 1.8, 38, walnutMat, true);
  addBox(10, 3.6, 0.3, -16, 1.8, 50, walnutMat, true);

  // Warm tungsten pendant lamps inside Bainbridge Books
  const pendantCoords = [[-14, 42], [-18, 46.8]];
  for (const [px, pz] of pendantCoords) {
    const shade = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.22, 14, 1, true), darkMetalMat);
    shade.position.set(px, 3.0, pz);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 10), new THREE.MeshBasicMaterial({ color: '#ffe3b0' }));
    bulb.position.set(px, 2.9, pz);
    scene.add(shade, bulb);
  }
  const shopLight1 = new THREE.PointLight('#ffbc66', 16, 18, 1.35);
  shopLight1.position.set(-14, 2.8, 42);
  const shopLight2 = new THREE.PointLight('#ffb152', 15, 18, 1.35);
  shopLight2.position.set(-18, 2.7, 46.8);
  scene.add(shopLight1, shopLight2);

  // Photorealistic packed vintage bookshelves
  addBox(0.7, 3.0, 9.6, -20.4, 1.5, 44, bookshelfMat, true, true);
  addBox(6.4, 3.0, 0.7, -16.8, 1.5, 49.4, bookshelfMat, true, true);
  addBox(0.7, 2.6, 4.4, -16.8, 1.3, 44.5, bookshelfMat, true, true);

  const bBurnout = addBox(0.25, 0.32, 0.22, -19.95, 1.25, 43.2, new THREE.MeshStandardMaterial({ color: '#9c3e2e', roughness: 0.65 })).mesh;
  registerInteractable({
    id: 'book_burnout',
    label: 'The Burnout Society (Byung-Chul Han)',
    sublabel: '[E] Inspect Marginalia',
    mesh: bBurnout,
    pos: new THREE.Vector3(-19.6, 1.25, 43.2),
    radius: 2.4,
    type: 'artifact',
    artifactId: 'book_burnout'
  });

  const bSisyphus = addBox(0.25, 0.32, 0.22, -16.35, 1.25, 44.5, new THREE.MeshStandardMaterial({ color: '#3e5e52', roughness: 0.65 })).mesh;
  registerInteractable({
    id: 'book_sisyphus',
    label: 'The Myth of Sisyphus (Albert Camus)',
    sublabel: '[E] Read Underlined Passage',
    mesh: bSisyphus,
    pos: new THREE.Vector3(-16.1, 1.25, 44.5),
    radius: 2.4,
    type: 'artifact',
    artifactId: 'book_sisyphus'
  });

  const bLem = addBox(0.25, 0.32, 0.22, -14.8, 1.25, 48.95, new THREE.MeshStandardMaterial({ color: '#3b4d69', roughness: 0.65 })).mesh;
  registerInteractable({
    id: 'book_lem',
    label: "His Master's Voice (Stanisław Lem)",
    sublabel: '[E] Inspect Bookmark',
    mesh: bLem,
    pos: new THREE.Vector3(-14.8, 1.25, 48.6),
    radius: 2.4,
    type: 'artifact',
    artifactId: 'book_lem'
  });

  const bClara = addBox(0.28, 0.06, 0.35, -19.8, 1.05, 40.0, new THREE.MeshStandardMaterial({
    color: '#d4b27d',
    emissive: '#785524',
    emissiveIntensity: 0.32,
    roughness: 0.65
  })).mesh;
  registerInteractable({
    id: 'clara_margins',
    label: 'The Book of Disquiet (Handwritten Margin Notes)',
    sublabel: "[E] Read Clara's Penciled Notes",
    mesh: bClara,
    pos: new THREE.Vector3(-19.5, 1.1, 40.0),
    radius: 2.5,
    type: 'artifact',
    artifactId: 'clara_margins'
  });

  const egoBook = addBox(0.32, 0.08, 0.42, -19.85, 1.15, 48.1, new THREE.MeshStandardMaterial({
    color: '#dec08e',
    emissive: '#a67a35',
    emissiveIntensity: 0.45,
    roughness: 0.55
  })).mesh;
  dynamic.egoTunnelMesh = egoBook;
  registerInteractable({
    id: 'ego_tunnel',
    label: 'The Ego Tunnel (Thomas Metzinger)',
    sublabel: '[E] Pull Unindexed Volume From Stacks',
    mesh: egoBook,
    pos: new THREE.Vector3(-19.5, 1.15, 48.1),
    radius: 2.6,
    type: 'ego_tunnel'
  });

  // Miles's Checkout Counter
  addBox(1.1, 1.0, 3.0, -13.4, 0.5, 40.8, walnutMat, true, true);
  const miles = createCharacter(-14.4, 40.8, '#4f4134', '#261e18', Math.PI / 2);
  dynamic.milesMesh = miles.group;
  registerInteractable({
    id: 'miles_npc',
    label: 'Miles Bainbridge',
    sublabel: '[E] Speak with Miles at the Counter',
    mesh: miles.group,
    pos: new THREE.Vector3(-13.8, 1.35, 40.8),
    radius: 3.2,
    type: 'dialogue',
    dialogueId: 'miles'
  });

  // Clara in the Back Stacks
  const clara = createCharacter(-18.6, 47.0, '#32424d', '#5c3929', Math.PI * 0.35);
  dynamic.claraMesh = clara.group;
  registerInteractable({
    id: 'clara_npc',
    label: 'Clara (Night Clerk)',
    sublabel: '[E] Speak with Clara',
    mesh: clara.group,
    pos: new THREE.Vector3(-18.6, 1.35, 47.0),
    radius: 3.0,
    type: 'dialogue',
    dialogueId: 'clara'
  });

  // =========================================================================
  // 3D RAIN PARTICLE SYSTEM (Scalable Density)
  // =========================================================================
  const maxRainCount = 2600;
  const rainPositions = new Float32Array(maxRainCount * 3);
  for (let i = 0; i < maxRainCount; i++) {
    const inNorthView = i < 700;
    rainPositions[i * 3] = inNorthView ? (Math.random() - 0.5) * 28 : (Math.random() - 0.5) * 24;
    rainPositions[i * 3 + 1] = Math.random() * 14;
    rainPositions[i * 3 + 2] = inNorthView ? (-7 - Math.random() * 20) : (14.5 + Math.random() * 40);
  }
  const rainGeo = new THREE.BufferGeometry();
  rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPositions, 3));
  const rainMat = new THREE.PointsMaterial({
    color: '#a8c6db',
    size: 0.085,
    transparent: true,
    opacity: 0.48,
    depthWrite: false
  });
  const rainPoints = new THREE.Points(rainGeo, rainMat);
  scene.add(rainPoints);
  dynamic.rainPoints = rainPoints;
  dynamic.rainGeo = rainGeo;

  return { colliders, interactables, dynamic };
}
