"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ProjectItem } from "@/data/projects";
import { buildCelestialLaptop } from "./build-laptop";
import { loadMacbookRig, type LoadedLaptopRig } from "./load-macbook";
import { createScreenRenderer } from "./screen-renderer";
import { computeShowcaseState, LAPTOP_DIMS, LID_CLOSED_ROT_X, LID_OPEN_ROT_X, SHOWCASE_PHASES } from "./scene-config";
import { LaptopScreenOverlay } from "./laptop-screen-overlay";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface LaptopStage3DProps {
  projects: ProjectItem[];
  isTablet: boolean;
  onWebGLFail: () => void;
}

const STAGE_CAPTIONS: Record<
  "entrance" | "opening" | "zoom" | "showcase" | "exit",
  { index: string; label: string }
> = {
  entrance: { index: "01", label: "Interactive Showcase" },
  opening: { index: "02", label: "Powering Display" },
  zoom: { index: "03", label: "Entering Workspace" },
  showcase: { index: "04", label: "Featured Explorations" },
  exit: { index: "05", label: "Continue Exploring" },
};

/**
 * Soft radial contact shadow fading smoothly to transparent well before the
 * geometry boundary so a plane edge can NEVER appear behind the laptop.
 */
function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const c = size / 2;
    const grad = ctx.createRadialGradient(c, c, 12, c, c, size * 0.38);
    grad.addColorStop(0, "rgba(8, 2, 14, 0.62)");
    grad.addColorStop(0.45, "rgba(18, 7, 28, 0.28)");
    grad.addColorStop(0.78, "rgba(18, 7, 28, 0.06)");
    grad.addColorStop(1, "rgba(18, 7, 28, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  return new THREE.CanvasTexture(canvas);
}

/** Wraps procedural Option B fallback in the unified LoadedLaptopRig interface. */
function wrapProceduralLaptop(screenTexture: THREE.Texture): LoadedLaptopRig {
  screenTexture.flipY = true;
  screenTexture.needsUpdate = true;
  const built = buildCelestialLaptop(screenTexture);
  const { screenWidth: SW, screenHeight: SH } = LAPTOP_DIMS;
  const hw = SW / 2;
  const hh = SH / 2;
  const localCorners = {
    tl: new THREE.Vector3(-hw, hh, 0),
    tr: new THREE.Vector3(hw, hh, 0),
    bl: new THREE.Vector3(-hw, -hh, 0),
    br: new THREE.Vector3(hw, -hh, 0),
  };
  const tmpTl = new THREE.Vector3();
  const tmpTr = new THREE.Vector3();
  const tmpBl = new THREE.Vector3();
  const tmpBr = new THREE.Vector3();
  const tmpCenter = new THREE.Vector3();
  const tmpNorm = new THREE.Vector3();
  const tmpQuat = new THREE.Quaternion();

  const updateCorners = () => {
    built.root.updateMatrixWorld(true);
    tmpTl.copy(localCorners.tl).applyMatrix4(built.screenMesh.matrixWorld);
    tmpTr.copy(localCorners.tr).applyMatrix4(built.screenMesh.matrixWorld);
    tmpBl.copy(localCorners.bl).applyMatrix4(built.screenMesh.matrixWorld);
    tmpBr.copy(localCorners.br).applyMatrix4(built.screenMesh.matrixWorld);
  };

  return {
    kind: "procedural",
    root: built.root,
    screenWorldCenter: () => {
      updateCorners();
      return tmpCenter.set(0, 0, 0).add(tmpTl).add(tmpTr).add(tmpBl).add(tmpBr).multiplyScalar(0.25);
    },
    screenWorldNormal: () => {
      built.root.updateMatrixWorld(true);
      built.screenMesh.getWorldQuaternion(tmpQuat);
      return tmpNorm.set(0, 0, 1).applyQuaternion(tmpQuat).normalize();
    },
    screenWorldSize: () => ({ width: SW, height: SH }),
    projectScreenToViewport: (camera, vw, vh) => {
      if (vw <= 0 || vh <= 0) return null;
      updateCorners();
      const proj = (pt: THREE.Vector3) => {
        const p = pt.clone().project(camera);
        return { x: (p.x * 0.5 + 0.5) * vw, y: (-p.y * 0.5 + 0.5) * vh };
      };
      const pTl = proj(tmpTl);
      const pTr = proj(tmpTr);
      const pBl = proj(tmpBl);
      const pBr = proj(tmpBr);
      const left = Math.max(pTl.x, pBl.x);
      const right = Math.min(pTr.x, pBr.x);
      const top = Math.max(pTl.y, pTr.y);
      const bottom = Math.min(pBl.y, pBr.y);
      if (right - left < 80 || bottom - top < 60) return null;
      return { left, top, width: right - left, height: bottom - top };
    },
    setOpenAndPower: (openRatio, bootBrightness) => {
      built.lidPivot.rotation.x = THREE.MathUtils.lerp(LID_CLOSED_ROT_X, LID_OPEN_ROT_X, openRatio);
      built.setPowerState(bootBrightness, bootBrightness * 0.35);
    },
    setGlassGlareFade: (screenFillRatio) => {
      const mat = built.screenGlassMesh.material as THREE.MeshPhysicalMaterial;
      mat.opacity = 0.02 * (1 - screenFillRatio * 0.96);
    },
    chassisBottomY: -0.02,
    dispose: () => built.dispose(),
  };
}

