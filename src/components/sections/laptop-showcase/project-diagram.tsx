"use client";

import type { ProjectItem } from "@/data/projects";

interface ProjectDiagramProps {
  kind: ProjectItem["previewKind"];
}

/**
 * Razor-sharp coded SVG architectural diagrams rendered inside the right column
 * of the zoomed 3D laptop display (`LaptopScreenOverlay`).
 * Strictly uses Celestial's 5-color palette — zero fabricated screenshots,
 * zero blurry raster wireframes.
 */
export function ProjectDiagram({ kind }: ProjectDiagramProps) {
  if (kind === "distributed") {
    return (
      <div className="w-full max-w-[330px] select-none" aria-hidden="true">
        <svg viewBox="0 0 340 240" className="h-auto w-full overflow-visible" fill="none">
          {/* Subtle architectural frame lines */}
          <rect
            x="10"
            y="10"
            width="320"
            height="220"
            rx="16"
            fill="rgba(37,20,46,0.42)"
            stroke="rgba(127,99,159,0.28)"
            strokeWidth="1"
          />

          {/* Connector paths */}
          <path d="M90 120 H130" stroke="#E0AED0" strokeOpacity="0.65" strokeWidth="1.5" strokeDasharray="4 4" />
          <path d="M170 96 V66 H212" stroke="#7F639F" strokeOpacity="0.8" strokeWidth="1.4" />
          <path d="M170 120 H212" stroke="#E0AED0" strokeOpacity="0.7" strokeWidth="1.5" />
          <path d="M170 144 V174 H212" stroke="#3C4A8F" strokeOpacity="0.9" strokeWidth="1.4" />

          {/* API Gateway node */}
          <rect x="28" y="96" width="62" height="48" rx="10" fill="#25142E" stroke="#E0AED0" strokeWidth="1.4" />
          <circle cx="59" cy="113" r="4" fill="#E0AED0" />
          <text x="59" y="131" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontFamily="monospace" letterSpacing="0.06em">
            API GW
          </text>

          {/* Event Stream Bus */}
          <rect x="130" y="88" width="48" height="64" rx="10" fill="rgba(60,74,143,0.34)" stroke="#7F639F" strokeWidth="1.4" />
          <line x1="142" y1="108" x2="166" y2="108" stroke="#E0AED0" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="142" y1="120" x2="166" y2="120" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="142" y1="132" x2="160" y2="132" stroke="#7F639F" strokeWidth="1.2" strokeLinecap="round" />
          <text x="154" y="170" textAnchor="middle" fill="#E0AED0" fillOpacity="0.75" fontSize="7.5" fontFamily="monospace">
            EVENTS
          </text>

          {/* 3 Resilient Service Nodes */}
          {[
            { y: 44, label: "SVC · AUTH", stroke: "#7F639F", dot: "#7F639F" },
            { y: 98, label: "SVC · CORE", stroke: "#E0AED0", dot: "#E0AED0" },
            { y: 152, label: "SVC · DATA", stroke: "#3C4A8F", dot: "#FFFFFF" },
          ].map((node) => (
            <g key={node.label}>
              <rect
                x="212"
                y={node.y}
                width="98"
                height="44"
                rx="10"
                fill="rgba(26,14,34,0.86)"
                stroke={node.stroke}
                strokeWidth="1.2"
              />
              <circle cx="228" cy={node.y + 22} r="3.5" fill={node.dot} />
              <text
                x="239"
                y={node.y + 25}
                fill="rgba(255,255,255,0.88)"
                fontSize="8.5"
                fontFamily="monospace"
                letterSpacing="0.06em"
              >
                {node.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    );
  }

  if (kind === "ai") {
    return (
      <div className="w-full max-w-[330px] select-none" aria-hidden="true">
        <svg viewBox="0 0 340 240" className="h-auto w-full overflow-visible" fill="none">
          <rect
            x="10"
            y="10"
            width="320"
            height="220"
            rx="16"
            fill="rgba(37,20,46,0.42)"
            stroke="rgba(127,99,159,0.28)"
            strokeWidth="1"
          />

          {/* Orbital intelligence rings */}
          <ellipse
            cx="170"
            cy="118"
            rx="118"
            ry="60"
            transform="rotate(-14 170 118)"
            stroke="#7F639F"
            strokeOpacity="0.45"
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />
          <ellipse
            cx="170"
            cy="118"
            rx="82"
            ry="44"
            transform="rotate(8 170 118)"
            stroke="#E0AED0"
            strokeOpacity="0.55"
            strokeWidth="1.3"
          />

          {/* Central Celestial Reasoning Star */}
          <circle cx="170" cy="118" r="28" fill="rgba(37,20,46,0.92)" stroke="#E0AED0" strokeWidth="1.4" />
          <path
            d="M170 100 C170 110 178 118 188 118 C178 118 170 126 170 136 C170 126 162 118 152 118 C162 118 170 110 170 100 Z"
            fill="#E0AED0"
          />

          {/* Orbit stage pills */}
          {[
            { x: 34, y: 158, w: 72, label: "RETRIEVE", stroke: "#3C4A8F" },
            { x: 130, y: 30, w: 80, label: "ORCHESTRATE", stroke: "#E0AED0" },
            { x: 226, y: 158, w: 80, label: "HUMAN REVIEW", stroke: "#7F639F" },
          ].map((pill) => (
            <g key={pill.label}>
              <rect
                x={pill.x}
                y={pill.y}
                width={pill.w}
                height="26"
                rx="13"
                fill="rgba(22,10,30,0.9)"
                stroke={pill.stroke}
                strokeWidth="1.2"
              />
              <text
                x={pill.x + pill.w / 2}
                y={pill.y + 16}
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="7.2"
                fontFamily="monospace"
                letterSpacing="0.06em"
              >
                {pill.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    );
  }

  if (kind === "web") {
    return (
      <div className="w-full max-w-[330px] select-none" aria-hidden="true">
        <svg viewBox="0 0 340 240" className="h-auto w-full overflow-visible" fill="none">
          {/* Back collaborative window */}
          <rect
            x="24"
            y="26"
            width="216"
            height="136"
            rx="14"
            fill="rgba(26,14,34,0.82)"
            stroke="#7F639F"
            strokeOpacity="0.7"
            strokeWidth="1.3"
          />
          <circle cx="42" cy="44" r="3" fill="#E0AED0" fillOpacity="0.7" />
          <circle cx="53" cy="44" r="3" fill="#7F639F" fillOpacity="0.7" />
          <circle cx="64" cy="44" r="3" fill="#3C4A8F" fillOpacity="0.8" />
          <line x1="24" y1="58" x2="240" y2="58" stroke="#7F639F" strokeOpacity="0.24" />
          <rect x="40" y="72" width="84" height="10" rx="5" fill="#FFFFFF" fillOpacity="0.2" />
          <rect x="40" y="92" width="144" height="6" rx="3" fill="#E0AED0" fillOpacity="0.22" />
          <rect x="40" y="110" width="76" height="36" rx="8" fill="rgba(60,74,143,0.28)" stroke="#3C4A8F" strokeOpacity="0.55" />
          <rect x="128" y="110" width="94" height="36" rx="8" fill="rgba(127,99,159,0.18)" stroke="#7F639F" strokeOpacity="0.45" />

          {/* Front synced viewport frame */}
          <rect
            x="110"
            y="92"
            width="206"
            height="126"
            rx="14"
            fill="rgba(24,11,32,0.94)"
            stroke="#E0AED0"
            strokeOpacity="0.85"
            strokeWidth="1.4"
          />
          <text x="128" y="116" fill="#E0AED0" fontSize="8" fontFamily="monospace" letterSpacing="0.08em">
            SHARED STATE · LIVE
          </text>
          <circle cx="294" cy="113" r="3.5" fill="#E0AED0" />
          <line x1="110" y1="128" x2="316" y2="128" stroke="#7F639F" strokeOpacity="0.28" />

          {/* Synced presence blocks */}
          <rect x="128" y="142" width="110" height="8" rx="4" fill="#FFFFFF" fillOpacity="0.26" />
          <rect x="128" y="158" width="164" height="6" rx="3" fill="#7F639F" fillOpacity="0.34" />
          <rect x="128" y="176" width="72" height="26" rx="7" fill="rgba(224,174,208,0.16)" stroke="#E0AED0" strokeOpacity="0.5" />
          <rect x="210" y="176" width="88" height="26" rx="7" fill="rgba(60,74,143,0.3)" stroke="#3C4A8F" strokeOpacity="0.7" />

          {/* Minimal presence cursor */}
          <path d="M254 146 L261 162 L264 156 L271 154 Z" fill="#E0AED0" />
        </svg>
      </div>
    );
  }

  // "design" — Product Design System token grid
  const tokens = [
    { hex: "#FFFFFF", label: "White", darkText: true },
    { hex: "#E0AED0", label: "Soft Pink", darkText: true },
    { hex: "#7F639F", label: "Muted Violet", darkText: false },
    { hex: "#3C4A8F", label: "Indigo Blue", darkText: false },
    { hex: "#25142E", label: "Deep Plum", darkText: false },
  ];

  return (
    <div className="w-full max-w-[320px] select-none rounded-2xl border border-[#7F639F]/30 bg-[#1a0d22]/65 p-4 backdrop-blur-sm" aria-hidden="true">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#E0AED0]">
          Color Tokens
        </span>
        <span className="font-mono text-[9px] text-white/50">5 Core</span>
      </div>
      <div className="grid grid-cols-5 gap-2">
        {tokens.map((t) => (
          <div key={t.hex} className="flex flex-col items-center gap-1.5">
            <div
              className="h-12 w-full rounded-lg border border-white/20"
              style={{ backgroundColor: t.hex }}
            />
            <span className="font-mono text-[7.5px] text-white/75">{t.hex}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-[#7F639F]/25 pt-3">
        <div className="flex flex-col gap-1">
          <span className="font-display text-sm font-semibold leading-none text-white">Aa Bb</span>
          <span className="font-mono text-[8px] text-white/50">Display · Mono · UI</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="rounded-full bg-[#E0AED0] px-2.5 py-1 font-mono text-[8px] font-semibold text-[#25142E]">
            Active
          </span>
          <span className="rounded-full border border-[#7F639F]/45 px-2.5 py-1 font-mono text-[8px] text-white/75">
            Token
          </span>
        </div>
      </div>
    </div>
  );
}
