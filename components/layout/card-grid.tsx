import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// Full class names, because Tailwind can't see names built from variables.
const columnClasses = {
  sm: { 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3" },
  md: { 2: "md:grid-cols-2", 3: "md:grid-cols-2 lg:grid-cols-3" },
};

/** One column on phones, growing to `columns` on wide screens. */
export function CardGrid({
  columns,
  from = "md",
  className,
  children,
}: {
  columns: 2 | 3;
  /** The screen size where the second column appears. */
  from?: "sm" | "md";
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("grid gap-8", columnClasses[from][columns], className)}>
      {children}
    </div>
  );
}
