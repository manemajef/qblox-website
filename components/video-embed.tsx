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
