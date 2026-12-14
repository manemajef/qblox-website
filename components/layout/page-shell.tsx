import type { ReactNode } from "react";
import { Heading, Text } from "@/components/typography";

/** The frame of every page except the homepage: title, width and padding. */
export function PageShell({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <main className="mt-12 p-4 pb-24 container mx-auto">
      <Heading as="h1" size="page" className="mt-8 text-center">
        {title}
      </Heading>
      {description && <Text className="mt-4 text-center">{description}</Text>}
      {children}
    </main>
  );
}
