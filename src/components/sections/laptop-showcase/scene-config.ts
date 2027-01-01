/**
 * Scroll-timeline phase boundaries (normalized 0 → 1) and camera/laptop
 * keyframes for the Celestial 3D Laptop Project Showcase.
 *
 * Separating choreography math from the Three.js scene mirrors the
 * clean controller architecture used in Cycle-3D / portfolio-ver-2.
 */

export const SHOWCASE_PHASES = {
  /** Stage A: Closed laptop settles into frame at a slight 3/4 angle */
  entranceEnd: 0.14,
  /** Stage B: Power-on glow sweeps screen, lid opens smoothly around hinge */
  openStart: 0.12,
  openEnd: 0.36,
  /** Stage B sub-range: Screen boot illumination */
  bootStart: 0.18,
  bootEnd: 0.38,
  /** Stage C: Camera dollies straight toward the centered display */
  zoomStart: 0.34,
  zoomEnd: 0.50,
  /** Stage D: Persistent display cycles cleanly across all projects */
  projectsStart: 0.48,
  projectsEnd: 0.88,
  /** Stage E: Smooth pull-back & fade handoff into the next section */
  exitStart: 0.88,
  exitEnd: 1.0,
} as const;

export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

/**
 * Physical laptop dimensions in Three.js world units (1 unit ≈ 10cm scale feel).
 * Both the base mesh and lid hinge pivot derive from these constants so the
 * lid always rotates flush around the real hinge axis with zero gap or clipping.
 */
export const LAPTOP_DIMS = {
  width: 3.4,
  depth: 2.34,
  baseThickness: 0.115,
  lidThickness: 0.068,
  cornerRadius: 0.12,
  bezelX: 0.09,
  bezelTop: 0.1,
  bezelBottom: 0.16,
  hingeRadius: 0.048,
  get hingeY() {
    return this.baseThickness;
  },
  get hingeZ() {
    return -this.depth / 2 + 0.055;
  },
  get screenWidth() {
    return this.width - this.bezelX * 2;
  },
  get screenHeight() {
    return this.depth - this.bezelTop - this.bezelBottom;
  },
  get screenCenterY() {
    return this.bezelBottom + this.screenHeight / 2;
  },
} as const;

/**
 * Camera keyframes for each stage on desktop vs simplified tablet framing.
 * Screen faces +Z slightly tilted back when open (108° from closed).
 */
export const OPEN_LID_ANGLE = (108 * Math.PI) / 180; // ~1.885 rad from horizontal forward

export interface StagePose {
  camPos: Vec3;
  lookAt: Vec3;
  fov: number;
  laptopRotX: number;
  laptopRotY: number;
  laptopRotZ: number;
  laptopPosY: number;
  /** 0 = closed flat on base, 1 = fully open at OPEN_LID_ANGLE */
  lidOpen: number;
}

/** Closed laptop rests flat at lid.rotation.x = +Math.PI/2 (if lid mesh stands vertically at 0) */
export const LID_CLOSED_ROT_X = Math.PI / 2;
/** Slightly tilted back from vertical (~18°) for natural viewing ergonomics */
export const LID_OPEN_ROT_X = -0.26;

