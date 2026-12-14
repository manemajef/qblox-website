import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/layout/section";
import { Heading, Text } from "@/components/typography";
import { Button } from "@/components/ui/button";
import repair from "@/content/home/repair.json";

const CubeParts = () => (
  <div className="relative aspect-square w-full max-w-xs sm:max-w-sm rounded-2xl overflow-hidden">
    <Image
      src="/images/product/cube-parts.jpg"
      fill
      sizes="384px"
      className="object-cover object-top"
      alt="A Qblox cube separated into its three parts"
    />
  </div>
);

export function Repair() {
  return (
    <Section title={repair.title} width="wide" className="overflow-hidden pb-40">
      <div className="bg-card rounded-3xl border shadow-xl shadow-black/5 p-8 lg:p-12">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* On phones the picture sits between the two texts. */}
          <div className="contents md:block">
            <div>
              <Heading as="h3" size="block" className="mt-8 mb-4">
                {repair.heading}
              </Heading>
              <Text className="leading-relaxed">{repair.description}</Text>
            </div>
            <div className="flex justify-center md:hidden my-6">
              <CubeParts />
            </div>
            <div className="space-y-6">
              <Text className="leading-relaxed">{repair.help}</Text>
              <Button size="lg" className="group" asChild>
                <Link href="/guides/rebuild">
                  {repair.button}
                  <ArrowRight className="ml-2 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </div>
          <div className="hidden md:flex justify-end">
            <CubeParts />
          </div>
        </div>
      </div>
    </Section>
  );
}
