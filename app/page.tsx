import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { Highlights } from "@/components/highlights";
import { About } from "@/components/about";
import { ResearchTracks } from "@/components/research-tracks";
import { ImportantDates } from "@/components/important-dates";
import { Speakers } from "@/components/speakers";
import { Programme } from "@/components/programme";
import { Publication } from "@/components/publication";
import { Committees } from "@/components/committees";
import { FinalCta } from "@/components/final-cta";
import { SiteFooter } from "@/components/site-footer";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Highlights />
        <About />
        <ResearchTracks />
        <ImportantDates />
        <Speakers />
        <Programme />
        <Publication />
        <Committees />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
