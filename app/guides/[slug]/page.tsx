import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CirclePlay } from "lucide-react";
import { CardGrid } from "@/components/layout/card-grid";
import { PageShell } from "@/components/layout/page-shell";
import { Heading, Text } from "@/components/typography";
import { VideoEmbed } from "@/components/video-embed";
import { getGuide, guides, type Guide } from "@/lib/guides";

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

const IntroText = ({ guide }: { guide: Guide }) =>
  guide.intro.map((paragraph) => (
    <Text key={paragraph} size="large" className="p-4 lg:max-w-2xl">
      {paragraph}
    </Text>
  ));

/** For guides with a video: short text, then the video as the main thing. */
function VideoIntro({ guide }: { guide: Guide }) {
  if (!guide.video) return null;
  return (
    <>
      <div className="mt-2 mb-4 flex flex-col items-center text-center">
        <IntroText guide={guide} />
      </div>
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
    </>
  );
}

/** For guides without a video: text beside a picture of the result. */
function PictureIntro({ guide }: { guide: Guide }) {
  return (
    <div className="my-12 lg:flex justify-center gap-16">
      <div className="flex flex-col justify-center">
        <IntroText guide={guide} />
      </div>
      <div className="aspect-square max-w-md w-full hidden lg:block relative">
        <Image
          src={guide.cover}
          fill
          alt=""
          sizes="448px"
          className="object-cover"
        />
      </div>
    </div>
  );
}

export default async function GuidePage({ params }: Props) {
  const guide = getGuide((await params).slug);
  if (!guide) notFound();

  return (
    <PageShell title={guide.title}>
      {guide.video ? (
        <VideoIntro guide={guide} />
      ) : (
        <PictureIntro guide={guide} />
      )}

      {guide.steps && (
        <CardGrid columns={3} from="sm" className="mb-12">
          {guide.steps.map((step, i) => (
            <div
              key={step.img}
              className="border shadow rounded-3xl overflow-hidden"
            >
              <div className="relative aspect-square w-full">
                <Image
                  src={step.img}
                  fill
                  alt={`${guide.title}, stage ${i + 1}`}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-4 pb-8">
                <Heading as="h2" size="card" className="mt-6 mb-3">
                  Stage {i + 1}:
                </Heading>
                <Text>{step.content}</Text>
              </div>
            </div>
          ))}
        </CardGrid>
      )}

      <Text className="text-center">
        Still stuck?{" "}
        <Link
          href="/support"
          className="font-medium text-primary underline underline-offset-4 hover:text-primary/80 transition-colors"
        >
          Contact us
        </Link>
      </Text>
    </PageShell>
  );
}
