import { z } from "zod";

/**
 * Validates `process.env` at build/startup time so a missing or
 * malformed environment variable fails immediately with a clear
 * error, instead of surfacing as a confusing runtime bug in
 * production.
 *
 * IMPORTANT: every variable used in client components must be
 * prefixed `NEXT_PUBLIC_` and listed in `client` below — Next.js
 * only inlines variables that match that prefix at build time.
 */
const serverSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),

  // Used by sitemap.ts / robots.ts / metadataBase as a server-side fallback.
  SITE_URL: z.string().url().optional(),

  // Placeholder for future transactional email integration (contact form).
  RESEND_API_KEY: z.string().optional(),
  CONTACT_RECIPIENT_EMAIL: z.string().email().optional(),

  // Placeholder for future analytics integration.
  ANALYTICS_WRITE_KEY: z.string().optional(),
});

const clientSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.string().url().default("http://localhost:3000"),
  NEXT_PUBLIC_SITE_NAME: z.string().default("Project Celestial"),
  NEXT_PUBLIC_GA_MEASUREMENT_ID: z.string().optional(),
});

const parsedServer = serverSchema.safeParse({
  NODE_ENV: process.env.NODE_ENV,
  SITE_URL: process.env.SITE_URL,
  RESEND_API_KEY: process.env.RESEND_API_KEY,
  CONTACT_RECIPIENT_EMAIL: process.env.CONTACT_RECIPIENT_EMAIL,
  ANALYTICS_WRITE_KEY: process.env.ANALYTICS_WRITE_KEY,
});

const parsedClient = clientSchema.safeParse({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  NEXT_PUBLIC_SITE_NAME: process.env.NEXT_PUBLIC_SITE_NAME,
  NEXT_PUBLIC_GA_MEASUREMENT_ID: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
});

if (!parsedServer.success) {
  console.error(
    "❌ Invalid server environment variables:",
    parsedServer.error.flatten().fieldErrors,
  );
  throw new Error("Invalid server environment variables.");
}

if (!parsedClient.success) {
  console.error(
    "❌ Invalid client environment variables:",
    parsedClient.error.flatten().fieldErrors,
  );
  throw new Error("Invalid client environment variables.");
}

export const env = {
  ...parsedServer.data,
  ...parsedClient.data,
};
