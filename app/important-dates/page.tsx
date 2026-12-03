import type { Metadata } from "next";
import { ArrowUpRight, Info } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { DatesTable } from "@/components/dates-table";
import { CtaBand } from "@/components/ui/cta-band";
import { milestones, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Important dates",
  description:
    "The ATED 2027 conference schedule: call for papers, submission opening and deadline, acceptance notification, camera-ready, registration deadlines and conference dates.",
};

export default function ImportantDatesPage() {
  const confirmed = milestones.filter((milestone) => milestone.date).length;

  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          eyebrow="Important dates"
          breadcrumb="Important dates"
          title="The 2027 schedule"
          description="Every milestone from the call for papers to the conference itself, in the order it happens. Dates appear here only after the organising committee confirms them."
          compact
        />

        <section className="py-14 sm:py-16 lg:py-20">
          <div className="shell">
            <SectionHeading
              eyebrow="Deadlines"
              title="Every date that matters"
              description="One schedule for authors, reviewers and delegates. Each row is updated in place, so the page can be checked at a glance."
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

            <DatesTable className="mt-10" />

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <p className="flex items-start gap-2.5 text-[0.8rem] leading-relaxed text-body">
                <Info
                  className="mt-px size-4 shrink-0 text-royal"
                  strokeWidth={1.75}
                />
                <span>
                  <span className="font-medium text-navy">
                    All 2027 dates are pending confirmation.
                  </span>{" "}
                  For reference, the previous edition ran {site.previousEdition}.
                </span>
              </p>
              <p className="text-[0.8rem] leading-relaxed text-muted">
                {confirmed === 0
                  ? "No 2027 deadline has been published yet. Deadline changes are announced on the announcements page and by email to registered authors."
                  : "Deadline changes are announced on the announcements page and by email to registered authors."}
              </p>
            </div>
          </div>
        </section>

        <CtaBand
          title="Be ready when submissions open"
          description="Prepare your abstract in the official template now, and read the submission guidelines so your paper is ready for the opening date."
          primary={{ label: "Submission guidelines", href: "/submission" }}
          secondary={{ label: "Call for papers", href: "/call-for-papers" }}
          note={`Questions about deadlines: ${site.contact.email}`}
        />
      </main>
      <SiteFooter />
    </>
  );
}
