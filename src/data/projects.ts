import { Activity, Cpu, Layers, Sparkles } from "lucide-react";

export type ProjectCategorySlug = "software" | "ai" | "web" | "design";

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  categorySlug: ProjectCategorySlug;
  year: string;
  tagline: string;
  summary: string;
  metrics: string[];
  tech: string[];
  icon: typeof Activity;
  ctaLabel: string;
  ctaHref: string;
  /** Subtle accent color strictly from the Celestial 5-color palette */
  accentHex: string;
  /** Secondary tint strictly from the Celestial 5-color palette */
  secondaryHex: string;
  /** Visual artwork asset already present in /public (no fabricated screenshots) */
  brandAsset?: string;
  /** Short screen index label rendered in the presentation frame chrome */
  routeHint: string;
  /** Architectural preview kind used by the 3D display renderer */
  previewKind: "distributed" | "ai" | "web" | "design";
}

export const projects: ProjectItem[] = [
  {
    id: "distributed-systems",
    title: "Distributed Systems",
    category: "Custom Software",
    categorySlug: "software",
    year: "—",
    tagline: "Architecture for complex software systems",
    summary:
      "Concept exploration: modular services, dependable APIs and event-driven data flows shaped around product requirements.",
    metrics: ["Architecture-first", "API-led design", "Resilient systems"],
    tech: ["APIs", "Cloud", "Databases", "Event Systems"],
    icon: Activity,
    ctaLabel: "Discuss Architecture",
    ctaHref: "#contact",
    accentHex: "#E0AED0",
    secondaryHex: "#7F639F",
    brandAsset: "/images/planet.png",
    routeHint: "celestial://explorations/distributed-systems",
    previewKind: "distributed",
  },
  {
    id: "applied-ai-workflows",
    title: "Applied AI Workflows",
    category: "AI Systems",
    categorySlug: "ai",
    year: "—",
    tagline: "Human-guided AI workflows and automation",
    summary:
      "Concept exploration: AI-assisted workflows combining orchestration, retrieval and human review for repeatable business processes.",
    metrics: ["Human-guided", "Retrieval-ready", "Workflow-led"],
    tech: ["AI Workflows", "Retrieval", "Automation", "APIs"],
    icon: Cpu,
    ctaLabel: "Discuss Architecture",
    ctaHref: "#contact",
    accentHex: "#E0AED0",
    secondaryHex: "#3C4A8F",
    brandAsset: "/images/magenta-planet.png",
    routeHint: "celestial://explorations/applied-ai-workflows",
    previewKind: "ai",
  },
  {
    id: "realtime-web-platform",
    title: "Real-time Web Platform",
    category: "Web Platforms",
    categorySlug: "web",
    year: "—",
    tagline: "Collaborative platforms with real-time UX",
    summary:
      "Concept exploration: responsive shared workspaces with presence, shared state and clear interaction patterns.",
    metrics: ["Real-time UX", "Shared state", "Responsive UI"],
    tech: ["Web Apps", "TypeScript", "Collaboration", "UX"],
    icon: Layers,
    ctaLabel: "Discuss Architecture",
    ctaHref: "#contact",
    accentHex: "#7F639F",
    secondaryHex: "#3C4A8F",
    brandAsset: "/images/planet.png",
    routeHint: "celestial://explorations/realtime-web-platform",
    previewKind: "web",
  },
  {
    id: "product-design-system",
    title: "Product Design System",
    category: "Product Design",
    categorySlug: "design",
    year: "—",
    tagline: "Reusable interfaces for digital products",
    summary:
      "Concept exploration: token-led systems with reusable components, accessible patterns and consistent interaction design.",
    metrics: ["Reusable components", "Accessibility-aware", "Token-led design"],
    tech: ["Design Tokens", "Components", "Accessibility", "Motion"],
    icon: Sparkles,
    ctaLabel: "Discuss Architecture",
    ctaHref: "#contact",
    accentHex: "#E0AED0",
    secondaryHex: "#7F639F",
    brandAsset: "/images/magenta-planet.png",
    routeHint: "celestial://explorations/product-design-system",
    previewKind: "design",
  },
];
