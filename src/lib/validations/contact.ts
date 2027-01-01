import { z } from "zod";

/**
 * Example schema establishing the validation pattern for this
 * project: every API route and form parses input through a zod
 * schema defined here, never trusting raw `FormData`/`request.json()`
 * shapes directly. Wired up fully when the contact feature is built.
 */
export const contactFormSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  company: z.string().max(100).optional(),
  message: z.string().min(10).max(2000),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;
