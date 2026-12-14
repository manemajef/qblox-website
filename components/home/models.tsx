import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CardGrid } from "@/components/layout/card-grid";
import { Section } from "@/components/layout/section";
import { Heading, Text } from "@/components/typography";
import { Button } from "@/components/ui/button";
import content from "@/content/home/models.json";

export function Models() {
  return (
    <Section id="guide" title={content.title} width="wide" className="py-4">
      <CardGrid columns={3} className="gap-6">
        {content.models.map((model) => (
          <div
            key={model.title}
            className="sm:flex md:flex-col max-w-sm mx-auto sm:max-w-none overflow-clip rounded-xl border"
          >
            <div className="w-full sm:w-2/5 md:w-full max-w-sm mx-auto shrink-0">
              <div className="relative w-full aspect-square">
                <Image
                  src={model.img}
                  alt={model.title}
                  fill
                  sizes="384px"
                  className="object-contain object-center transition-opacity hover:opacity-80"
                />
              </div>
            </div>
            <div className="px-6 py-8 md:px-8 md:py-10 lg:px-10 lg:py-12">
              <Heading as="h3" size="card" className="mt-6 mb-3">
                {model.title}
              </Heading>
              <Text>{model.description}</Text>
            </div>
          </div>
        ))}
      </CardGrid>
      <Button size="lg" asChild className="group mt-6">
        <Link href="/guides/colorwheel" className="text-xl p-4">
          Go to Detailed Guide
          <ArrowRight className="ml-2 transition-transform group-hover:translate-x-1" />
        </Link>
      </Button>
    </Section>
  );
}
