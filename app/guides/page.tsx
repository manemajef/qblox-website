import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { H1, H4, Muted } from "@/components/prose";
import { guides } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Guides | Qblox",
  description: "Videos and step-by-step instructions for building with Qblox.",
};

export default function GuidesPage() {
  return (
    <main className="mt-12 p-4 pb-24 container mx-auto">
      <H1 className="text-center mb-4 mt-8">Guides</H1>
      <Muted className="text-center mb-12">
        Videos and step-by-step instructions for building with Qblox.
      </Muted>
      <div className="grid sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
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
              <H4 className="mt-0">{guide.title}</H4>
              <Muted>{guide.summary}</Muted>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
