Fonts in this directory: Geist & Geist Mono (variable)
Source: https://github.com/vercel/geist-font
License: SIL Open Font License 1.1 (https://github.com/vercel/geist-font/blob/main/LICENSE.TXT)

Self-hosted via next/font/local rather than next/font/google so that:
  1. The production build has zero runtime dependency on fonts.googleapis.com.
  2. Font files are fingerprinted and served from the same edge/CDN as the
     rest of the app (one fewer DNS lookup + connection on the critical path).
  3. Behavior is identical in restricted/offline CI and build environments.
