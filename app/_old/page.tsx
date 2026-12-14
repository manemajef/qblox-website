// The previous homepage, kept for reference. Next.js never serves folders that
// start with an underscore.
import { Faq } from "@/components/home/faq";
import { Features } from "@/components/home/features";
import { Models } from "@/components/home/models";
import { Pricing } from "@/components/home/pricing";
import { Footer } from "@/components/layout/footer";
import Hero from "./hero";
import Intro from "./intro";

export default function OldHomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <Models />
      <Features />
      <Pricing />
      <Faq />
      <Footer />
    </>
  );
}
