import colorwheel from "@/content/guides/colorwheel.json";
import rebuild from "@/content/guides/rebuild.json";

export interface Guide {
  /** The page's address: /guides/<slug> */
  slug: string;
  title: string;
  summary: string;
  cover: string;
  intro: string[];
  /** The main video, shown large. */
  video?: { youtubeId: string; title: string; aspectRatio: string };
  /** Extra videos, shown as links below the main one. */
  videoLinks?: { label: string; url: string }[];
  steps?: { img: string; content: string }[];
}

// To add a guide: create its file in content/guides and list it here.
// It then gets its own page and a card on /guides, in this order.
export const guides: Guide[] = [rebuild, colorwheel];

export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);
