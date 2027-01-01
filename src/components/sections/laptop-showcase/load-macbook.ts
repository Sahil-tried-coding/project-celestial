import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";

/**
 * Loads the self-hosted Space Black MacBook Pro M3 16-inch GLB
 * (`/models/macbook-rigged.glb`, CC-BY 4.0 by jackbaeten, rigged by
 * William Laverty — full attribution in `/public/models/CREDITS.md`).
 *
 * Uses Three.js built-in `MeshoptDecoder` so zero external CDN or Draco
 * fetches occur (100% compliant with Project Celestial's strict CSP).
 */

const MODEL_URL = "/models/macbook-rigged.glb";
const FIT_SIZE = 4.2;

export interface ScreenProjectionBounds {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface LoadedLaptopRig {
  kind: "glb" | "procedural";
  root: THREE.Group;
  screenWorldCenter: () => THREE.Vector3;
  screenWorldNormal: () => THREE.Vector3;
  screenWorldSize: () => { width: number; height: number };
  projectScreenToViewport: (
    camera: THREE.Camera,
    viewportWidth: number,
    viewportHeight: number,
  ) => ScreenProjectionBounds | null;
  setOpenAndPower: (openRatio: number, bootBrightness: number) => void;
  setGlassGlareFade?: (screenFillRatio: number) => void;
  /** Bounds bottom Y of the laptop chassis in local root space */
  chassisBottomY: number;
  dispose: () => void;
}

function getMeshLocalCorners(mesh: THREE.Mesh): {
  tl: THREE.Vector3;
  tr: THREE.Vector3;
  bl: THREE.Vector3;
  br: THREE.Vector3;
  normal: THREE.Vector3;
  width: number;
  height: number;
} {
  const geom = mesh.geometry;
  geom.computeBoundingBox();
  const bb = geom.boundingBox;
  if (!bb) {
    return {
      tl: new THREE.Vector3(-1, 1, 0),
      tr: new THREE.Vector3(1, 1, 0),
      bl: new THREE.Vector3(-1, -1, 0),
      br: new THREE.Vector3(1, -1, 0),
      normal: new THREE.Vector3(0, 0, 1),
      width: 2,
      height: 2,
    };
  }

  // Compute principal screen plane corners from actual vertex positions so tilted
  // display geometry produces an exact rectangle aligned to the inner glass.
  const posAttr = geom.getAttribute("position");
  const normAttr = geom.getAttribute("normal");
  const avgNormal = new THREE.Vector3(0, 0, 1);

  if (normAttr && normAttr.count > 0) {
    avgNormal.set(0, 0, 0);
    const tmp = new THREE.Vector3();
    const step = Math.max(1, Math.floor(normAttr.count / 200));
    for (let i = 0; i < normAttr.count; i += step) {
      tmp.fromBufferAttribute(normAttr, i);
      avgNormal.add(tmp);
    }
    if (avgNormal.lengthSq() > 1e-6) {
      avgNormal.normalize();
    } else {
      avgNormal.set(0, 0, 1);
    }
    // Ensure normal faces forward (+Z side when lid is open)
    if (avgNormal.z < 0) avgNormal.negate();
  }

  // Build orthonormal tangent basis on the screen plane:
  // right ≈ +X, up = normal × right
  const upHint = new THREE.Vector3(0, 1, 0);
  const right = new THREE.Vector3().crossVectors(upHint, avgNormal).normalize();
  if (right.x < 0) right.negate();
  const up = new THREE.Vector3().crossVectors(avgNormal, right).normalize();
  if (up.y < 0) up.negate();

  let minU = Infinity;
  let maxU = -Infinity;
  let minV = Infinity;
  let maxV = -Infinity;
  let sumW = 0;
  let countW = 0;

  if (posAttr && posAttr.count > 0) {
    const v = new THREE.Vector3();
    for (let i = 0; i < posAttr.count; i++) {
      v.fromBufferAttribute(posAttr, i);
      const u = v.dot(right);
      const vt = v.dot(up);
      const w = v.dot(avgNormal);
      if (u < minU) minU = u;
      if (u > maxU) maxU = u;
      if (vt < minV) minV = vt;
      if (vt > maxV) maxV = vt;
      sumW += w;
      countW++;
    }
  } else {
    minU = bb.min.x;
    maxU = bb.max.x;
    minV = bb.min.y;
    maxV = bb.max.y;
  }

  const avgW = countW > 0 ? sumW / countW : (bb.min.z + bb.max.z) * 0.5;
  const makePt = (u: number, vt: number) =>
    new THREE.Vector3()
      .addScaledVector(right, u)
      .addScaledVector(up, vt)
      .addScaledVector(avgNormal, avgW);

  return {
    tl: makePt(minU, maxV),
    tr: makePt(maxU, maxV),
    bl: makePt(minU, minV),
    br: makePt(maxU, minV),
    normal: avgNormal,
    width: Math.max(1e-4, maxU - minU),
    height: Math.max(1e-4, maxV - minV),
  };
}

export async function loadMacbookRig(
  screenTexture: THREE.Texture,
): Promise<LoadedLaptopRig> {
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);

