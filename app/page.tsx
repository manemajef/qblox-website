import { Faq } from "@/components/home/faq";
import { Features } from "@/components/home/features";
import { Hero } from "@/components/home/hero";
import { Intro } from "@/components/home/intro";
import { Models } from "@/components/home/models";
import { Pricing } from "@/components/home/pricing";
import { Repair } from "@/components/home/repair";
import { Footer } from "@/components/layout/footer";

export default function HomePage() {
  return (
    <>
      <main>
        <Hero />
        <Intro />
        <Models />
        <Repair />
        <Features />
        <Pricing />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
