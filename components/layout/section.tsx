import type { ReactNode } from "react";
import { Heading, Text } from "@/components/typography";
import { cn } from "@/lib/utils";

const widths = {
  wide: "container xl:max-w-6xl",
  default: "max-w-5xl",
  narrow: "max-w-4xl",
};

/** A band of the homepage: sets the width, side padding, spacing and title. */
export function Section({
  id,
  title,
  subtitle,
  width = "default",
  className,
  children,
}: {
  /** Lets links jump here, as in /#faq. */
  id?: string;
  title?: string;
  subtitle?: string;
  width?: keyof typeof widths;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={cn("py-24", className)}>
      <div className={cn("w-full mx-auto px-4", widths[width])}>
        {title && (
          <div className="mb-12 space-y-3 text-center">
            <Heading as="h2" size="section">
              {title}
            </Heading>
            {subtitle && <Text>{subtitle}</Text>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
