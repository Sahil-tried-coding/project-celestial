"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ProjectItem } from "@/data/projects";
import { buildCelestialLaptop } from "./build-laptop";
import { createScreenRenderer } from "./screen-renderer";
import { computeShowcaseState, SHOWCASE_PHASES } from "./scene-config";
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

/** Procedural soft radial shadow plane underneath the laptop chassis. */
function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 8, 128, 128, 118);
    grad.addColorStop(0, "rgba(10, 3, 16, 0.72)");
    grad.addColorStop(0.48, "rgba(25, 10, 38, 0.36)");
    grad.addColorStop(1, "rgba(25, 10, 38, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  return new THREE.CanvasTexture(canvas);
}

export function LaptopStage3D({ projects, isTablet, onWebGLFail }: LaptopStage3DProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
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
    let rafId = 0;
    let isInViewport = true;
    let needsRender = true;
    let currentProgress = 0;
    let targetProgress = 0;
    let pointerX = 0;
    let pointerY = 0;
    let smoothPtrX = 0;
    let smoothPtrY = 0;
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
    renderer.toneMappingExposure = 1.12;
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

    // Built-in PMREM RoomEnvironment for crisp metallic reflections (zero network requests)
    pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    envRT = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();

    // Controlled Celestial studio lighting (Deep Plum, Muted Violet, Soft Pink, Indigo Blue)
    const ambient = new THREE.AmbientLight("#7F639F", 0.48);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight("#FFFFFF", 1.32);
    keyLight.position.set(3.8, 5.2, 4.4);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 16;
    keyLight.shadow.radius = 4;
    scene.add(keyLight);

    const rimPink = new THREE.DirectionalLight("#E0AED0", 1.45);
    rimPink.position.set(-4.2, 2.8, -3.4);
    scene.add(rimPink);

    const fillIndigo = new THREE.DirectionalLight("#3C4A8F", 1.25);
    fillIndigo.position.set(-2.6, 1.4, 3.8);
    scene.add(fillIndigo);

    const underBounce = new THREE.PointLight("#7F639F", 1.2, 10, 1.8);
    underBounce.position.set(0, -1.6, 1.8);
    scene.add(underBounce);

    // Display screen offscreen CanvasTexture renderer
    const screenRenderer = createScreenRenderer(projects);
    screenRenderer.setMaxAnisotropy(renderer.capabilities.getMaxAnisotropy());

    // Procedural aluminum 3D laptop with exact hinge pivot
    const laptop = buildCelestialLaptop(screenRenderer.texture);
    scene.add(laptop.root);

    // Soft grounded shadow plane underneath chassis
    const shadowTex = createContactShadowTexture();
    const shadowGeo = new THREE.PlaneGeometry(5.6, 4.0);
    shadowGeo.rotateX(-Math.PI / 2);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.72,
    });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.position.set(0, -0.62, 0.05);
    scene.add(shadowPlane);

    // Resize handling
    const handleResize = () => {
      if (!renderer || !hostEl || disposed) return;
      const rect = hostEl.getBoundingClientRect();
      const w = Math.max(1, Math.round(rect.width));
      const h = Math.max(1, Math.round(rect.height));
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      needsRender = true;
    };
    handleResize();

    const resizeObs = new ResizeObserver(handleResize);
    resizeObs.observe(hostEl);

    // Pointer parallax (subtle, desktop only, zero interference during Stage D)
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

    // Pause rendering whenever the section leaves the viewport
    const intersectionObs = new IntersectionObserver(
      (entries) => {
        isInViewport = entries.some((entry) => entry.isIntersecting);
        if (isInViewport) {
          needsRender = true;
        }
      },
      { rootMargin: "120px 0px" },
    );
    intersectionObs.observe(trackEl);

    // Apply scroll + pointer pose to Three.js objects
    const applyState = (p: number) => {
      const state = computeShowcaseState(p, projects.length, isTablet);
      const { pose } = state;

      // Subtle parallax fades out cleanly as camera zooms square into the display
      const parallaxStrength = (1 - state.screenFillRatio) * 0.06;

      laptop.root.position.set(0, pose.laptopPosY, 0);
      laptop.root.rotation.set(
        pose.laptopRotX + smoothPtrY * parallaxStrength * 0.65,
        pose.laptopRotY + smoothPtrX * parallaxStrength,
        pose.laptopRotZ,
      );
      laptop.lidPivot.rotation.x = THREE.MathUtils.lerp(
        Math.PI / 2,
        -0.26,
        pose.lidOpen,
      );
      laptop.setPowerState(state.bootProgress, state.keyboardGlow);

      // Fade specular glass sheen out completely during close-up showcase so OLED copy stays glare-free
      const glassMat = laptop.screenGlassMesh.material as THREE.MeshPhysicalMaterial;
      glassMat.opacity = 0.025 * (1 - state.screenFillRatio * 0.92);

      // Keep shadow plane tracking under chassis & fading cleanly on zoom/exit
      shadowPlane.position.y = pose.laptopPosY - 0.22;
      shadowMat.opacity = 0.68 * (1 - state.screenFillRatio * 0.85) * state.sceneOpacity;

      // Camera framing
      camera.fov = pose.fov;
      camera.position.set(pose.camPos.x, pose.camPos.y, pose.camPos.z);
      camera.lookAt(pose.lookAt.x, pose.lookAt.y, pose.lookAt.z);
      camera.updateProjectionMatrix();

      // Update screen display CanvasTexture
      screenRenderer.render(state.bootProgress, state.projectFloatIndex, state.overlayOpacity);

      // Fade entire WebGL canvas smoothly on Stage E exit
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

    // Initial synchronous draw so frame 0 is immediately populated
    applyState(0);
    renderer.render(scene, camera);

    // Flip readiness inside the next animation frame after frame 0 commits
    const readyRafId = window.requestAnimationFrame(() => {
      if (!disposed) setIsReady(true);
    });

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
      laptop.dispose();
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
      {/* Sticky full-viewport stage — stays pinned cleanly without DOM reparenting */}
      <div
        ref={stickyRef}
        className="sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden"
      >
        {/* Subtle purple studio atmosphere radial glow */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 68% 58% at 50% 52%, rgba(127, 99, 159, 0.22) 0%, rgba(60, 74, 143, 0.1) 42%, rgba(37, 20, 46, 0) 74%)",
          }}
          aria-hidden="true"
        />

        {/* Minimal Top Stage Readout — hides cleanly during Stage D zoomed display so bezel stays crisp */}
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

        {/* Accessible DOM Overlay synced inside zoomed laptop screen (Stage D) */}
        <LaptopScreenOverlay
          projects={projects}
          activeIndex={activeIndex}
          opacity={overlayOpacity}
          onSelectProject={handleSelectProject}
        />

        {/* Subtle Bottom Scroll Progress Rail */}
        <div
          className="pointer-events-none absolute bottom-4 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center gap-1.5 rounded-full border border-[#7F639F]/20 bg-[#25142E]/70 px-4 py-1.5 backdrop-blur-md transition-opacity duration-300"
          style={{ opacity: isReady && stage !== "exit" ? 0.92 : 0 }}
          aria-hidden="true"
        >
          <div className="h-[2px] w-36 overflow-hidden rounded-full bg-[#7F639F]/25">
            <div
              className="h-full origin-left bg-gradient-to-r from-[#7F639F] via-[#E0AED0] to-white"
              style={{ transform: `scaleX(${Math.max(0.02, progressValue)})` }}
            />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
            {stage === "showcase"
              ? `Scroll for next exploration (${activeIndex + 1}/${projects.length})`
              : "Scroll to explore"}
          </span>
        </div>
      </div>
    </div>
  );
}
