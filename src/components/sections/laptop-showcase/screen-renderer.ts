import * as THREE from "three";
import type { ProjectItem } from "@/data/projects";

/**
 * Offscreen high-DPI CanvasTexture renderer for the 3D laptop display.
 *
 * Renders:
 *  - Stage B: Celestial boot illumination (4-point star emblem + luminous arc)
 *  - Stage D: Clean architectural visual canvases for each Celestial project,
 *    incorporating real brand imagery already in `/public/images` (never fake
 *    stock photos or AI-generated imagery) while keeping actual copy in the
 *    accessible DOM overlay during the close-up showcase stage.
 */

const CANVAS_W = 1280;
const CANVAS_H = 800;

export interface ScreenRenderer {
  texture: THREE.CanvasTexture;
  render: (bootProgress: number, projectFloatIndex: number, overlayOpacity: number) => void;
  setMaxAnisotropy: (value: number) => void;
  dispose: () => void;
}

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outerR: number,
  color: string,
  glowBlur = 0,
) {
  ctx.save();
  ctx.translate(cx, cy);
  if (glowBlur > 0) {
    ctx.shadowColor = color;
    ctx.shadowBlur = glowBlur;
  }
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, -outerR);
  ctx.quadraticCurveTo(0, 0, outerR, 0);
  ctx.quadraticCurveTo(0, 0, 0, outerR);
  ctx.quadraticCurveTo(0, 0, -outerR, 0);
  ctx.quadraticCurveTo(0, 0, 0, -outerR);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawSubtleGrid(ctx: CanvasRenderingContext2D, alpha: number) {
  ctx.save();
  ctx.strokeStyle = `rgba(127, 99, 159, ${alpha})`;
  ctx.lineWidth = 1;
  const step = 64;
  for (let x = step; x < CANVAS_W; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, CANVAS_H);
    ctx.stroke();
  }
  for (let y = step; y < CANVAS_H; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(CANVAS_W, y);
    ctx.stroke();
  }
  ctx.restore();
}

