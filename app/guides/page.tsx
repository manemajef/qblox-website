import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CardGrid } from "@/components/layout/card-grid";
import { PageShell } from "@/components/layout/page-shell";
import { Heading, Text } from "@/components/typography";
import { guides } from "@/lib/guides";

const description =
  "Videos and step-by-step instructions for building with Qblox.";

export const metadata: Metadata = { title: "Guides | Qblox", description };

export default function GuidesPage() {
  return (
    <PageShell title="Guides" description={description}>
      <CardGrid columns={2} from="sm" className="mt-12 max-w-4xl mx-auto">
        {guides.map((guide) => (
          <Link
            key={guide.slug}
            href={`/guides/${guide.slug}`}
            className="group border shadow rounded-3xl overflow-hidden transition-shadow hover:shadow-lg"
          >
            <div className="relative aspect-4/3 overflow-hidden">
              <Image
                src={guide.cover}
                fill
                alt=""
                sizes="(min-width: 896px) 432px, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <Heading as="h2" size="card" className="mb-3">
                {guide.title}
              </Heading>
              <Text>{guide.summary}</Text>
            </div>
          </Link>
        ))}
      </CardGrid>
    </PageShell>
  );
}
