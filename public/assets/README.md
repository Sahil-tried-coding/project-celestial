# Project Celestial — Static Asset Manifest & Inventory

This directory documents the visual and structural assets utilized across the Project Celestial web experience.

---

## 1. Brand Visual Assets

### Planetary Hero Focal Asset
- **File**: `/images/planet.png`
- **Dimensions**: `1024 × 576` pixels
- **Format**: 32-bit PNG with transparent RGBA channel
- **Visual Description**: 3D purple, lavender, and pink planetary sphere featuring fine atmospheric rim lighting, soft equatorial banding, and dual orbital rings with starlight node markers.
- **Brand Palette Concordance**:
  - Highlights: `#FFFFFF`
  - Atmospheric Rim: `#E0AED0` (Soft Pink)
  - Surface Midtones: `#7F639F` (Muted Violet)
  - Shadow & Depth: `#3C4A8F` (Indigo Blue) & `#25142E` (Deep Plum)

### Logomarks & Wordmarks
- **File**: `/images/logo-dark.png` & `/images/logo-light.png`
- **Display Mark**: Handcrafted SVG vector script ("Project Celestial") embedded directly via `src/components/shared/logo-intro.tsx` for optimal zero-layout-shift (CLS) rendering and animated stroke revealing.
- **Capsule Navigation Wordmark**: "CELESTIAL" tracked uppercase wordmark with luminous Soft Pink (`#E0AED0`) starlight node.

---

## 2. Icons & PWA Manifest
- `/icons/apple-touch-icon.png` (`180 × 180`)
- `/icons/icon-192.png` (`192 × 192`)
- `/icons/icon-512.png` (`512 × 512`)
- `/manifest.webmanifest` & `favicon.ico`

---

## 3. Typography Assets
- `/src/assets/fonts/Geist-Variable.woff2` (Architectural body & heading clarity)
- `/src/assets/fonts/GeistMono-Variable.woff2` (Technical specifications, tags, metrics)

