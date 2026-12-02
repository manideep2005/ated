import type { Metadata } from "next";
import { ArrowUpRight, Download, FileCheck2, Info, LayoutTemplate } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Accordion } from "@/components/ui/accordion";
import { CtaBand } from "@/components/ui/cta-band";
import { faqs, site, submissionGuide } from "@/lib/content";

export const metadata: Metadata = {
  title: "Submission guidelines",
  description:
    "Author information centre for ATED 2027: submission process, manuscript preparation, formatting, templates, file requirements, review, camera-ready submission and FAQs.",
};

const submissionFaqs = faqs.filter((faq) =>
  ["Submission", "Publication", "Review"].includes(faq.category),
);

export default function SubmissionPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          eyebrow="For authors"
          breadcrumb="Submission guidelines"
          title={
            <>
              Submission
              <br />
              guidelines
            </>
          }
          description="Everything needed to prepare and submit a paper to ATED 2027: the two-stage process, manuscript and file requirements, templates, review, and camera-ready submission."
          aside={
            <div className="flex flex-wrap gap-3">
              <a
                href={site.links.templates}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2.5 rounded-[3px] bg-navy px-6 py-3.5 text-[0.9rem] font-semibold text-white transition-colors hover:bg-navy-soft"
              >
                <Download className="size-4" strokeWidth={1.75} />
                Download templates
              </a>
              <a
                href={site.links.submit}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2.5 rounded-[3px] border border-line bg-white px-6 py-3.5 text-[0.9rem] font-semibold text-navy transition-colors hover:border-navy/40 hover:bg-mist"
              >
                Submission portal
                <ArrowUpRight className="size-4" strokeWidth={1.75} />
              </a>
            </div>
          }
        />

        <section className="py-20 sm:py-24">
          <div className="shell">
            <SectionHeading
              eyebrow="Process overview"
              title="From abstract to camera-ready"
              description="ATED uses a two-stage submission. The abstract establishes relevance and scope; the full paper is what enters peer review and the proceedings."
            />

            <ol className="mt-12 grid gap-px border border-line bg-line md:grid-cols-3">
              {submissionGuide.steps.map((step) => (
                <li key={step.index} className="bg-white p-6 sm:p-7">
                  <span className="font-display text-[0.62rem] font-bold tracking-[0.12em] text-cyan">
                    {step.index}
                  </span>
                  <h3 className="mt-2.5 font-display text-[1rem] font-semibold leading-snug">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[0.83rem] leading-[1.7] text-body">
                    {step.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="border-y border-line bg-mist/60 py-20 sm:py-24">
          <div className="shell">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <h2 className="flex items-center gap-2.5 font-display text-[1.4rem] font-semibold">
                  <FileCheck2 className="size-4 text-royal" strokeWidth={1.75} />
                  Manuscript preparation
                </h2>
                <ul className="mt-6 space-y-4">
                  {submissionGuide.manuscript.map((item) => (
                    <li key={item} className="flex gap-3 border-b border-line pb-4">
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan"
                      />
                      <span className="text-[0.87rem] leading-[1.75] text-body">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-display text-[1.4rem] font-semibold">
                  Formatting guidelines
                </h2>
                <ul className="mt-6 space-y-4">
                  {submissionGuide.formatting.map((item) => (
                    <li key={item} className="flex gap-3 border-b border-line pb-4">
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan"
                      />
                      <span className="text-[0.87rem] leading-[1.75] text-body">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-16 grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-16">
              <Reveal y={16}>
                <div className="h-full border border-line bg-white p-6 sm:p-8">
                  <div className="flex items-center gap-3">
                    <LayoutTemplate className="size-4 text-royal" strokeWidth={1.75} />
                    <h2 className="font-display text-[1.05rem] font-semibold">
                      Paper templates
                    </h2>
                  </div>
                  <p className="mt-3 text-[0.85rem] leading-[1.8] text-body">
                    Use the official templates for both stages. The abstract
                    template governs the first submission; the full-paper
                    template governs review and camera-ready formatting.
                  </p>
                  <a
                    href={site.links.templates}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex min-h-11 w-full items-center justify-between gap-3 border border-line px-4 py-3 text-[0.82rem] font-semibold text-navy transition-colors hover:bg-mist"
                  >
                    Abstract &amp; full-paper templates
                    <Download className="size-4 text-royal" strokeWidth={1.75} />
                  </a>
                  <p className="mt-3 flex items-start gap-2 text-[0.68rem] leading-relaxed text-muted">
                    <Info className="mt-px size-3 shrink-0" strokeWidth={1.75} />
                    Linked documents are the published conference templates. They
                    are replaced when the 2027 versions are released.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.08} y={16}>
                <div className="h-full border border-line bg-white p-6 sm:p-8">
                  <h2 className="font-display text-[1.05rem] font-semibold">
                    File requirements
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {submissionGuide.files.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-[0.45rem] size-1 shrink-0 rounded-full bg-cyan"
                        />
                        <span className="text-[0.84rem] leading-[1.7] text-body">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="py-20 sm:py-24">
          <div className="shell">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <SectionHeading
                  eyebrow="Review & notification"
                  title="How decisions are made"
                />
                <ul className="mt-7 space-y-3.5">
                  {submissionGuide.review.map((item, index) => (
                    <li key={item} className="flex gap-4 border-b border-line pb-3.5">
                      <span className="font-display text-[0.6rem] font-bold tracking-[0.1em] text-cyan">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[0.86rem] leading-[1.75] text-body">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <SectionHeading
                  eyebrow="Camera-ready"
                  title="After acceptance"
                />
                <ul className="mt-7 space-y-3.5">
                  {submissionGuide.cameraReady.map((item, index) => (
                    <li key={item} className="flex gap-4 border-b border-line pb-3.5">
                      <span className="font-display text-[0.6rem] font-bold tracking-[0.1em] text-cyan">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[0.86rem] leading-[1.75] text-body">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
                <a
                  href={site.links.official}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline mt-6 text-[0.82rem]"
                >
                  Official submission terms
                  <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-line bg-mist/60 py-20 sm:py-24">
          <div className="shell">
            <SectionHeading
              eyebrow="Frequently asked"
              title="Submission questions"
              description="Answers based on published conference policy. Anything still being decided is labelled rather than guessed."
            />
            <div className="mt-10 grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
              <div className="h-fit border border-line bg-white p-6">
                <p className="font-display text-[0.95rem] font-semibold text-navy">
                  Still unsure?
                </p>
                <p className="mt-2 text-[0.82rem] leading-relaxed text-body">
                  Write to the conference secretariat with your submission ID and
                  a short description of the question.
                </p>
                <a
                  href={`mailto:${site.contact.email}?subject=ATED%202027%20submission%20question`}
                  className="link-underline mt-4 text-[0.82rem]"
                >
                  {site.contact.email}
                </a>
              </div>
              <Accordion items={submissionFaqs} />
            </div>
          </div>
        </section>

        <CtaBand
          title="Prepare your submission"
          description="Download the templates, prepare your abstract, and submit through the official conference portal."
          primary={{ label: "Submit Your Paper", href: site.links.submit, external: true }}
          secondary={{ label: "Important dates", href: "/important-dates" }}
        />
      </main>
      <SiteFooter />
    </>
  );
}
