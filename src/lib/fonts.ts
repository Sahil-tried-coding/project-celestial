import localFont from "next/font/local";

/**
 * Self-hosted via `next/font/local` rather than `next/font/google`:
 * the build never makes a network request to fonts.googleapis.com,
 * which keeps builds reproducible in restricted/offline CI
 * environments and removes a third-party connection from the
 * critical rendering path in production. See
 * `src/assets/fonts/NOTICE.md` for license details.
 *
 * Both are variable fonts, so a single file covers every weight.
 * CSS variables are consumed in `globals.css` via `@theme inline`.
 */
export const fontSans = localFont({
  src: "../assets/fonts/Geist-Variable.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});

export const fontMono = localFont({
  src: "../assets/fonts/GeistMono-Variable.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
});

/**
 * Reserved for a distinctive display/heading face once real
 * marketing pages are designed. Mapped to the sans family for now
 * so the `--font-display` token is always defined and safe to use.
 */
export const fontDisplay = fontSans;
