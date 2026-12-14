import Image from "next/image";
import { Section } from "@/components/layout/section";
import { Heading, Text } from "@/components/typography";
import content from "@/content/home/features.json";
import { cn } from "@/lib/utils";

export function Features() {
  return (
    <Section id="features" title={content.title}>
      <div className="space-y-12 sm:space-y-16">
        {content.features.map((feature, i) => {
          const reverse = i % 2 === 1;
          return (
            <div
              key={feature.title}
              className={cn(
                "flex flex-col items-center gap-6 md:gap-12",
                reverse ? "sm:flex-row-reverse" : "sm:flex-row"
              )}
            >
              <div className="relative w-full sm:w-4/7 md:w-1/2 shrink-0 aspect-4/3 rounded-xl overflow-hidden">
                <Image
                  src={feature.img}
                  fill
                  alt={feature.title}
                  sizes="(min-width: 1024px) 512px, (min-width: 640px) 57vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className={cn("flex-1", reverse ? "lg:pe-12" : "lg:ps-12")}>
                <Heading as="h3" size="feature" className="mb-3 lg:mb-6">
                  {feature.title}
                </Heading>
                <Text size="large" className="md:leading-relaxed">
                  {feature.description}
                </Text>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
