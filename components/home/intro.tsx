import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/layout/section";
import { Heading, Text, Wordmark } from "@/components/typography";
import { Button } from "@/components/ui/button";
import intro from "@/content/home/intro.json";
import { AMAZON_PRODUCT_URL } from "@/lib/constants";

export function Intro() {
  return (
    <Section id="intro" width="wide" className="py-12 md:py-24">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left gap-6">
          <Wordmark />
          <Heading as="h2" size="tagline">
            {intro.tagline}
          </Heading>
          <Text className="max-w-xl">{intro.description}</Text>
          <div className="flex justify-center gap-3">
            <Button asChild>
              <a
                href={AMAZON_PRODUCT_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Qblox
              </a>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/support">Learn more</Link>
            </Button>
          </div>
        </div>

        <div className="relative w-full aspect-square max-w-lg mx-auto">
          <Image
            src="/images/product/color-wheel.jpg"
            fill
            sizes="(min-width: 512px) 512px, 100vw"
            className="object-cover object-center rounded-4xl"
            alt="A color wheel built from Qblox cubes"
          />
        </div>
      </div>
    </Section>
  );
}
