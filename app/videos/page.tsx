import { H1, H2, H3, P } from "@/components/prose";

export function QbloxShortEmbed({ link }: { link: string }) {
  return (
    <div className="flex justify-center w-full my-6">
      <div className="relative w-full max-w-[360px] aspect-[9/16] rounded-xl overflow-hidden shadow-lg border border-gray-100">
        <iframe
          className="absolute top-0 left-0 w-full h-full"
          src={link}
          title="How to reassemble the cube"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <div>
      <section className="container mx-auto mt-12 p-4">
        <H2 className="mt-8 text-center">Qblox Video Guides & Inspiration</H2>
        <p className="text-center max-w-4xl mx-auto">
          Need a quick fix or looking for your next build idea? Watch our quick
          guides below to get the most out of your Qblox set.
        </p>
        <H3>Need to Reassemble Your Cube ?</H3>
        <QbloxShortEmbed link="https://www.youtube.com/embed/hklgHF_0G5A" />
      </section>
    </div>
  );
}
