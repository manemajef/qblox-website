export function VideoEmbed({
  youtubeId,
  title,
  aspectRatio,
}: {
  youtubeId: string;
  title: string;
  aspectRatio: string;
}) {
  return (
    <div
      className="relative w-full rounded-3xl overflow-hidden border shadow"
      style={{ aspectRatio }}
    >
      <iframe
        className="absolute inset-0 size-full"
        src={`https://www.youtube.com/embed/${youtubeId}?rel=0`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    </div>
  );
}