function drawProjectBackdrop(
  ctx: CanvasRenderingContext2D,
  project: ProjectItem,
  assets: Map<string, HTMLImageElement>,
  alpha: number,
) {
  if (alpha <= 0.005) return;
  ctx.save();
  ctx.globalAlpha = alpha;

  // Base Celestial Deep Plum canvas
  const bg = ctx.createLinearGradient(0, 0, CANVAS_W, CANVAS_H);
  bg.addColorStop(0, "#1c0e25");
  bg.addColorStop(0.55, "#25142E");
  bg.addColorStop(1, "#14091b");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  // Ambient nebula glows strictly in brand palette
  const glowA = ctx.createRadialGradient(CANVAS_W * 0.78, CANVAS_H * 0.45, 20, CANVAS_W * 0.78, CANVAS_H * 0.45, 520);
  glowA.addColorStop(0, project.accentHex === "#E0AED0" ? "rgba(224,174,208,0.22)" : "rgba(127,99,159,0.26)");
  glowA.addColorStop(0.5, "rgba(60,74,143,0.12)");
  glowA.addColorStop(1, "rgba(37,20,46,0)");
  ctx.fillStyle = glowA;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  const glowB = ctx.createRadialGradient(CANVAS_W * 0.16, CANVAS_H * 0.85, 10, CANVAS_W * 0.16, CANVAS_H * 0.85, 420);
  glowB.addColorStop(0, "rgba(60,74,143,0.24)");
  glowB.addColorStop(1, "rgba(37,20,46,0)");
  ctx.fillStyle = glowB;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  drawSubtleGrid(ctx, 0.1);

  // Composite real brand artwork on the right side (no fabricated stock photos)
  const img = project.brandAsset ? assets.get(project.brandAsset) : undefined;
  if (img && img.complete && img.naturalWidth > 0) {
    ctx.save();
    ctx.globalAlpha = alpha * (project.brandAsset?.includes("magenta-planet") ? 0.62 : 0.48);
    const drawW = 760;
    const drawH = (img.naturalHeight / img.naturalWidth) * drawW;
    ctx.drawImage(img, CANVAS_W - drawW + 170, CANVAS_H / 2 - drawH / 2 + 12, drawW, drawH);
    ctx.restore();
  }

  // Deep-plum left veil for crisp frameless DOM overlay legibility
  const veil = ctx.createLinearGradient(0, 0, CANVAS_W, 0);
  veil.addColorStop(0, "rgba(18, 8, 25, 0.94)");
  veil.addColorStop(0.54, "rgba(18, 8, 25, 0.80)");
  veil.addColorStop(0.76, "rgba(18, 8, 25, 0.34)");
  veil.addColorStop(1, "rgba(18, 8, 25, 0.12)");
  ctx.fillStyle = veil;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  // Clean vector architectural diagram accent on the right third
  drawArchitectureMotif(ctx, project.previewKind);

  // Minimal top window chrome bar (traffic dots + route hint)
  ctx.fillStyle = "rgba(37, 20, 46, 0.72)";
  ctx.fillRect(0, 0, CANVAS_W, 44);
  ctx.strokeStyle = "rgba(127, 99, 159, 0.25)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, 44.5);
  ctx.lineTo(CANVAS_W, 44.5);
  ctx.stroke();

  const dotColors = ["#E0AED0", "#7F639F", "#3C4A8F"];
  dotColors.forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(28 + i * 20, 22, 5, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = "rgba(255, 255, 255, 0.42)";
  ctx.font = "500 13px monospace";
  ctx.textAlign = "center";
  ctx.fillText(project.routeHint, CANVAS_W / 2, 26);

  ctx.restore();
}

function drawArchitectureMotif(ctx: CanvasRenderingContext2D, kind: ProjectItem["previewKind"]) {
  ctx.save();
  const ox = 865;
  const oy = 250;

  if (kind === "distributed") {
    const nodes = [
      { x: ox, y: oy + 60, r: 22 },
      { x: ox + 150, y: oy - 30, r: 18 },
      { x: ox + 170, y: oy + 145, r: 18 },
      { x: ox + 285, y: oy + 55, r: 24 },
      { x: ox + 80, y: oy + 230, r: 14 },
    ];
    ctx.strokeStyle = "rgba(224,174,208,0.45)";
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 6]);
    const edges: Array<[number, number]> = [
      [0, 1], [0, 2], [1, 3], [2, 3], [0, 4], [4, 2],
    ];
    edges.forEach(([a, b]) => {
      ctx.beginPath();
      ctx.moveTo(nodes[a].x, nodes[a].y);
      ctx.lineTo(nodes[b].x, nodes[b].y);
      ctx.stroke();
    });
    ctx.setLineDash([]);
    nodes.forEach((n, i) => {
      ctx.fillStyle = i % 2 === 0 ? "rgba(37,20,46,0.9)" : "rgba(60,74,143,0.45)";
      ctx.strokeStyle = i === 0 || i === 3 ? "#E0AED0" : "#7F639F";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });
  } else if (kind === "ai") {
    // Layered orbital rings symbolizing guided orchestration & retrieval
    for (let i = 0; i < 3; i++) {
      ctx.strokeStyle = i === 0 ? "rgba(224,174,208,0.45)" : "rgba(127,99,159,0.3)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(ox + 135, oy + 110, 175 - i * 44, 92 - i * 22, -0.22 + i * 0.14, 0, Math.PI * 2);
      ctx.stroke();
    }
    drawFourPointStar(ctx, ox + 135, oy + 110, 32, "#E0AED0", 24);
  } else if (kind === "web") {
    // Shared real-time spatial viewport frames
    const cards = [
      { x: ox - 10, y: oy - 10, w: 205, h: 128, s: "#7F639F" },
      { x: ox + 100, y: oy + 92, w: 210, h: 132, s: "#E0AED0" },
    ];
    cards.forEach((c) => {
      ctx.fillStyle = "rgba(37, 20, 46, 0.72)";
      ctx.strokeStyle = c.s;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(c.x, c.y, c.w, c.h, 16);
      ctx.fill();
      ctx.stroke();
      // Subtle UI wireframe lines
      ctx.fillStyle = "rgba(255,255,255,0.22)";
      ctx.fillRect(c.x + 20, c.y + 24, 96, 8);
      ctx.fillStyle = "rgba(224,174,208,0.26)";
      ctx.fillRect(c.x + 20, c.y + 44, 150, 5);
      ctx.fillStyle = "rgba(127,99,159,0.28)";
      ctx.fillRect(c.x + 20, c.y + 68, 70, 36);
      ctx.fillRect(c.x + 102, c.y + 68, 76, 36);
    });
  } else {
    // Design system token grid swatch cards
    const palette = ["#FFFFFF", "#E0AED0", "#7F639F", "#3C4A8F", "#25142E"];
    palette.forEach((col, i) => {
      const colX = ox + (i % 3) * 102;
      const colY = oy + Math.floor(i / 3) * 112;
      ctx.fillStyle = col;
      ctx.strokeStyle = "rgba(255,255,255,0.22)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(colX, colY, 84, 84, 18);
      ctx.fill();
      ctx.stroke();
    });
  }

  ctx.restore();
}

