import type { Metadata } from "next";
import { ArrowUpRight, Download } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProgrammeSchedule } from "@/components/pages/programme-schedule";
import { CtaBand } from "@/components/ui/cta-band";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Programme",
  description:
    "The ATED 2027 conference programme: opening ceremony and keynotes, parallel technical sessions across five tracks, workshops, poster exhibition and networking.",
};

export default function ProgrammePage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          eyebrow="Programme"
          breadcrumb="Programme"
          title={
            <>
              Three days
              <br />
              of exchange
            </>
          }
          description="Keynotes, parallel technical sessions across five tracks, workshops, a poster exhibition and the conference dinner. Filter by day or by track."
          image={{
            src: "/images/vitap/central-block.jpg",
            alt: "The VIT-AP University academic block, where the programme takes place",
          }}
          aside={
            <a
              href={site.links.programmePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2.5 rounded-[3px] border border-line bg-white px-5 py-3 text-[0.85rem] font-semibold text-navy transition-colors hover:border-navy/40 hover:bg-mist"
            >
              <Download className="size-4" strokeWidth={1.75} />
              Download programme PDF
            </a>
          }
        />

        <section className="py-16 sm:py-20 lg:py-24">
          <div className="shell">
            <SectionHeading
              eyebrow="Schedule"
              title="Indicative programme"
              description="The structure below follows the established ATED format. Session times, room allocations and paper slots are confirmed with the final programme."
              action={
                <a
                  href={site.links.official}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline text-[0.82rem]"
                >
                  Official programme
                  <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
                </a>
              }
            />

            <div className="mt-10">
              <ProgrammeSchedule />
            </div>
          </div>
        </section>

        <CtaBand
          title="Present your research in the programme"
          description="Accepted papers are allocated to a technical session in their track, with keynote and workshop sessions shared across the conference."
          primary={{ label: "Call for papers", href: "/call-for-papers" }}
          secondary={{ label: "Register Now", href: "/registration" }}
        />
      </main>
      <SiteFooter />
    </>
  );
}
