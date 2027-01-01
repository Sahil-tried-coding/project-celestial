"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type WarpFieldProps = {
  color?: string; // base color
  count?: number; // particles (default 190)
  speed?: number; // 1 = default
  respectReducedMotion?: boolean; // true = freeze when OS has animations off (default false)
  className?: string;
  "aria-hidden"?: boolean | "true" | "false";
};

type Star = { ca: number; sa: number; d: number; z: number; v: number; t: number };

function hexToRgb(hex: string) {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

export default function WarpField({
  color = "#7801f0",
  count = 190,
  speed = 1,
  respectReducedMotion = false,
  className = "",
  "aria-hidden": ariaHidden = true,
}: WarpFieldProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!wrap || !canvas || !ctx) return;

    const { r: R, g: G, b: B } = hexToRgb(color);
    const CR = Math.min(255, R + 100);
    const CG = Math.min(255, G + 40);
    const CB = 255;

    const motionMedia = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduce = respectReducedMotion && motionMedia.matches;
    // Mobile (<640px): cap DPR at 1.5 and run fewer streaks for GPU/battery.
    const isMobile = window.innerWidth < 640;
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
    const effectiveCount = isMobile ? Math.round(count * 0.55) : count;

    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    let last = performance.now();

    const spawn = (s: Star, initial: boolean) => {
      const a = Math.random() * Math.PI * 2;
      s.ca = Math.cos(a);
      s.sa = Math.sin(a);
      s.d = 0.1 + Math.pow(Math.random(), 1.7) * 1.35;
      s.z = initial ? 0.06 + Math.random() * 0.94 : 1;
      s.v = 0.55 + Math.random() * 0.9;
      s.t = 0.5 + Math.random() * 0.8;
    };

    const stars: Star[] = Array.from({ length: effectiveCount }, () => {
      const s = {} as Star;
      spawn(s, true);
      return s;
    });

    const proj = (s: Star, z: number) => {
      const f = Math.min(w, h) * 0.3;
      const rad = (s.d / z) * f;
      return { x: w / 2 + s.ca * rad * (w / h) * 0.62, y: h / 2 + s.sa * rad };
    };

    const renderFrame = (dt: number) => {
      if (w <= 0 || h <= 0) return;

      ctx.clearRect(0, 0, w, h);

      for (const s of stars) {
        if (!reduce) s.z -= dt * 0.16 * speed * s.v;
        const head = proj(s, s.z);
        const tail = proj(s, Math.min(s.z + 0.03 * speed * s.v, 1.6));
        const off = head.x < -60 || head.x > w + 60 || head.y < -60 || head.y > h + 60;
        if (
          s.z <= 0.05 ||
          off ||
          !Number.isFinite(head.x) ||
          !Number.isFinite(head.y) ||
          !Number.isFinite(tail.x) ||
          !Number.isFinite(tail.y)
        ) {
          spawn(s, false);
          continue;
        }

        const depth = Math.max(0, Math.min(1, 1 - s.z));
        const alpha = Math.min(1, Math.pow(depth, 1.25) * 1.5 + 0.12);
        const dx = head.x - tail.x;
        const dy = head.y - tail.y;
        const len = Math.hypot(dx, dy);

        if (len < 2.6) {
          ctx.fillStyle = `rgba(${CR},${CG},${CB},${alpha * 0.8})`;
          ctx.fillRect(head.x, head.y, 1, 1);
          continue;
        }

        const nx = -dy / len;
        const ny = dx / len;
        const half = (0.28 + depth * 1.15) * s.t;
        const mx = (head.x + tail.x) / 2;
        const my = (head.y + tail.y) / 2;

        const g = ctx.createLinearGradient(tail.x, tail.y, head.x, head.y);
        g.addColorStop(0, `rgba(${R},${G},${B},0)`);
        g.addColorStop(0.18, `rgba(${R},${G},${B},${alpha * 0.8})`);
        g.addColorStop(0.62, `rgba(${CR},${CG},${CB},${alpha})`);
        g.addColorStop(1, `rgba(${R},${G},${B},${alpha * 0.25})`);

        ctx.beginPath();
        ctx.moveTo(tail.x, tail.y);
        ctx.quadraticCurveTo(mx + nx * half * 2, my + ny * half * 2, head.x, head.y);
        ctx.quadraticCurveTo(mx - nx * half * 2, my - ny * half * 2, tail.x, tail.y);
        ctx.closePath();
        ctx.fillStyle = g;
        ctx.fill();
      }
    };

    const frame = (now: number) => {
      raf = 0;
      if (!visible || document.hidden) return;

      const dt = Math.max(0, Math.min((now - last) / 1000, 0.05));
      last = now;

      renderFrame(dt);

      if (!reduce) {
        raf = requestAnimationFrame(frame);
      }
    };

    const wake = () => {
      if (!visible || document.hidden) return;
      if (reduce) {
        renderFrame(0);
        return;
      }
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduce) renderFrame(0);
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else {
        wake();
      }
    };

    const onMotionChange = (event: MediaQueryListEvent) => {
      reduce = respectReducedMotion && event.matches;
      if (reduce) {
        cancelAnimationFrame(raf);
        raf = 0;
        renderFrame(0);
      } else {
        wake();
      }
    };

    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    const io = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      if (visible) {
        wake();
      } else {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    io.observe(wrap);

    document.addEventListener("visibilitychange", onVisibilityChange);
    motionMedia.addEventListener("change", onMotionChange);

    resize();
    wake();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      motionMedia.removeEventListener("change", onMotionChange);
    };
  }, [color, count, speed, respectReducedMotion]);

  return (
    <div
      ref={wrapRef}
      className={cn(
        "relative overflow-hidden rounded-3xl border border-white/[0.07] bg-[#0a0a08]",
        className,
      )}
      aria-hidden={ariaHidden}
    >
      <canvas ref={canvasRef} className="absolute inset-0 block" aria-hidden="true" />
    </div>
  );
}
