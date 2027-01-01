"use client";

import { useEffect, useRef } from "react";

const STAR_COUNT = 110;
const CONNECTOR_COUNT = 8;
const SHOOTING_STAR_COUNT = 3;

function randomBetween(min: number, max: number) {
  return min + Math.random() * (max - min);
}

interface Star {
  x: number;
  y: number;
  radius: number;
  phase: number;
  period: number;
  baseOpacity: number;
  opacityRange: number;
  driftX: number;
  driftY: number;
}

interface ShootingStar {
  startTime: number;
  delay: number;
  duration: number;
  startX: number;
  startY: number;
  direction: number;
  length: number;
  speed: number;
  opacity: number;
}

interface Orb {
  x: number;
  y: number;
  radius: number;
  baseRadius: number;
  phase: number;
  period: number;
}

export function HeroStarfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const dpr = globalThis.devicePixelRatio || 1;
    let width = 0;
    let height = 0;
    let animationFrame = 0;
    let stars: Star[] = [];
    let connectors: { a: number; b: number; phase: number; period: number }[] = [];
    let shootingStars: ShootingStar[] = [];
    let orb: Orb;
    let visible = !document.hidden;
    const mediaQuery = globalThis.matchMedia("(prefers-reduced-motion: reduce)");

    const isReducedMotion = () => mediaQuery.matches;

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(rect.width, 1);
      height = Math.max(rect.height, 1);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      stars = Array.from({ length: STAR_COUNT }, () => ({
        x: randomBetween(width * 0.05, width * 0.95),
        y: randomBetween(height * 0.05, height * 0.95),
        radius: randomBetween(0.8, 1.8),
        phase: randomBetween(0, Math.PI * 2),
        period: randomBetween(3, 5),
        baseOpacity: randomBetween(0.3, 0.6),
        opacityRange: randomBetween(0.12, 0.22),
        driftX: randomBetween(0.8, 1.6),
        driftY: randomBetween(0.8, 1.4),
      }));

      connectors = Array.from({ length: CONNECTOR_COUNT }, () => {
        const a = Math.floor(randomBetween(0, stars.length));
        let b = Math.floor(randomBetween(0, stars.length));
        while (b === a) {
          b = Math.floor(randomBetween(0, stars.length));
        }
        return {
          a,
          b,
          phase: randomBetween(0, Math.PI * 2),
          period: randomBetween(5, 9),
        };
      });

      shootingStars = Array.from({ length: SHOOTING_STAR_COUNT }, () => {
        const delay = randomBetween(0, 8);
        const duration = randomBetween(1.4, 2.2);
        const angle = randomBetween(-Math.PI / 8, Math.PI / 8) - Math.PI / 4;
        const startX = randomBetween(width * 0.55, width * 0.95);
        const startY = randomBetween(height * 0.05, height * 0.35);
        const speed = randomBetween(width * 0.18, width * 0.26) / duration;
        return {
          startTime: performance.now() / 1000,
          delay,
          duration,
          startX,
          startY,
          direction: angle,
          length: randomBetween(120, 180),
          speed,
          opacity: randomBetween(0.55, 0.85),
        };
      });

      orb = {
        x: width * 0.78,
        y: height * 0.45,
        radius: Math.max(80, width * 0.14),
        baseRadius: Math.max(72, width * 0.13),
        phase: randomBetween(0, Math.PI * 2),
        period: 14,
      };
    };

    const drawOrb = (t: number) => {
      const glowRadius = orb.baseRadius + Math.sin((t + orb.phase) * (Math.PI * 2 / orb.period)) * 4;
      const gradient = context.createRadialGradient(
        orb.x,
        orb.y,
        0,
        orb.x,
        orb.y,
        glowRadius * 1.5,
      );
      gradient.addColorStop(0, "rgba(185, 197, 255, 0.25)");
      gradient.addColorStop(0.35, "rgba(143, 153, 255, 0.14)");
      gradient.addColorStop(1, "rgba(108, 120, 255, 0)");

      context.beginPath();
      context.fillStyle = gradient;
      context.arc(orb.x, orb.y, glowRadius * 1.4, 0, Math.PI * 2);
      context.fill();

      context.beginPath();
      context.fillStyle = "rgba(255,255,255,0.14)";
      context.arc(orb.x, orb.y, orb.baseRadius * 0.36, 0, Math.PI * 2);
      context.fill();
    };

    const drawFrame = (time: number) => {
      if (!visible) {
        animationFrame = requestAnimationFrame(drawFrame);
        return;
      }

      const t = time / 1000;
      const reduced = isReducedMotion();
      context.clearRect(0, 0, width, height);

      drawOrb(t);

      stars.forEach((star) => {
        const driftX = reduced
          ? 0
          : Math.sin((t + star.phase) * (2 / star.period)) * star.driftX;
        const driftY = reduced
          ? 0
          : Math.cos((t + star.phase) * (2 / star.period)) * star.driftY;
        const alpha =
          star.baseOpacity +
          Math.sin((t + star.phase) * (Math.PI * 2 / star.period)) * star.opacityRange;
        const x = star.x + driftX;
        const y = star.y + driftY;
        const glow = Math.max(0, Math.min(1, alpha));

        context.beginPath();
        context.arc(x, y, star.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(255,255,255,${glow})`;
        context.fill();
      });

      connectors.forEach((connector) => {
        const source = stars[connector.a];
        const target = stars[connector.b];
        const driftSourceX = reduced
          ? 0
          : Math.sin((t + source.phase) * (2 / source.period)) * source.driftX;
        const driftSourceY = reduced
          ? 0
          : Math.cos((t + source.phase) * (2 / source.period)) * source.driftY;
        const driftTargetX = reduced
          ? 0
          : Math.sin((t + target.phase) * (2 / target.period)) * target.driftX;
        const driftTargetY = reduced
          ? 0
          : Math.cos((t + target.phase) * (2 / target.period)) * target.driftY;
        const phase = Math.sin((t + connector.phase) * (Math.PI * 2 / connector.period));
        const alpha = 0.04 + (phase + 1) * 0.02;

        context.beginPath();
        context.moveTo(source.x + driftSourceX, source.y + driftSourceY);
        context.lineTo(target.x + driftTargetX, target.y + driftTargetY);
        context.strokeStyle = `rgba(255,255,255,${Math.max(0, Math.min(0.08, alpha))})`;
        context.lineWidth = 0.5;
        context.stroke();
      });

      if (!reduced) {
        shootingStars.forEach((star) => {
          const elapsed = t - star.startTime - star.delay;
          const progress = elapsed / star.duration;
          if (progress > 1) {
            star.startTime = t;
            star.delay = randomBetween(8, 15);
          } else if (progress >= 0) {
            const x = star.startX + Math.cos(star.direction) * star.speed * elapsed;
            const y = star.startY + Math.sin(star.direction) * star.speed * elapsed;
            const trailLength = star.length;
            const alpha = star.opacity * (1 - progress);
            context.beginPath();
            context.strokeStyle = `rgba(255,255,255,${alpha})`;
            context.lineWidth = 1.2;
            context.moveTo(x, y);
            context.lineTo(
              x - Math.cos(star.direction) * trailLength,
              y - Math.sin(star.direction) * trailLength,
            );
            context.stroke();
            context.beginPath();
            context.arc(x, y, 1.6, 0, Math.PI * 2);
            context.fillStyle = `rgba(255,255,255,${alpha})`;
            context.fill();
          }
        });
      }

      animationFrame = requestAnimationFrame(drawFrame);
    };

    const handleVisibilityChange = () => {
      visible = !document.hidden;
    };

    resizeCanvas();
    animationFrame = requestAnimationFrame(drawFrame);
    window.addEventListener("resize", resizeCanvas);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    mediaQuery.addEventListener("change", resizeCanvas);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resizeCanvas);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      mediaQuery.removeEventListener("change", resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full"
      role="presentation"
    />
  );
}