export function LaptopStage3D({ projects, isTablet, onWebGLFail }: LaptopStage3DProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const overlayBoxRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const onWebGLFailRef = useRef(onWebGLFail);
  useEffect(() => {
    onWebGLFailRef.current = onWebGLFail;
  }, [onWebGLFail]);

  // React state kept minimal — updated only on discrete changes, never per frame
  const [overlayOpacity, setOverlayOpacity] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [stage, setStage] = useState<"entrance" | "opening" | "zoom" | "showcase" | "exit">("entrance");
  const [progressValue, setProgressValue] = useState(0);
  const [isReady, setIsReady] = useState(false);

  const handleSelectProject = useCallback(
    (targetIdx: number) => {
      const st = triggerRef.current;
      if (!st || projects.length <= 1) return;
      const frac = targetIdx / (projects.length - 1);
      const targetProgress =
        SHOWCASE_PHASES.projectsStart + frac * (SHOWCASE_PHASES.projectsEnd - SHOWCASE_PHASES.projectsStart);
      const targetScrollY = st.start + (st.end - st.start) * targetProgress;
      window.scrollTo({ top: targetScrollY, behavior: "smooth" });
    },
    [projects.length],
  );

  useEffect(() => {
    const trackEl = trackRef.current;
    const hostEl = canvasHostRef.current;
    if (!trackEl || !hostEl) return;

    let disposed = false;
    let renderer: THREE.WebGLRenderer | null = null;
    let pmrem: THREE.PMREMGenerator | null = null;
    let envRT: THREE.WebGLRenderTarget | null = null;
    let activeRig: LoadedLaptopRig | null = null;
    let rafId = 0;
    let readyRafId = 0;
    let isInViewport = true;
    let needsRender = true;
    let currentProgress = 0;
    let targetProgress = 0;
    let pointerX = 0;
    let pointerY = 0;
    let smoothPtrX = 0;
    let smoothPtrY = 0;
    let viewportW = hostEl.clientWidth || 1440;
    let viewportH = hostEl.clientHeight || 900;
    let lastOverlayRounded = -1;
    let lastActiveIdx = -1;
    let lastStage = "";
    let lastProgRounded = -1;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      onWebGLFailRef.current();
      return;
    }

    const dprCap = isTablet ? 1.5 : 2;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.02;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.setAttribute("aria-hidden", "true");
    hostEl.innerHTML = "";
    hostEl.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      if (!disposed) onWebGLFailRef.current();
    };
    renderer.domElement.addEventListener("webglcontextlost", handleContextLost, false);

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 40);

    // Built-in PMREM RoomEnvironment for smooth subtle Space Black reflections (zero CDN fetches)
    pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    envRT = pmrem.fromScene(roomEnv, 0.06);
    scene.environment = envRT.texture;
    roomEnv.dispose();

    // Soft studio-dark lighting — eliminates blown-out white bar across the top bezel
    const ambient = new THREE.AmbientLight("#7F639F", 0.34);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight("#f2eaf8", 0.92);
    keyLight.position.set(4.5, 4.0, 5.2);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 16;
    keyLight.shadow.radius = 4;
    scene.add(keyLight);

    const rimPink = new THREE.DirectionalLight("#E0AED0", 0.88);
    rimPink.position.set(-4.6, 2.2, -3.6);
    scene.add(rimPink);

    const fillIndigo = new THREE.DirectionalLight("#3C4A8F", 0.82);
    fillIndigo.position.set(-3.2, 0.9, 4.2);
    scene.add(fillIndigo);

    // Display screen offscreen CanvasTexture renderer
    const screenRenderer = createScreenRenderer(projects);
    screenRenderer.setMaxAnisotropy(renderer.capabilities.getMaxAnisotropy());

    // Soft grounded contact shadow underneath chassis (hidden completely during Stage D zoom)
    const shadowTex = createContactShadowTexture();
    const shadowGeo = new THREE.PlaneGeometry(6.8, 4.8);
    shadowGeo.rotateX(-Math.PI / 2);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.65,
    });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.position.set(0, -0.78, 0);
    scene.add(shadowPlane);

    // Load preferred Option A local rigged MacBook Pro GLB; seamlessly fall back to refined Option B
    const initLaptop = async () => {
      try {
        const glbRig = await loadMacbookRig(screenRenderer.texture);
        if (disposed) {
          glbRig.dispose();
          return;
        }
        activeRig = glbRig;
        scene.add(glbRig.root);
      } catch {
        if (disposed) return;
        const procRig = wrapProceduralLaptop(screenRenderer.texture);
        activeRig = procRig;
        scene.add(procRig.root);
      }
      needsRender = true;
      applyState(currentProgress);
      renderer?.render(scene, camera);
      readyRafId = window.requestAnimationFrame(() => {
        if (!disposed) setIsReady(true);
      });
    };

    // Resize handling
    const handleResize = () => {
      if (!renderer || !hostEl || disposed) return;
      const rect = hostEl.getBoundingClientRect();
      viewportW = Math.max(1, Math.round(rect.width));
      viewportH = Math.max(1, Math.round(rect.height));
      camera.aspect = viewportW / viewportH;
      camera.updateProjectionMatrix();
      renderer.setSize(viewportW, viewportH, false);
      needsRender = true;
    };
    handleResize();

    const resizeObs = new ResizeObserver(handleResize);
    resizeObs.observe(hostEl);

    // Pointer parallax (subtle, desktop only, fades out during Stage D zoom)
    const handlePointerMove = (e: PointerEvent) => {
      if (isTablet) return;
      const rect = hostEl.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
      needsRender = true;
    };
    const handlePointerLeave = () => {
      pointerX = 0;
      pointerY = 0;
      needsRender = true;
    };
    if (!isTablet) {
      hostEl.addEventListener("pointermove", handlePointerMove, { passive: true });
      hostEl.addEventListener("pointerleave", handlePointerLeave, { passive: true });
    }

    // Pause rendering whenever section leaves viewport
    const intersectionObs = new IntersectionObserver(
      (entries) => {
        isInViewport = entries.some((entry) => entry.isIntersecting);
        if (isInViewport) needsRender = true;
      },
      { rootMargin: "120px 0px" },
    );
    intersectionObs.observe(trackEl);

    const tmpWorldCenter = new THREE.Vector3();
    const tmpWorldNormal = new THREE.Vector3();
    const tmpCamTarget = new THREE.Vector3();
    const tmpLookTarget = new THREE.Vector3();

    // Apply scroll + pointer pose to Three.js rig + projected DOM overlay box
    const applyState = (p: number) => {
      const aspect = viewportW / Math.max(1, viewportH);
      const state = computeShowcaseState(p, projects.length, isTablet, aspect);
      const { pose } = state;

      // Update screen display CanvasTexture first
      screenRenderer.render(state.bootProgress, state.projectFloatIndex, state.overlayOpacity);

      if (activeRig) {
        const parallaxStrength = (1 - state.screenFillRatio) * 0.055;
        // Compensate for GLB open-lid bounding-box center so closed laptop rests dead-center in Stage A
        const closedLift = activeRig.kind === "glb" ? (1 - pose.lidOpen) * 0.92 : 0;
        activeRig.root.position.set(0, pose.laptopPosY + closedLift, 0);
        activeRig.root.rotation.set(
          pose.laptopRotX + smoothPtrY * parallaxStrength * 0.65,
          pose.laptopRotY + smoothPtrX * parallaxStrength,
          pose.laptopRotZ,
        );
        activeRig.setOpenAndPower(pose.lidOpen, state.bootProgress);
        activeRig.setGlassGlareFade?.(state.screenFillRatio);

        // Compute exact camera zoom straight onto the live 3D display plane
        // so the inner OLED display fills ~78–84% of viewport width on 1440×900 / 1920×1080
        // and clears the floating pill navbar by >= 24px at 1280×720+
        const tZoom = state.screenFillRatio;
        const baseCam = new THREE.Vector3(pose.camPos.x, pose.camPos.y, pose.camPos.z);
        const baseLook = new THREE.Vector3(pose.lookAt.x, pose.lookAt.y, pose.lookAt.z);

        if (tZoom > 0.01) {
          tmpWorldCenter.copy(activeRig.screenWorldCenter());
          tmpWorldNormal.copy(activeRig.screenWorldNormal());
          const sSize = activeRig.screenWorldSize();

          const zoomFov = isTablet ? 35 : 32;
          const vRad = (zoomFov * Math.PI) / 180;
          const hTan = Math.tan(vRad / 2);
          const wTan = hTan * Math.max(0.6, aspect);

          const fillW = isTablet ? 0.88 : 0.80;
          const fillH = isTablet ? 0.64 : 0.72;
          const dW = sSize.width / (2 * wTan * fillW);
          const dH = sSize.height / (2 * hTan * fillH);
          const dTarget = Math.max(dW, dH);

          // Offset look target slightly upward in world space so screen shifts downward
          // giving clean clearance beneath the floating top pill navbar
          const navOffsetPx = isTablet ? 44 : Math.max(38, viewportH * 0.055);
          const worldPerPx = (2 * dTarget * hTan) / Math.max(1, viewportH);
          const navShiftWorldY = navOffsetPx * worldPerPx;

          tmpLookTarget.copy(tmpWorldCenter);
          tmpLookTarget.y += navShiftWorldY;

          tmpCamTarget.copy(tmpLookTarget).addScaledVector(tmpWorldNormal, dTarget);

          // Only blend in exit pullback smoothly during Stage E
          if (state.stage === "exit") {
            const exitT = Math.max(
              0,
              Math.min(1, (p - SHOWCASE_PHASES.exitStart) / (SHOWCASE_PHASES.exitEnd - SHOWCASE_PHASES.exitStart)),
            );
            const easedExit = exitT * exitT * (3 - 2 * exitT);
            camera.position.lerpVectors(tmpCamTarget, baseCam, easedExit * 0.9);
            camera.lookAt(tmpLookTarget.clone().lerp(baseLook, easedExit * 0.8));
          } else {
            const blend = Math.min(1, tZoom * 1.15);
            camera.position.lerpVectors(baseCam, tmpCamTarget, blend);
            camera.lookAt(baseLook.clone().lerp(tmpLookTarget, blend));
          }
          camera.fov = THREE.MathUtils.lerp(pose.fov, zoomFov, Math.min(1, tZoom));
        } else {
          camera.fov = pose.fov;
          camera.position.copy(baseCam);
          camera.lookAt(baseLook);
        }
        camera.updateProjectionMatrix();

        // Hide grounded shadow completely as camera enters display so no shadow edge appears behind Stage D
        shadowPlane.position.y = pose.laptopPosY + activeRig.chassisBottomY - 0.08;
        const shadowFade = Math.max(0, 1 - state.screenFillRatio * 1.65);
        shadowMat.opacity = 0.62 * shadowFade * state.sceneOpacity;
        shadowPlane.visible = shadowMat.opacity > 0.005;

        // Lock DOM overlay strictly onto the inner active OLED screen rectangle
        const boxEl = overlayBoxRef.current;
        if (boxEl && state.overlayOpacity > 0.01) {
          const rect = activeRig.projectScreenToViewport(camera, viewportW, viewportH);
          if (rect) {
            boxEl.style.left = `${rect.left.toFixed(1)}px`;
            boxEl.style.top = `${rect.top.toFixed(1)}px`;
            boxEl.style.width = `${rect.width.toFixed(1)}px`;
            boxEl.style.height = `${rect.height.toFixed(1)}px`;
            boxEl.style.transform = "none";
          }
        }
      }

      if (renderer) {
        renderer.domElement.style.opacity = String(state.sceneOpacity);
      }

      // Push only discrete / meaningfully changed values to React
      const ovRounded = Math.round(state.overlayOpacity * 100) / 100;
      if (Math.abs(ovRounded - lastOverlayRounded) >= 0.01) {
        lastOverlayRounded = ovRounded;
        setOverlayOpacity(ovRounded);
      }
      if (state.activeProjectIndex !== lastActiveIdx) {
        lastActiveIdx = state.activeProjectIndex;
        setActiveIndex(state.activeProjectIndex);
      }
      if (state.stage !== lastStage) {
        lastStage = state.stage;
        setStage(state.stage);
      }
      const progRounded = Math.round(p * 100);
      if (progRounded !== lastProgRounded) {
        lastProgRounded = progRounded;
        setProgressValue(p);
      }
    };

    // GSAP ScrollTrigger drives `targetProgress` cleanly & reversibly
    const gsapCtx = gsap.context(() => {
      triggerRef.current = ScrollTrigger.create({
        trigger: trackEl,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.25,
        onUpdate: (self) => {
          targetProgress = self.progress;
          needsRender = true;
        },
        onRefresh: (self) => {
          targetProgress = self.progress;
          currentProgress = self.progress;
          needsRender = true;
        },
      });
    }, trackEl);

    void initLaptop();

    // Render loop — dirty-checked & paused when out of viewport
    const tick = () => {
      if (disposed) return;
      rafId = window.requestAnimationFrame(tick);

      if (!isInViewport || !renderer) return;

      const dp = targetProgress - currentProgress;
      const dpx = pointerX - smoothPtrX;
      const dpy = pointerY - smoothPtrY;

      if (Math.abs(dp) > 0.0004 || Math.abs(dpx) > 0.001 || Math.abs(dpy) > 0.001 || needsRender) {
        currentProgress += dp * (Math.abs(dp) > 0.08 ? 0.5 : 0.36);
        if (Math.abs(dp) <= 0.0008) currentProgress = targetProgress;
        smoothPtrX += dpx * 0.08;
        smoothPtrY += dpy * 0.08;
        needsRender = false;
        applyState(currentProgress);
        renderer.render(scene, camera);
      }
    };
    rafId = window.requestAnimationFrame(tick);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(readyRafId);
      window.cancelAnimationFrame(rafId);
      gsapCtx.revert();
      triggerRef.current = null;
      resizeObs.disconnect();
      intersectionObs.disconnect();
      if (!isTablet) {
        hostEl.removeEventListener("pointermove", handlePointerMove);
        hostEl.removeEventListener("pointerleave", handlePointerLeave);
      }
      renderer?.domElement.removeEventListener("webglcontextlost", handleContextLost);
      activeRig?.dispose();
      screenRenderer.dispose();
      shadowGeo.dispose();
      shadowMat.dispose();
      shadowTex.dispose();
      envRT?.dispose();
      pmrem?.dispose();
      renderer?.dispose();
      if (renderer && renderer.domElement.parentNode === hostEl) {
        hostEl.removeChild(renderer.domElement);
      }
    };
  }, [projects, isTablet]);

  const caption = STAGE_CAPTIONS[stage];

  return (
    <div
      ref={trackRef}
      className={isTablet ? "relative h-[340vh] w-full" : "relative h-[420vh] w-full"}
      aria-label="Interactive 3D Laptop Project Showcase"
    >
      {/* Seamless sticky full-viewport stage — zero borders, zero background seams */}
      <div
        ref={stickyRef}
        className="sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden bg-transparent"
      >
        {/* Ultra-smooth multi-stop studio atmosphere glow (prevents 8-bit horizontal banding) */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 72% 62% at 50% 50%, rgba(127, 99, 159, 0.16) 0%, rgba(92, 68, 126, 0.10) 24%, rgba(60, 74, 143, 0.05) 48%, rgba(37, 20, 46, 0.015) 72%, rgba(37, 20, 46, 0) 92%)",
          }}
          aria-hidden="true"
        />

        {/* Minimal Top Stage Readout — hides cleanly during Stage D zoomed display */}
        <div
          className="pointer-events-none absolute top-[88px] left-1/2 z-30 flex -translate-x-1/2 items-center gap-3 rounded-full border border-[#7F639F]/30 bg-[#25142E]/80 px-4 py-1.5 backdrop-blur-md transition-opacity duration-300"
          style={{ opacity: isReady && stage !== "exit" && stage !== "showcase" ? 1 : 0 }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#E0AED0] shadow-[0_0_8px_#E0AED0]" />
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E0AED0]">
            {caption.index} / {caption.label}
          </span>
        </div>

        {/* Single Persistent WebGL Canvas Host */}
        <div ref={canvasHostRef} className="relative z-10 h-full w-full" />

        {/* Accessible DOM Overlay projected strictly onto the inner OLED display plane */}
        <LaptopScreenOverlay
          projects={projects}
          activeIndex={activeIndex}
          opacity={overlayOpacity}
          onSelectProject={handleSelectProject}
          screenBoxRef={overlayBoxRef}
        />

        {/* Scroll Hint HUD positioned cleanly in bottom-right corner off the laptop hardware */}
        <div
          className="pointer-events-none absolute right-5 bottom-5 z-30 flex flex-col items-end gap-1.5 transition-opacity duration-300 sm:right-7 sm:bottom-6"
          style={{ opacity: isReady && stage !== "exit" ? 0.88 : 0 }}
          aria-hidden="true"
        >
          <div className="h-[2px] w-28 overflow-hidden rounded-full bg-[#7F639F]/25">
            <div
              className="h-full origin-left bg-gradient-to-r from-[#7F639F] via-[#E0AED0] to-white"
              style={{ transform: `scaleX(${Math.max(0.02, progressValue)})` }}
            />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/55">
            {stage === "showcase"
              ? `Next (${activeIndex + 1}/${projects.length}) · Scroll`
              : "Scroll to explore"}
          </span>
        </div>
      </div>
    </div>
  );
}
