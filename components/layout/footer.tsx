import Image from "next/image";
import Link from "next/link";

import footer from "@/content/footer.json";
import { Button } from "@/components/ui/button";
import { Heading, Text } from "@/components/typography";

export function Footer() {
  return (
    <footer className="max-w-6xl mx-auto border-t bg-muted/20">
      <div className="container mx-auto space-y-8 py-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <Image
              src="/images/brand/logo.png"
              alt="Qblox logo"
              width={140}
              height={42}
              className="h-10 w-auto"
            />
            <div className="space-y-1">
              <Heading as="h2" size="small">
                {footer.title}
              </Heading>
              <Text size="small" className="max-w-xl">
                {footer.description}
              </Text>
            </div>
          </div>

          {footer.button?.url && (
            <Button asChild size="lg">
              <Link href={footer.button.url}>{footer.button.label}</Link>
            </Button>
          )}
        </div>

        {footer.links && footer.links.length > 0 && (
          <div className="flex flex-wrap items-center gap-4 text-sm">
            {footer.links.map((link) => (
              <Link
                key={link.url}
                href={link.url}
                className="rounded-full border px-3 py-1.5 text-foreground/85 transition hover:border-primary/60 hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}

        <div className="flex flex-col gap-2 border-t pt-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <Text size="caption">{footer.tagline}</Text>
          <div className="flex flex-col md:flex-row gap-1 md:gap-4 md:items-center">
            <Text size="caption">{footer.copyright}</Text>
            <span className="hidden md:inline text-muted-foreground/30">|</span>
            <Text size="caption">
              Made by{" "}
              <a
                href="https://github.com/manemajef"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground underline underline-offset-2 transition-colors"
              >
                RotemDavids
              </a>
            </Text>
          </div>
        </div>
      </div>
    </footer>
  );
}
