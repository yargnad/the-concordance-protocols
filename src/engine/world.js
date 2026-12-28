import * as THREE from 'three';
import {
  createArchitecturalConcrete,
  createWalnutPanel,
  createWetAsphalt,
  createBookshopWood,
  createBookshelfTexture,
  createChalkboardTexture,
  createKioskScreenTexture,
  createSkylineWindowTexture
} from './textures.js';

export function buildWorld(scene) {
  const colliders = []; // Array of { minX, maxX, minZ, maxZ, id? }
  const interactables = []; // Array of { id, label, sublabel, mesh, pos, radius, type, hiddenUntilArchitect? }
  const dynamic = {
    streetLights: [],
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
    elaraMesh: null,
    milesMesh: null,
    zephyrBeacon: null
  };

  // Materials
  const concreteMat = new THREE.MeshStandardMaterial(createArchitecturalConcrete(3, 2));
  const darkConcreteMat = new THREE.MeshStandardMaterial({
    ...createArchitecturalConcrete(4, 3),
    color: new THREE.Color('#2a2d30'),
    roughness: 0.85
  });
  const walnutMat = new THREE.MeshStandardMaterial(createWalnutPanel(2, 2));
  const steelMat = new THREE.MeshStandardMaterial({ color: '#7b8288', roughness: 0.34, metalness: 0.78 });
  const darkMetalMat = new THREE.MeshStandardMaterial({ color: '#1b1e22', roughness: 0.45, metalness: 0.7 });
  const leatherMat = new THREE.MeshStandardMaterial({ color: '#3b2418', roughness: 0.52, metalness: 0.08 });
  const asphaltMat = new THREE.MeshStandardMaterial(createWetAsphalt(4, 10));
  const sidewalkMat = new THREE.MeshStandardMaterial({
    ...createArchitecturalConcrete(6, 12),
    color: new THREE.Color('#32363a'),
    roughness: 0.38,
    metalness: 0.16
  });
  const bookshopFloorMat = new THREE.MeshStandardMaterial(createBookshopWood(3, 4));
  const bookshelfMat = new THREE.MeshStandardMaterial(createBookshelfTexture());
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: '#9bb4c4',
    transparent: true,
    opacity: 0.22,
    roughness: 0.12,
    metalness: 0.1,
    reflectivity: 0.9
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

  // Stylized grounded human silhouette (tasteful noir figure, never goofy)
  function createPerson(x, z, coatColor, accentColor, rotY = 0) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.rotation.y = rotY;

    const coatMat = new THREE.MeshStandardMaterial({ color: coatColor, roughness: 0.72, metalness: 0.08 });
    const skinMat = new THREE.MeshStandardMaterial({ color: '#c8a790', roughness: 0.65 });
    const accMat = new THREE.MeshStandardMaterial({ color: accentColor, roughness: 0.5 });

    // Coat torso
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.3, 1.05, 12), coatMat);
    torso.position.y = 0.92;
    torso.castShadow = true;
    g.add(torso);

    // Legs
    const legL = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.07, 0.55, 8), darkMetalMat);
    legL.position.set(-0.1, 0.28, 0);
    const legR = legL.clone();
    legR.position.x = 0.1;
    g.add(legL, legR);

    // Collar / scarf
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.045, 8, 16), accMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 1.44;
    g.add(collar);

    // Head
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.145, 14, 14), skinMat);
    head.position.y = 1.62;
    head.castShadow = true;
    g.add(head);

    // Hair cap
    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.152, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.58), accMat);
    hair.position.y = 1.64;
    g.add(hair);

    scene.add(g);
    return g;
  }

  // =========================================================================
  // AMBIENT & SKYLINE (ZEPHYR TOWER + MISTY CITY)
  // =========================================================================
  const ambient = new THREE.AmbientLight('#4a5d70', 0.95);
  const hemi = new THREE.HemisphereLight('#88a6bf', '#232830', 0.95);
  scene.add(ambient, hemi);

  const skylineTex = createSkylineWindowTexture();
  const skylineMat = new THREE.MeshStandardMaterial({ map: skylineTex, roughness: 0.85, metalness: 0.1 });

  // Distant dark brutalist skyline blocks (North view out Jonas's window & above street)
  const skylineCoords = [
    [-38, 18, -36, 14, 36, 12],
    [-22, 14, -42, 12, 28, 12],
    [22, 16, -40, 14, 32, 12],
    [40, 20, -34, 14, 40, 12],
    [-46, 14, -10, 14, 28, 18],
    [46, 15, -8, 14, 30, 18],
    [-42, 16, 26, 16, 32, 22],
    [42, 18, 28, 16, 36, 22]
  ];
  for (const [bx, by, bz, bw, bh, bd] of skylineCoords) {
    addBox(bw, bh, bd, bx, by, bz, skylineMat, false, false, false);
  }

  // THE ZEPHYR TOWER — Colossal sterile bone-white brutalist monolith
  const zephyrGroup = new THREE.Group();
  zephyrGroup.position.set(-1.5, 0, -44);
  const zephyrMat = new THREE.MeshStandardMaterial({
    color: '#d4dfe8',
    emissive: '#6e8ba0',
    emissiveIntensity: 0.85,
    roughness: 0.38,
    metalness: 0.18,
    fog: false
  });
  const zBase = new THREE.Mesh(new THREE.BoxGeometry(16, 22, 12), zephyrMat);
  zBase.position.y = 11;
  const zMid = new THREE.Mesh(new THREE.BoxGeometry(12, 34, 10), zephyrMat);
  zMid.position.y = 36;
  const zCrown = new THREE.Mesh(new THREE.BoxGeometry(8.5, 14, 8), zephyrMat);
  zCrown.position.y = 58;
  // Vertical light slit & sterile ribs
  const zSlit = new THREE.Mesh(
    new THREE.BoxGeometry(1.1, 52, 10.4),
    new THREE.MeshBasicMaterial({ color: '#eef7ff', fog: false })
  );
  zSlit.position.y = 34;
  zephyrGroup.add(zBase, zMid, zCrown, zSlit);
  scene.add(zephyrGroup);

  const zephyrGlow = new THREE.PointLight('#b8d6eb', 32, 120, 1.1);
  zephyrGlow.position.set(-1.5, 42, -32);
  scene.add(zephyrGlow);
  dynamic.zephyrBeacon = zephyrGlow;

  // =========================================================================
  // ZONE 1: JONAS'S 3RD-FLOOR APARTMENT (x: -6..6, z: -6..4)
  // =========================================================================
  addBox(12, 0.2, 10, 0, -0.1, -1, concreteMat, false);
  addBox(12, 0.2, 10, 0, 3.6, -1, concreteMat, false);

  // West wall (concrete) + East wall (dark walnut paneling)
  addBox(0.3, 3.6, 10, -6, 1.8, -1, concreteMat, true);
  addBox(0.3, 3.6, 10, 6, 1.8, -1, walnutMat, true);

  // North wall with huge floor-to-ceiling rain window framing Zephyr Tower
  addBox(2.2, 3.6, 0.35, -4.9, 1.8, -6, concreteMat, true);
  addBox(2.2, 3.6, 0.35, 4.9, 1.8, -6, concreteMat, true);
  addBox(7.6, 0.75, 0.35, 0, 0.375, -6, concreteMat, true);
  addBox(7.6, 0.55, 0.35, 0, 3.325, -6, concreteMat, false);
  addBox(7.6, 2.3, 0.08, 0, 1.9, -6, glassMat, false);
  // Window mullions
  addBox(0.08, 2.3, 0.14, -1.8, 1.9, -6, darkMetalMat, false);
  addBox(0.08, 2.3, 0.14, 1.8, 1.9, -6, darkMetalMat, false);

  // South wall with doorway to Hallway (door opening at x: -1.1..1.1, z: 4)
  addBox(4.9, 3.6, 0.3, -3.55, 1.8, 4, concreteMat, true);
  addBox(4.9, 3.6, 0.3, 3.55, 1.8, 4, concreteMat, true);
  addBox(2.2, 1.1, 0.3, 0, 3.05, 4, concreteMat, false);

  // Walnut & brushed-steel architect's desk along East wall
  addBox(1.1, 0.08, 4.2, 5.25, 0.82, -2.1, walnutMat, true);
  addBox(1.05, 0.14, 4.1, 5.25, 0.72, -2.1, steelMat, false);
  // Warm architect's desk lamp
  const lampStand = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.08, 0.55, 8), darkMetalMat);
  lampStand.position.set(5.35, 1.1, -2.8);
  const lampShade = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.18, 12, 1, true), darkMetalMat);
  lampShade.position.set(5.2, 1.38, -2.8);
  lampShade.rotation.z = 0.35;
  scene.add(lampStand, lampShade);

  const aptLamp = new THREE.PointLight('#ffbd73', 9.5, 13, 1.6);
  aptLamp.position.set(4.85, 1.35, -2.8);
  aptLamp.castShadow = true;
  scene.add(aptLamp);

  // Cool blue moonlight spill from window + soft West-wall console fill
  const windowFill = new THREE.PointLight('#7fa4bf', 6.5, 14, 1.3);
  windowFill.position.set(0, 2.3, -4.4);
  const westFill = new THREE.PointLight('#7394ad', 4.8, 11, 1.4);
  westFill.position.set(-4.2, 2.0, -1.2);
  scene.add(windowFill, westFill);

  // Hidden 2057 Walnut Service Conduit (behind desk, highlighted during Opening Triptych & Architect's Eye!)
  const conduitPanel = addBox(0.08, 0.55, 0.65, 5.82, 1.45, -1.2, steelMat, false).mesh;
  const conduitGlow = new THREE.PointLight('#f5c07a', 0.0, 3.5, 1.8);
  conduitGlow.position.set(5.55, 1.45, -1.2);
  scene.add(conduitGlow);
  dynamic.conduitGlow = conduitGlow;
  registerInteractable({
    id: 'conduit_2057',
    label: '2057 Walnut Service Conduit',
    sublabel: '[E] Pry open recessed Team Hybrid panel',
    mesh: conduitPanel,
    pos: new THREE.Vector3(5.6, 1.35, -1.2),
    radius: 2.4,
    type: 'artifact',
    artifactId: 'invoice_2057'
  });

  // Low mid-century-futurist coffee table (center) + magazines + apathic wine glass
  addBox(2.2, 0.42, 1.15, 0.2, 0.21, -2.2, walnutMat, true);
  addBox(2.26, 0.06, 1.2, 0.2, 0.44, -2.2, steelMat, false);
  // Dusty print magazines
  const magMat = new THREE.MeshStandardMaterial({ color: '#b5afa2', roughness: 0.85 });
  const mag1 = addBox(0.32, 0.025, 0.42, -0.35, 0.48, -2.1, magMat).mesh;
  mag1.rotation.y = 0.25;
  const mag2 = addBox(0.3, 0.02, 0.4, -0.1, 0.48, -2.35, new THREE.MeshStandardMaterial({ color: '#7d7a72', roughness: 0.85 })).mesh;
  mag2.rotation.y = -0.35;

  // Apathic Wine Glass
  const wineGroup = new THREE.Group();
  wineGroup.position.set(0.75, 0.47, -2.05);
  const wBase = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.01, 12), glassMat);
  const wStem = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.14, 8), glassMat);
  wStem.position.y = 0.07;
  const wBowl = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.035, 0.12, 12), glassMat);
  wBowl.position.y = 0.19;
  const wLiquid = new THREE.Mesh(
    new THREE.CylinderGeometry(0.052, 0.036, 0.06, 12),
    new THREE.MeshStandardMaterial({ color: '#e6deb8', transparent: true, opacity: 0.72, roughness: 0.15 })
  );
  wLiquid.position.y = 0.17;
  wineGroup.add(wBase, wStem, wBowl, wLiquid);
  scene.add(wineGroup);
  dynamic.wineGlassMesh = wineGroup;

  registerInteractable({
    id: 'apathic_wine',
    label: 'Glass of Apathic Wine',
    sublabel: '[E] Sip to calm Echo biometrics (dulls Architect\'s Eye)',
    mesh: wineGroup,
    pos: new THREE.Vector3(0.75, 0.65, -2.05),
    radius: 2.2,
    type: 'wine'
  });

  // Worn Leather Reading Chair (also where you read The Ego Tunnel at end of Night 1!)
  addBox(1.05, 0.45, 0.95, 2.35, 0.225, -2.3, leatherMat, true);
  addBox(1.05, 0.75, 0.22, 2.35, 0.72, -1.9, leatherMat, false);
  const chairRef = addBox(0.18, 0.55, 0.95, 2.82, 0.45, -2.3, leatherMat, false).mesh;
  registerInteractable({
    id: 'reading_chair',
    label: 'Reading Chair & Warm Lamp',
    sublabel: '[E] Sit and read (Bring a book from Bainbridge Books)',
    mesh: chairRef,
    pos: new THREE.Vector3(2.35, 0.9, -2.3),
    radius: 2.5,
    type: 'read_book'
  });

  // Wall Echo Terminal (West wall)
  const termFrame = addBox(0.12, 0.95, 1.35, -5.82, 1.55, -1.5, darkMetalMat, false).mesh;
  const termScreen = addBox(0.05, 0.76, 1.15, -5.75, 1.55, -1.5, new THREE.MeshStandardMaterial({
    color: '#c9dbe6',
    emissive: '#6e90a6',
    emissiveIntensity: 0.55,
    roughness: 0.2
  }), false).mesh;
  registerInteractable({
    id: 'wall_terminal',
    label: 'Apartment Echo Console',
    sublabel: '[E] Read Daily Baseline Brief & Messages',
    mesh: termScreen,
    pos: new THREE.Vector3(-5.6, 1.55, -1.5),
    radius: 2.5,
    type: 'artifact',
    artifactId: 'wall_terminal'
  });

  // =========================================================================
  // ZONE 2: BUILDING 04 HALLWAY (x: -6..6, z: 4..14) + UNIT 2B (x: 6..13, z: 8..14)
  // =========================================================================
  addBox(12, 0.2, 10, 0, -0.1, 9, darkConcreteMat, false);
  addBox(12, 0.2, 10, 0, 3.6, 9, darkConcreteMat, false);
  addBox(0.3, 3.6, 10, -6, 1.8, 9, darkConcreteMat, true);
  // East hallway wall with doorway to Unit 2B at z: 10.6..12.4
  addBox(0.3, 3.6, 6.6, 6, 1.8, 7.3, darkConcreteMat, true);
  addBox(0.3, 3.6, 1.6, 6, 1.8, 13.2, darkConcreteMat, true);
  addBox(0.3, 1.1, 1.8, 6, 3.05, 11.5, darkConcreteMat, false);

  // Hallway cool overhead lighting
  const hallLight = new THREE.PointLight('#9ab2c2', 5.5, 13, 1.5);
  hallLight.position.set(0, 3.2, 9);
  scene.add(hallLight);

  // South Building Exit Wall (opening at x: -1.3..1.3, z: 14)
  addBox(4.7, 3.6, 0.35, -3.65, 1.8, 14, darkConcreteMat, true);
  addBox(4.7, 3.6, 0.35, 3.65, 1.8, 14, darkConcreteMat, true);
  addBox(2.6, 1.0, 0.35, 0, 3.1, 14, darkConcreteMat, false);

  // Unit 3A Occupied Door (West wall, z = 8)
  const door3a = addBox(0.14, 2.35, 1.15, -5.82, 1.18, 8, steelMat, false).mesh;
  registerInteractable({
    id: 'unit_3a',
    label: 'Unit 3A — Occupied Apartment',
    sublabel: '[E] Knock / Test Handle',
    mesh: door3a,
    pos: new THREE.Vector3(-5.6, 1.3, 8),
    radius: 2.3,
    type: 'dialogue',
    dialogueId: 'neighbor_3a'
  });

  // Maintenance Notice Board (East wall, z = 7.2)
  const boardMesh = addBox(0.1, 0.85, 1.2, 5.82, 1.55, 7.2, walnutMat, false).mesh;
  addBox(0.04, 0.32, 0.26, 5.76, 1.58, 7.2, magMat, false);
  registerInteractable({
    id: 'maint_board',
    label: 'Building 04 Notice Board',
    sublabel: '[E] Inspect CD Maintenance Slip #09-B',
    mesh: boardMesh,
    pos: new THREE.Vector3(5.6, 1.55, 7.2),
    radius: 2.4,
    type: 'artifact',
    artifactId: 'maint_slip'
  });

  // Unit 2B Sealed Door + Keypad
  const u2b = addBox(0.18, 2.5, 1.8, 6, 1.25, 11.5, steelMat, true);
  dynamic.unit2bDoor = u2b.mesh;
  dynamic.unit2bCollider = u2b.collider;
  const sealStrip = addBox(0.24, 0.14, 1.6, 5.95, 1.35, 11.5, new THREE.MeshBasicMaterial({ color: '#d96b43' }), false).mesh;
  dynamic.unit2bSeal = sealStrip;
  registerInteractable({
    id: 'unit_2b_keypad',
    label: 'Unit 2B — Directorate Sealed Door',
    sublabel: '[E] Access 4-Digit Override Keypad',
    mesh: sealStrip,
    pos: new THREE.Vector3(5.6, 1.35, 11.5),
    radius: 2.5,
    type: 'keypad'
  });

  // Unit 2B Interior Room (x: 6..13, z: 8..14.5)
  addBox(7, 0.2, 6.5, 9.5, -0.1, 11.25, concreteMat, false);
  addBox(7, 0.2, 6.5, 9.5, 3.6, 11.25, concreteMat, false);
  addBox(0.3, 3.6, 6.5, 13, 1.8, 11.25, concreteMat, true);
  addBox(7, 3.6, 0.3, 9.5, 1.8, 8, concreteMat, true);
  addBox(7, 3.6, 0.3, 9.5, 1.8, 14.5, concreteMat, true);
  const u2bLight = new THREE.PointLight('#c89c68', 4.5, 10, 1.6);
  u2bLight.position.set(9.8, 2.6, 11.2);
  scene.add(u2bLight);

  // Unit 2B Desk + Vance's Journal + Offline Whetstone E-Ink Prototype
  addBox(1.1, 0.78, 2.4, 11.8, 0.39, 11.2, walnutMat, true);
  const journalMesh = addBox(0.35, 0.05, 0.45, 11.7, 0.81, 10.6, new THREE.MeshStandardMaterial({ color: '#6b3e26', roughness: 0.8 })).mesh;
  registerInteractable({
    id: 'unit2b_journal',
    label: "E. Vance's Analog Journal",
    sublabel: '[E] Read Unit 2B Journal',
    mesh: journalMesh,
    pos: new THREE.Vector3(11.4, 0.9, 10.6),
    radius: 2.3,
    type: 'artifact',
    artifactId: 'unit2b_journal'
  });

  const whetstoneMesh = addBox(0.28, 0.04, 0.36, 11.7, 0.81, 11.8, new THREE.MeshStandardMaterial({
    color: '#d9d4c5',
    emissive: '#756f5d',
    emissiveIntensity: 0.35,
    roughness: 0.65
  })).mesh;
  registerInteractable({
    id: 'whetstone_proto',
    label: "Offline E-Ink Device — 'The Whetstone'",
    sublabel: '[E] Inspect Air-Gapped Prototype',
    mesh: whetstoneMesh,
    pos: new THREE.Vector3(11.4, 0.9, 11.8),
    radius: 2.3,
    type: 'artifact',
    artifactId: 'whetstone_proto'
  });

  // =========================================================================
  // ZONE 3: RAIN-SLICKED OLD DISTRICT STREET (x: -10..10, z: 14..52)
  // =========================================================================
  // Wet road & sidewalks
  addBox(12, 0.2, 42, 0, -0.14, 34, asphaltMat, false);
  addBox(5, 0.26, 42, -8.5, -0.08, 34, sidewalkMat, false);
  addBox(5, 0.26, 42, 8.5, -0.08, 34, sidewalkMat, false);

  // Brutalist street facades & world boundaries
  // North face of Building 04 flanking lobby exit
  addBox(5.5, 10, 0.5, -8.75, 5, 14, darkConcreteMat, true);
  addBox(5.5, 10, 0.5, 8.75, 5, 14, darkConcreteMat, true);
  addBox(12, 6.4, 0.5, 0, 6.8, 14, darkConcreteMat, false);

  // East street buildings (x = 11)
  addBox(1, 14, 40, 11.5, 7, 34, darkConcreteMat, true);
  // South end fog barrier wall (distant rain blockade)
  addBox(24, 1.2, 0.6, 0, 0.6, 53.5, darkMetalMat, true);

  // West street buildings: z: 14..38 solid facade, then Bainbridge Books storefront z: 38..50
  addBox(1, 14, 24, -11, 7, 26, darkConcreteMat, true);
  addBox(1, 14, 4, -11, 7, 52, darkConcreteMat, true);
  // Above Bainbridge storefront
  addBox(1, 10, 12, -11, 8.6, 44, darkConcreteMat, false);

  // Warm Sodium-Vapor Streetlamps with volumetric light cones
  const coneMat = new THREE.MeshBasicMaterial({
    color: '#ffbe70',
    transparent: true,
    opacity: 0.075,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const lampPositions = [
    [-6.8, 20], [6.8, 20],
    [-6.8, 32], [6.8, 32],
    [-6.8, 46], [6.8, 46]
  ];
  for (const [lx, lz] of lampPositions) {
    addBox(0.14, 5.4, 0.14, lx, 2.7, lz, darkMetalMat, true);
    const armX = lx < 0 ? lx + 0.75 : lx - 0.75;
    addBox(1.5, 0.1, 0.12, armX, 5.35, lz, darkMetalMat, false);
    const bulb = new THREE.Mesh(
      new THREE.BoxGeometry(0.45, 0.12, 0.25),
      new THREE.MeshBasicMaterial({ color: '#ffd394' })
    );
    bulb.position.set(armX + (lx < 0 ? 0.5 : -0.5), 5.25, lz);
    scene.add(bulb);

    const pLight = new THREE.PointLight('#ffaa55', 14, 20, 1.5);
    pLight.position.set(bulb.position.x, 4.9, lz);
    scene.add(pLight);

    const cone = new THREE.Mesh(new THREE.ConeGeometry(3.2, 5.2, 16, 1, true), coneMat);
    cone.position.set(bulb.position.x, 2.6, lz);
    scene.add(cone);

    dynamic.streetLights.push({ light: pLight, bulb, cone, baseIntensity: 14 });
  }

  // Sterile Gattaca-white CD Sync-Kiosk (CRM-114) on East sidewalk
  const kioskTex = createKioskScreenTexture();
  addBox(1.3, 2.6, 1.1, 9.2, 1.3, 23, new THREE.MeshStandardMaterial({ color: '#cfd8de', roughness: 0.3, metalness: 0.2 }), true);
  const kioskScreen = addBox(0.08, 1.7, 0.85, 8.52, 1.45, 23, new THREE.MeshStandardMaterial({
    map: kioskTex,
    emissive: '#a8c6d8',
    emissiveMap: kioskTex,
    emissiveIntensity: 0.55,
    roughness: 0.2
  }), false).mesh;
  const kioskLight = new THREE.PointLight('#cde4f2', 7, 10, 1.5);
  kioskLight.position.set(7.8, 1.9, 23);
  scene.add(kioskLight);

  registerInteractable({
    id: 'sync_kiosk',
    label: 'CD Sync-Kiosk // CRM-114',
    sublabel: '[E] Log Civic Micro-Task #402 (+2.2% Sync)',
    mesh: kioskScreen,
    pos: new THREE.Vector3(8.2, 1.45, 23),
    radius: 2.8,
    type: 'kiosk'
  });

  // Curbside Utility Junction (Mercy-AI Brownout Bleed side quest!)
  const utilBox = addBox(0.75, 1.35, 0.9, -9.8, 0.72, 27.5, darkMetalMat, true).mesh;
  const utilLight = new THREE.PointLight('#ff6b35', 0.4, 5, 1.5);
  utilLight.position.set(-9.1, 1.1, 27.5);
  scene.add(utilLight);
  dynamic.utilityLight = utilLight;

  registerInteractable({
    id: 'utility_junction',
    label: 'Municipal Utility Junction 04-W',
    sublabel: '[E] Tap Diagnostic Port (Wait for City Brownout)',
    mesh: utilBox,
    pos: new THREE.Vector3(-9.2, 1.0, 27.5),
    radius: 2.6,
    type: 'brownout_terminal'
  });

  // Elara V. under Rain-Sheltered Overpass Alcove (East sidewalk, z = 34)
  addBox(3.4, 0.22, 4.6, 9.2, 3.2, 34, steelMat, false);
  const alcoveLight = new THREE.PointLight('#dceaf2', 8.5, 10, 1.5);
  alcoveLight.position.set(8.8, 2.9, 34);
  scene.add(alcoveLight);
  const elara = createPerson(9.1, 34, '#cfd6dc', '#262b30', -Math.PI / 2);
  dynamic.elaraMesh = elara;
  registerInteractable({
    id: 'elara_npc',
    label: 'Elara V. (SYNC 94.2%)',
    sublabel: '[E] Speak with Elara',
    mesh: elara,
    pos: new THREE.Vector3(9.1, 1.4, 34),
    radius: 2.9,
    type: 'dialogue',
    dialogueId: 'elara'
  });

  // Patrolling 3B-Model Harmonizer Unit
  const harm = createPerson(0, 29, '#191d22', '#8fa8b8', 0);
  const visor = new THREE.Mesh(
    new THREE.BoxGeometry(0.2, 0.045, 0.14),
    new THREE.MeshBasicMaterial({ color: '#a8e2ff' })
  );
  visor.position.set(0, 1.63, 0.11);
  harm.add(visor);

  const scanCone = new THREE.Mesh(
    new THREE.ConeGeometry(2.2, 6.2, 16, 1, true),
    new THREE.MeshBasicMaterial({
      color: '#9ad8ff',
      transparent: true,
      opacity: 0.11,
      depthWrite: false,
      side: THREE.DoubleSide
    })
  );
  scanCone.rotation.x = -Math.PI / 2;
  scanCone.position.set(0, 1.45, 3.2);
  harm.add(scanCone);

  const harmLight = new THREE.PointLight('#8ad0ff', 4.5, 9, 1.6);
  harmLight.position.set(0, 1.6, 1.8);
  harm.add(harmLight);

  dynamic.harmonizer = harm;
  dynamic.harmonizerCone = scanCone;
  dynamic.harmonizerLight = harmLight;

  // =========================================================================
  // ZONE 4: BAINBRIDGE BOOKS (Exterior x = -11, Interior x: -21..-11, z: 38..50)
  // =========================================================================
  // Impossible Analog Chalkboard A-Frame Sign on Wet Sidewalk!
  const chalkTex = createChalkboardTexture();
  const chalkMat = new THREE.MeshStandardMaterial({ map: chalkTex, roughness: 0.85 });
  const chalkBoard = addBox(0.12, 1.28, 0.92, -8.2, 0.68, 41.2, chalkMat, true).mesh;
  chalkBoard.rotation.y = 0.28;
  registerInteractable({
    id: 'chalkboard_sign',
    label: 'Weathered Wooden Chalkboard',
    sublabel: '[E] Read Chalkboard Sign',
    mesh: chalkBoard,
    pos: new THREE.Vector3(-8.2, 0.9, 41.2),
    radius: 2.5,
    type: 'toast',
    toastText: 'Chalkboard: "THE CAGE HAS THE ANSWERS. THE KEY HAS THE QUESTIONS." — Your Echo briefly tries to filter the chalk as visual clutter.'
  });

  // Bainbridge Storefront Glass & Doorway (Door opening at z: 43.2..45.2, x: -11)
  addBox(0.2, 3.6, 5.2, -11, 1.8, 40.6, glassMat, true);
  addBox(0.2, 3.6, 4.8, -11, 1.8, 47.6, glassMat, true);
  addBox(0.25, 1.0, 2.0, -11, 3.1, 44.2, walnutMat, false);

  // Interior floor, ceiling, walls
  addBox(10, 0.2, 12, -16, -0.1, 44, bookshopFloorMat, false);
  addBox(10, 0.2, 12, -16, 3.6, 44, walnutMat, false);
  addBox(0.3, 3.6, 12, -21, 1.8, 44, walnutMat, true);
  addBox(10, 3.6, 0.3, -16, 1.8, 38, walnutMat, true);
  addBox(10, 3.6, 0.3, -16, 1.8, 50, walnutMat, true);

  // Warm tungsten pendant lights inside Bainbridge Books
  const shopLight1 = new THREE.PointLight('#ffba66', 12, 15, 1.4);
  shopLight1.position.set(-14, 2.8, 42);
  const shopLight2 = new THREE.PointLight('#ffb152', 11, 15, 1.4);
  shopLight2.position.set(-18, 2.7, 46.8);
  scene.add(shopLight1, shopLight2);

  // Bookshelves packed with analog volumes
  addBox(0.7, 3.0, 9.6, -20.4, 1.5, 44, bookshelfMat, true); // West back wall shelves
  addBox(6.4, 3.0, 0.7, -16.8, 1.5, 49.4, bookshelfMat, true); // South wall shelves
  addBox(0.7, 2.6, 4.4, -16.8, 1.3, 44.5, bookshelfMat, true); // Center stack divider

  // Inspectable Books from the Genesis Chat!
  const bBurnout = addBox(0.25, 0.32, 0.22, -19.95, 1.25, 43.2, new THREE.MeshStandardMaterial({ color: '#8f3a2b', roughness: 0.7 })).mesh;
  registerInteractable({
    id: 'book_burnout',
    label: 'The Burnout Society (Byung-Chul Han)',
    sublabel: '[E] Inspect Marginalia',
    mesh: bBurnout,
    pos: new THREE.Vector3(-19.6, 1.25, 43.2),
    radius: 2.3,
    type: 'artifact',
    artifactId: 'book_burnout'
  });

  const bSisyphus = addBox(0.25, 0.32, 0.22, -16.35, 1.25, 44.5, new THREE.MeshStandardMaterial({ color: '#395248', roughness: 0.7 })).mesh;
  registerInteractable({
    id: 'book_sisyphus',
    label: 'The Myth of Sisyphus (Albert Camus)',
    sublabel: '[E] Read Underlined Passage',
    mesh: bSisyphus,
    pos: new THREE.Vector3(-16.1, 1.25, 44.5),
    radius: 2.3,
    type: 'artifact',
    artifactId: 'book_sisyphus'
  });

  const bLem = addBox(0.25, 0.32, 0.22, -14.8, 1.25, 48.95, new THREE.MeshStandardMaterial({ color: '#38465e', roughness: 0.7 })).mesh;
  registerInteractable({
    id: 'book_lem',
    label: "His Master's Voice (Stanisław Lem)",
    sublabel: '[E] Inspect Bookmark',
    mesh: bLem,
    pos: new THREE.Vector3(-14.8, 1.25, 48.6),
    radius: 2.3,
    type: 'artifact',
    artifactId: 'book_lem'
  });

  // Clara's Margin Notes (Upper corner by brass lamp — Side Quest #3!)
  const bClara = addBox(0.28, 0.06, 0.35, -19.8, 1.05, 40.0, new THREE.MeshStandardMaterial({
    color: '#c9a978',
    emissive: '#6e4e22',
    emissiveIntensity: 0.25,
    roughness: 0.7
  })).mesh;
  registerInteractable({
    id: 'clara_margins',
    label: 'The Book of Disquiet (Handwritten Margin Notes)',
    sublabel: '[E] Read Clara\'s Penciled Notes',
    mesh: bClara,
    pos: new THREE.Vector3(-19.5, 1.1, 40.0),
    radius: 2.4,
    type: 'artifact',
    artifactId: 'clara_margins'
  });

  // THE EGO TUNNEL — Hastily tucked in the back stacks near Clara!
  const egoBook = addBox(0.32, 0.08, 0.42, -19.85, 1.15, 48.1, new THREE.MeshStandardMaterial({
    color: '#d4b483',
    emissive: '#8f6930',
    emissiveIntensity: 0.35,
    roughness: 0.6
  })).mesh;
  dynamic.egoTunnelMesh = egoBook;
  registerInteractable({
    id: 'ego_tunnel',
    label: 'The Ego Tunnel (Thomas Metzinger)',
    sublabel: '[E] Pull Unindexed Volume From Stacks',
    mesh: egoBook,
    pos: new THREE.Vector3(-19.5, 1.15, 48.1),
    radius: 2.5,
    type: 'ego_tunnel'
  });

  // Miles's Checkout Counter + Brass Lamp
  addBox(1.1, 1.0, 3.0, -13.4, 0.5, 40.8, walnutMat, true);
  const miles = createPerson(-14.4, 40.8, '#4a3d31', '#261e18', Math.PI / 2);
  dynamic.milesMesh = miles;
  registerInteractable({
    id: 'miles_npc',
    label: 'Miles Bainbridge',
    sublabel: '[E] Speak with Miles at the Counter',
    mesh: miles,
    pos: new THREE.Vector3(-13.8, 1.35, 40.8),
    radius: 3.1,
    type: 'dialogue',
    dialogueId: 'miles'
  });

  // Clara in the Back Stacks
  const clara = createPerson(-18.6, 47.0, '#2e3a42', '#523426', Math.PI * 0.35);
  dynamic.claraMesh = clara;
  registerInteractable({
    id: 'clara_npc',
    label: 'Clara (Night Clerk)',
    sublabel: '[E] Speak with Clara',
    mesh: clara,
    pos: new THREE.Vector3(-18.6, 1.35, 47.0),
    radius: 2.9,
    type: 'dialogue',
    dialogueId: 'clara'
  });

  // =========================================================================
  // 3D RAIN PARTICLE SYSTEM (Street + Outside Jonas's Window)
  // =========================================================================
  const rainCount = 1600;
  const rainPositions = new Float32Array(rainCount * 3);
  for (let i = 0; i < rainCount; i++) {
    const inNorthView = i < 450;
    rainPositions[i * 3] = inNorthView ? (Math.random() - 0.5) * 28 : (Math.random() - 0.5) * 24;
    rainPositions[i * 3 + 1] = Math.random() * 14;
    rainPositions[i * 3 + 2] = inNorthView ? (-7 - Math.random() * 20) : (14.5 + Math.random() * 40);
  }
  const rainGeo = new THREE.BufferGeometry();
  rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPositions, 3));
  const rainMat = new THREE.PointsMaterial({
    color: '#9db8cc',
    size: 0.085,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const rainPoints = new THREE.Points(rainGeo, rainMat);
  scene.add(rainPoints);
  dynamic.rainPoints = rainPoints;
  dynamic.rainGeo = rainGeo;

  return { colliders, interactables, dynamic };
}
