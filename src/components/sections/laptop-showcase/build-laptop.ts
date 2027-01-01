import * as THREE from "three";
import { LAPTOP_DIMS, LID_CLOSED_ROT_X } from "./scene-config";

export interface BuiltLaptop {
  root: THREE.Group;
  lidPivot: THREE.Group;
  screenMesh: THREE.Mesh;
  screenMaterial: THREE.MeshStandardMaterial;
  screenGlassMesh: THREE.Mesh;
  logoEmblemMaterial: THREE.MeshStandardMaterial;
  keyboardBacklightMaterial: THREE.MeshStandardMaterial;
  cameraIndicatorMaterial: THREE.MeshBasicMaterial;
  setPowerState: (bootProgress: number, keyboardGlow: number) => void;
  dispose: () => void;
}

/** Creates a 2D rounded rectangle THREE.Shape centered at (0, 0). */
function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const s = new THREE.Shape();
  const hw = width / 2;
  const hh = height / 2;
  const r = Math.min(radius, hw * 0.9, hh * 0.9);

  s.moveTo(-hw + r, -hh);
  s.lineTo(hw - r, -hh);
  s.quadraticCurveTo(hw, -hh, hw, -hh + r);
  s.lineTo(hw, hh - r);
  s.quadraticCurveTo(hw, hh, hw - r, hh);
  s.lineTo(-hw + r, hh);
  s.quadraticCurveTo(-hw, hh, -hw, hh - r);
  s.lineTo(-hw, -hh + r);
  s.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  return s;
}

/** Creates Celestial's signature 4-point star sparkle as an editable vector Shape. */
function createStarSparkleShape(size: number): THREE.Shape {
  const s = new THREE.Shape();
  const h = size / 2;
  const k = h * 0.14;
  s.moveTo(0, h);
  s.quadraticCurveTo(0, k, h, 0);
  s.quadraticCurveTo(0, -k, 0, -h);
  s.quadraticCurveTo(0, -k, -h, 0);
  s.quadraticCurveTo(0, k, 0, h);
  return s;
}

