# Project Celestial — Design System & Visual Specification

> **Version**: 2.0  
> **Brand**: Project Celestial — Creative Technology & Engineering Studio  
> **Aesthetic Foundation**: Space-inspired editorial engineering, dimensional lighting, atmospheric depths, restrained elegance.

---

## 1. Brand Identity & Strict Palette

The visual identity of Project Celestial is built upon a strict, disciplined five-color foundation derived from celestial phenomena and deep cosmic atmospheres. Generic navy-black, electric neons, and arbitrary saturated primaries are strictly prohibited.

### The Five-Color Palette

| Color Name | HEX Code | RGB | OKLCH Approx. | Primary Roles & Usage |
|---|---|---|---|---|
| **Deep Plum** | `#25142E` | `37, 20, 46` | `oklch(0.20 0.055 330)` | Primary canvas background, deep atmospheric base, root surface |
| **Indigo Blue** | `#3C4A8F` | `60, 74, 143` | `oklch(0.38 0.130 275)` | Contrast layers, orbital graphics, SVG constellation lines, deep structure |
| **Muted Violet** | `#7F639F` | `127, 99, 159` | `oklch(0.52 0.105 315)` | Card surfaces, atmospheric nebulae, secondary borders, badges |
| **Soft Pink** | `#E0AED0` | `224, 174, 208` | `oklch(0.79 0.085 335)` | Luminous accents, gradient highlights, star glows, interactive focus |
| **Pure White** | `#FFFFFF` | `255, 255, 255` | `oklch(1.00 0.000 0)` | Primary typography, crisp focal highlights, sharp specular points |

### Palette Derivations & Opacity Scales

Sophisticated visual depth is generated solely through controlled opacity and multi-stop gradient layering of the primary 5 colors:

- **Plum Surface Elevated**: `rgba(37, 20, 46, 0.85)` with `backdrop-filter: blur(16px)`
- **Violet Glass Fill**: `rgba(127, 99, 159, 0.08)` to `rgba(127, 99, 159, 0.16)`
- **Cosmic Border Glow**: `linear-gradient(135deg, rgba(224, 174, 208, 0.35), rgba(127, 99, 159, 0.15), rgba(60, 74, 143, 0.25))`
- **Atmospheric Nebula Gradient**: Radial gradient `circle at 50% 50%, rgba(127, 99, 159, 0.18) 0%, rgba(60, 74, 143, 0.12) 50%, transparent 80%`
- **Soft Pink Starlight Glow**: `box-shadow: 0 0 25px rgba(224, 174, 208, 0.4)`

---

## 2. Semantic Token System

Tokens map functional UI roles to our strict 5-color palette:

```css
:root, .dark {
  /* Surfaces */
  --background: #25142E;
  --foreground: #FFFFFF;
  --card: rgba(43, 25, 54, 0.85);
  --card-foreground: #FFFFFF;
  --popover: #25142E;
  --popover-foreground: #FFFFFF;

  /* Brand Accents */
  --primary: #E0AED0;
  --primary-foreground: #25142E;
  --secondary: #3C4A8F;
  --secondary-foreground: #FFFFFF;
  --accent: #7F639F;
  --accent-foreground: #FFFFFF;

  /* Text & Hierarchy */
  --muted: rgba(127, 99, 159, 0.2);
  --muted-foreground: rgba(224, 174, 208, 0.7);
  --border: rgba(127, 99, 159, 0.22);
  --input: rgba(127, 99, 159, 0.28);
  --ring: #E0AED0;
}
```

---

## 3. Typography Hierarchy

Project Celestial maintains its distinct dual typographic identity:
1. **Expressive Display Script**: Custom handwritten cursive mark for the iconic "Project Celestial" logomark.
2. **Precision Engineering Sans**: Geist Sans (`var(--font-geist-sans)`) for clean architectural clarity, paired with Geist Mono (`var(--font-geist-mono)`) for system badges, metrics, and tags.

### Typographic Scale

