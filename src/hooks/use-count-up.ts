"use client";

import { useEffect, useState, useRef } from "react";
import { useScrollReveal } from "./use-scroll-reveal";

function easeOutQuart(x: number): number {
  return 1 - Math.pow(1 - x, 4);
}

export function useCountUp(target: number, duration: number = 1500) {
  const [count, setCount] = useState(0);
  const { ref, isRevealed } = useScrollReveal(0.5);
  const startTimeRef = useRef<number | null>(null);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    if (!isRevealed) return;

    const mediaQuery = globalThis.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      setCount(target);
      return;
    }

    const animate = (timestamp: number) => {
      if (startTimeRef.current === null) {
        startTimeRef.current = timestamp;
      }
      
      const elapsed = timestamp - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutQuart(progress);
      
      setCount(Math.floor(easedProgress * target));

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    frameRef.current = requestAnimationFrame(animate);

    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [target, duration, isRevealed]);

  return { ref, count };
}
