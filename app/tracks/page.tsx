import type { Metadata } from "next";
import { Info } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { TrackExplorer } from "@/components/pages/track-explorer";
import { CtaBand } from "@/components/ui/cta-band";
import { tracks } from "@/lib/content";

export const metadata: Metadata = {
  title: "Research tracks",
  description:
    "The five ATED 2027 research tracks: Artificial Intelligence, Mechanical Engineering, Electrical & Electronics Engineering, Civil Engineering and AI Design, with the topics reviewed under each.",
};

export default function TracksPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          eyebrow="Research tracks"
          breadcrumb="Research tracks"
          title={
            <>
              Five disciplines,
              <br />
              one conversation
            </>
          }
          description="Each track is reviewed by specialists in that field and presented in a shared programme, so methods and findings travel between disciplines."
          image={{
            src: "/images/civil.jpg",
            alt: "Cable-stayed bridge photographed against a pale sky",
          }}
          aside={
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[0.8rem]">
              {tracks.map((track) => (
                <li key={track.id}>
                  <a
                    href={`#${track.id}`}
                    className="inline-flex items-center gap-2 text-navy/75 transition-colors hover:text-navy"
                  >
                    <span className="font-display text-[0.6rem] font-bold text-cyan">
                      {track.index}
                    </span>
                    {track.short}
                  </a>
                </li>
              ))}
            </ul>
          }
        />

        <section className="py-16 sm:py-20 lg:py-24">
          <div className="shell">
            <SectionHeading
              eyebrow="Track explorer"
              title="Find the track for your work"
              description="Filter by track and open the topic list. Authors whose work crosses tracks should choose the closest primary track and explain the relationship at submission."
            />

            <div className="mt-10">
              <TrackExplorer />
            </div>

            <p className="mt-12 flex max-w-3xl items-start gap-2.5 border-t border-line pt-6 text-[0.76rem] leading-relaxed text-muted">
              <Info className="mt-px size-3.5 shrink-0" strokeWidth={1.75} />
              Topic lists follow the published ATED research tracks. Adjacent
              topics may be proposed where they fall within a track&apos;s scope;
              the scientific committee decides final allocation.
            </p>
          </div>
        </section>

        <CtaBand
          title="Submit to a research track"
          description="Prepare an abstract in the official template, then submit it through the conference portal within the published submission window."
          primary={{ label: "Call for papers", href: "/call-for-papers" }}
          secondary={{ label: "Submission guidelines", href: "/submission" }}
        />
      </main>
      <SiteFooter />
    </>
  );
}