export function createScreenRenderer(projects: ProjectItem[]): ScreenRenderer {
  const canvas = document.createElement("canvas");
  canvas.width = CANVAS_W;
  canvas.height = CANVAS_H;
  const ctx = canvas.getContext("2d");

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;

  // Preload real local workspace brand assets once
  const assets = new Map<string, HTMLImageElement>();
  const uniquePaths = new Set(projects.map((p) => p.brandAsset).filter(Boolean) as string[]);
  uniquePaths.add("/images/logo-dark.png");

  let lastBoot = -1;
  let lastProjFloat = -1;
  let lastOverlay = -1;
  let dirty = true;

  for (const src of uniquePaths) {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      dirty = true;
      if (lastBoot >= 0) render(lastBoot, lastProjFloat, lastOverlay);
    };
    img.src = src;
    assets.set(src, img);
  }

  const render = (bootProgress: number, projectFloatIndex: number, overlayOpacity: number) => {
    if (!ctx) return;
    if (
      !dirty &&
      Math.abs(bootProgress - lastBoot) < 0.004 &&
      Math.abs(projectFloatIndex - lastProjFloat) < 0.004 &&
      Math.abs(overlayOpacity - lastOverlay) < 0.004
    ) {
      return;
    }
    dirty = false;
    lastBoot = bootProgress;
    lastProjFloat = projectFloatIndex;
    lastOverlay = overlayOpacity;

    // 1. Deep dark screen base
    ctx.fillStyle = "#08030c";
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

    // 2. Stage B — Boot Illumination & Celestial Star Mark
    if (bootProgress > 0.01 && projects.length > 0) {
      const bootBlend = Math.min(1, bootProgress / 0.55);
      const radial = ctx.createRadialGradient(
        CANVAS_W / 2,
        CANVAS_H / 2,
        12,
        CANVAS_W / 2,
        CANVAS_H / 2,
        Math.max(120, CANVAS_W * 0.6 * bootBlend),
      );
      radial.addColorStop(0, `rgba(127, 99, 159, ${0.42 * bootBlend})`);
      radial.addColorStop(0.45, `rgba(37, 20, 46, ${0.95 * bootBlend})`);
      radial.addColorStop(1, "#0b0512");
      ctx.fillStyle = radial;
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

      // Blend from boot emblem into project backdrop smoothly
      const projectReveal = Math.max(0, Math.min(1, (bootProgress - 0.35) / 0.65));

      if (projectReveal < 0.99) {
        const starAlpha = (1 - projectReveal) * bootBlend;
        ctx.save();
        ctx.globalAlpha = starAlpha;
        drawFourPointStar(ctx, CANVAS_W / 2, CANVAS_H / 2 - 22, 48 + bootBlend * 14, "#FFFFFF", 36);

        // Brand wordmark image if loaded
        const logo = assets.get("/images/logo-dark.png");
        if (logo && logo.complete && logo.naturalWidth > 0) {
          const lw = 280;
          const lh = (logo.naturalHeight / logo.naturalWidth) * lw;
          ctx.drawImage(logo, CANVAS_W / 2 - lw / 2, CANVAS_H / 2 + 52, lw, lh);
        }

        // Sleek boot progress hairline
        const barW = 220;
        const barX = CANVAS_W / 2 - barW / 2;
        const barY = CANVAS_H / 2 + 124;
        ctx.fillStyle = "rgba(127, 99, 159, 0.25)";
        ctx.fillRect(barX, barY, barW, 2);
        ctx.fillStyle = "#E0AED0";
        ctx.fillRect(barX, barY, barW * bootProgress, 2);
        ctx.restore();
      }

      if (projectReveal > 0.01) {
        const idxA = Math.floor(Math.max(0, Math.min(projects.length - 1, projectFloatIndex)));
        const idxB = Math.min(projects.length - 1, idxA + 1);
        const frac = projectFloatIndex - idxA;

        drawProjectBackdrop(ctx, projects[idxA], assets, projectReveal * (1 - frac * 0.95));
        if (idxB !== idxA && frac > 0.01) {
          drawProjectBackdrop(ctx, projects[idxB], assets, projectReveal * frac);
        }
      }
    }

    texture.needsUpdate = true;
  };

  // Paint initial off state
  render(0, 0, 0);

  return {
    texture,
    render,
    setMaxAnisotropy: (value: number) => {
      texture.anisotropy = Math.min(8, value);
    },
    dispose: () => {
      assets.clear();
      texture.dispose();
    },
  };
}