| Level | Size (Desktop / Mobile) | Weight | Line Height | Tracking | Color |
|---|---|---|---|---|---|
| **Hero Display** | `56px – 72px` / `36px – 44px` | Script / 400 | `1.1` | `-0.01em` | `#FFFFFF` with specular glow |
| **Section Heading (H2)** | `40px – 56px` / `28px – 34px` | SemiBold / 600 | `1.15` | `-0.025em` | Gradient: `#FFFFFF` → `#E0AED0` |
| **Subheading (H3)** | `22px – 28px` / `18px – 22px` | Medium / 500 | `1.3` | `-0.015em` | `#FFFFFF` |
| **Body Large** | `17px – 19px` / `15px – 16px` | Regular / 400 | `1.65` | `0` | `rgba(255, 255, 255, 0.82)` |
| **Body Default** | `14px – 15px` / `14px` | Regular / 400 | `1.6` | `0` | `rgba(224, 174, 208, 0.75)` |
| **Badge / Tag / Mono** | `11px – 12px` | Medium / 500 | `1.4` | `+0.05em` | `#E0AED0` on Plum Glass |

---

## 4. Layout, Spacing & Container Rules

- **Maximum Site Width**: `1280px` (`max-w-7xl`), centered with fluid horizontal gutters.
- **Section Spacing**:
  - Desktop: `120px – 160px` vertical padding (`py-28` to `py-36`).
  - Mobile: `64px – 96px` vertical padding (`py-16` to `py-20`).
- **Corner Radii Hierarchy**:
  - Hero container: `36px – 42px` (`rounded-[36px]` / `rounded-[42px]`)
  - Feature cards / Modals: `20px – 24px` (`rounded-2xl` / `rounded-3xl`)
  - Interactive pills / Badges / Buttons: `9999px` (`rounded-full`)
- **Gutter Margins**:
  - Desktop: `2rem` to `3rem` (`px-8` to `px-12`)
  - Tablet: `1.5rem` (`px-6`)
  - Mobile: `1rem` (`px-4`)

---

## 5. Atmosphere, Lighting & Depth

1. **Ambient Nebulae**: Soft radial gradient light sources positioned at off-center coordinates behind content to create organic depth without distracting from text.
2. **Rim Lighting**: Subtle 1px borders using gradients transitioning from `rgba(224, 174, 208, 0.35)` on top-left to `rgba(60, 74, 143, 0.1)` on bottom-right.
3. **Orbital Rings**: Precision dashed and solid elliptical curves colored with `#3C4A8F` and `#7F639F` at 30% to 50% opacity.
4. **Specular Sparkles**: 4-point SVG stars strategically placed in empty negative space with subtle pulsing keyframe animations.

---

## 6. Motion & Interaction Standards

- **Hardware Acceleration**: Always animate composite-only properties (`transform`, `opacity`). Never animate `width`, `height`, or layout properties per frame.
- **Micro-Interactions**:
  - Interactive pills hover: `translateY(-3px)`, `scale(1.02)`, border glow intensifies to `#E0AED0`.
  - Spring Damping: Stiffness `220`, Damping `28`.
- **GSAP ScrollTrigger**:
  - Used for pinned editorial statements ("Every great system starts as a single idea", "We don't build for now...").
  - Clean lifecycle teardown on unmount with `gsap.context()` / `useGSAP`.
- **Prefers-Reduced-Motion**: All animations degrade instantaneously to static accessible states when `prefers-reduced-motion: reduce` is detected.

---

## 7. Accessibility (WCAG 2.1 AA Compliance)

- **Contrast Ratios**: All primary text (`#FFFFFF`) against `#25142E` achieves a contrast ratio > `14:1` (exceeding AAA requirement of 7:1).
- **Secondary Text**: Muted lavender/pink text achieves > `4.8:1` against deep plum surfaces.
- **Focus Rings**: Keyboard navigation highlights elements with a high-contrast `2px solid #E0AED0` outline with `2px offset`.
- **Semantic Structure**: Proper Landmark elements (`header`, `main`, `section`, `nav`, `footer`) with ARIA roles and labels.

