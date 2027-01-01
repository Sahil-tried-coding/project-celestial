/**
 * WCAG 2.4.1 "Bypass Blocks" — lets keyboard and screen-reader users
 * jump straight to `<main>`, skipping repeated header navigation on
 * every page. Visually hidden until focused.
 */
export function SkipToContent() {
  return (
    <a
      href="#main-content"
      className="sr-only-focusable bg-primary text-primary-foreground rounded-md px-4 py-2 text-sm font-medium"
    >
      Skip to content
    </a>
  );
}