export function getScreenCenterWorld(
  laptopPosY: number,
  laptopRotX: number,
  lidRotX: number,
): Vec3 {
  // Local screen center relative to hinge pivot (0, hingeY, hingeZ):
  // Screen center is at local (0, screenCenterY, lidThickness*0.5) inside lid group
  const dy = LAPTOP_DIMS.screenCenterY;
  const dz = 0.015;
  // Rotate around X by lidRotX
  const hy = dy * Math.cos(lidRotX) - dz * Math.sin(lidRotX);
  const hz = dy * Math.sin(lidRotX) + dz * Math.cos(lidRotX);
  // Add hinge offset in laptop local space
  const ly = LAPTOP_DIMS.hingeY + hy;
  const lz = LAPTOP_DIMS.hingeZ + hz;
  // Rotate around laptop X
  const wy = laptopPosY + ly * Math.cos(laptopRotX) - lz * Math.sin(laptopRotX);
  const wz = ly * Math.sin(laptopRotX) + lz * Math.cos(laptopRotX);
  return { x: 0, y: wy, z: wz };
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

export function easeOutCubic(t: number): number {
  const c = clamp01(t);
  return 1 - Math.pow(1 - c, 3);
}

export function easeInOutCubic(t: number): number {
  const c = clamp01(t);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

export function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function lerpVec3(a: Vec3, b: Vec3, t: number): Vec3 {
  return {
    x: lerp(a.x, b.x, t),
    y: lerp(a.y, b.y, t),
    z: lerp(a.z, b.z, t),
  };
}

export interface ComputedShowcaseState {
  pose: StagePose;
  /** 0 → 1 screen power-on boot illumination */
  bootProgress: number;
  /** 0 → 1 how strongly the DOM project overlay should be visible */
  overlayOpacity: number;
  /** 0 → (projectCount - 1) continuous index inside Stage D */
  projectFloatIndex: number;
  /** Discrete active project index */
  activeProjectIndex: number;
  /** 0 → 1 keyboard backlight intensity */
  keyboardGlow: number;
  /** 0 → 1 overall scene opacity for clean entrance & exit */
  sceneOpacity: number;
  /** Stage label for subtle minimal HUD readout */
  stage: "entrance" | "opening" | "zoom" | "showcase" | "exit";
  /** 0 → 1 normalized progress within the active stage */
  screenFillRatio: number;
}

export function computeShowcaseState(
  progress: number,
  projectCount: number,
  isTablet: boolean,
): ComputedShowcaseState {
  const p = clamp01(progress);

  // Subtle floating lift on entrance → settled hero angle → front-on aligned zoom → exit pull-back
  const tEnter = easeOutCubic(clamp01(p / SHOWCASE_PHASES.entranceEnd));
  const tOpen = easeInOutCubic(
    clamp01((p - SHOWCASE_PHASES.openStart) / (SHOWCASE_PHASES.openEnd - SHOWCASE_PHASES.openStart)),
  );
  const tBoot = smoothstep(SHOWCASE_PHASES.bootStart, SHOWCASE_PHASES.bootEnd, p);
  const tZoom = easeInOutCubic(
    clamp01((p - SHOWCASE_PHASES.zoomStart) / (SHOWCASE_PHASES.zoomEnd - SHOWCASE_PHASES.zoomStart)),
  );
  const tExit = easeInOutCubic(
    clamp01((p - SHOWCASE_PHASES.exitStart) / (SHOWCASE_PHASES.exitEnd - SHOWCASE_PHASES.exitStart)),
  );

  // Laptop body rotations: 3/4 isometric glance closed -> nearly straight-on when zoomed
  const baseScaleZ = isTablet ? 1.48 : 1.0;

  const laptopRotYClosed = lerp(0.52, 0.34, tEnter);
  const laptopRotYOpen = lerp(laptopRotYClosed, 0.0, tZoom);
  const laptopRotY = lerp(laptopRotYOpen, -0.22, tExit);

  const laptopRotXClosed = lerp(0.32, 0.22, tEnter);
  const laptopRotXOpen = lerp(laptopRotXClosed, 0.04, tZoom);
  const laptopRotX = lerp(laptopRotXOpen, 0.16, tExit);

  const laptopRotZ = lerp(lerp(-0.04, 0, tOpen), 0.02, tExit);

  const laptopPosY =
    lerp(-0.52, -0.34, tEnter) + lerp(0, -0.1, tOpen) + lerp(0, 0.06, tZoom) + lerp(0, -0.25, tExit);

  // Lid rotation around exact physical hinge
  const lidRotX = lerp(LID_CLOSED_ROT_X, LID_OPEN_ROT_X, tOpen);

  // Exact world-space screen center when open for deadlock-accurate zoom centering
  const screenWorld = getScreenCenterWorld(laptopPosY, laptopRotX, lidRotX);

  // Camera keyframes
  const camStart: Vec3 = { x: 1.55, y: 2.35, z: 6.1 * baseScaleZ };
  const camOpen: Vec3 = { x: 0.9, y: 1.65, z: 5.55 * baseScaleZ };

  // Compute exact distance where the screen spans ~66–70% of viewport height — clear below navbar & above scroll rail
  const fovZoom = isTablet ? 36 : 33;
  const halfHeightRad = ((fovZoom / 2) * Math.PI) / 180;
  const targetDistance = (LAPTOP_DIMS.screenHeight / 2 / Math.tan(halfHeightRad)) * (isTablet ? 1.82 : 1.56);

  // Align camera along the screen normal vector so the display sits completely square
  // Slight upward vertical framing offset keeps the laptop clear of the floating top navbar
  const screenNormalAngle = laptopRotX + lidRotX;
  const navClearanceY = isTablet ? 0.16 : 0.14;
  const camZoom: Vec3 = {
    x: 0,
    y: screenWorld.y + navClearanceY - Math.sin(screenNormalAngle) * targetDistance,
    z: screenWorld.z + Math.cos(screenNormalAngle) * targetDistance,
  };

  const camExit: Vec3 = {
    x: -0.4,
    y: screenWorld.y + 0.55,
    z: camZoom.z + 2.4 * baseScaleZ,
  };

  const lookClosed: Vec3 = { x: 0, y: laptopPosY + 0.08, z: 0 };
  const lookOpen: Vec3 = { x: 0, y: screenWorld.y * 0.6 + 0.12, z: -0.35 };
  const lookZoom: Vec3 = { x: 0, y: screenWorld.y + navClearanceY, z: screenWorld.z };

  let camPos = lerpVec3(camStart, camOpen, tOpen);
  let lookAt = lerpVec3(lookClosed, lookOpen, tOpen);
  let fov = lerp(40, 38, tOpen);

  if (tZoom > 0) {
    camPos = lerpVec3(camPos, camZoom, tZoom);
    lookAt = lerpVec3(lookAt, lookZoom, tZoom);
    fov = lerp(fov, fovZoom, tZoom);
  }
  if (tExit > 0) {
    camPos = lerpVec3(camPos, camExit, tExit);
    lookAt = lerpVec3(lookAt, { x: 0, y: screenWorld.y - 0.12, z: screenWorld.z - 0.4 }, tExit);
    fov = lerp(fov, 40, tExit);
  }

  // Project showcase progression inside Stage D
  const projRaw = clamp01(
    (p - SHOWCASE_PHASES.projectsStart) / (SHOWCASE_PHASES.projectsEnd - SHOWCASE_PHASES.projectsStart),
  );
  const projectFloatIndex = projRaw * Math.max(0, projectCount - 1);
  const activeProjectIndex = Math.round(projectFloatIndex);

  // Overlay fades in once zoom is nearly complete, stays crisp through Stage D, fades out on exit
  const overlayIn = smoothstep(SHOWCASE_PHASES.zoomEnd - 0.05, SHOWCASE_PHASES.zoomEnd + 0.02, p);
  const overlayOut = 1 - smoothstep(SHOWCASE_PHASES.exitStart - 0.02, SHOWCASE_PHASES.exitStart + 0.05, p);
  const overlayOpacity = overlayIn * overlayOut;

  // Keyboard glows gently as the laptop wakes up
  const keyboardGlow = smoothstep(0.16, 0.36, p) * (1 - tZoom * 0.55);

  // Scene fade at extreme exit so handoff into the next section is seamless
  const sceneOpacity = 1 - smoothstep(0.93, 1.0, p);

  let stage: ComputedShowcaseState["stage"] = "entrance";
  if (p >= SHOWCASE_PHASES.exitStart) stage = "exit";
  else if (p >= SHOWCASE_PHASES.zoomEnd - 0.02) stage = "showcase";
  else if (p >= SHOWCASE_PHASES.zoomStart) stage = "zoom";
  else if (p >= SHOWCASE_PHASES.openStart) stage = "opening";

  return {
    pose: {
      camPos,
      lookAt,
      fov,
      laptopRotX,
      laptopRotY,
      laptopRotZ,
      laptopPosY,
      lidOpen: tOpen,
    },
    bootProgress: tBoot,
    overlayOpacity,
    projectFloatIndex,
    activeProjectIndex,
    keyboardGlow,
    sceneOpacity,
    stage,
    screenFillRatio: tZoom * (1 - tExit * 0.5),
  };
}
