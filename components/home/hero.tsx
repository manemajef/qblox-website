"use client";

import { useRef, useState } from "react";
import { ExternalLink, Volume2, VolumeX } from "lucide-react";
import { ContactButton } from "@/components/contact-form";
import { Button } from "@/components/ui/button";
import { HERO_VIDEO_ID } from "@/lib/constants";

const playerParams = new URLSearchParams({
  autoplay: "1",
  mute: "1",
  controls: "0",
  start: "6",
  end: "53",
  rel: "0",
  loop: "1",
  playlist: HERO_VIDEO_ID, // YouTube only loops a video inside a playlist.
  enablejsapi: "1", // Needed by the mute button.
  iv_load_policy: "3",
  playsinline: "1",
});

function HeroActions() {
  return (
    <div className="absolute inset-0 z-10 hidden items-center justify-center gap-3 px-4 py-16 sm:flex">
      <Button asChild>
        <a href="#intro">Explore Qblox</a>
      </Button>
      <ContactButton className="border cursor-pointer border-white/60 bg-white/0 text-white hover:bg-white/10 hover:text-white" />
    </div>
  );
}

function VideoControls({
  muted,
  onToggleMute,
}: {
  muted: boolean;
  onToggleMute: () => void;
}) {
  const buttonClass = "rounded-full text-white hover:bg-white/15";
  return (
    <div className="absolute inset-x-0 top-0 xl:top-5 z-105 p-4">
      <div className="w-full max-w-7xl mx-auto flex justify-end">
        <div className="flex items-center gap-2 rounded-full bg-black/40 px-2 py-1 backdrop-blur">
          <Button
            size="icon"
            variant="ghost"
            className={buttonClass}
            onClick={onToggleMute}
            aria-label={muted ? "Unmute video" : "Mute video"}
          >
            {muted ? <VolumeX /> : <Volume2 />}
          </Button>
          <Button size="icon" variant="ghost" className={buttonClass} asChild>
            <a
              href={`https://www.youtube.com/watch?v=${HERO_VIDEO_ID}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open on YouTube"
            >
              <ExternalLink />
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  const [muted, setMuted] = useState(true);
  const playerRef = useRef<HTMLIFrameElement>(null);

  const toggleMute = () => {
    const player = playerRef.current?.contentWindow;
    if (!player) return;
    const func = muted ? "unMute" : "mute";
    player.postMessage(
      JSON.stringify({ event: "command", func, args: [] }),
      "*"
    );
    setMuted(!muted);
  };

  return (
    <div className="mt-16 xl:mt-0 xl:z-50">
      <section className="relative isolate w-full aspect-video overflow-hidden">
        <iframe
          ref={playerRef}
          className="absolute inset-0 size-full pointer-events-none"
          src={`https://www.youtube.com/embed/${HERO_VIDEO_ID}?${playerParams}`}
          title="Qblox video"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
        <div className="absolute inset-0 bg-black/35" />
        <HeroActions />
        <VideoControls muted={muted} onToggleMute={toggleMute} />
      </section>
    </div>
  );
}
