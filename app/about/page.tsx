import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Compass, Flag } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { CtaBand } from "@/components/ui/cta-band";
import { ButtonLink } from "@/components/ui/button-link";
import { site, tracks } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "About ATED 2027 — the International Conference on Artificial Intelligence, Technology, Engineering and Design, hosted by VIT-AP University in Amaravati, India.",
};

const objectives = [
  {
    title: "Present rigorous, peer-reviewed research",
    text: "Provide an international forum for original work across artificial intelligence, mechanical, electrical and civil engineering, and AI design.",
  },
  {
    title: "Connect disciplines that rarely meet",
    text: "Place technical, applied and creative research in a single programme so that methods move between fields rather than staying inside them.",
  },
  {
    title: "Strengthen international collaboration",
    text: "Build durable research links between universities and industry partners across Asia, Europe and North America.",
  },
  {
    title: "Translate research into practice",
    text: "Give applied work an audience of industry practitioners, and give industry problems a route into academic research.",
  },
];

const impact = [
  { value: "05", label: "Research tracks", note: "AI to design practice" },
  { value: "26", label: "Keynote faculty", note: "Published directory" },
  { value: "09", label: "Countries represented", note: "Speaker affiliations" },
  { value: "ISBN", label: "Peer-reviewed proceedings", note: "Subject to quality" },
];

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          eyebrow="About the conference"
          breadcrumb="About"
          title={
            <>
              A forum for research
              <br />
              that leaves the page
            </>
          }
          description="ATED is an international conference on artificial intelligence, technology, engineering and design. The 2027 edition is hosted by VIT-AP University in Amaravati, Andhra Pradesh."
          image={{
            src: "/images/architecture.jpg",
            alt: "Contemporary university architecture in daylight",
          }}
        />

        <section className="py-20 sm:py-24 lg:py-28">
          <div className="shell">
            <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
              <div>
                <SectionHeading
                  eyebrow="About ATED 2027"
                  title="An academic conference built around exchange"
                  description="ATED brings together researchers, academics and industry practitioners to present peer-reviewed work, test methods against other disciplines, and turn findings into practical impact."
                />
                <div className="mt-7 space-y-5 text-[0.95rem] leading-[1.85] text-body">
                  <p>
                    The conference is convened by {site.hostLong} with partner
                    institutions across Asia, Europe and North America. It is
                    organised around five research tracks that share a common
                    programme: Artificial Intelligence, Mechanical Engineering,
                    Electrical &amp; Electronics Engineering, Civil Engineering
                    and AI Design.
                  </p>
                  <p>
                    ATED 2027 follows the format established by the conference
                    series — keynotes, parallel technical sessions, workshops,
                    a poster and demonstration exhibition, and a technical tour.
                    Accepted full papers are published in peer-reviewed
                    proceedings with an ISBN, subject to relevance and quality.
                  </p>
                </div>

                <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <ButtonLink href="/call-for-papers">Call for papers</ButtonLink>
                  <ButtonLink href="/speakers" variant="outline">
                    Keynote faculty
                  </ButtonLink>
                </div>
              </div>

              <Reveal y={24} className="relative">
                <div className="relative mx-auto max-w-[26rem] lg:max-w-none">
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-4 -right-4 h-[92%] w-[88%] border border-line"
                  />
                  <figure className="relative aspect-[4/4.3] w-full overflow-hidden rounded-tl-[6rem] rounded-br-[2rem] bg-mist">
                    <Image
                      src="/images/conference-hall.jpg"
                      alt="Delegates at an academic conference in a university hall"
                      fill
                      sizes="(max-width: 1024px) 90vw, 40vw"
                      className="object-cover"
                    />
                  </figure>
                  <div className="absolute -left-3 bottom-6 max-w-[13rem] border-l-2 border-cyan bg-white px-4 py-3 shadow-[0_20px_45px_-30px_rgba(16,42,67,0.6)]">
                    <p className="text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-muted">
                      Host institution
                    </p>
                    <p className="mt-1 font-display text-[0.88rem] font-bold leading-snug text-navy">
                      {site.host}
                    </p>
                    <p className="mt-0.5 text-[0.7rem] text-body">
                      {site.venue.display}
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="border-y border-line bg-mist/60 py-20 sm:py-24">
          <div className="shell">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              <Reveal y={18}>
                <div className="flex h-full flex-col border border-line bg-white p-7 sm:p-9">
                  <span className="flex size-11 items-center justify-center border border-line bg-mist text-royal">
                    <Compass className="size-5" strokeWidth={1.6} />
                  </span>
                  <h2 className="mt-5 font-display text-[1.5rem] font-semibold leading-tight">
                    Vision
                  </h2>
                  <p className="mt-3 text-[0.92rem] leading-[1.8] text-body">
                    A research community in which artificial intelligence is
                    treated as a shared instrument rather than a single
                    discipline — developed with engineers, designers and applied
                    scientists, and judged by what it makes possible.
                  </p>
                  <p className="mt-4 border-l-2 border-cyan pl-4 font-display text-[0.95rem] leading-relaxed text-navy">
                    “{site.theme}”
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.08} y={18}>
                <div className="flex h-full flex-col border border-line bg-white p-7 sm:p-9">
                  <span className="flex size-11 items-center justify-center border border-line bg-mist text-royal">
                    <Flag className="size-5" strokeWidth={1.6} />
                  </span>
                  <h2 className="mt-5 font-display text-[1.5rem] font-semibold leading-tight">
                    Mission
                  </h2>
                  <p className="mt-3 text-[0.92rem] leading-[1.8] text-body">
                    To run a rigorous, internationally reviewed conference that
                    is genuinely useful to authors: clear submission routes,
                    substantive review, a well-structured programme, and
                    proceedings that record the work presented.
                  </p>
                  <p className="mt-4 text-[0.78rem] leading-relaxed text-muted">
                    The 2027 theme is pending confirmation by the organising
                    committee; the wording above is carried from the conference
                    series.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="mt-16">
              <SectionHeading
                eyebrow="Conference objectives"
                title="What the conference sets out to do"
              />
              <ol className="mt-9 grid gap-px border border-line bg-line sm:grid-cols-2">
                {objectives.map((objective, index) => (
                  <li key={objective.title} className="bg-white p-6 sm:p-7">
                    <div className="flex items-start gap-4">
                      <span className="font-display text-[0.6rem] font-bold tracking-[0.12em] text-cyan">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="font-display text-[1rem] font-semibold leading-snug">
                          {objective.title}
                        </h3>
                        <p className="mt-2 text-[0.85rem] leading-relaxed text-body">
                          {objective.text}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="py-20 sm:py-24">
          <div className="shell">
            <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
              <Reveal y={20}>
                <figure className="relative aspect-[4/3.1] w-full overflow-hidden rounded-[46%_54%_48%_52%/56%_44%_56%_44%] bg-mist">
                  <Image
                    src="/images/research-lab.jpg"
                    alt="Researcher working with an AI system in a university laboratory"
                    fill
                    sizes="(max-width: 1024px) 92vw, 42vw"
                    className="object-cover"
                  />
                </figure>
              </Reveal>
              <div>
                <SectionHeading
                  eyebrow="Research & innovation impact"
                  title="From proceedings to practice"
                  description="The conference is designed so that presented work has somewhere to go afterwards: into proceedings, into collaborations, and into applied projects with partner institutions."
                />
                <dl className="mt-9 grid grid-cols-2 gap-px border border-line bg-line">
                  {impact.map((item) => (
                    <div key={item.label} className="bg-white p-5">
                      <dt className="text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-muted">
                        {item.label}
                      </dt>
                      <dd className="mt-1.5 font-display text-[1.5rem] font-bold leading-none text-navy">
                        {item.value}
                      </dd>
                      <dd className="mt-2 text-[0.7rem] leading-snug text-body/85">
                        {item.note}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-5 text-[0.72rem] leading-relaxed text-muted">
                  Figures reflect the published ATED speaker directory and
                  research tracks. No acceptance rate or indexing claim is made
                  on this site.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-line bg-mist/60 py-20 sm:py-24">
          <div className="shell">
            <div className="grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:gap-16">
              <div>
                <SectionHeading
                  eyebrow="Host university"
                  title="VIT-AP University"
                  description="VIT-AP University is part of the Vellore Institute of Technology group, established in Andhra Pradesh as a residential, research-intensive university."
                />
                <div className="mt-6 space-y-4 text-[0.93rem] leading-[1.85] text-body">
                  <p>
                    The university campus is located at Inavolu in the Amaravati
                    capital region, on the banks of the Krishna river and
                    connected by road to Vijayawada. Schools across engineering,
                    computing, sciences, business and law sit on a single
                    walkable campus.
                  </p>
                  <p>
                    ATED 2027 is convened with the university&apos;s academic
                    leadership and its research centres, alongside the partner
                    institutions of the conference series.
                  </p>
                </div>
                <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
                  <Link href="/venue" className="link-underline text-[0.85rem]">
                    Venue &amp; travel
                    <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
                  </Link>
                  <Link href="/committees" className="link-underline text-[0.85rem]">
                    Committees
                    <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
                  </Link>
                </div>
              </div>

              <Reveal delay={0.1} y={18}>
                <div className="border border-line bg-white p-6">
                  <Image
                    src="/images/partners/vit-ap.png"
                    alt="VIT-AP University"
                    width={150}
                    height={60}
                    className="h-11 w-auto object-contain"
                  />
                  <dl className="mt-6 space-y-4 border-t border-line pt-5 text-[0.8rem]">
                    <div>
                      <dt className="text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-muted">
                        Campus
                      </dt>
                      <dd className="mt-1 leading-snug text-navy">
                        {site.venue.address}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-muted">
                        Conference edition
                      </dt>
                      <dd className="mt-1 leading-snug text-navy">
                        ATED 2027 · {site.dates.display}
                      </dd>
                    </div>
                  </dl>
                </div>
              </Reveal>
            </div>

            <div className="mt-16 border-t border-line pt-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <span className="eyebrow">Previous editions</span>
                  <h2 className="mt-4 font-display text-[1.5rem] font-semibold leading-tight">
                    The conference series
                  </h2>
                  <p className="mt-2 max-w-xl text-[0.88rem] leading-relaxed text-body">
                    The previous edition ran {site.previousEdition}. Programme
                    details and published facts are collected in the editions
                    archive.
                  </p>
                </div>
                <Link
                  href="/previous-editions"
                  className="link-underline shrink-0 text-[0.85rem]"
                >
                  Previous editions
                  <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
                </Link>
              </div>

              <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {tracks.map((track) => (
                  <div
                    key={track.id}
                    className="border-t border-navy/15 pt-3 text-[0.78rem] leading-snug text-body"
                  >
                    <span className="mr-2 font-display text-[0.6rem] font-bold text-cyan">
                      {track.index}
                    </span>
                    {track.title}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <CtaBand
          title="Contribute to the 2027 programme"
          description="Submit original research across five tracks, or join as a delegate for three days of keynotes, technical sessions and workshops at VIT-AP University."
          primary={{ label: "Call for papers", href: "/call-for-papers" }}
          secondary={{ label: "Registration", href: "/registration" }}
        />
      </main>
      <SiteFooter />
    </>
  );
}
