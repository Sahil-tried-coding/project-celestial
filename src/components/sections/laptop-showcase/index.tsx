"use client";

import { Component, type ReactNode, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import type { ProjectItem } from "@/data/projects";
import { useIsClient } from "@/hooks/use-is-client";
import { useMediaQuery } from "@/hooks/use-media-query";
import { LaptopFallback } from "./laptop-fallback";

const LazyLaptopStage3D = dynamic(
  () => import("./laptop-stage-3d").then((m) => m.LaptopStage3D),
  {
    ssr: false,
    loading: () => null,
  },
);

function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl"),
    );
  } catch {
    return false;
  }
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ShowcaseErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

interface LaptopProjectShowcaseProps {
  projects: ProjectItem[];
}

/**
 * Responsive, lazy-loaded entry point for the Celestial 3D Laptop Project Showcase.
 *
 * - Desktop (`>= 1024px`): Full cinematic scroll-driven 3D laptop experience.
 * - Tablet (`768px–1023px`): Simplified DPR & framing 3D laptop experience.
 * - Mobile (`< 768px`): Lightweight interactive CSS/Motion laptop showcase.
 * - `prefers-reduced-motion: reduce`: Calm static/tabbed laptop showcase (no zoom/pin).
 * - WebGL unavailable or error: Graceful interactive fallback.
 */
export function LaptopProjectShowcase({ projects }: LaptopProjectShowcaseProps) {
  const isTabletOrUp = useMediaQuery("(min-width: 768px)");
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  const isClient = useIsClient();
  const [webglFailed, setWebglFailed] = useState(false);

  const webglSupported = useMemo(() => {
    if (!isClient) return true;
    return detectWebGLSupport();
  }, [isClient]);

  if (!isClient) {
    return <LaptopFallback projects={projects} variant="loading" />;
  }

  if (prefersReducedMotion) {
    return <LaptopFallback projects={projects} variant="reduced-motion" />;
  }

  if (!isTabletOrUp) {
    return <LaptopFallback projects={projects} variant="mobile" />;
  }

  if (!webglSupported || webglFailed) {
    return <LaptopFallback projects={projects} variant="no-webgl" />;
  }

  const fallback = <LaptopFallback projects={projects} variant="no-webgl" />;

  return (
    <ShowcaseErrorBoundary fallback={fallback}>
      <LazyLaptopStage3D
        projects={projects}
        isTablet={!isDesktop}
        onWebGLFail={() => setWebglFailed(true)}
      />
    </ShowcaseErrorBoundary>
  );
}
