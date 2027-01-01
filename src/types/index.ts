import type { LucideIcon } from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  description?: string;
  icon?: LucideIcon;
}

export interface SocialLink {
  label: string;
  href: string;
  icon?: LucideIcon;
}

/** Generic API envelope returned by every route handler under `src/app/api`. */
export type ApiResponse<T> =
  | { success: true; data: T }
  | { success: false; error: { message: string; code?: string } };
