import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { FaqExplorer } from "@/components/pages/faq-explorer";
import { CtaBand } from "@/components/ui/cta-band";
import { faqs, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about ATED 2027: the conference, paper submission, research tracks, registration, publications, accommodation and attendance.",
};

export default function FaqPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          eyebrow="FAQ"
          breadcrumb="FAQ"
          title={
            <>
              Questions,
              <br />
              answered
            </>
          }
          description={`${faqs.length} answers covering the conference, submissions, tracks, registration, publications, accommodation and attendance. Search or filter by category.`}
          compact
        />

        <section className="py-16 sm:py-20 lg:py-24">
          <div className="shell">
            <SectionHeading
              eyebrow="Help centre"
              title="Find an answer"
              description="Answers reflect published conference information. Where a 2027 decision is still pending, the answer says so rather than guessing."
            />

            <div className="mt-12">
              <FaqExplorer />
            </div>

            <div className="mt-16 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-xl text-[0.85rem] leading-relaxed text-body">
                Cannot find the answer? The secretariat replies to questions about
                submissions, registration and travel.
              </p>
              <a
                href={`mailto:${site.contact.email}?subject=ATED%202027%20question`}
                className="link-underline shrink-0 text-[0.85rem]"
              >
                Email the secretariat
                <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
              </a>
            </div>
          </div>
        </section>

        <CtaBand
          title="Still deciding?"
          description="Read the call for papers, check the submission guidelines, or contact the team with a specific question."
          primary={{ label: "Call for papers", href: "/call-for-papers" }}
          secondary={{ label: "Contact", href: "/contact" }}
        />
      </main>
      <SiteFooter />
    </>
  );
}
