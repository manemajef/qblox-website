import type { Metadata } from "next";
import Image from "next/image";
import { CirclePlay } from "lucide-react";
import { notFound } from "next/navigation";
import { H1, H4, Link, Muted } from "@/components/prose";
import { VideoEmbed } from "@/components/video-embed";
import { getGuide, guides } from "@/lib/guides";
import { cn } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

// Only the guides in lib/guides.ts exist; any other address is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = getGuide((await params).slug);
  if (!guide) return {};
  return { title: `${guide.title} | Qblox`, description: guide.summary };
}

export default async function GuidePage({ params }: Props) {
  const guide = getGuide((await params).slug);
  if (!guide) notFound();

  return (
    <main className="mt-12 p-4 pb-24 container mx-auto">
      <H1 className={cn("text-center mt-8", guide.video ? "mb-2" : "mb-12")}>{guide.title}</H1>

      <div
        className={cn(
          "mx-auto text-lg md:text-xl lg:flex justify-center gap-16 text-muted-foreground",
          guide.video ? "mb-4" : "mb-12"
        )}
      >
        <div
          className={cn(
            "flex flex-col justify-center",
            guide.video && "items-center text-center"
          )}
        >
          {guide.intro.map((paragraph) => (
            <p key={paragraph} className="p-4 lg:max-w-2xl">
              {paragraph}
            </p>
          ))}
        </div>
        {/* A video already shows the result, so only step guides need this. */}
        {!guide.video && (
          <div className="aspect-square max-w-md w-full hidden lg:block relative">
            <Image
              src={guide.cover}
              fill
              alt=""
              sizes="448px"
              className="object-cover"
            />
          </div>
        )}
      </div>

      {guide.video && (
        <div className="max-w-2xl mx-auto mb-12">
          <VideoEmbed {...guide.video} />
          {guide.videoLinks?.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex items-center justify-center gap-2 text-lg font-medium text-primary hover:underline underline-offset-4"
            >
              <CirclePlay className="size-5" />
              {link.label}
            </a>
          ))}
        </div>
      )}

      {guide.steps && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {guide.steps.map((step, i) => (
            <div
              key={step.img}
              className="border shadow rounded-3xl overflow-hidden"
            >
              <div className="relative aspect-square w-full overflow-hidden">
                <Image
                  src={step.img}
                  fill
                  alt={`${guide.title}, stage ${i + 1}`}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <H4>Stage {i + 1}:</H4>
                <Muted className="mb-4">{step.content}</Muted>
              </div>
            </div>
          ))}
        </div>
      )}

      <Muted className="text-center">
        Still stuck? <Link href="/support">Contact us</Link>
      </Muted>
    </main>
  );
}
