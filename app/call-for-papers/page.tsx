import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Download,
  FileText,
  Info,
  ScrollText,
  Send,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { CtaBand } from "@/components/ui/cta-band";
import { ButtonLink } from "@/components/ui/button-link";
import { milestones, site, submissionGuide, tracks } from "@/lib/content";

export const metadata: Metadata = {
  title: "Call for papers",
  description:
    "Submit original research to ATED 2027. Five research tracks, two-step abstract and full-paper submission, international peer review and peer-reviewed proceedings.",
};

const categories = [
  {
    title: "Abstract submission",
    text: "The first stage. A structured abstract states the problem, method, results and contribution. Each submission is acknowledged with a submission ID.",
    note: "Open to all five tracks",
  },
  {
    title: "Full paper submission",
    text: "The second stage. Authors upload the complete paper in the official template using the submission ID issued at abstract stage.",
    note: "Required for proceedings",
  },
  {
    title: "Technical sessions & posters",
    text: "Accepted papers are allocated to a technical session in their track. Poster and demonstration slots are offered where the committee considers them a better fit.",
    note: "Allocation by the committee",
  },
];

export default function CallForPapersPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          eyebrow="Call for papers"
          breadcrumb="Call for papers"
          title={
            <>
              Call for
              <br />
              papers 2027
            </>
          }
          description="ATED 2027 invites original, unpublished research across artificial intelligence, engineering and design. Submissions are reviewed by an international scientific committee."
          image={{
            src: "/images/research-lab.jpg",
            alt: "Research laboratory with AI computing equipment",
          }}
          aside={
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={site.links.submit} external>
                Submit Your Paper
              </ButtonLink>
              <ButtonLink
                href={site.links.templates}
                external
                variant="outline"
                icon={<Download className="size-4" strokeWidth={1.75} />}
              >
                Paper templates
              </ButtonLink>
            </div>
          }
        />

        <section className="py-20 sm:py-24">
          <div className="shell">
            <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
              <div>
                <SectionHeading
                  eyebrow="The call"
                  title="Research that crosses disciplines"
                  description="The conference looks for work that is methodologically sound, clearly presented and relevant to its track — whether it is a new model, a manufacturing advance, a structural study or a design investigation."
                />
                <div className="mt-7 space-y-4 text-[0.94rem] leading-[1.85] text-body">
                  <p>
                    Authors submit an abstract first and then a full paper.
                    Both stages are required for publication in the
                    proceedings, and the submission ID issued at abstract stage
                    carries through to the final paper.
                  </p>
                  <p>
                    Work spanning more than one track is welcome. Authors should
                    choose the track closest to the primary contribution and
                    explain the relationship in the submission form.
                  </p>
                </div>
                <p className="mt-6 flex items-start gap-2.5 border border-line bg-mist/60 px-4 py-3.5 text-[0.78rem] leading-relaxed text-body">
                  <Info className="mt-px size-3.5 shrink-0 text-royal" strokeWidth={1.75} />
                  The 2027 submission window, portal and templates are published
                  with the official call. Dates marked &ldquo;to be
                  announced&rdquo; are not yet confirmed.
                </p>
              </div>

              <Reveal y={18} className="lg:sticky lg:top-24 lg:self-start">
                <div className="border border-line bg-mist/50 p-6 sm:p-7">
                  <div className="flex items-center gap-3 border-b border-line pb-4">
                    <FileText className="size-4 text-royal" strokeWidth={1.75} />
                    <h2 className="font-display text-[0.62rem] font-bold uppercase tracking-[0.18em] text-navy">
                      At a glance
                    </h2>
                  </div>
                  <dl className="mt-4 space-y-3.5 text-[0.8rem]">
                    <div className="flex justify-between gap-4">
                      <dt className="text-muted">Tracks</dt>
                      <dd className="text-right font-medium text-navy">05</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-muted">Language</dt>
                      <dd className="text-right font-medium text-navy">English</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-muted">Review</dt>
                      <dd className="text-right font-medium text-navy">
                        Peer reviewed
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-muted">Proceedings</dt>
                      <dd className="text-right font-medium text-navy">
                        ISBN, subject to quality
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 border-t border-line pt-3.5">
                      <dt className="text-muted">Submission deadline</dt>
                      <dd className="text-right font-medium text-royal">
                        To be announced
                      </dd>
                    </div>
                  </dl>
                  <a
                    href={site.links.submit}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-5 flex min-h-11 w-full items-center justify-center gap-2 rounded-[3px] bg-navy px-4 py-2.5 text-[0.8rem] font-semibold text-white transition-all duration-300 hover:-translate-y-px hover:bg-navy-soft"
                  >
                    Submit your paper
                    <ArrowUpRight
                      className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      strokeWidth={1.75}
                    />
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="border-y border-line bg-mist/60 py-20 sm:py-24">
          <div className="shell">
            <SectionHeading
              eyebrow="Research areas"
              title="Five tracks, one programme"
              description="Topics listed are those of the ATED research tracks. Authors may propose a topic adjacent to those listed where it fits the track's scope."
              action={
                <ButtonLink href="/tracks" variant="outline">
                  Explore tracks
                </ButtonLink>
              }
            />

            <div className="mt-12 divide-y divide-line border-y border-line">
              {tracks.map((track, index) => (
                <Reveal key={track.id} delay={index * 0.04} y={14}>
                  <article className="grid gap-4 py-7 md:grid-cols-[auto_0.8fr_1.2fr] md:gap-8">
                    <span className="font-display text-[0.7rem] font-bold tracking-[0.1em] text-cyan md:pt-1">
                      {track.index}
                    </span>
                    <div>
                      <h3 className="font-display text-[1.15rem] font-semibold leading-snug tracking-[-0.02em]">
                        {track.title}
                      </h3>
                      <p className="mt-1.5 text-[0.72rem] uppercase tracking-[0.1em] text-muted">
                        {track.theme}
                      </p>
                    </div>
                    <ul className="flex flex-wrap gap-x-5 gap-y-1.5">
                      {track.topics.slice(0, 5).map((topic) => (
                        <li
                          key={topic}
                          className="text-[0.8rem] leading-snug text-body before:mr-1.5 before:text-line before:content-['/']"
                        >
                          {topic}
                        </li>
                      ))}
                      {track.topics.length > 5 ? (
                        <li className="text-[0.8rem] text-muted">
                          +{track.topics.length - 5} more
                        </li>
                      ) : null}
                    </ul>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 sm:py-24">
          <div className="shell">
            <SectionHeading
              eyebrow="Submission categories"
              title="How work is submitted"
              description="Two submission stages, one review process. Publication in the proceedings requires both an accepted abstract and an accepted full paper."
            />
            <div className="mt-10 grid gap-px border border-line bg-line md:grid-cols-3">
              {categories.map((category, index) => (
                <div key={category.title} className="flex flex-col bg-white p-6 sm:p-7">
                  <span className="text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-royal">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-display text-[1.05rem] font-semibold leading-snug">
                    {category.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-[0.85rem] leading-[1.75] text-body">
                    {category.text}
                  </p>
                  <p className="mt-4 border-t border-line pt-3 text-[0.62rem] font-medium uppercase tracking-[0.12em] text-muted">
                    {category.note}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
              <div>
                <h2 className="flex items-center gap-2.5 font-display text-[1.35rem] font-semibold">
                  <ScrollText className="size-4 text-royal" strokeWidth={1.75} />
                  Paper requirements
                </h2>
                <ul className="mt-5 space-y-3 border-t border-line pt-5">
                  {submissionGuide.manuscript.map((item) => (
                    <li key={item} className="flex gap-3">
                      <Check className="mt-1 size-3.5 shrink-0 text-cyan" strokeWidth={2.25} />
                      <span className="text-[0.855rem] leading-[1.75] text-body">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-display text-[1.35rem] font-semibold">
                  Important submission dates
                </h2>
                <ol className="mt-5 border-t border-line">
                  {milestones.slice(0, 5).map((milestone) => (
                    <li
                      key={milestone.key}
                      className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line py-3"
                    >
                      <span className="text-[0.83rem] text-navy">
                        {milestone.label}
                      </span>
                      <span className="text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-royal">
                        {milestone.value}
                      </span>
                    </li>
                  ))}
                </ol>
                <Link
                  href="/important-dates"
                  className="link-underline mt-5 text-[0.82rem]"
                >
                  Full timeline
                  <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-line bg-mist/60 py-20 sm:py-24">
          <div className="shell">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <SectionHeading
                  eyebrow="Peer review"
                  title="A substantive review, not a formality"
                  description="Reviews assess originality, rigour, relevance and clarity. Decisions are made by the scientific committee and confirmed by the conference chairs."
                />
                <ul className="mt-7 space-y-3.5">
                  {submissionGuide.review.map((item) => (
                    <li key={item} className="flex gap-3 border-b border-line pb-3.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan"
                      />
                      <span className="text-[0.855rem] leading-[1.75] text-body">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <SectionHeading
                  eyebrow="Publication"
                  title="Proceedings with an ISBN"
                  description="Full papers presented at ATED are published in peer-reviewed conference proceedings with an ISBN, subject to the relevance of the topic and the quality of the paper."
                />
                <div className="mt-7 border border-line bg-white p-6">
                  <p className="text-[0.85rem] leading-[1.8] text-body">
                    No acceptance rate, indexing status, publisher or
                    publication guarantee is claimed on this page. The 2027
                    publisher and production arrangements will be published only
                    once confirmed by the host institution.
                  </p>
                  <Link
                    href="/about#publication"
                    className="link-underline mt-4 text-[0.82rem]"
                  >
                    Publication policy
                    <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 sm:py-24">
          <div className="shell">
            <div className="grid gap-12 lg:grid-cols-[1fr_0.75fr] lg:gap-16">
              <div>
                <SectionHeading
                  eyebrow="Submission instructions"
                  title="Submit in six steps"
                />
                <ol className="mt-9 grid gap-px border border-line bg-line sm:grid-cols-2">
                  {submissionGuide.steps.map((step) => (
                    <li key={step.index} className="bg-white p-5 sm:p-6">
                      <span className="font-display text-[0.6rem] font-bold tracking-[0.12em] text-cyan">
                        {step.index}
                      </span>
                      <h3 className="mt-2 font-display text-[0.95rem] font-semibold leading-snug">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-[0.82rem] leading-[1.7] text-body">
                        {step.text}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="flex flex-col gap-4">
                <div className="border border-line bg-navy p-6 text-white sm:p-7">
                  <span className="text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-cyan">
                    Ready to submit
                  </span>
                  <h2 className="mt-3 font-display text-[1.35rem] font-semibold leading-tight text-white">
                    Official submission portal
                  </h2>
                  <p className="mt-3 text-[0.83rem] leading-relaxed text-white/70">
                    Submission and registration are handled by the official
                    conference portal. The 2027 forms open with the call for
                    papers.
                  </p>
                  <a
                    href={site.links.submit}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-[3px] bg-white px-5 py-3 text-[0.8rem] font-semibold text-navy transition-colors hover:bg-mist"
                  >
                    <Send className="size-4" strokeWidth={1.75} />
                    Go to submission portal
                  </a>
                </div>

                <div className="border border-line bg-white p-6">
                  <h2 className="font-display text-[0.95rem] font-semibold">
                    Author guidelines &amp; templates
                  </h2>
                  <p className="mt-2 text-[0.8rem] leading-relaxed text-body">
                    Download the official abstract and full-paper templates
                    before preparing your submission.
                  </p>
                  <div className="mt-4 flex flex-col gap-2">
                    <a
                      href={site.links.templates}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-11 items-center justify-between gap-3 border border-line px-3.5 py-2.5 text-[0.8rem] font-medium text-navy transition-colors hover:bg-mist"
                    >
                      Abstract &amp; full-paper templates
                      <Download className="size-3.5 text-royal" strokeWidth={1.75} />
                    </a>
                    <a
                      href={site.links.official}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-11 items-center justify-between gap-3 border border-line px-3.5 py-2.5 text-[0.8rem] font-medium text-navy transition-colors hover:bg-mist"
                    >
                      Official author guidelines
                      <ArrowUpRight className="size-3.5 text-royal" strokeWidth={1.75} />
                    </a>
                  </div>
                  <p className="mt-3 text-[0.68rem] leading-relaxed text-muted">
                    Documents are the published conference templates. 2027
                    versions replace them when released.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <CtaBand
          title="Submit your paper to ATED 2027"
          description="Original research across five tracks, reviewed internationally and presented at VIT-AP University in October 2027."
          primary={{ label: "Submit Your Paper", href: site.links.submit, external: true }}
          secondary={{ label: "Submission guidelines", href: "/submission" }}
        />
      </main>
      <SiteFooter />
    </>
  );
}
