import type { Metadata } from "next";
import { ArrowUpRight, Info } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { DateTimeline } from "@/components/pages/date-timeline";
import { CtaBand } from "@/components/ui/cta-band";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Important dates",
  description:
    "The ATED 2027 conference timeline: call for papers, submission opening and deadline, acceptance notification, camera-ready, registration deadlines and conference dates.",
};

export default function ImportantDatesPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          eyebrow="Important dates"
          breadcrumb="Important dates"
          title={
            <>
              The 2027
              <br />
              timeline
            </>
          }
          description="Milestones for the 2027 edition, from the call for papers to the conference itself. Dates appear here only after the organising committee confirms them."
          compact
        />

        <section className="py-16 sm:py-20 lg:py-24">
          <div className="shell">
            <SectionHeading
              eyebrow="Deadlines"
              title="Every date that matters"
              description="One central schedule for authors, reviewers and delegates. Upcoming deadlines are highlighted; dates that have passed are shown in a quieter state."
              action={
                <a
                  href={site.links.official}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline text-[0.82rem]"
                >
                  Official conference site
                  <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
                </a>
              }
            />

            <div className="mt-10">
              <DateTimeline />
            </div>

            <div className="mt-12 grid gap-4 border-t border-line pt-6 sm:grid-cols-2">
              <p className="flex items-start gap-2.5 text-[0.78rem] leading-relaxed text-body">
                <Info className="mt-px size-3.5 shrink-0 text-royal" strokeWidth={1.75} />
                <span>
                  <span className="font-medium text-navy">
                    All 2027 dates are pending confirmation.
                  </span>{" "}
                  For reference, the previous edition ran {site.previousEdition}.
                </span>
              </p>
              <p className="text-[0.78rem] leading-relaxed text-muted">
                Deadline changes are announced on the announcements page and by
                email to registered authors. The timeline updates as soon as a
                date is approved.
              </p>
            </div>
          </div>
        </section>

        <CtaBand
          title="Be ready when submissions open"
          description="Prepare your abstract in the official template now, and check the submission guidelines so your paper is ready for the opening date."
          primary={{ label: "Submission guidelines", href: "/submission" }}
          secondary={{ label: "Call for papers", href: "/call-for-papers" }}
          note={`Questions about deadlines: ${site.contact.email}`}
        />
      </main>
      <SiteFooter />
    </>
  );
}