/** Procedural brushed anodized aluminum micro-grain roughness/bump texture. */
function createBrushedMetalTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#808080";
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y++) {
      const shade = 114 + Math.sin(y * 1.9) * 8 + ((y * 37) % 13);
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(0, y, 256, 1);
    }
    // Subtle cross shimmer noise
    ctx.globalAlpha = 0.06;
    for (let i = 0; i < 400; i++) {
      const x = (i * 73) % 256;
      const y = (i * 41) % 256;
      ctx.fillStyle = i % 2 === 0 ? "#ffffff" : "#404040";
      ctx.fillRect(x, y, 18 + (i % 24), 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

/**
 * Constructs a precision unibody aluminum laptop purely with Three.js
 * geometry and PBR materials — zero external GLB network fetches,
 * strict CSP compliance, and an exact physical hinge pivot hierarchy:
 *
 *   root
 *    ├── baseGroup (unibody deck, keyboard well, 64 keys, glass trackpad, ports, feet)
 *    ├── hingeBarrel (machined clutch cylinder along real hinge axis)
 *    └── lidPivot (positioned at [0, hingeY, hingeZ], rotates cleanly on X)
 *         ├── lidShell (machined aluminum back shell with rounded bevels)
 *         ├── logoEmblem (glowing 4-point Celestial star on lid back)
 *         ├── bezelGlass (slim dark glass front face)
 *         ├── screenMesh (UV-mapped display driven by CanvasTexture)
 *         └── screenGlassMesh (subtle anti-reflective specular glass sheet)
 */
export function buildCelestialLaptop(screenTexture: THREE.Texture): BuiltLaptop {
  const disposables: Array<{ dispose: () => void }> = [];
  const track = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  const {
    width: W,
    depth: D,
    baseThickness: BT,
    lidThickness: LT,
    cornerRadius: CR,
    hingeY,
    hingeZ,
    hingeRadius,
    screenWidth: SW,
    screenHeight: SH,
    screenCenterY,
  } = LAPTOP_DIMS;

  const root = new THREE.Group();
  root.name = "CelestialLaptopRoot";

  // ── Shared PBR Materials (Celestial dark anodized space-plum metallic palette) ──
  const brushedMap = track(createBrushedMetalTexture());

  const chassisMat = track(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#22162d"), // deep plum-graphite anodized aluminum
      metalness: 0.82,
      roughness: 0.32,
      roughnessMap: brushedMap,
      bumpMap: brushedMap,
      bumpScale: 0.0022,
      clearcoat: 0.25,
      clearcoatRoughness: 0.3,
      envMapIntensity: 0.82,
    }),
  );

  const chassisEdgeMat = track(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#45325c"),
      metalness: 0.86,
      roughness: 0.26,
      clearcoat: 0.35,
      clearcoatRoughness: 0.22,
      envMapIntensity: 0.95,
    }),
  );

  const darkMetalMat = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color("#140b1c"),
      metalness: 0.55,
      roughness: 0.42,
    }),
  );

  const keycapMat = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color("#180f22"),
      metalness: 0.22,
      roughness: 0.62,
    }),
  );

  const keyboardBacklightMaterial = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color("#2c193b"),
      emissive: new THREE.Color("#9b72b5"),
      emissiveIntensity: 0,
      roughness: 0.6,
      metalness: 0.05,
    }),
  );

  const trackpadMat = track(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#22152d"),
      metalness: 0.45,
      roughness: 0.18,
      clearcoat: 0.85,
      clearcoatRoughness: 0.12,
      envMapIntensity: 1.15,
    }),
  );

  const rubberFootMat = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color("#0e0714"),
      roughness: 0.95,
      metalness: 0.05,
    }),
  );

  const portMat = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color("#0a0510"),
      metalness: 0.7,
      roughness: 0.3,
    }),
  );

  const bezelGlassMat = track(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#0c0612"),
      metalness: 0.15,
      roughness: 0.12,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      envMapIntensity: 0.9,
    }),
  );

  const logoEmblemMaterial = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color("#E0AED0"),
      emissive: new THREE.Color("#E0AED0"),
      emissiveIntensity: 0.45,
      metalness: 0.8,
      roughness: 0.18,
    }),
  );

  const cameraIndicatorMaterial = track(
    new THREE.MeshBasicMaterial({
      color: new THREE.Color("#E0AED0"),
      transparent: true,
      opacity: 0.0,
    }),
  );

  // ═══════════════════════════════════════════════════════════════════════
  // 1. BASE CHASSIS GROUP
  // ═══════════════════════════════════════════════════════════════════════
  const baseGroup = new THREE.Group();
  baseGroup.name = "LaptopBase";
  root.add(baseGroup);

  // Machined unibody extruded slab with smooth bevels
  const baseShape = createRoundedRectShape(W, D, CR);
  const baseGeo = track(
    new THREE.ExtrudeGeometry(baseShape, {
      depth: BT - 0.028,
      bevelEnabled: true,
      bevelThickness: 0.014,
      bevelSize: 0.016,
      bevelSegments: 4,
      curveSegments: 16,
    }),
  );
  // Rotate so extrusion runs vertically along +Y (sitting from y=0 to y=BT)
  baseGeo.rotateX(Math.PI / 2);
  baseGeo.translate(0, BT - 0.014, 0);

  const baseMesh = new THREE.Mesh(baseGeo, chassisMat);
  baseMesh.castShadow = true;
  baseMesh.receiveShadow = true;
  baseGroup.add(baseMesh);

  // Subtle front thumb-scoop notch
  const scoopGeo = track(new THREE.BoxGeometry(0.62, 0.026, 0.08));
  const scoopMesh = new THREE.Mesh(scoopGeo, darkMetalMat);
  scoopMesh.position.set(0, BT - 0.008, D / 2 - 0.015);
  baseGroup.add(scoopMesh);

  // 4 subtle rubber feet underneath
  const footGeo = track(new THREE.CylinderGeometry(0.085, 0.095, 0.018, 20));
  const footPositions: Array<[number, number]> = [
    [-W / 2 + 0.34, -D / 2 + 0.28],
    [W / 2 - 0.34, -D / 2 + 0.28],
    [-W / 2 + 0.34, D / 2 - 0.28],
    [W / 2 - 0.34, D / 2 - 0.28],
  ];
  for (const [fx, fz] of footPositions) {
    const foot = new THREE.Mesh(footGeo, rubberFootMat);
    foot.position.set(fx, -0.009, fz);
    baseGroup.add(foot);
  }

  // Side USB-C / Thunderbolt / audio ports
  const portGeo = track(new THREE.BoxGeometry(0.016, 0.024, 0.095));
  const sidePortZs = [-0.62, -0.44];
  for (const side of [-1, 1]) {
    for (const pz of sidePortZs) {
      const port = new THREE.Mesh(portGeo, portMat);
      port.position.set(side * (W / 2 + 0.009), BT * 0.48, pz);
      baseGroup.add(port);
    }
  }

  // Recessed speaker grille bars flanking the keyboard
  const speakerWellGeo = track(new THREE.PlaneGeometry(0.24, 1.06));
  speakerWellGeo.rotateX(-Math.PI / 2);
  const speakerCanvas = document.createElement("canvas");
  speakerCanvas.width = 64;
  speakerCanvas.height = 256;
  const sCtx = speakerCanvas.getContext("2d");
  if (sCtx) {
    sCtx.fillStyle = "#100817";
    sCtx.fillRect(0, 0, 64, 256);
    sCtx.fillStyle = "#06020a";
    for (let y = 8; y < 248; y += 7) {
      for (let x = 6; x < 58; x += 7) {
        sCtx.beginPath();
        sCtx.arc(x, y, 1.5, 0, Math.PI * 2);
        sCtx.fill();
      }
    }
  }
  const speakerTex = track(new THREE.CanvasTexture(speakerCanvas));
  const speakerMat = track(
    new THREE.MeshStandardMaterial({
      map: speakerTex,
      roughness: 0.9,
      metalness: 0.1,
      envMapIntensity: 0.2,
    }),
  );
  for (const side of [-1, 1]) {
    const grille = new THREE.Mesh(speakerWellGeo, speakerMat);
    grille.position.set(side * 1.44, BT + 0.0015, -0.26);
    baseGroup.add(grille);
  }

  // Keyboard well recess
  const kbWidth = 2.54;
  const kbDepth = 1.06;
  const kbCenterZ = -0.26;
  const wellGeo = track(new THREE.ExtrudeGeometry(createRoundedRectShape(kbWidth + 0.06, kbDepth + 0.06, 0.04), {
    depth: 0.004,
    bevelEnabled: false,
  }));
  wellGeo.rotateX(Math.PI / 2);
  const wellMesh = new THREE.Mesh(wellGeo, darkMetalMat);
  wellMesh.position.set(0, BT + 0.002, kbCenterZ);
  baseGroup.add(wellMesh);

  // Subtle backlight sheet sitting cleanly above well floor and directly beneath keycaps
  const blGeo = track(new THREE.PlaneGeometry(kbWidth - 0.02, kbDepth - 0.02));
  blGeo.rotateX(-Math.PI / 2);
  const blMesh = new THREE.Mesh(blGeo, keyboardBacklightMaterial);
  blMesh.position.set(0, BT + 0.0032, kbCenterZ);
  baseGroup.add(blMesh);

  // Sculpted individual keycaps via InstancedMesh for optimal draw-call performance
  const keyRows = [
    { count: 14, height: 0.115, widthScale: 1.0 }, // Function row
    { count: 14, height: 0.165, widthScale: 1.0 }, // Number row
    { count: 14, height: 0.165, widthScale: 1.0 }, // QWERTY
    { count: 13, height: 0.165, widthScale: 1.08 }, // ASDF
    { count: 12, height: 0.165, widthScale: 1.16 }, // ZXCV
  ];
  const totalKeys = keyRows.reduce((acc, r) => acc + r.count, 0) + 5; // + bottom modifier/space row
  const unitKeyGeo = track(new THREE.BoxGeometry(1, 0.018, 1));
  const keyInstances = new THREE.InstancedMesh(unitKeyGeo, keycapMat, totalKeys);
  const dummy = new THREE.Object3D();
  let keyIdx = 0;
  let cursorZ = kbCenterZ - kbDepth / 2 + 0.03;

  for (const row of keyRows) {
    const gap = 0.022;
    const rowWidth = kbWidth - 0.06;
    const kw = (rowWidth - gap * (row.count - 1)) / row.count;
    const cz = cursorZ + row.height / 2;
    for (let c = 0; c < row.count; c++) {
      const cx = -rowWidth / 2 + kw / 2 + c * (kw + gap);
      dummy.position.set(cx, BT + 0.013, cz);
      dummy.scale.set(kw, 1, row.height);
      dummy.updateMatrix();
      keyInstances.setMatrixAt(keyIdx++, dummy.matrix);
    }
    cursorZ += row.height + gap;
  }
  // Bottom spacebar row (Cmd, Opt, Space, Opt, Arrows)
  const bottomH = 0.16;
  const bottomZ = cursorZ + bottomH / 2;
  const bottomSpecs = [
    { x: -1.04, w: 0.34 },
    { x: -0.71, w: 0.26 },
    { x: 0.0, w: 1.08 }, // Spacebar
    { x: 0.71, w: 0.26 },
    { x: 1.04, w: 0.34 },
  ];
  for (const spec of bottomSpecs) {
    dummy.position.set(spec.x, BT + 0.013, bottomZ);
    dummy.scale.set(spec.w, 1, bottomH);
    dummy.updateMatrix();
    keyInstances.setMatrixAt(keyIdx++, dummy.matrix);
  }
  keyInstances.instanceMatrix.needsUpdate = true;
  baseGroup.add(keyInstances);

  // Force-touch glass trackpad with hairline bevel frame
  const tpW = 1.18;
  const tpD = 0.68;
  const tpZ = 0.68;
  const tpRimGeo = track(
    new THREE.ExtrudeGeometry(createRoundedRectShape(tpW + 0.02, tpD + 0.02, 0.042), {
      depth: 0.004,
      bevelEnabled: false,
    }),
  );
  tpRimGeo.rotateX(Math.PI / 2);
  const tpRim = new THREE.Mesh(tpRimGeo, chassisEdgeMat);
  tpRim.position.set(0, BT + 0.002, tpZ);
  baseGroup.add(tpRim);

  const tpGeo = track(
    new THREE.ExtrudeGeometry(createRoundedRectShape(tpW, tpD, 0.036), {
      depth: 0.004,
      bevelEnabled: false,
    }),
  );
  tpGeo.rotateX(Math.PI / 2);
  const tpMesh = new THREE.Mesh(tpGeo, trackpadMat);
  tpMesh.position.set(0, BT + 0.003, tpZ);
  baseGroup.add(tpMesh);

  // ═══════════════════════════════════════════════════════════════════════
  // 2. HINGE CLUTCH BARREL (exact physical rotation axis)
  // ═══════════════════════════════════════════════════════════════════════
  const hingeGeo = track(new THREE.CylinderGeometry(hingeRadius, hingeRadius, W * 0.72, 24));
  hingeGeo.rotateZ(Math.PI / 2);
  const hingeMesh = new THREE.Mesh(hingeGeo, darkMetalMat);
  hingeMesh.position.set(0, hingeY - 0.008, hingeZ);
  root.add(hingeMesh);

  // Anodized end caps on hinge barrel
  const capGeo = track(new THREE.CylinderGeometry(hingeRadius * 1.04, hingeRadius * 1.04, 0.14, 20));
  capGeo.rotateZ(Math.PI / 2);
  for (const side of [-1, 1]) {
    const cap = new THREE.Mesh(capGeo, chassisEdgeMat);
    cap.position.set(side * (W * 0.36), hingeY - 0.008, hingeZ);
    root.add(cap);
  }

  // ═══════════════════════════════════════════════════════════════════════
  // 3. LID PIVOT GROUP (pivots strictly around [0, hingeY, hingeZ])
  // ═══════════════════════════════════════════════════════════════════════
  const lidPivot = new THREE.Group();
  lidPivot.name = "LaptopLidPivot";
  lidPivot.position.set(0, hingeY, hingeZ);
  // Start closed flat on top of the base
  lidPivot.rotation.x = LID_CLOSED_ROT_X;
  root.add(lidPivot);

  // Machined aluminum lid shell standing along +Y when lidPivot.rotation.x === 0
  const lidShape = createRoundedRectShape(W, D, CR);
  const lidGeo = track(
    new THREE.ExtrudeGeometry(lidShape, {
      depth: LT - 0.018,
      bevelEnabled: true,
      bevelThickness: 0.009,
      bevelSize: 0.012,
      bevelSegments: 4,
      curveSegments: 16,
    }),
  );
  // Position lid bottom edge right at hinge y=0, shell back facing -Z, front display facing +Z
  lidGeo.translate(0, D / 2, -LT + 0.009);
  const lidMesh = new THREE.Mesh(lidGeo, chassisMat);
  lidMesh.castShadow = true;
  lidMesh.receiveShadow = true;
  lidPivot.add(lidMesh);

  // Glowing Celestial 4-point star emblem on the back of the lid (-Z side)
  const emblemShape = createStarSparkleShape(0.42);
  const emblemGeo = track(
    new THREE.ExtrudeGeometry(emblemShape, {
      depth: 0.008,
      bevelEnabled: true,
      bevelThickness: 0.002,
      bevelSize: 0.002,
      bevelSegments: 2,
    }),
  );
  emblemGeo.rotateY(Math.PI); // face outward -Z
  const emblemMesh = new THREE.Mesh(emblemGeo, logoEmblemMaterial);
  emblemMesh.position.set(0, D * 0.52, -LT - 0.002);
  lidPivot.add(emblemMesh);

  // Glossy black glass bezel recessed on the front (+Z) face of the lid
  const bezelShape = createRoundedRectShape(W - 0.055, D - 0.055, CR - 0.025);
  const bezelGeo = track(new THREE.ShapeGeometry(bezelShape, 16));
  const bezelMesh = new THREE.Mesh(bezelGeo, bezelGlassMat);
  bezelMesh.position.set(0, D / 2, 0.002);
  lidPivot.add(bezelMesh);

  // Webcam lens + subtle pink power indicator dot centered in top bezel
  const camDotGeo = track(new THREE.CircleGeometry(0.017, 16));
  const camDot = new THREE.Mesh(camDotGeo, darkMetalMat);
  camDot.position.set(0, D - 0.055, 0.005);
  lidPivot.add(camDot);

  const ledGeo = track(new THREE.CircleGeometry(0.007, 12));
  const ledMesh = new THREE.Mesh(ledGeo, cameraIndicatorMaterial);
  ledMesh.position.set(0.042, D - 0.055, 0.0055);
  lidPivot.add(ledMesh);

  // Subtle rim hairline around the lid front perimeter
  const rimStripGeo = track(new THREE.PlaneGeometry(W - 0.16, 0.01));
  const rimStrip = new THREE.Mesh(rimStripGeo, chassisEdgeMat);
  rimStrip.position.set(0, 0.032, 0.003);
  lidPivot.add(rimStrip);

  // ── Display Screen Mesh (UV-mapped CanvasTexture, deep OLED contrast without white glare) ──
  const screenGeo = track(new THREE.PlaneGeometry(SW, SH));
  const screenMaterial = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color("#06020a"),
      map: screenTexture,
      emissive: new THREE.Color("#ffffff"),
      emissiveMap: screenTexture,
      emissiveIntensity: 0.0,
      roughness: 0.94,
      metalness: 0.0,
      envMapIntensity: 0.05,
    }),
  );
  const screenMesh = new THREE.Mesh(screenGeo, screenMaterial);
  screenMesh.name = "LaptopDisplay";
  screenMesh.position.set(0, screenCenterY, 0.008);
  lidPivot.add(screenMesh);

  // Ultra-subtle specular glass sheet (faded down during Stage D zoom by laptop-stage-3d)
  const glassGeo = track(new THREE.PlaneGeometry(SW, SH));
  const glassMat = track(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#e8d5f2"),
      transparent: true,
      opacity: 0.025,
      roughness: 0.22,
      metalness: 0.05,
      clearcoat: 0.35,
      clearcoatRoughness: 0.24,
      envMapIntensity: 0.28,
      depthWrite: false,
    }),
  );
  const screenGlassMesh = new THREE.Mesh(glassGeo, glassMat);
  screenGlassMesh.position.set(0, screenCenterY, 0.012);
  lidPivot.add(screenGlassMesh);

  const setPowerState = (bootProgress: number, keyboardGlow: number) => {
    screenMaterial.emissiveIntensity = 0.04 + bootProgress * 0.94;
    logoEmblemMaterial.emissiveIntensity = 0.32 + bootProgress * 1.05;
    keyboardBacklightMaterial.emissiveIntensity = keyboardGlow * 0.58;
    cameraIndicatorMaterial.opacity = Math.max(0, Math.min(1, bootProgress * 0.9));
  };

  const dispose = () => {
    for (const item of disposables) {
      item.dispose();
    }
  };

  return {
    root,
    lidPivot,
    screenMesh,
    screenMaterial,
    screenGlassMesh,
    logoEmblemMaterial,
    keyboardBacklightMaterial,
    cameraIndicatorMaterial,
    setPowerState,
    dispose,
  };
}
