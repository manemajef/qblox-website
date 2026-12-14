import Image from "next/image";
import { CardGrid } from "@/components/layout/card-grid";
import { Section } from "@/components/layout/section";
import { Heading, Text } from "@/components/typography";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import content from "@/content/home/pricing.json";
import { AMAZON_URLS } from "@/lib/constants";

type Set = (typeof content.sets)[number];

function SetCard({ set }: { set: Set }) {
  return (
    <Card>
      {/* Between sm and md the title sits beside the picture instead. */}
      <CardHeader className="sm:hidden md:block">
        <Heading as="h3" size="card" className="sm:text-2xl mb-3 text-center">
          {set.title}
        </Heading>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="sm:flex gap-8 items-center md:block space-y-4">
          <div className="relative border shadow sm:w-1/2 md:w-full aspect-square bg-muted/30 rounded-xl overflow-hidden">
            <Image
              src={set.img}
              alt={set.title}
              fill
              sizes="(min-width: 640px) 50vw, 100vw"
              className="object-contain"
            />
          </div>
          <div className="sm:w-1/2 md:w-full">
            <Heading
              as="h3"
              size="card"
              className="hidden sm:block md:hidden sm:text-2xl mb-4"
            >
              {set.title}
            </Heading>
            <Text>{set.description}</Text>
          </div>
        </div>
        <div className="mt-8 flex justify-end">
          <Button size="lg" className="w-full sm:w-auto" asChild>
            <a
              href={AMAZON_URLS[set.id]}
              target="_blank"
              rel="noopener noreferrer"
            >
              {set.button}
            </a>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export function Pricing() {
  return (
    <Section id="pricing" title={content.title} subtitle={content.subtitle}>
      <CardGrid columns={2}>
        {content.sets.map((set) => (
          <SetCard key={set.id} set={set} />
        ))}
      </CardGrid>
    </Section>
  );
}
