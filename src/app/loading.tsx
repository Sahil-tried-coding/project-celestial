import { Container } from "@/components/layout/container";

/**
 * Automatically wrapped around this segment's content in a
 * `<Suspense>` boundary by Next.js, and shown instantly on
 * navigation while the next route's data is fetched.
 */
export default function Loading() {
  return (
    <Container className="flex min-h-[60vh] items-center justify-center">
      <div
        role="status"
        aria-label="Loading"
        className="border-muted border-t-primary size-8 animate-spin rounded-full border-4"
      />
    </Container>
  );
}
