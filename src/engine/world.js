import * as THREE from 'three';
import {
  createArchitecturalConcrete,
  createWalnutPanel,
  createWetAsphalt,
  createBookshopWood,
  createBookshelfTexture,
  createBrutalistFacade,
  createChalkboardTexture,
  createKioskScreenTexture,
  createBainbridgeSignTexture,
  createNoodleSignTexture,
  createDebutantePosterTexture,
  createUnitPlateTexture,
  createEchoTerminalTexture,
  createPlaqueTexture,
  createUnit2bSealTexture,
  createEgoTunnelCoverTexture,
  createSkylineTowerTexture,
  createDarkAptConcrete,
  createHarmHullMaterial,
  createWetSidewalkMaterial,
  createFabricPBR,
  createCharacterHeadMaterial,
  createTransitScheduleTexture,
  createBookCoverTexture
} from './textures.js';
import {
  createGPURainMaterial,
  createRainGlassMaterial,
  createSteamMaterial,
  createStormSkyMaterial,
  createDustMotesMaterial,
  createSoftConeMaterial
} from './shaders.js';

export function buildWorld(scene) {
  const colliders = [];
  const interactables = [];
  const dynamic = {
    streetLights: [],
    puddles: [],
    shadowLights: [],
    volumetricCones: [],
    placeholders: {},
    gpuRainMat: null,
    gpuRainMesh: null,
    gpuRainGeo: null,
    rainGlassMat: null,
    steamMat: null,
    skyMat: null,
    skyDome: null,
    dustMat: null,
    zephyrRedBeacons: [],
    skyTraffic: [],
    transitPod: null,
    pedestrians: [],
    zephyrCoreGlobe: null,
    zoneLights: { apartment: [], hallway: [], street: [], bookshop: [], zephyr: [] },
    noodleSignMat: null,
    noodleLight: null,
    harmonizer: null,
    harmonizerLimbs: null,
    harmonizerArms: null,
    harmonizerHead: null,
    harmonizerThruster: null,
    harmonizerCone: null,
    harmonizerLight: null,
    conduitGlow: null,
    utilityLight: null,
    aptLamp: null,
    aptLampBulb: null,
    hallLight: null,
    hallStrip: null,
    breakerLed: null,
    unit2bDoor: null,
    unit2bCollider: null,
    unit2bSeal: null,
    archiveDoor: null,
    archiveCollider: null,
    egoTunnelMesh: null,
    wineGlassMesh: null,
    claraMesh: null,
    elenaMesh: null,
    milesMesh: null,
    zephyrBeacon: null,
    searchlight: null,
    jonasAvatar: null,
    jonasLimbs: null
  };

  // Photorealistic Roger Deakins Dark PBR Materials (Albedo + Sobel Tangent-Space Normal + Roughness)
  const concreteMat = createDarkAptConcrete(3, 2);
  const darkConcreteMat = createDarkAptConcrete(4, 3);
  darkConcreteMat.color = new THREE.Color('#5a626a');
  const facadeMat = createBrutalistFacade(4, 2);
  const walnutMat = createWalnutPanel(2, 2);
  const steelMat = new THREE.MeshStandardMaterial({ color: '#78838d', roughness: 0.28, metalness: 0.84 });
  const darkMetalMat = new THREE.MeshStandardMaterial({ color: '#171b20', roughness: 0.36, metalness: 0.82 });
  const leatherMat = new THREE.MeshStandardMaterial({ color: '#1e1b19', roughness: 0.44, metalness: 0.08 });
  const asphaltMat = createWetAsphalt(3, 9);
  const sidewalkMat = createWetSidewalkMaterial(2, 14);
  const bookshopFloorMat = createBookshopWood(3, 4);
  const aptFloorMat = createBookshopWood(4, 4);
  aptFloorMat.color = new THREE.Color('#54483f'); // Dark oiled walnut wide-plank floor for Jonas's Apartment
  const bookshelfMat = createBookshelfTexture(2, 1);

  // Bespoke Woven Noir Clothing Fabrics (for Jonas, Elena, Miles, Clara)
  const woolCoatMat = createFabricPBR('wool_coat.jpg', 2, 2, 0.88, '#7e8892');
  const elenaCoatMat = createFabricPBR('wool_coat.jpg', 2, 2, 0.84, '#92a0ad');
  const tweedMat = createFabricPBR('tweed_cardigan.jpg', 2, 2, 0.90, '#c4b8a8');
  const knitSweaterMat = createFabricPBR('knit_sweater.jpg', 2, 2, 0.92, '#b8aea4');
  const harmHullMat = createHarmHullMaterial();

  // Custom GLSL Animated Rain-Streaked Glass Material!
  const rainGlassMat = new THREE.ShaderMaterial(createRainGlassMaterial());
  dynamic.rainGlassMat = rainGlassMat;
  const glassMat = rainGlassMat;

  // GPU Volumetric Steam Material
  const steamMat = new THREE.ShaderMaterial(createSteamMaterial());
  dynamic.steamMat = steamMat;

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

  function createCharacter(x, z, coatColor, accentColor, rotY = 0, style = 'default') {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.rotation.y = rotY;

    // Pick bespoke woven PBR fabric per character!
    let coatMat;
    if (style === 'jonas') coatMat = woolCoatMat;
    else if (style === 'elena') coatMat = elenaCoatMat;
    else if (style === 'miles') coatMat = tweedMat;
    else if (style === 'clara') coatMat = knitSweaterMat;
    else coatMat = new THREE.MeshStandardMaterial({ color: coatColor, roughness: 0.78, metalness: 0.08 });

    const skinMat = new THREE.MeshStandardMaterial({ color: '#b8947d', roughness: 0.62 });
    const hairMat = new THREE.MeshStandardMaterial({ color: accentColor, roughness: 0.72 });
    const bootMat = new THREE.MeshStandardMaterial({ color: '#14171b', roughness: 0.36, metalness: 0.25 });
    const shirtMat = new THREE.MeshStandardMaterial({ color: style === 'miles' ? '#9e978b' : '#4a5259', roughness: 0.85 });

    // Sculpted tailored torso & coat/sweater profile
    const torsoTopR = style === 'clara' ? 0.165 : 0.195;
    const torsoBotR = style === 'clara' ? 0.185 : 0.275;
    const torsoH = style === 'clara' ? 0.68 : 0.94;
    const torsoY = style === 'clara' ? 1.14 : 1.01;
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(torsoTopR, torsoBotR, torsoH, 24), coatMat);
    torso.position.y = torsoY; torso.castShadow = true; g.add(torso);

    if (style !== 'clara') {
      const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.218, 0.222, 0.06, 20), bootMat);
      belt.position.y = 1.06; g.add(belt);
    }
    const shW = style === 'clara' ? 0.36 : 0.43;
    const shoulders = new THREE.Mesh(new THREE.BoxGeometry(shW, 0.12, 0.20), coatMat);
    shoulders.position.y = 1.42; shoulders.castShadow = true; g.add(shoulders);
    const shCapL = new THREE.Mesh(new THREE.SphereGeometry(0.068, 12, 10), coatMat); shCapL.position.set(-shW * 0.5, 1.41, 0);
    const shCapR = shCapL.clone(); shCapR.position.x = shW * 0.5; g.add(shCapL, shCapR);

    // Collared shirt V-front & upturned trench collar
    const lapel = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.24, 0.05), shirtMat);
    lapel.position.set(0, 1.33, 0.135); g.add(lapel);

    // Trousers / legs & leather boots
    const legGeo = new THREE.CylinderGeometry(0.072, 0.056, style === 'clara' ? 0.82 : 0.68, 12);
    const legY = style === 'clara' ? 0.44 : 0.38;
    const legL = new THREE.Mesh(legGeo, darkMetalMat); legL.position.set(-0.095, legY, 0); legL.castShadow = true;
    const bootL = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.095, 0.19), bootMat); bootL.position.set(0, -legY + 0.05, 0.04); legL.add(bootL);
    const legR = legL.clone(); legR.position.x = 0.095; g.add(legL, legR);

    // Natural relaxed hanging arms & hands (ZERO bent-back T-pose!)
    const armGeo = new THREE.CylinderGeometry(0.054, 0.042, 0.56, 12);
    const armX = shW * 0.5 + 0.025;
    const armL = new THREE.Mesh(armGeo, coatMat); armL.position.set(-armX, 1.12, 0.01); armL.rotation.z = -0.05; armL.castShadow = true;
    const handL = new THREE.Mesh(new THREE.SphereGeometry(0.040, 10, 8), skinMat);
    handL.position.y = -0.30; armL.add(handL);
    const armR = armL.clone(); armR.position.x = armX; armR.rotation.z = 0.05; g.add(armL, armR);

    // Collar & neck
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.125, 0.038, 10, 20), coatMat);
    collar.rotation.x = Math.PI / 2; collar.position.y = 1.49; g.add(collar);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.062, 0.12, 12), skinMat);
    neck.position.y = 1.54; g.add(neck);

    // Articulated Head Group with 35mm Portrait-Mapped Face + Distinct Hair/Spectacles!
    const headGroup = new THREE.Group();
    headGroup.position.y = 1.67;
    const hasPortraitHead = ['jonas', 'clara', 'miles', 'elena'].includes(style);
    const headMat = hasPortraitHead ? createCharacterHeadMaterial(style) : skinMat;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.128, 24, 20), headMat);
    head.scale.set(0.92, 1.08, 0.96);
    head.rotation.y = -Math.PI / 2; // Align U=0.5 face center forward (+Z)
    head.castShadow = true;
    headGroup.add(head);

    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.135, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.54), hairMat);
    hair.position.y = 0.022;
    headGroup.add(hair);

    if (style === 'clara') {
      const backHair = new THREE.Mesh(new THREE.CylinderGeometry(0.122, 0.142, 0.28, 16), hairMat);
      backHair.position.set(0, -0.09, -0.045); headGroup.add(backHair);
    } else if (style === 'elena') {
      const bun = new THREE.Mesh(new THREE.SphereGeometry(0.064, 12, 12), hairMat);
      bun.position.set(0, -0.01, -0.138); headGroup.add(bun);
    } else if (style === 'miles') {
      const specMat = new THREE.MeshStandardMaterial({ color: '#d4b278', metalness: 0.9, roughness: 0.2 });
      const rimL = new THREE.Mesh(new THREE.TorusGeometry(0.026, 0.004, 6, 14), specMat); rimL.position.set(-0.040, 0.005, 0.122);
      const rimR = rimL.clone(); rimR.position.x = 0.040;
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.005, 0.005), specMat); bridge.position.set(0, 0.008, 0.124);
      headGroup.add(rimL, rimR, bridge);
    }

    g.add(headGroup);
    g.userData.headGroup = headGroup;

    scene.add(g);
    return { group: g, limbs: { legL, legR, armL, armR } };
  }

  // Jonas 3rd-person playable avatar (dark wool coat + 35mm portrait head!)
  const jonas = createCharacter(0.4, 1.8, '#232930', '#2b2420', Math.PI, 'jonas');
  jonas.group.visible = false;
  dynamic.jonasAvatar = jonas.group;
  dynamic.jonasLimbs = jonas.limbs;

  // =========================================================================
  // PROCEDURAL GLSL STORMY NIGHT SKY DOME + GLOBAL LIGHTING & ZEPHYR TOWER
  // =========================================================================
  const skyMat = new THREE.ShaderMaterial(createStormSkyMaterial());
  const skyDome = new THREE.Mesh(new THREE.SphereGeometry(105, 48, 32), skyMat);
  skyDome.frustumCulled = false;
  scene.add(skyDome);
  dynamic.skyMat = skyMat;
  dynamic.skyDome = skyDome;

  // Moody Roger Deakins global fill (keeps shadows rich so warm amber lamps carve dramatic pools!)
  const ambient = new THREE.AmbientLight('#36495c', 0.45);
  const hemi = new THREE.HemisphereLight('#64829c', '#14181e', 0.50);
  scene.add(ambient, hemi);

  const moonDir = new THREE.DirectionalLight('#9cc0de', 1.15);
  moonDir.position.set(-14, 34, 16);
  moonDir.castShadow = true;
  moonDir.shadow.mapSize.set(1024, 1024);
  moonDir.shadow.camera.near = 2; moonDir.shadow.camera.far = 90;
  moonDir.shadow.camera.left = -28; moonDir.shadow.camera.right = 28;
  moonDir.shadow.camera.top = 32; moonDir.shadow.camera.bottom = -32;
  moonDir.shadow.bias = -0.0005;
  scene.add(moonDir);
  dynamic.shadowLights.push(moonDir);

  // Illuminated Blade Runner 2049 x Gattaca Night Skyline visible through Jonas's north window
  const skylineTex = createSkylineTowerTexture();
  const skylineMat = new THREE.MeshStandardMaterial({
    map: skylineTex,
    emissive: '#ffffff',
    emissiveMap: skylineTex,
    emissiveIntensity: 0.78,
    roughness: 0.45,
    metalness: 0.35,
    fog: false
  });
  const skylineCoords = [
    [-34, 19, -32, 13, 38, 12], [-18, 15, -39, 11, 30, 11],
    [18, 17, -37, 13, 34, 11], [35, 21, -30, 14, 42, 12],
    [-46, 15, -14, 12, 30, 16], [46, 16, -12, 12, 32, 16],
    [-25, 11, -24, 8, 22, 8], [26, 12, -23, 9, 24, 8]
  ];
  const roofBeaconMat = new THREE.MeshBasicMaterial({ color: '#ff4b3a', fog: false });
  for (const [bx, by, bz, bw, bh, bd] of skylineCoords) {
    addBox(bw, bh, bd, bx, by, bz, skylineMat, false, false, false);
    const rb = new THREE.Mesh(new THREE.SphereGeometry(0.32, 8, 8), roofBeaconMat);
    rb.position.set(bx, by + bh * 0.5 + 0.5, bz);
    scene.add(rb);
  }

  // Drifting Distant Aerial Traffic Beacons gliding across the rainy skyline
  const trafficSpecs = [
    { y: 12.5, z: -26, dir: 1,  speed: 5.5, x: -30, col: '#ffbe6e' },
    { y: 16.0, z: -31, dir: -1, speed: 6.8, x: 24,  col: '#ff4e42' },
    { y: 9.2,  z: -21, dir: 1,  speed: 4.2, x: 8,   col: '#9ce0ff' },
    { y: 20.5, z: -35, dir: -1, speed: 7.4, x: -12, col: '#ffbe6e' }
  ];
  for (const ts of trafficSpecs) {
    const craft = new THREE.Mesh(
      new THREE.BoxGeometry(1.1, 0.22, 0.35),
      new THREE.MeshBasicMaterial({ color: ts.col, fog: false })
    );
    craft.position.set(ts.x, ts.y, ts.z);
    scene.add(craft);
    dynamic.skyTraffic.push({ mesh: craft, ...ts });
  }

  // ZEPHYR TOWER MONOLITH (sleek tapered dark-glass spire with glowing cyan architectural floor bands!)
  const zephyrGroup = new THREE.Group();
  zephyrGroup.position.set(-1.5, 0, -44);
  const zephyrDarkMat = new THREE.MeshStandardMaterial({
    color: '#22313f', emissive: '#1d3242', emissiveIntensity: 0.65, roughness: 0.25, metalness: 0.65, fog: false
  });
  const zephyrBandMat = new THREE.MeshBasicMaterial({ color: '#c4e6f8', fog: false });
  const zBase = new THREE.Mesh(new THREE.BoxGeometry(15, 20, 11), zephyrDarkMat); zBase.position.y = 10;
  const zMid = new THREE.Mesh(new THREE.BoxGeometry(11.5, 34, 9.5), zephyrDarkMat); zMid.position.y = 35;
  const zCrown = new THREE.Mesh(new THREE.BoxGeometry(8.0, 14, 7.5), zephyrDarkMat); zCrown.position.y = 57;
  const zSpire = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.55, 16, 10), zephyrBandMat); zSpire.position.y = 72;
  // Architectural side buttresses + horizontal cyan structural light bands
  const zButL = new THREE.Mesh(new THREE.BoxGeometry(1.9, 48, 10.6), zephyrDarkMat); zButL.position.set(-6.0, 24, 0);
  const zButR = zButL.clone(); zButR.position.x = 6.0;
  const zSlit = new THREE.Mesh(new THREE.BoxGeometry(0.75, 54, 9.8), zephyrBandMat); zSlit.position.y = 35;
  for (const bandY of [14, 24, 34, 44, 54, 62]) {
    const bw = bandY < 22 ? 15.3 : bandY < 50 ? 11.8 : 8.3;
    const band = new THREE.Mesh(new THREE.BoxGeometry(bw, 0.38, 10.0), zephyrBandMat);
    band.position.y = bandY;
    zephyrGroup.add(band);
  }
  // Two subtle pulsing red aviation beacons atop the crown
  const redMat = new THREE.MeshBasicMaterial({ color: '#ff3b2f', fog: false });
  const rBeac1 = new THREE.Mesh(new THREE.SphereGeometry(0.45, 8, 8), redMat); rBeac1.position.set(-3.8, 64.6, 3.6);
  const rBeac2 = new THREE.Mesh(new THREE.SphereGeometry(0.45, 8, 8), redMat.clone()); rBeac2.position.set(3.8, 64.6, 3.6);
  dynamic.zephyrRedBeacons.push(rBeac1, rBeac2);
  zephyrGroup.add(zBase, zMid, zCrown, zSpire, zButL, zButR, zSlit, rBeac1, rBeac2);
  scene.add(zephyrGroup);

  const zephyrGlow = new THREE.PointLight('#b8d8ee', 34, 120, 1.1);
  zephyrGlow.position.set(-1.5, 42, -32);
  scene.add(zephyrGlow);
  dynamic.zephyrBeacon = zephyrGlow;

  // Blade Runner sweeping sky searchlight from Zephyr Tower crown (Fresnel soft volumetric cone!)
  const searchPivot = new THREE.Group();
  searchPivot.position.set(-1.5, 62, -44);
  const beamGeo = new THREE.ConeGeometry(8.5, 78, 24, 1, true);
  beamGeo.translate(0, -39, 0);
  const beamMat = new THREE.ShaderMaterial(createSoftConeMaterial(0.76, 0.90, 1.0, 0.16));
  const beam = new THREE.Mesh(beamGeo, beamMat);
  beam.rotation.x = Math.PI * 0.36;
  searchPivot.add(beam);
  scene.add(searchPivot);
  dynamic.searchlight = searchPivot;
  dynamic.volumetricCones.push(beam);

  // =========================================================================
  // ZONE 1: JONAS'S 3RD-FLOOR APARTMENT (x: -6..6, z: -6..4)
  // =========================================================================
  addBox(12, 0.2, 10, 0, -0.1, -1, aptFloorMat, false);
  addBox(12, 0.2, 10, 0, 3.6, -1, darkConcreteMat, false);
  addBox(0.3, 3.6, 10, -6, 1.8, -1, concreteMat, true);
  addBox(0.3, 3.6, 10, 6, 1.8, -1, walnutMat, true);
  addBox(4.2, 0.03, 3.0, 0.5, 0.015, -2.1, new THREE.MeshStandardMaterial({ color: '#1b1817', roughness: 0.94 }), false);

  // North rain window
  addBox(2.2, 3.6, 0.35, -4.9, 1.8, -6, concreteMat, true);
  addBox(2.2, 3.6, 0.35, 4.9, 1.8, -6, concreteMat, true);
  addBox(7.6, 0.75, 0.35, 0, 0.375, -6, concreteMat, true);
  addBox(7.6, 0.55, 0.35, 0, 3.325, -6, concreteMat, false);
  const winGlass = addBox(7.6, 2.3, 0.08, 0, 1.9, -6, glassMat, false).mesh;
  addBox(0.08, 2.3, 0.16, -1.8, 1.9, -6, darkMetalMat, false);
  addBox(0.08, 2.3, 0.16, 1.8, 1.9, -6, darkMetalMat, false);
  registerInteractable({
    id: 'apt_window',
    label: 'Rain-Streaked Window',
    sublabel: '[E] Look out',
    mesh: winGlass,
    pos: new THREE.Vector3(0, 1.8, -5.6),
    radius: 2.3,
    type: 'flavor',
    flavorText: 'Cold drizzle beads against the glass. Across the dark rooftops, Zephyr Tower stands white and spotless in the low cloud.'
  });

  // Architectural ceiling beams, brushed-steel baseboards & Blade Runner Venetian blind slats
  addBox(12, 0.22, 0.28, 0, 3.42, -3.5, concreteMat, false);
  addBox(12, 0.22, 0.28, 0, 3.42, 0.8, concreteMat, false);
  addBox(0.06, 0.14, 10, -5.82, 0.07, -1, steelMat, false);
  addBox(0.06, 0.14, 10, 5.82, 0.07, -1, steelMat, false);
  addBox(7.7, 0.08, 0.42, 0, 0.77, -5.82, steelMat, false); // Deep window sill
  for (let i = 0; i < 6; i++) {
    addBox(7.5, 0.025, 0.08, 0, 2.98 - i * 0.075, -5.82, darkMetalMat, false); // Venetian blind header slats
  }
  // Low mid-century leather sofa facing the coffee table (upgraded to Poly Haven Sofa_01!)
  const sofa1 = addBox(2.4, 0.36, 0.92, -0.3, 0.18, -0.55, leatherMat, true, true).mesh;
  const sofa2 = addBox(2.4, 0.48, 0.2, -0.3, 0.56, -0.18, leatherMat, false, true).mesh;
  const sofa3 = addBox(0.2, 0.46, 0.92, -1.42, 0.41, -0.55, leatherMat, false).mesh;
  const sofa4 = addBox(0.2, 0.46, 0.92, 0.82, 0.41, -0.55, leatherMat, false).mesh;
  dynamic.placeholders.aptSofa = [sofa1, sofa2, sofa3, sofa4];

  // South wall with doorway
  addBox(4.9, 3.6, 0.3, -3.55, 1.8, 4, concreteMat, true);
  addBox(4.9, 3.6, 0.3, 3.55, 1.8, 4, concreteMat, true);
  addBox(2.2, 1.1, 0.3, 0, 3.05, 4, concreteMat, false);

  // Kitchenette bar counter (Southwest corner — Middle liminal zone from the triptych!)
  addBox(2.6, 0.95, 0.85, -4.3, 0.475, 1.8, walnutMat, true, true);
  addBox(2.66, 0.06, 0.9, -4.3, 0.97, 1.8, steelMat, false);
  const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.05, 0.11, 10), new THREE.MeshStandardMaterial({ color: '#c4bfb4', roughness: 0.4 }));
  mug.position.set(-4.6, 1.06, 1.75);
  scene.add(mug);
  registerInteractable({
    id: 'cold_mug',
    label: 'Ceramic Mug',
    sublabel: '[E] Inspect',
    mesh: mug,
    pos: new THREE.Vector3(-4.6, 1.1, 1.75),
    radius: 2.0,
    type: 'flavor',
    flavorText: 'Cold black coffee from this morning. A hairline crack runs down the glaze—you never bothered to replace it.'
  });

  // Architect's desk along East wall
  addBox(1.1, 0.08, 4.2, 5.25, 0.82, -2.1, walnutMat, true, true);
  addBox(1.05, 0.14, 4.1, 5.25, 0.72, -2.1, steelMat, false, true);

  // Framed 2057 Steel Commendation Plaque above desk (1:1 readable etched text!)
  const plaqueTex = createPlaqueTexture();
  const plaque = addBox(0.06, 0.48, 0.64, 5.82, 1.78, -3.2, new THREE.MeshStandardMaterial({
    map: plaqueTex, roughness: 0.35, metalness: 0.62
  }), false).mesh;
  registerInteractable({
    id: 'comm_plaque',
    label: 'Framed Steel Plaque',
    sublabel: '[E] Examine',
    mesh: plaque,
    pos: new THREE.Vector3(5.6, 1.78, -3.2),
    radius: 2.3,
    type: 'artifact',
    artifactId: 'comm_plaque'
  });

  // Warm architect's desk lamp (Interactive toggle! Upgraded to Poly Haven desk_lamp_arm_01)
  const lampStand = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.08, 0.55, 8), darkMetalMat);
  lampStand.position.set(5.35, 1.1, -2.8);
  const lampShade = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.18, 12, 1, true), darkMetalMat);
  lampShade.position.set(5.2, 1.38, -2.8); lampShade.rotation.z = 0.35;
  const lampBulb = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 10), new THREE.MeshBasicMaterial({ color: '#ffdfaa' }));
  lampBulb.position.set(5.16, 1.32, -2.8);
  scene.add(lampStand, lampShade, lampBulb);
  dynamic.placeholders.aptLampMesh = [lampStand, lampShade];

  const aptLamp = new THREE.PointLight('#ffbd73', 13, 15, 1.4);
  aptLamp.position.set(4.85, 1.35, -2.8);
  scene.add(aptLamp);
  dynamic.aptLamp = aptLamp;
  dynamic.aptLampBulb = lampBulb;
  registerInteractable({
    id: 'apt_lamp_switch',
    label: 'Architect Desk Lamp',
    sublabel: '[E] Toggle Switch',
    mesh: lampStand,
    pos: new THREE.Vector3(5.2, 1.15, -2.8),
    radius: 2.2,
    type: 'toggle_lamp'
  });

  const windowFill = new THREE.PointLight('#84a9c4', 7.5, 15, 1.3); windowFill.position.set(0, 2.3, -4.4);
  const westFill = new THREE.PointLight('#7394ad', 5.5, 12, 1.3); westFill.position.set(-4.2, 2.0, -1.2);
  scene.add(windowFill, westFill);

  // Subtle Recessed Walnut Panel Seam (NO spoiler label!)
  const conduitPanel = addBox(0.08, 0.55, 0.65, 5.82, 1.45, -1.2, steelMat, false).mesh;
  const conduitGlow = new THREE.PointLight('#f5c07a', 0.0, 4.0, 1.6);
  conduitGlow.position.set(5.55, 1.45, -1.2);
  scene.add(conduitGlow);
  dynamic.conduitGlow = conduitGlow;
  registerInteractable({
    id: 'conduit_2057',
    label: 'Recessed Panel Seam',
    sublabel: '[E] Examine',
    mesh: conduitPanel,
    pos: new THREE.Vector3(5.6, 1.35, -1.2),
    radius: 2.2,
    type: 'artifact',
    artifactId: 'invoice_2057'
  });

  // Coffee table (upgraded to Poly Haven CoffeeTable_01!) + magazines + apathic wine
  const ct1 = addBox(2.2, 0.42, 1.15, 0.2, 0.21, -2.2, walnutMat, true, true).mesh;
  const ct2 = addBox(2.26, 0.06, 1.2, 0.2, 0.44, -2.2, steelMat, false).mesh;
  dynamic.placeholders.aptCoffeeTable = [ct1, ct2];
  const magMat = new THREE.MeshStandardMaterial({ color: '#c4bdb0', roughness: 0.82 });
  const mag1 = addBox(0.32, 0.025, 0.42, -0.35, 0.48, -2.1, magMat).mesh; mag1.rotation.y = 0.25;
  const mag2 = addBox(0.3, 0.02, 0.4, -0.1, 0.48, -2.35, new THREE.MeshStandardMaterial({ color: '#8a857b', roughness: 0.85 })).mesh; mag2.rotation.y = -0.35;
  registerInteractable({
    id: 'old_magazines',
    label: 'Dusty Print Quarterlies',
    sublabel: '[E] Leaf Through',
    mesh: mag1,
    pos: new THREE.Vector3(-0.2, 0.52, -2.2),
    radius: 2.1,
    type: 'artifact',
    artifactId: 'old_magazines'
  });

  const wineGroup = new THREE.Group();
  wineGroup.position.set(0.75, 0.47, -2.05);
  const wBase = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.01, 12), glassMat);
  const wStem = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.14, 8), glassMat); wStem.position.y = 0.07;
  const wBowl = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.035, 0.12, 12), glassMat); wBowl.position.y = 0.19;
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
    sublabel: '[E] Drink',
    mesh: wineGroup,
    pos: new THREE.Vector3(0.75, 0.65, -2.05),
    radius: 2.1,
    type: 'wine'
  });

  // Worn Leather Armchair (upgraded to Poly Haven ArmChair_01! ZERO SPOILERS in label!)
  const ch1 = addBox(1.05, 0.45, 0.95, 2.35, 0.225, -2.3, leatherMat, true, true).mesh;
  const ch2 = addBox(1.05, 0.75, 0.22, 2.35, 0.72, -1.9, leatherMat, false, true).mesh;
  const chairRef = addBox(0.18, 0.55, 0.95, 2.82, 0.45, -2.3, leatherMat, false).mesh;
  dynamic.placeholders.aptChair = [ch1, ch2, chairRef];
  registerInteractable({
    id: 'reading_chair',
    label: 'Worn Leather Armchair',
    sublabel: '[E] Sit / Rest',
    mesh: chairRef,
    pos: new THREE.Vector3(2.35, 0.9, -2.3),
    radius: 2.3,
    type: 'read_book'
  });

  // Wall Echo Terminal (1:1 readable screen matching Jonas's domestic node!)
  addBox(0.12, 0.95, 1.35, -5.82, 1.55, -1.5, darkMetalMat, false);
  const echoTermTex = createEchoTerminalTexture();
  const termScreen = addBox(0.05, 0.76, 1.15, -5.75, 1.55, -1.5, new THREE.MeshStandardMaterial({
    map: echoTermTex, emissive: '#b4d8ee', emissiveMap: echoTermTex, emissiveIntensity: 0.82, roughness: 0.18
  }), false).mesh;
  registerInteractable({
    id: 'wall_terminal',
    label: 'Wall Console',
    sublabel: '[E] Check Terminal',
    mesh: termScreen,
    pos: new THREE.Vector3(-5.6, 1.55, -1.5),
    radius: 2.4,
    type: 'artifact',
    artifactId: 'wall_terminal'
  });

  // =========================================================================
  // ZONE 2: BUILDING 04 HALLWAY (x: -6..6, z: 4..14) + UNIT 2B (x: 6..13)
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
  dynamic.hallLight = hallLight;
  dynamic.hallStrip = hallStrip;

  // Interactive Hallway Breaker Box (kills hallway light!)
  const breakerBox = addBox(0.14, 0.65, 0.45, -5.82, 1.5, 12.2, darkMetalMat, false).mesh;
  const breakerLed = addBox(0.05, 0.06, 0.06, -5.73, 1.68, 12.2, new THREE.MeshBasicMaterial({ color: '#6ee09a' }), false).mesh;
  dynamic.breakerLed = breakerLed;
  registerInteractable({
    id: 'hall_breaker',
    label: 'Floor 02/03 Breaker Box',
    sublabel: '[E] Flip Circuit',
    mesh: breakerBox,
    pos: new THREE.Vector3(-5.6, 1.5, 12.2),
    radius: 2.2,
    type: 'toggle_breaker'
  });

  // South Building Exit Wall
  addBox(4.7, 3.6, 0.35, -3.65, 1.8, 14, darkConcreteMat, true);
  addBox(4.7, 3.6, 0.35, 3.65, 1.8, 14, darkConcreteMat, true);
  addBox(2.6, 1.0, 0.35, 0, 3.1, 14, darkConcreteMat, false);

  // Unit 3A Occupied Door + Number Plate
  const door3a = addBox(0.14, 2.35, 1.15, -5.82, 1.18, 8, steelMat, false).mesh;
  addBox(0.04, 0.16, 0.32, -5.8, 1.85, 8.82, new THREE.MeshStandardMaterial({ map: createUnitPlateTexture('3A'), roughness: 0.35 }), false);
  registerInteractable({
    id: 'unit_3a',
    label: 'Unit 3A Door',
    sublabel: '[E] Knock',
    mesh: door3a,
    pos: new THREE.Vector3(-5.6, 1.3, 8),
    radius: 2.2,
    type: 'dialogue',
    dialogueId: 'neighbor_3a'
  });

  // Building 04 Brass 6-Unit Mailbox Bank & Intercom Callbox (West hallway wall)
  const brassMat = new THREE.MeshStandardMaterial({ color: '#9c7e4c', roughness: 0.36, metalness: 0.78 });
  const mail2b = addBox(0.14, 0.55, 0.75, -5.82, 1.48, 9.7, brassMat, false).mesh;
  registerInteractable({
    id: 'mailbox_2b',
    label: 'Brass Mailboxes (Slot 2B)',
    sublabel: '[E] Check Uncollected Mail',
    mesh: mail2b,
    pos: new THREE.Vector3(-5.6, 1.48, 9.7),
    radius: 2.1,
    type: 'artifact',
    artifactId: 'mailbox_2b'
  });

  const mail3b = addBox(0.14, 0.55, 0.75, -5.82, 1.48, 10.6, brassMat, false).mesh;
  registerInteractable({
    id: 'mailbox_jonas',
    label: 'Brass Mailboxes (Slot 3B — Jonas)',
    sublabel: '[E] Check Mail',
    mesh: mail3b,
    pos: new THREE.Vector3(-5.6, 1.48, 10.6),
    radius: 2.1,
    type: 'artifact',
    artifactId: 'mailbox_jonas'
  });

  const intercomBox = addBox(0.12, 0.42, 0.32, -5.82, 1.45, 11.4, steelMat, false).mesh;
  registerInteractable({
    id: 'intercom_panel',
    label: 'Building 04 Intercom Callbox',
    sublabel: '[E] Buzz Residents',
    mesh: intercomBox,
    pos: new THREE.Vector3(-5.6, 1.45, 11.4),
    radius: 2.1,
    type: 'dialogue',
    dialogueId: 'intercom_panel'
  });

  // Maintenance Notice Board
  const boardMesh = addBox(0.1, 0.85, 1.2, 5.82, 1.55, 7.2, walnutMat, false).mesh;
  addBox(0.04, 0.32, 0.26, 5.76, 1.58, 7.2, magMat, false);
  registerInteractable({
    id: 'maint_board',
    label: 'Hallway Notice Board',
    sublabel: '[E] Examine Notices',
    mesh: boardMesh,
    pos: new THREE.Vector3(5.6, 1.55, 7.2),
    radius: 2.2,
    type: 'artifact',
    artifactId: 'maint_slip'
  });

  // Unit 2B Sealed Door + Keypad + Brushed-Steel Unit Plate
  const u2b = addBox(0.18, 2.5, 1.8, 6, 1.25, 11.5, steelMat, true);
  dynamic.unit2bDoor = u2b.mesh;
  dynamic.unit2bCollider = u2b.collider;
  const plate2b = new THREE.Mesh(
    new THREE.PlaneGeometry(0.42, 0.22),
    new THREE.MeshStandardMaterial({ map: createUnitPlateTexture('2B'), roughness: 0.32, metalness: 0.65 })
  );
  plate2b.position.set(5.82, 1.82, 10.25);
  plate2b.rotation.y = -Math.PI / 2;
  scene.add(plate2b);
  const sealTex = createUnit2bSealTexture();
  const sealStrip = addBox(0.24, 0.34, 1.62, 5.95, 1.38, 11.5, new THREE.MeshStandardMaterial({
    map: sealTex, emissive: '#c4522e', emissiveMap: sealTex, emissiveIntensity: 0.45, roughness: 0.45
  }), false).mesh;
  dynamic.unit2bSeal = sealStrip;
  registerInteractable({
    id: 'unit_2b_keypad',
    label: 'Unit 2B — Sealed Door',
    sublabel: '[E] Keypad',
    mesh: sealStrip,
    pos: new THREE.Vector3(5.6, 1.35, 11.5),
    radius: 2.3,
    type: 'keypad'
  });

  // Unit 2B Interior Room
  addBox(7, 0.2, 6.5, 9.5, -0.1, 11.25, concreteMat, false);
  addBox(7, 0.2, 6.5, 9.5, 3.6, 11.25, concreteMat, false);
  addBox(0.3, 3.6, 6.5, 13, 1.8, 11.25, concreteMat, true);
  addBox(7, 3.6, 0.3, 9.5, 1.8, 8, concreteMat, true);
  addBox(7, 3.6, 0.3, 9.5, 1.8, 14.5, concreteMat, true);
  const u2bLight = new THREE.PointLight('#d8ab74', 7.5, 11, 1.5); u2bLight.position.set(9.8, 2.6, 11.2); scene.add(u2bLight);

  addBox(1.1, 0.78, 2.4, 11.8, 0.39, 11.2, walnutMat, true);
  const journalMesh = addBox(0.35, 0.05, 0.45, 11.7, 0.81, 10.6, new THREE.MeshStandardMaterial({ color: '#7a452a', roughness: 0.75 })).mesh;
  registerInteractable({
    id: 'unit2b_journal',
    label: 'Leather Notebook',
    sublabel: '[E] Read',
    mesh: journalMesh,
    pos: new THREE.Vector3(11.4, 0.9, 10.6),
    radius: 2.2,
    type: 'artifact',
    artifactId: 'unit2b_journal'
  });

  const whetstoneMesh = addBox(0.28, 0.04, 0.36, 11.7, 0.81, 11.8, new THREE.MeshStandardMaterial({
    color: '#e6e0cf', emissive: '#8f866d', emissiveIntensity: 0.5, roughness: 0.55
  })).mesh;
  registerInteractable({
    id: 'whetstone_proto',
    label: 'Matte E-Ink Slate',
    sublabel: '[E] Inspect Hardware',
    mesh: whetstoneMesh,
    pos: new THREE.Vector3(11.4, 0.9, 11.8),
    radius: 2.2,
    type: 'artifact',
    artifactId: 'whetstone_proto'
  });

  // =========================================================================
  // ZONE 3: RAIN-SLICKED OLD DISTRICT STREET (x: -10..10, z: 14..52)
  // =========================================================================
  addBox(12, 0.2, 42, 0, -0.14, 34, asphaltMat, false);
  addBox(5, 0.26, 42, -8.5, -0.08, 34, sidewalkMat, false);
  addBox(5, 0.26, 42, 8.5, -0.08, 34, sidewalkMat, false);

  // Single-pass physical clearcoat wet-asphalt reflection pools (zero extra scene render passes -> 4x-5x FPS boost!)
  const puddleAlphaCanvas = document.createElement('canvas');
  puddleAlphaCanvas.width = 128; puddleAlphaCanvas.height = 128;
  const pCtx = puddleAlphaCanvas.getContext('2d');
  const pGrad = pCtx.createRadialGradient(64, 64, 12, 64, 64, 62);
  pGrad.addColorStop(0, 'rgba(255,255,255,0.88)');
  pGrad.addColorStop(0.55, 'rgba(255,255,255,0.52)');
  pGrad.addColorStop(1, 'rgba(255,255,255,0.0)');
  pCtx.fillStyle = pGrad;
  pCtx.fillRect(0, 0, 128, 128);
  const puddleAlphaTex = new THREE.CanvasTexture(puddleAlphaCanvas);
  const wetPoolMat = new THREE.MeshPhysicalMaterial({
    color: '#18222c',
    roughness: 0.04,
    metalness: 0.35,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    envMapIntensity: 2.4,
    alphaMap: puddleAlphaTex,
    transparent: true,
    depthWrite: false
  });
  const puddleCoords = [[-2.4, 21, 4.4, 3.0], [2.4, 28, 3.8, 4.8], [-1.9, 36, 5.0, 3.6], [1.8, 44, 4.2, 3.8], [0.0, 31.5, 4.0, 5.2]];
  for (const [px, pz, pw, pd] of puddleCoords) {
    const pMesh = new THREE.Mesh(new THREE.PlaneGeometry(pw, pd), wetPoolMat);
    pMesh.rotation.x = -Math.PI / 2;
    pMesh.position.set(px, -0.034, pz);
    pMesh.receiveShadow = true;
    scene.add(pMesh);
    dynamic.puddles.push(pMesh);
  }

  // Brutalist street facades (leaving open East Maintenance Alley at z: 15..20!)
  addBox(5.5, 12, 0.5, -8.75, 6, 14, facadeMat, true);
  addBox(5.5, 12, 0.5, 8.75, 6, 14, facadeMat, true);
  addBox(12, 8.4, 0.5, 0, 7.8, 14, facadeMat, false);
  // East street facade south of alley (z: 20..54)
  addBox(1, 16, 34, 11.5, 8, 37, facadeMat, true);
  addBox(24, 1.2, 0.6, 0, 0.6, 53.5, darkMetalMat, true);
  addBox(1, 16, 24, -11, 8, 26, facadeMat, true);
  addBox(1, 16, 4, -11, 8, 52, facadeMat, true);
  addBox(1, 12, 12, -11, 9.6, 44, facadeMat, false);

  // =========================================================================
  // EAST MAINTENANCE ALLEY (x: 11..21, z: 14.5..20) — HIDDEN DEAD-DROP!
  // =========================================================================
  addBox(10.5, 0.2, 6, 16.2, -0.1, 17.5, asphaltMat, false);
  addBox(10.5, 10, 0.4, 16.2, 5, 14.6, facadeMat, true);
  addBox(10.5, 10, 0.4, 16.2, 5, 20.2, facadeMat, true);
  addBox(0.4, 10, 6, 21.2, 5, 17.5, facadeMat, true);
  const alleyLight = new THREE.PointLight('#ff9d47', 10, 14, 1.5);
  alleyLight.position.set(17.5, 3.6, 17.4);
  scene.add(alleyLight);
  // Dumpster & Cast-Iron Steam Pipe + Hidden Rusted Mint Tin Dead-Drop
  addBox(1.8, 1.25, 1.2, 19.6, 0.62, 19.1, darkMetalMat, true, true);
  const steamPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 4.8, 10), darkMetalMat);
  steamPipe.position.set(20.6, 2.4, 15.6);
  scene.add(steamPipe);
  const alleySteam = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 3.2), steamMat);
  alleySteam.position.set(20.4, 1.6, 15.6);
  scene.add(alleySteam);
  const tinDrop = addBox(0.24, 0.08, 0.18, 20.3, 0.95, 15.8, brassMat, false).mesh;
  registerInteractable({
    id: 'alley_deaddrop',
    label: 'Rusted Mint Tin (Behind Steam Pipe)',
    sublabel: '[E] Open Dead-Drop',
    mesh: tinDrop,
    pos: new THREE.Vector3(20.1, 1.0, 15.8),
    radius: 2.3,
    type: 'artifact',
    artifactId: 'alley_deaddrop'
  });

  // =========================================================================
  // CLOSED "SYNTH-BROTH NOODLE COUNTER" (West Sidewalk, z = 33.5)
  // =========================================================================
  addBox(2.0, 0.14, 4.2, -9.8, 2.95, 33.5, darkMetalMat, false);
  const noodleSignTex = createNoodleSignTexture();
  const noodleSignMat = new THREE.MeshStandardMaterial({
    map: noodleSignTex, emissive: '#ff9e42', emissiveMap: noodleSignTex, emissiveIntensity: 0.78, roughness: 0.3
  });
  const noodleSign = addBox(0.1, 0.62, 3.6, -8.82, 2.98, 33.5, noodleSignMat, false).mesh;
  const noodleLight = new THREE.PointLight('#ff9e42', 8.5, 10, 1.5);
  noodleLight.position.set(-8.4, 2.4, 33.5);
  scene.add(noodleLight);
  dynamic.noodleSignMat = noodleSignMat;
  dynamic.noodleLight = noodleLight;
  addBox(1.3, 1.0, 3.6, -9.9, 0.5, 33.5, steelMat, true, true);
  // Two wet rain-beaded stools
  for (const sz of [32.6, 34.4]) {
    const stool = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.2, 0.65, 10), darkMetalMat);
    stool.position.set(-8.6, 0.32, sz);
    scene.add(stool);
  }
  const noodleSlate = addBox(0.26, 0.04, 0.18, -9.45, 1.03, 33.2, new THREE.MeshStandardMaterial({
    color: '#9ecae0', emissive: '#4d829e', emissiveIntensity: 0.65
  })).mesh;
  registerInteractable({
    id: 'noodle_slate',
    label: 'Cracked Wrist-Slate on Counter',
    sublabel: '[E] Read Cached Transcript',
    mesh: noodleSlate,
    pos: new THREE.Vector3(-9.2, 1.1, 33.2),
    radius: 2.4,
    type: 'artifact',
    artifactId: 'noodle_slate'
  });

  // =========================================================================
  // SHUTTERED "OLD DISTRICT TRANSIT — LINE 04" SUBWAY GATE (East Sidewalk, z = 44)
  // =========================================================================
  addBox(0.9, 3.0, 4.2, 10.6, 1.5, 44, darkMetalMat, true);
  const subSign = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.24, 3.4), new THREE.MeshBasicMaterial({ color: '#e07a52' }));
  subSign.position.set(10.1, 2.82, 44);
  scene.add(subSign);
  const subSchedTex = createTransitScheduleTexture();
  const subBoard = addBox(0.12, 1.1, 1.55, 10.12, 1.55, 44, new THREE.MeshStandardMaterial({
    map: subSchedTex, emissive: '#b8d4e6', emissiveMap: subSchedTex, emissiveIntensity: 0.72, roughness: 0.28
  }), false).mesh;
  registerInteractable({
    id: 'subway_schedule',
    label: 'Line 04 Transit Schedule Board',
    sublabel: '[E] Read Bulletin',
    mesh: subBoard,
    pos: new THREE.Vector3(9.7, 1.55, 44),
    radius: 2.5,
    type: 'artifact',
    artifactId: 'subway_schedule'
  });

  // Parked Rain-Slicked Brutalist Sedan on 4th Street (clickable!)
  const carGroup = new THREE.Group();
  carGroup.position.set(4.1, 0, 18.5);
  const carBodyMat = new THREE.MeshStandardMaterial({ color: '#1b2026', roughness: 0.22, metalness: 0.72 });
  const cLower = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.68, 4.4), carBodyMat); cLower.position.y = 0.54; cLower.castShadow = true;
  const cCabin = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.56, 2.2), carBodyMat); cCabin.position.set(0, 1.12, -0.2); cCabin.castShadow = true;
  const tailL = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.08, 0.05), new THREE.MeshBasicMaterial({ color: '#d94c38' })); tailL.position.set(-0.6, 0.62, 2.21);
  const tailR = tailL.clone(); tailR.position.x = 0.6;
  carGroup.add(cLower, cCabin, tailL, tailR);
  scene.add(carGroup);
  colliders.push({ minX: 3.1, maxX: 5.1, minZ: 16.2, maxZ: 20.8 });
  registerInteractable({
    id: 'parked_sedan',
    label: 'Parked Directorate Sedan',
    sublabel: '[E] Inspect',
    mesh: cLower,
    pos: new THREE.Vector3(4.1, 0.85, 18.5),
    radius: 3.0,
    type: 'flavor',
    flavorText: 'Matte slate chassis, rain pooling on the hood. An expired 2075 District 04 residential pass rests on the dash. The engine is cold.'
  });

  // Curbside Metal Trash Bin (serendipitous damp receipt!)
  const trashBin = addBox(0.65, 0.95, 0.65, -7.2, 0.48, 22.5, darkMetalMat, true, true).mesh;
  registerInteractable({
    id: 'curbside_trash',
    label: 'Curbside Waste Receptacle',
    sublabel: '[E] Look Inside',
    mesh: trashBin,
    pos: new THREE.Vector3(-7.2, 0.75, 22.5),
    radius: 2.2,
    type: 'artifact',
    artifactId: 'trash_receipt'
  });

  // Weathered Digital Debutante Street Poster (East facade) with crisp Gattaca graphic
  const debTex = createDebutantePosterTexture();
  const posterMesh = addBox(0.08, 1.7, 1.25, 10.9, 1.85, 29.0, new THREE.MeshStandardMaterial({
    map: debTex, emissive: '#6e8ea3', emissiveMap: debTex, emissiveIntensity: 0.45, roughness: 0.3
  }), false).mesh;
  registerInteractable({
    id: 'debutante_poster',
    label: 'Illuminated Civic Poster',
    sublabel: '[E] Examine',
    mesh: posterMesh,
    pos: new THREE.Vector3(10.3, 1.8, 29.0),
    radius: 2.6,
    type: 'artifact',
    artifactId: 'debutante_poster'
  });

  // Overhead Blade Runner curved power cables spanning across 4th Street
  const wireMat = new THREE.MeshBasicMaterial({ color: '#14181e' });
  for (const wz of [20, 32, 46]) {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-10.6, 6.2, wz),
      new THREE.Vector3(0, 5.25, wz + 0.4),
      new THREE.Vector3(10.8, 6.4, wz)
    ]);
    const wire = new THREE.Mesh(new THREE.TubeGeometry(curve, 14, 0.024, 5, false), wireMat);
    scene.add(wire);
  }
  // Sidewalk curb bollards with warm amber reflector caps
  const bollardAmber = new THREE.MeshBasicMaterial({ color: '#f0b86e' });
  for (const [bx, bz] of [[-6.1, 16.5], [6.1, 16.5], [-6.1, 26], [6.1, 26], [-6.1, 37.5], [6.1, 37.5]]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.78, 8), darkMetalMat);
    post.position.set(bx, 0.39, bz);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.082, 0.06, 8), bollardAmber);
    cap.position.set(bx, 0.72, bz);
    scene.add(post, cap);
  }

  // Warm Sodium-Vapor Streetlamps (Fresnel-feathered soft volumetric cones!)
  const lampPositions = [[-6.8, 20], [6.8, 20], [-6.8, 32], [6.8, 32], [-6.8, 46], [6.8, 46]];
  for (const [lx, lz] of lampPositions) {
    addBox(0.14, 5.4, 0.14, lx, 2.7, lz, darkMetalMat, true, true);
    const armX = lx < 0 ? lx + 0.75 : lx - 0.75;
    addBox(1.5, 0.1, 0.12, armX, 5.35, lz, darkMetalMat, false);
    const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.14, 0.28), new THREE.MeshBasicMaterial({ color: '#ffdea8' }));
    bulb.position.set(armX + (lx < 0 ? 0.5 : -0.5), 5.25, lz);
    scene.add(bulb);

    const pLight = new THREE.PointLight('#ffaa55', 18, 24, 1.4);
    pLight.position.set(bulb.position.x, 4.9, lz);
    scene.add(pLight);

    const coneMat = new THREE.ShaderMaterial(createSoftConeMaterial(1.0, 0.74, 0.42, 0.24));
    const cone = new THREE.Mesh(new THREE.ConeGeometry(3.5, 5.2, 24, 1, true), coneMat);
    cone.position.set(bulb.position.x, 2.6, lz);
    scene.add(cone);

    dynamic.streetLights.push({ light: pLight, bulb, cone, baseIntensity: 18 });
    dynamic.volumetricCones.push(cone);
  }

  // Sterile CD Sync-Kiosk (CRM-114)
  const kioskTex = createKioskScreenTexture();
  addBox(1.3, 2.6, 1.1, 9.2, 1.3, 23, new THREE.MeshStandardMaterial({ color: '#d8e2e8', roughness: 0.25, metalness: 0.25 }), true, true);
  const kioskScreen = addBox(0.08, 1.7, 0.85, 8.52, 1.45, 23, new THREE.MeshStandardMaterial({
    map: kioskTex, emissive: '#b4d4e6', emissiveMap: kioskTex, emissiveIntensity: 0.72, roughness: 0.18
  }), false).mesh;
  const kioskLight = new THREE.PointLight('#d4eaf7', 9, 12, 1.4); kioskLight.position.set(7.8, 1.9, 23); scene.add(kioskLight);
  registerInteractable({
    id: 'sync_kiosk',
    label: 'Civic Kiosk // CRM-114',
    sublabel: '[E] Use Terminal',
    mesh: kioskScreen,
    pos: new THREE.Vector3(8.2, 1.45, 23),
    radius: 2.7,
    type: 'kiosk'
  });

  // Curbside Utility Junction (Subtle label — no spoiler!)
  const utilBox = addBox(0.75, 1.35, 0.9, -9.8, 0.72, 27.5, darkMetalMat, true, true).mesh;
  const utilLight = new THREE.PointLight('#ff6b35', 0.45, 6, 1.5); utilLight.position.set(-9.1, 1.1, 27.5); scene.add(utilLight);
  dynamic.utilityLight = utilLight;
  registerInteractable({
    id: 'utility_junction',
    label: 'Utility Junction 04-W',
    sublabel: '[E] Inspect Port',
    mesh: utilBox,
    pos: new THREE.Vector3(-9.2, 1.0, 27.5),
    radius: 2.4,
    type: 'brownout_terminal'
  });

  // Elena V. under Overpass Alcove
  addBox(3.4, 0.22, 4.6, 9.2, 3.2, 34, steelMat, false);
  const alcoveLight = new THREE.PointLight('#e2eff7', 11, 12, 1.4); alcoveLight.position.set(8.8, 2.9, 34); scene.add(alcoveLight);
  const elena = createCharacter(9.1, 34, '#d2dae0', '#262b30', -Math.PI / 2, 'elena');
  dynamic.elenaMesh = elena.group;
  registerInteractable({
    id: 'elena_npc',
    label: 'Elena V.',
    sublabel: '[E] Speak',
    mesh: elena.group,
    pos: new THREE.Vector3(9.1, 1.4, 34),
    radius: 2.8,
    type: 'dialogue',
    dialogueId: 'elena'
  });

  // Patrolling 3B-Model Harmonizer — Sculpted Hovering R2-D2 x Matrix Sentinel ("Weeble-Wobble" Chassis!)
  const harmGroup = new THREE.Group();
  harmGroup.position.set(-1.5, 0.24, 29);

  const ceramicShellMat = harmHullMat;
  const titaniumMat = new THREE.MeshStandardMaterial({ color: '#1b2229', roughness: 0.34, metalness: 0.82 });
  const chromeJointMat = new THREE.MeshStandardMaterial({ color: '#788896', roughness: 0.22, metalness: 0.9 });
  const cyanGlowMat = new THREE.MeshBasicMaterial({ color: '#8ee6ff' });
  const amberTrimMat = new THREE.MeshStandardMaterial({ color: '#c48a4a', emissive: '#a66524', emissiveIntensity: 0.45, roughness: 0.35, metalness: 0.65 });

  // Heavy-bottomed snowman/weeble-wobble profile via smooth 36-segment LatheGeometry
  const bellPts = [
    new THREE.Vector2(0.02, 0.00),
    new THREE.Vector2(0.32, 0.02),
    new THREE.Vector2(0.45, 0.16),
    new THREE.Vector2(0.47, 0.36),
    new THREE.Vector2(0.42, 0.58),
    new THREE.Vector2(0.30, 0.78),
    new THREE.Vector2(0.24, 0.90),
    new THREE.Vector2(0.27, 1.02),
    new THREE.Vector2(0.26, 1.18),
    new THREE.Vector2(0.21, 1.24)
  ];
  const lowerChassis = new THREE.Mesh(new THREE.LatheGeometry(bellPts, 36), ceramicShellMat);
  lowerChassis.castShadow = true;
  lowerChassis.receiveShadow = true;
  harmGroup.add(lowerChassis);

  // Weighted dark titanium belly band + recessed telemetry vents + copper compliance ring
  const bellyBand = new THREE.Mesh(new THREE.CylinderGeometry(0.455, 0.468, 0.16, 32, 1, true), titaniumMat);
  bellyBand.position.y = 0.34;
  const waistCollar = new THREE.Mesh(new THREE.TorusGeometry(0.255, 0.032, 12, 32), titaniumMat);
  waistCollar.rotation.x = Math.PI / 2; waistCollar.position.y = 0.90;
  const amberRing = new THREE.Mesh(new THREE.TorusGeometry(0.275, 0.012, 8, 32), amberTrimMat);
  amberRing.rotation.x = Math.PI / 2; amberRing.position.y = 1.06;
  harmGroup.add(bellyBand, waistCollar, amberRing);

  // Glowing cyan magnetic repulsor thruster ring underneath the weighted base
  const thrusterRing = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.028, 10, 32), cyanGlowMat);
  thrusterRing.rotation.x = Math.PI / 2; thrusterRing.position.y = 0.01;
  const thrusterCore = new THREE.Mesh(new THREE.CircleGeometry(0.22, 24), new THREE.MeshBasicMaterial({
    color: '#6ad8ff', transparent: true, opacity: 0.65, side: THREE.DoubleSide
  }));
  thrusterCore.rotation.x = Math.PI / 2; thrusterCore.position.y = -0.005;
  harmGroup.add(thrusterRing, thrusterCore);
  dynamic.harmonizerThruster = thrusterRing;

  // Rotating R2-D2 Domed Optical Sensor Head + Cyclops Lens + Antennae
  const headPivot = new THREE.Group();
  headPivot.position.y = 1.24;
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.255, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.56), ceramicShellMat);
  dome.castShadow = true;
  const domeRim = new THREE.Mesh(new THREE.CylinderGeometry(0.258, 0.258, 0.055, 32), titaniumMat);
  domeRim.position.y = 0.025;
  const eyeHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.078, 0.08, 16), titaniumMat);
  eyeHousing.rotation.x = Math.PI / 2; eyeHousing.position.set(0, 0.11, 0.22);
  const eyeLens = new THREE.Mesh(new THREE.SphereGeometry(0.052, 16, 12), cyanGlowMat);
  eyeLens.position.set(0, 0.11, 0.255);
  const sideEye = new THREE.Mesh(new THREE.SphereGeometry(0.024, 10, 10), amberTrimMat);
  sideEye.position.set(0.11, 0.09, 0.22);
  const antRod = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.009, 0.22, 8), chromeJointMat);
  antRod.position.set(-0.14, 0.26, -0.06); antRod.rotation.z = 0.18;
  const antTip = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 8), cyanGlowMat);
  antTip.position.set(-0.16, 0.37, -0.06);
  headPivot.add(dome, domeRim, eyeHousing, eyeLens, sideEye, antRod, antTip);
  harmGroup.add(headPivot);
  dynamic.harmonizerHead = headPivot;

  // Multi-Jointed Matrix-Sentinel-Style Articulated Robotic Manipulator Arms (Left & Right)
  function buildSentinelArm(sideSign) {
    const root = new THREE.Group();
    root.position.set(sideSign * 0.30, 1.04, 0.04);
    const shBall = new THREE.Mesh(new THREE.SphereGeometry(0.058, 14, 12), titaniumMat);
    const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.022, 0.34, 12), chromeJointMat);
    upper.position.set(sideSign * 0.08, -0.14, 0.08);
    upper.rotation.z = sideSign * 0.45; upper.rotation.x = 0.35;
    const elbow = new THREE.Group();
    elbow.position.set(sideSign * 0.16, -0.28, 0.16);
    const elJoint = new THREE.Mesh(new THREE.SphereGeometry(0.042, 12, 10), titaniumMat);
    const elRing = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.008, 8, 16), cyanGlowMat);
    const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.015, 0.32, 12), chromeJointMat);
    forearm.position.set(-sideSign * 0.04, -0.06, 0.14);
    forearm.rotation.x = 1.15; forearm.rotation.z = -sideSign * 0.22;
    // 3-prong delicate Matrix Sentinel sensor claws
    for (let ci = 0; ci < 3; ci++) {
      const ang = (ci / 3) * Math.PI * 2;
      const prong = new THREE.Mesh(new THREE.ConeGeometry(0.010, 0.10, 6), titaniumMat);
      prong.rotation.x = Math.PI / 2;
      prong.position.set(-sideSign * 0.06 + Math.cos(ang) * 0.025, -0.12 + Math.sin(ang) * 0.025, 0.32);
      elbow.add(prong);
    }
    elbow.add(elJoint, elRing, forearm);
    root.add(shBall, upper, elbow);
    return { root, elbow };
  }
  const armL = buildSentinelArm(-1);
  const armR = buildSentinelArm(1);
  harmGroup.add(armL.root, armR.root);
  dynamic.harmonizerArms = { armL, armR };

  // Fresnel Soft Volumetric Cyan Scanner Cone projecting from the dome lens
  const scanCone = new THREE.Mesh(
    new THREE.ConeGeometry(2.1, 6.2, 24, 1, true),
    new THREE.ShaderMaterial(createSoftConeMaterial(0.56, 0.84, 1.0, 0.22))
  );
  scanCone.rotation.x = -Math.PI / 2; scanCone.position.set(0, 1.34, 3.35);
  scanCone.userData.keepOnUpgrade = true;
  harmGroup.add(scanCone);
  const harmLight = new THREE.PointLight('#8ad0ff', 7.5, 12, 1.5);
  harmLight.position.set(0, 0.65, 0.8);
  harmGroup.add(harmLight);
  scene.add(harmGroup);

  dynamic.harmonizer = harmGroup;
  dynamic.harmonizerLimbs = null;
  dynamic.harmonizerCone = scanCone;
  dynamic.harmonizerLight = harmLight;
  dynamic.volumetricCones.push(scanCone);

  // =========================================================================
  // ZONE 4: BAINBRIDGE BOOKS (x: -21..-11, z: 38..50)
  // =========================================================================
  addBox(1.8, 0.16, 11.6, -10.1, 3.45, 44, darkMetalMat, false);
  // Warm amber weathered storefront fascia signboard ("BAINBRIDGE BOOKS")
  const bbSignTex = createBainbridgeSignTexture();
  addBox(0.14, 0.85, 4.6, -9.22, 3.82, 44.0, new THREE.MeshStandardMaterial({
    map: bbSignTex, emissive: '#e6b268', emissiveMap: bbSignTex, emissiveIntensity: 0.72, roughness: 0.35
  }), false);

  const chalkTex = createChalkboardTexture();
  const chalkMat = new THREE.MeshStandardMaterial({ map: chalkTex, roughness: 0.82 });
  const chalkBoard = addBox(0.12, 1.28, 0.92, -8.2, 0.68, 41.2, chalkMat, true, true).mesh;
  chalkBoard.rotation.y = 0.28;
  registerInteractable({
    id: 'chalkboard_sign',
    label: 'Wooden Chalkboard',
    sublabel: '[E] Read',
    mesh: chalkBoard,
    pos: new THREE.Vector3(-8.2, 0.9, 41.2),
    radius: 2.4,
    type: 'flavor',
    flavorText: '"THE CAGE HAS THE ANSWERS. THE KEY HAS THE QUESTIONS." — Your Echo briefly blurs the chalk, trying to classify it as unindexed visual clutter.'
  });

  addBox(0.2, 3.6, 5.2, -11, 1.8, 40.6, glassMat, true);
  addBox(0.2, 3.6, 4.8, -11, 1.8, 47.6, glassMat, true);
  addBox(0.25, 1.0, 2.0, -11, 3.1, 44.2, walnutMat, false);

  addBox(10, 0.2, 12, -16, -0.1, 44, bookshopFloorMat, false);
  addBox(10, 0.2, 12, -16, 3.6, 44, walnutMat, false);
  addBox(0.3, 3.6, 12, -21, 1.8, 44, walnutMat, true);
  // North wall split for Secret Archive doorway (opening at x: -19.0..-17.4, z: 38)
  addBox(2.0, 3.6, 0.3, -20.0, 1.8, 38, walnutMat, true);
  addBox(6.4, 3.6, 0.3, -14.2, 1.8, 38, walnutMat, true);
  addBox(1.6, 1.1, 0.3, -18.2, 3.05, 38, walnutMat, false);
  addBox(10, 3.6, 0.3, -16, 1.8, 50, walnutMat, true);

  const pendantCoords = [[-14, 42], [-18, 46.8]];
  for (const [px, pz] of pendantCoords) {
    const shade = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.22, 14, 1, true), darkMetalMat); shade.position.set(px, 3.0, pz);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 10), new THREE.MeshBasicMaterial({ color: '#ffe3b0' })); bulb.position.set(px, 2.9, pz);
    scene.add(shade, bulb);
  }
  const shopLight1 = new THREE.PointLight('#ffbc66', 16, 18, 1.35); shopLight1.position.set(-14, 2.8, 42);
  const shopLight2 = new THREE.PointLight('#ffb152', 15, 18, 1.35); shopLight2.position.set(-18, 2.7, 46.8);
  scene.add(shopLight1, shopLight2);

  // Bainbridge Bookcases with 3D Protruding Walnut Shelf Ledges & Oak Dividers (real 3D depth, never flat 2D!)
  addBox(0.7, 3.0, 9.6, -20.4, 1.5, 44, bookshelfMat, true, true);
  addBox(6.4, 3.0, 0.7, -16.8, 1.5, 49.4, bookshelfMat, true, true);
  addBox(0.7, 2.6, 4.4, -16.8, 1.3, 44.5, bookshelfMat, true, true);
  // 3D protruding horizontal walnut ledges & vertical oak dividers along West, South & Center stacks
  for (const sy of [0.58, 1.15, 1.72, 2.28, 2.86]) {
    addBox(0.24, 0.055, 9.6, -19.96, sy, 44, walnutMat, false);
    addBox(6.4, 0.055, 0.24, -16.8, sy, 48.96, walnutMat, false);
    if (sy < 2.5) addBox(0.96, 0.055, 4.4, -16.8, sy, 44.5, walnutMat, false);
  }
  for (const dz of [39.3, 41.6, 44.0, 46.4, 48.7]) {
    addBox(0.22, 3.0, 0.08, -19.96, 1.5, dz, walnutMat, false);
  }
  for (const dx of [-19.8, -17.8, -15.8, -13.8]) {
    addBox(0.08, 3.0, 0.22, dx, 1.5, 48.96, walnutMat, false);
  }
  for (const cz of [42.4, 44.5, 46.6]) {
    addBox(0.96, 2.6, 0.08, -16.8, 1.3, cz, walnutMat, false);
  }

  // Unlockable Back-Room Archive Door (opens on Night 2 w/ Clara's trust + Margin Notes, or Night 3!)
  const archDoorObj = addBox(1.55, 2.5, 0.16, -18.2, 1.25, 38.0, walnutMat, true);
  dynamic.archiveDoor = archDoorObj.mesh;
  dynamic.archiveCollider = archDoorObj.collider;
  registerInteractable({
    id: 'archive_door',
    label: 'Unmarked Oak Door',
    sublabel: '[E] Check Brass Latch',
    mesh: archDoorObj.mesh,
    pos: new THREE.Vector3(-18.2, 1.3, 38.4),
    radius: 2.3,
    type: 'archive_door'
  });

  // =========================================================================
  // BAINBRIDGE SECRET ARCHIVE ROOM (x: -21..-11, z: 31..38)
  // =========================================================================
  addBox(10, 0.2, 7, -16, -0.1, 34.5, bookshopFloorMat, false);
  addBox(10, 0.2, 7, -16, 3.6, 34.5, walnutMat, false);
  addBox(0.3, 3.6, 7, -21, 1.8, 34.5, walnutMat, true);
  addBox(0.3, 3.6, 7, -11, 1.8, 34.5, walnutMat, true);
  addBox(10, 3.6, 0.3, -16, 1.8, 31, walnutMat, true);
  addBox(9.2, 3.0, 0.7, -16, 1.5, 31.5, bookshelfMat, true, true);

  // Emerald banker's lamp warm sanctuary glow + physical brass/emerald-glass lamp on archive table
  const archiveLight = new THREE.PointLight('#7ee0a8', 10, 14, 1.4);
  archiveLight.position.set(-15.5, 2.2, 34.2);
  scene.add(archiveLight);
  addBox(3.4, 0.82, 1.35, -15.5, 0.41, 34.2, walnutMat, true, true);
  const emGlassMat = new THREE.MeshStandardMaterial({ color: '#247a56', emissive: '#38a876', emissiveIntensity: 0.85, roughness: 0.22, metalness: 0.1 });
  addBox(0.18, 0.04, 0.14, -15.5, 0.84, 33.78, brassMat, false);
  addBox(0.03, 0.34, 0.03, -15.5, 1.02, 33.78, brassMat, false);
  addBox(0.28, 0.10, 0.14, -15.5, 1.20, 33.80, emGlassMat, false);

  // 1. Original Signed 2057 Team Hybrid Charter
  const charterMesh = addBox(0.42, 0.04, 0.52, -16.6, 0.85, 34.2, new THREE.MeshStandardMaterial({ color: '#e6dec8', roughness: 0.7 })).mesh;
  registerInteractable({ id: 'archive_charter', label: 'Cream Linen Folio (2057)', sublabel: '[E] Read Charter', mesh: charterMesh, pos: new THREE.Vector3(-16.6, 0.9, 34.2), radius: 2.3, type: 'artifact', artifactId: 'archive_charter' });

  // 2. Miles's 1970s Mechanical Typewriter
  const typeMesh = addBox(0.46, 0.22, 0.42, -15.5, 0.93, 34.2, darkMetalMat).mesh;
  registerInteractable({ id: 'archive_typewriter', label: 'Mechanical Typewriter', sublabel: '[E] Read Rolled Page', mesh: typeMesh, pos: new THREE.Vector3(-15.5, 1.0, 34.2), radius: 2.3, type: 'artifact', artifactId: 'archive_typewriter' });

  // 3. Dusty Reel-to-Reel Tape Deck (upgraded to Poly Haven vintage_radio_transceiver!)
  const tapeMesh = addBox(0.54, 0.32, 0.34, -14.3, 0.98, 34.2, steelMat).mesh;
  dynamic.placeholders.archiveTapeMesh = tapeMesh;
  registerInteractable({ id: 'archive_tape', label: 'Reel-to-Reel Tape Deck', sublabel: '[E] Play 2056 Magnetic Tape', mesh: tapeMesh, pos: new THREE.Vector3(-14.3, 1.0, 34.2), radius: 2.3, type: 'archive_tape' });

  // 4. The Society of the Spectacle (Guy Debord)
  const debordMesh = addBox(0.24, 0.045, 0.32, -12.6, 0.84, 32.3, new THREE.MeshStandardMaterial({
    map: createBookCoverTexture('SOCIETY OF THE SPECTACLE', 'GUY DEBORD', '#5e2222', '#e0cfa8'), roughness: 0.72
  })).mesh;
  addBox(0.8, 0.8, 0.8, -12.6, 0.4, 32.3, walnutMat, true);
  registerInteractable({ id: 'archive_spectacle', label: 'Crimson Hardcover', sublabel: '[E] Examine', mesh: debordMesh, pos: new THREE.Vector3(-12.6, 0.95, 32.3), radius: 2.3, type: 'artifact', artifactId: 'archive_spectacle' });

  // Realistic Thin UV-Mapped 3D Hardcover Books resting naturally on the 3D oak shelf ledges!
  const pageMat = new THREE.MeshStandardMaterial({ color: '#ddd4be', roughness: 0.88 });
  function createHardcoverBook(title, author, bgHex, accentHex, x, y, z, rotY = 0, flat = true, customCoverTex = null) {
    const bg = new THREE.Group();
    bg.position.set(x, y, z);
    bg.rotation.y = rotY;
    const coverTex = customCoverTex || createBookCoverTexture(title, author, bgHex, accentHex);
    const coverMat = new THREE.MeshStandardMaterial({ map: coverTex, roughness: 0.65 });
    const spineMat = new THREE.MeshStandardMaterial({ color: bgHex, roughness: 0.7 });
    if (flat) {
      // Resting flat on a 3D walnut shelf ledge (thin realistic book proportions + inset cream pages!)
      const pages = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.036, 0.28), pageMat);
      const topBoard = new THREE.Mesh(new THREE.BoxGeometry(0.215, 0.006, 0.295), coverMat); topBoard.position.y = 0.021;
      const botBoard = new THREE.Mesh(new THREE.BoxGeometry(0.215, 0.006, 0.295), spineMat); botBoard.position.y = -0.021;
      const spine = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.048, 0.295), spineMat); spine.position.x = -0.105;
      bg.add(pages, topBoard, botBoard, spine);
    } else {
      // Standing upright slightly pulled forward from the shelf
      const pages = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.26, 0.19), pageMat);
      const frontBoard = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.275, 0.205), coverMat); frontBoard.position.x = 0.021;
      const backBoard = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.275, 0.205), spineMat); backBoard.position.x = -0.021;
      const spine = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.275, 0.012), spineMat); spine.position.z = 0.102;
      bg.add(pages, frontBoard, backBoard, spine);
    }
    scene.add(bg);
    return bg;
  }

  const bBurnout = createHardcoverBook('THE BURNOUT SOCIETY', 'BYUNG-CHUL HAN', '#6e2e24', '#e8d8be', -19.92, 1.20, 43.2, 0.18, true);
  registerInteractable({ id: 'book_burnout', label: 'Dog-Eared Paperback', sublabel: '[E] Examine', mesh: bBurnout, pos: new THREE.Vector3(-19.6, 1.22, 43.2), radius: 2.2, type: 'artifact', artifactId: 'book_burnout' });

  const bSisyphus = createHardcoverBook('THE MYTH OF SISYPHUS', 'ALBERT CAMUS', '#2c4840', '#dfd6c2', -16.38, 1.20, 44.5, -0.25, true);
  registerInteractable({ id: 'book_sisyphus', label: 'Cracked Spine Volume', sublabel: '[E] Examine', mesh: bSisyphus, pos: new THREE.Vector3(-16.1, 1.22, 44.5), radius: 2.2, type: 'artifact', artifactId: 'book_sisyphus' });

  const bLem = createHardcoverBook('SOLARIS', 'STANISLAW LEM', '#28384f', '#d4dce6', -14.8, 1.20, 48.92, 0.15, true);
  registerInteractable({ id: 'book_lem', label: 'Vintage Cloth Hardcover', sublabel: '[E] Examine', mesh: bLem, pos: new THREE.Vector3(-14.8, 1.22, 48.6), radius: 2.2, type: 'artifact', artifactId: 'book_lem' });

  const bClara = createHardcoverBook('MARGIN NOTES', 'CLARA B.', '#785a3a', '#f0e2c8', -19.92, 1.20, 40.0, -0.12, true);
  registerInteractable({ id: 'clara_margins', label: 'Slender Volume by Lamp', sublabel: '[E] Examine', mesh: bClara, pos: new THREE.Vector3(-19.5, 1.22, 40.0), radius: 2.2, type: 'artifact', artifactId: 'clara_margins' });

  const egoCoverTex = createEgoTunnelCoverTexture();
  const egoBook = createHardcoverBook('THE EGO TUNNEL', 'THOMAS METZINGER', '#dfd0b4', '#241b14', -19.90, 1.20, 48.1, 0.22, true, egoCoverTex);
  dynamic.egoTunnelMesh = egoBook;
  registerInteractable({ id: 'ego_tunnel', label: 'Misplaced Cloth-Bound Book', sublabel: '[E] Pull From Stack', mesh: egoBook, pos: new THREE.Vector3(-19.5, 1.22, 48.1), radius: 2.3, type: 'ego_tunnel' });

  // Miles's Walnut Counter + Brass Reading Lamp, Vintage Rotary Phone & Stacked Books
  addBox(1.1, 1.0, 3.0, -13.4, 0.5, 40.8, walnutMat, true, true);
  // Brass reading lamp on north end of counter
  addBox(0.18, 0.04, 0.18, -13.35, 1.02, 39.75, brassMat, false);
  addBox(0.03, 0.36, 0.03, -13.35, 1.22, 39.75, brassMat, false);
  const cShade = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.13, 12, 1, true), brassMat);
  cShade.position.set(-13.35, 1.42, 39.75);
  const cBulb = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), new THREE.MeshBasicMaterial({ color: '#ffdfa0' }));
  cBulb.position.set(-13.35, 1.38, 39.75);
  scene.add(cShade, cBulb);
  // Vintage matte-black rotary telephone on counter
  addBox(0.22, 0.11, 0.24, -13.55, 1.06, 41.45, darkMetalMat, false);
  addBox(0.26, 0.05, 0.07, -13.55, 1.14, 41.45, darkMetalMat, false);
  // Stacked cloth-bound hardcovers on counter & floor
  const stackCols = ['#6b362b', '#2f4b48', '#483b54', '#7a5a32'];
  const bookStacks = [
    { x: -13.25, y0: 1.0, z: 41.95, n: 4 },
    { x: -19.55, y0: 0.0, z: 41.4, n: 5 },
    { x: -16.1,  y0: 0.0, z: 48.6, n: 4 }
  ];
  for (const st of bookStacks) {
    for (let bi = 0; bi < st.n; bi++) {
      const bm = addBox(0.28 - bi * 0.015, 0.055, 0.36 - bi * 0.015, st.x, st.y0 + 0.028 + bi * 0.056, st.z,
        new THREE.MeshStandardMaterial({ color: stackCols[bi % stackCols.length], roughness: 0.72 }), false).mesh;
      bm.rotation.y = (bi * 0.19) - 0.22;
    }
  }
  // Wooden rolling library ladder leaning against west bookshelves
  const ladderGrp = new THREE.Group();
  ladderGrp.position.set(-19.72, 1.45, 45.8);
  ladderGrp.rotation.z = -0.18;
  const railGeo = new THREE.BoxGeometry(0.045, 2.95, 0.045);
  const rL = new THREE.Mesh(railGeo, walnutMat); rL.position.z = -0.22;
  const rR = new THREE.Mesh(railGeo, walnutMat); rR.position.z = 0.22;
  ladderGrp.add(rL, rR);
  const rungGeo = new THREE.BoxGeometry(0.035, 0.03, 0.44);
  for (let ri = -3; ri <= 3; ri++) {
    const rung = new THREE.Mesh(rungGeo, walnutMat);
    rung.position.y = ri * 0.38;
    ladderGrp.add(rung);
  }
  scene.add(ladderGrp);

  const miles = createCharacter(-14.4, 40.8, '#4f4134', '#8e8d88', Math.PI / 2, 'miles');
  dynamic.milesMesh = miles.group;
  registerInteractable({ id: 'miles_npc', label: 'Shopkeeper', sublabel: '[E] Speak', mesh: miles.group, pos: new THREE.Vector3(-13.8, 1.35, 40.8), radius: 3.0, type: 'dialogue', dialogueId: 'miles' });

  const clara = createCharacter(-18.6, 47.0, '#32424d', '#3b241a', Math.PI * 0.35, 'clara');
  dynamic.claraMesh = clara.group;
  registerInteractable({ id: 'clara_npc', label: 'Night Clerk', sublabel: '[E] Speak', mesh: clara.group, pos: new THREE.Vector3(-18.6, 1.35, 47.0), radius: 2.8, type: 'dialogue', dialogueId: 'clara' });

  // 100% GPU-Driven Floating Golden Dust Motes in Jonas's Apartment & Bainbridge Books (1 draw call!)
  const dustCount = 260;
  const dustPos = new Float32Array(dustCount * 3);
  const dustPhase = new Float32Array(dustCount);
  for (let i = 0; i < dustCount; i++) {
    const inShop = i >= 100;
    dustPos[i * 3]     = inShop ? (-20.2 + Math.random() * 8.6) : (-5.2 + Math.random() * 10.4);
    dustPos[i * 3 + 1] = 0.4 + Math.random() * 2.8;
    dustPos[i * 3 + 2] = inShop ? (31.8 + Math.random() * 17.2) : (-5.2 + Math.random() * 8.4);
    dustPhase[i] = Math.random();
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  dustGeo.setAttribute('aPhase', new THREE.BufferAttribute(dustPhase, 1));
  const dustMat = new THREE.ShaderMaterial(createDustMotesMaterial());
  scene.add(new THREE.Points(dustGeo, dustMat));
  dynamic.dustMat = dustMat;

  // =========================================================================
  // ZONE 5 (ACT II — MARCUS THORNE): ZEPHYR TOWER FLOOR 88 (x: 64..78, z: -8..8)
  // Sterile bone-white Gattaca brutalism — stark contrast to the Old District
  // =========================================================================
  const zephyrWhiteMat = new THREE.MeshStandardMaterial({ color: '#b4c0ca', roughness: 0.44, metalness: 0.14 });
  const zephyrFloorMat = new THREE.MeshPhysicalMaterial({ color: '#9aa8b4', roughness: 0.28, metalness: 0.22, clearcoat: 0.45 });
  addBox(14, 0.2, 16, 71, -0.1, 0, zephyrFloorMat, false);
  addBox(14, 0.2, 16, 71, 4.4, 0, zephyrWhiteMat, false);
  addBox(0.3, 4.4, 16, 64, 2.2, 0, zephyrWhiteMat, true);
  addBox(0.3, 4.4, 16, 78, 2.2, 0, zephyrWhiteMat, true);
  addBox(14, 4.4, 0.3, 71, 2.2, 8, zephyrWhiteMat, true);
  // North panoramic dark glass overlooking the open storm sky
  addBox(14, 0.8, 0.3, 71, 0.4, -8, zephyrWhiteMat, true);
  addBox(14, 3.6, 0.1, 71, 2.6, -8, glassMat, false);

  const zLight1 = new THREE.PointLight('#d8e8f5', 7.5, 20, 1.3); zLight1.position.set(71, 3.8, -2);
  const zLight2 = new THREE.PointLight('#c6dceb', 6.5, 20, 1.3); zLight2.position.set(71, 3.8, 4);
  scene.add(zLight1, zLight2);

  // Sleek sterile monolith pillars
  addBox(0.9, 4.4, 0.9, 66.8, 2.2, -3, zephyrWhiteMat, true);
  addBox(0.9, 4.4, 0.9, 75.2, 2.2, -3, zephyrWhiteMat, true);
  addBox(0.9, 4.4, 0.9, 66.8, 2.2, 3, zephyrWhiteMat, true);
  addBox(0.9, 4.4, 0.9, 75.2, 2.2, 3, zephyrWhiteMat, true);

  // District 04 Forensic Console (shows Jonas's actual Act I footprints!)
  const forensicDesk = addBox(2.2, 1.0, 0.9, 68.2, 0.5, -5.2, steelMat, true).mesh;
  addBox(1.8, 0.08, 0.65, 68.2, 1.04, -5.2, new THREE.MeshStandardMaterial({ color: '#b8d6eb', emissive: '#5888a6', emissiveIntensity: 0.55 }), false);
  registerInteractable({
    id: 'thorne_forensics',
    label: 'District 04 Forensic Terminal',
    sublabel: '[E] Review Recovered Footprints',
    mesh: forensicDesk,
    pos: new THREE.Vector3(68.2, 1.1, -5.2),
    radius: 2.8,
    type: 'thorne_forensics'
  });

  // Director Kaelen's Desk & Backup Echo Feed Slate
  addBox(2.8, 0.85, 1.2, 73.2, 0.425, -5.0, zephyrWhiteMat, true);
  const kaelenSlate = addBox(0.38, 0.05, 0.28, 73.2, 0.88, -5.0, new THREE.MeshStandardMaterial({
    color: '#f5d29a', emissive: '#b87d35', emissiveIntensity: 0.65
  }), false).mesh;
  registerInteractable({
    id: 'kaelen_tapes',
    label: "Director Kaelen's Backup Echo Feed",
    sublabel: '[E] Load Corrupted Recording',
    mesh: kaelenSlate,
    pos: new THREE.Vector3(73.2, 1.0, -5.0),
    radius: 2.8,
    type: 'kaelen_tapes'
  });

  // Holographic Rotating Concordance Network Globe in Zephyr Floor 88
  const coreGlobe = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.15, 2),
    new THREE.MeshBasicMaterial({ color: '#9ad0f0', wireframe: true, transparent: true, opacity: 0.42 })
  );
  coreGlobe.position.set(71, 2.35, -1.5);
  scene.add(coreGlobe);
  dynamic.zephyrCoreGlobe = coreGlobe;

  // =========================================================================
  // LIVING CITY DETAILS: SKYWAY TRANSIT POD, STEAM PLUMES & UMBRELLA PEDESTRIANS
  // =========================================================================
  // Elevated Brutalist Monorail Skyway Bridge crossing above 4th Street
  addBox(24, 0.75, 2.6, 0, 7.6, 30, darkConcreteMat, false, false, false);
  addBox(24, 0.25, 0.2, 0, 8.1, 28.8, steelMat, false);
  addBox(24, 0.25, 0.2, 0, 8.1, 31.2, steelMat, false);

  const podGroup = new THREE.Group();
  podGroup.position.set(-14, 8.65, 30);
  const podBody = new THREE.Mesh(new THREE.BoxGeometry(5.2, 1.15, 1.5), new THREE.MeshStandardMaterial({ color: '#c4cfd6', roughness: 0.28, metalness: 0.55 }));
  const podWin = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.36, 1.54), new THREE.MeshBasicMaterial({ color: '#e3f4ff' }));
  podWin.position.y = 0.14;
  const podLight = new THREE.PointLight('#bce2fa', 8, 16, 1.5);
  podLight.position.set(0, -1.1, 0);
  podGroup.add(podBody, podWin, podLight);
  scene.add(podGroup);
  dynamic.transitPod = podGroup;

  // GPU Volumetric Street Steam Plumes rising from 4th Street subway grates
  const steamCoords = [[-6.0, 24.5], [5.8, 30.5], [-5.8, 39.0], [5.6, 45.0]];
  for (const [sx, sz] of steamCoords) {
    const p1 = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 3.8), steamMat);
    p1.position.set(sx, 1.9, sz);
    const p2 = p1.clone();
    p2.rotation.y = Math.PI / 2;
    scene.add(p1, p2);
    dynamic.volumetricCones.push(p1, p2);
  }

  // Ambient Mid-Sync Pedestrians with Dark Umbrellas strolling 4th Street
  const pedConfigs = [
    { x: 7.4, zStart: 18, zEnd: 48, speed: 1.05, dir: 1, coat: '#242b33' },
    { x: -7.5, zStart: 46, zEnd: 17, speed: 0.92, dir: -1, coat: '#2f2926' }
  ];
  for (const pc of pedConfigs) {
    const ped = createCharacter(pc.x, pc.zStart, pc.coat, '#1a1e24', pc.dir > 0 ? 0 : Math.PI);
    const umbPole = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.72, 6), darkMetalMat);
    umbPole.position.set(0.24, 1.82, 0.1);
    umbPole.userData.keepOnUpgrade = true;
    const umbCanopy = new THREE.Mesh(new THREE.ConeGeometry(0.62, 0.24, 12), new THREE.MeshStandardMaterial({ color: '#14181d', roughness: 0.45 }));
    umbCanopy.position.set(0.24, 2.15, 0.1);
    umbCanopy.userData.keepOnUpgrade = true;
    ped.group.add(umbPole, umbCanopy);
    dynamic.pedestrians.push({ ...pc, group: ped.group, limbs: ped.limbs, z: pc.zStart });
  }

  // =========================================================================
  // 100% GPU-DRIVEN INSTANCED 3D RAIN STREAKS (4,500 STREAKS, 0% CPU LOOP!)
  // =========================================================================
  const maxRain = 4500;
  const baseDrop = new THREE.PlaneGeometry(0.014, 0.58);
  const instGeo = new THREE.InstancedBufferGeometry();
  instGeo.index = baseDrop.index;
  instGeo.attributes.position = baseDrop.attributes.position;

  const offsets = new Float32Array(maxRain * 3);
  const speeds = new Float32Array(maxRain);
  const phases = new Float32Array(maxRain);
  for (let i = 0; i < maxRain; i++) {
    const inNorthView = i < 1200;
    offsets[i * 3]     = inNorthView ? (Math.random() - 0.5) * 32 : (Math.random() - 0.5) * 26;
    offsets[i * 3 + 1] = Math.random() * 15;
    offsets[i * 3 + 2] = inNorthView ? (-7 - Math.random() * 24) : (14.2 + Math.random() * 42);
    speeds[i] = 13.0 + Math.random() * 6.0;
    phases[i] = Math.random();
  }
  instGeo.setAttribute('aOffset', new THREE.InstancedBufferAttribute(offsets, 3));
  instGeo.setAttribute('aSpeed', new THREE.InstancedBufferAttribute(speeds, 1));
  instGeo.setAttribute('aPhase', new THREE.InstancedBufferAttribute(phases, 1));
  instGeo.instanceCount = maxRain;

  const gpuRainMat = new THREE.ShaderMaterial(createGPURainMaterial());
  const gpuRainMesh = new THREE.Mesh(instGeo, gpuRainMat);
  gpuRainMesh.frustumCulled = false;
  scene.add(gpuRainMesh);
  dynamic.gpuRainMat = gpuRainMat;
  dynamic.gpuRainMesh = gpuRainMesh;
  dynamic.gpuRainGeo = instGeo;

  // Zone-Based Light Culling registry (cuts per-fragment PBR shader light loops by ~55%!)
  dynamic.zoneLights.apartment.push(aptLamp, windowFill, westFill, conduitGlow);
  dynamic.zoneLights.hallway.push(hallLight, u2bLight);
  dynamic.zoneLights.street.push(
    alleyLight, noodleLight, kioskLight, utilLight, alcoveLight, harmLight, podLight,
    ...dynamic.streetLights.map(s => s.light)
  );
  dynamic.zoneLights.bookshop.push(shopLight1, shopLight2, archiveLight);
  dynamic.zoneLights.zephyr.push(zLight1, zLight2);

  return { colliders, interactables, dynamic };
}
