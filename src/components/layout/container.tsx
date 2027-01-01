import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Consistent horizontal rhythm primitive. Every future page section
 * should wrap its content in `<Container>` instead of repeating
 * `max-w-* mx-auto px-*` ad hoc.
 */
export function Container({
  className,
  children,
  as: Tag = "div",
}: {
  className?: string;
  children: React.ReactNode;
  as?: React.ElementType;
}) {
  return (
    <Tag suppressHydrationWarning className={cn("mx-auto w-full max-w-7xl px-6 lg:px-8", className)}>
      {children}
    </Tag>
  );
}