  const gltf = await loader.loadAsync(MODEL_URL);
  const modelScene = gltf.scene;

  const pivot = modelScene.getObjectByName("LidPivot");
  const screenObj = modelScene.getObjectByName("Screen");

  if (!pivot || !(screenObj instanceof THREE.Mesh)) {
    throw new Error("macbook-rigged.glb missing required LidPivot or Screen node");
  }
  const screenMesh = screenObj;

  // Bind display texture directly with MeshBasicMaterial + toneMapped: false
  // so OLED Celestial colors render crisp with zero specular glare or washed-out whites.
  // This GLB's Screen UV V-axis maps top→bottom with standard flipY = true.
  screenTexture.flipY = true;
  screenTexture.colorSpace = THREE.SRGBColorSpace;
  screenTexture.needsUpdate = true;

  const screenMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(0x000000),
    map: screenTexture,
    toneMapped: false,
  });
  screenMesh.material = screenMat;

  // Finish Space Black aluminum chassis with subtle Celestial plum-graphite undertone
  // and damped environment intensity to eliminate blown-out white bezel bars.
  const seenMats = new Set<THREE.Material>();
  const spaceBlackTint = new THREE.Color("#1a1724");
  modelScene.traverse((obj) => {
    if (!(obj instanceof THREE.Mesh)) return;
    obj.castShadow = true;
    obj.receiveShadow = true;
    const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
    for (const m of mats) {
      if (!m || m === screenMat || seenMats.has(m)) continue;
      seenMats.add(m);
      if (m instanceof THREE.MeshStandardMaterial) {
        if (m.userData?.spaceBlack) {
          m.color.lerp(spaceBlackTint, 0.55);
          m.metalness = 0.82;
          m.roughness = Math.max(m.roughness, 0.34);
          m.envMapIntensity = 0.62;
        } else {
          // Gently rein in bright metallic specular reflections on hinge/trim/keycaps
          m.envMapIntensity = Math.min(m.envMapIntensity ?? 1, 0.55);
          if (m.metalness > 0.7 && m.roughness < 0.28) {
            m.roughness = 0.32;
          }
        }
        m.needsUpdate = true;
      }
    }
  });

  // Ensure lid starts open for consistent bounding box normalization
  const extras = pivot.userData as {
    lidOpenX?: number;
    lidClosedX?: number;
    screenBottomY?: number;
    screenBottomZ?: number;
    seatTargetY?: number;
  };
  const openX = extras.lidOpenX ?? 0;
  const closedX = extras.lidClosedX ?? 1.94;
  const hingeY = pivot.position.y;
  const hingeZ = pivot.position.z;
  const relY = (extras.screenBottomY ?? 1.25) - hingeY;
  const relZ = (extras.screenBottomZ ?? -13.2) - hingeZ;
  const seatTargetY = extras.seatTargetY ?? 0.7;

  pivot.rotation.x = openX;
  pivot.position.y = hingeY;
  modelScene.updateMatrixWorld(true);

  const bbox = new THREE.Box3().setFromObject(modelScene);
  const center = bbox.getCenter(new THREE.Vector3());
  const size = bbox.getSize(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y, size.z) || 1;
  const normScale = FIT_SIZE / maxDim;

  const root = new THREE.Group();
  root.name = "CelestialMacbookRoot";

  const scaler = new THREE.Group();
  scaler.scale.setScalar(normScale);
  modelScene.position.set(-center.x, -center.y, -center.z);
  scaler.add(modelScene);
  root.add(scaler);

  root.updateMatrixWorld(true);
  const finalBox = new THREE.Box3().setFromObject(root);
  const chassisBottomY = finalBox.min.y;

  // Compute exact inner screen rectangle & normal in Screen local space
  const localScreen = getMeshLocalCorners(screenMesh);

  const tmpTl = new THREE.Vector3();
  const tmpTr = new THREE.Vector3();
  const tmpBl = new THREE.Vector3();
  const tmpBr = new THREE.Vector3();
  const tmpCenter = new THREE.Vector3();
  const tmpNormal = new THREE.Vector3();
  const tmpQuat = new THREE.Quaternion();

  const updateScreenWorldCorners = () => {
    root.updateMatrixWorld(true);
    tmpTl.copy(localScreen.tl).applyMatrix4(screenMesh.matrixWorld);
    tmpTr.copy(localScreen.tr).applyMatrix4(screenMesh.matrixWorld);
    tmpBl.copy(localScreen.bl).applyMatrix4(screenMesh.matrixWorld);
    tmpBr.copy(localScreen.br).applyMatrix4(screenMesh.matrixWorld);
  };

  const screenWorldCenter = () => {
    updateScreenWorldCorners();
    return tmpCenter
      .set(0, 0, 0)
      .add(tmpTl)
      .add(tmpTr)
      .add(tmpBl)
      .add(tmpBr)
      .multiplyScalar(0.25);
  };

  const screenWorldNormal = () => {
    root.updateMatrixWorld(true);
    screenMesh.getWorldQuaternion(tmpQuat);
    return tmpNormal.copy(localScreen.normal).applyQuaternion(tmpQuat).normalize();
  };

  const screenWorldSize = () => {
    updateScreenWorldCorners();
    return {
      width: tmpTl.distanceTo(tmpTr),
      height: tmpTl.distanceTo(tmpBl),
    };
  };

  const projectPt = (pt: THREE.Vector3, camera: THREE.Camera, vw: number, vh: number) => {
    const p = pt.clone().project(camera);
    return {
      x: (p.x * 0.5 + 0.5) * vw,
      y: (-p.y * 0.5 + 0.5) * vh,
    };
  };

  const projectScreenToViewport = (
    camera: THREE.Camera,
    vw: number,
    vh: number,
  ): ScreenProjectionBounds | null => {
    if (vw <= 0 || vh <= 0) return null;
    updateScreenWorldCorners();
    const pTl = projectPt(tmpTl, camera, vw, vh);
    const pTr = projectPt(tmpTr, camera, vw, vh);
    const pBl = projectPt(tmpBl, camera, vw, vh);
    const pBr = projectPt(tmpBr, camera, vw, vh);

    // Conservative inner bounding box strictly inside the visible OLED active area
    const left = Math.max(pTl.x, pBl.x);
    const right = Math.min(pTr.x, pBr.x);
    const top = Math.max(pTl.y, pTr.y);
    const bottom = Math.min(pBl.y, pBr.y);

    if (right - left < 80 || bottom - top < 60) return null;

    return {
      left,
      top,
      width: right - left,
      height: bottom - top,
    };
  };

  const setOpenAndPower = (openRatio: number, bootBrightness: number) => {
    const clampedOpen = Math.max(0, Math.min(1, openRatio));
    const clampedBright = Math.max(0, Math.min(1, bootBrightness));

    const theta = closedX + (openX - closedX) * clampedOpen;
    pivot.rotation.x = theta;

    // Exact seat-lift keeps the closing bottom screen edge clear of the keyboard deck
    const screenBottomY = hingeY + relY * Math.cos(theta) - relZ * Math.sin(theta);
    const lift = Math.max(0, seatTargetY - screenBottomY);
    pivot.position.y = hingeY + lift;

    screenMat.color.setScalar(clampedBright);
  };

  const dispose = () => {
    const geoms = new Set<THREE.BufferGeometry>();
    const mats = new Set<THREE.Material>();
    modelScene.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        if (obj.geometry) geoms.add(obj.geometry);
        const list = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (const m of list) {
          if (m) mats.add(m);
        }
      }
    });
    for (const g of geoms) g.dispose();
    for (const m of mats) m.dispose();
    screenMat.dispose();
  };

  return {
    kind: "glb",
    root,
    screenWorldCenter,
    screenWorldNormal,
    screenWorldSize,
    projectScreenToViewport,
    setOpenAndPower,
    chassisBottomY,
    dispose,
  };
}
