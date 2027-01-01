import { ImageResponse } from "next/og";

import { siteConfig } from "@/config/site";

export const alt = siteConfig.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Default fallback OG image, rendered on-demand at the edge. Page-
 * specific images can override this by placing an `opengraph-image`
 * file in that route segment — Next.js resolves the closest one.
 */
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#0e0f1a",
        color: "#f5f5f7",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          fontSize: 64,
          fontWeight: 600,
          letterSpacing: "-0.02em",
        }}
      >
        {siteConfig.name}
      </div>
      <div style={{ fontSize: 28, color: "#a3a3b3", marginTop: 16 }}>
        {siteConfig.tagline}
      </div>
    </div>,
    { ...size },
  );
}
