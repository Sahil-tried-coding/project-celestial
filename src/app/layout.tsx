import type { Metadata, Viewport } from "next";

import { Footer } from "@/components/layout/footer";
import { SiteEntranceReveal } from "@/components/layout/site-entrance-reveal";
import { SkipToContent } from "@/components/layout/skip-to-content";
import { ResizableNavbar } from "@/components/ui/resizable-navbar-demo";
import { Providers } from "@/components/providers";
import { siteConfig } from "@/config/site";
import { fontDisplay, fontMono, fontSans } from "@/lib/fonts";
import { buildOrganizationJsonLd } from "@/lib/seo/json-ld";
import { constructMetadata } from "@/lib/seo/metadata";

import "./globals.css";

export const metadata: Metadata = {
  ...constructMetadata(),
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  keywords: [...siteConfig.keywords],
  authors: [{ name: siteConfig.legalName, url: siteConfig.url }],
  creator: siteConfig.legalName,
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/favicon.ico",
    apple: "/icons/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: siteConfig.themeColor.light },
    { media: "(prefers-color-scheme: dark)", color: siteConfig.themeColor.dark },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const organizationJsonLd = buildOrganizationJsonLd();

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
(function() {
  function isExtensionError(err, source) {
    if (!err && !source) return false;
    var s = String(source || '') + ' ' + (err && err.stack ? err.stack : '') + ' ' + (err && err.message ? err.message : '') + ' ' + String(err || '');
    return s.indexOf('chrome-extension://') !== -1 ||
           s.indexOf('moz-extension://') !== -1 ||
           s.indexOf('safari-extension://') !== -1 ||
           s.indexOf('M_ID') !== -1 ||
           s.indexOf('bis_skin_checked') !== -1;
  }

  window.addEventListener('unhandledrejection', function(event) {
    if (isExtensionError(event.reason, '')) {
      event.stopImmediatePropagation();
      event.preventDefault();
    }
  }, true);

  window.addEventListener('error', function(event) {
    if (isExtensionError(event.error, event.filename)) {
      event.stopImmediatePropagation();
      event.preventDefault();
    }
  }, true);

  try {
    var obs = new MutationObserver(function(mutations) {
      for (var i = 0; i < mutations.length; i++) {
        var m = mutations[i];
        if (m.type === 'attributes' && m.attributeName === 'bis_skin_checked' && m.target && m.target.removeAttribute) {
          m.target.removeAttribute('bis_skin_checked');
        }
      }
    });
    obs.observe(document.documentElement, { attributes: true, subtree: true, attributeFilter: ['bis_skin_checked'] });
  } catch (e) {}
})();
`,
          }}
        />
      </head>
      <body
        className={`${fontSans.variable} ${fontMono.variable} ${fontDisplay.variable} flex min-h-screen flex-col`}
        suppressHydrationWarning
      >
        <SiteEntranceReveal>
          <Providers>
            <SkipToContent />
            <ResizableNavbar />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
          </Providers>
        </SiteEntranceReveal>
      </body>
    </html>
  );
}
