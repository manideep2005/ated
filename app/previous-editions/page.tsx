import type { Metadata } from "next";
import { ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { CtaBand } from "@/components/ui/cta-band";
import { partners, previousEditions, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Previous editions",
  description:
    "The ATED conference archive: the 2026 edition at Saigon Technology University, with published facts, programme outline and partner institutions.",
};

export default function PreviousEditionsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          eyebrow="Archive"
          breadcrumb="Previous editions"
          title={
            <>
              Previous
              <br />
              editions
            </>
          }
          description="A record of the conference series. Published facts, programme outlines and institutional partners are listed as recorded by the conference secretariat."
          compact
        />

        <section className="py-16 sm:py-20 lg:py-24">
          <div className="shell">
            <SectionHeading
              eyebrow="Editions"
              title="The conference series"
              description="The ATED series began with the 2026 edition. Later editions are added here as they conclude and their records are approved."
            />

            <div className="mt-12 space-y-14">
              {previousEditions.map((edition, index) => (
                <Reveal key={edition.year} y={20}>
                  <article className="grid gap-8 border-t border-navy/15 pt-8 lg:grid-cols-[0.32fr_1fr] lg:gap-14">
                    <div>
                      <p className="font-display text-[clamp(3rem,7vw,4.6rem)] font-extrabold leading-none tracking-[-0.05em] text-navy">
                        {edition.year}
                      </p>
                      <p className="mt-3 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-royal">
                        Edition {String(index + 1).padStart(2, "0")}
                      </p>
                      <dl className="mt-6 space-y-3 border-t border-line pt-5 text-[0.78rem]">
                        <div className="flex gap-2.5">
                          <CalendarDays className="mt-0.5 size-3.5 shrink-0 text-cyan" strokeWidth={1.75} />
                          <div>
                            <dt className="sr-only">Dates</dt>
                            <dd className="text-body">{edition.dates}</dd>
                          </div>
                        </div>
                        <div className="flex gap-2.5">
                          <MapPin className="mt-0.5 size-3.5 shrink-0 text-cyan" strokeWidth={1.75} />
                          <div>
                            <dt className="sr-only">Host</dt>
                            <dd className="leading-relaxed text-body">{edition.host}</dd>
                          </div>
                        </div>
                      </dl>
                    </div>

                    <div>
                      <h3 className="font-display text-[1.4rem] font-semibold leading-tight">
                        {edition.title}
                      </h3>
                      <p className="mt-2 border-l-2 border-cyan pl-3 font-display text-[0.92rem] leading-relaxed text-navy/85">
                        “{edition.theme}”
                      </p>
                      <p className="mt-4 max-w-2xl text-[0.9rem] leading-[1.85] text-body">
                        {edition.summary}
                      </p>

                      <dl className="mt-7 grid grid-cols-2 gap-px border border-line bg-line lg:grid-cols-4">
                        {edition.facts.map((fact) => (
                          <div key={fact.label} className="bg-white p-4">
                            <dt className="text-[0.52rem] font-semibold uppercase tracking-[0.14em] text-muted">
                              {fact.label}
                            </dt>
                            <dd className="mt-1.5 font-display text-[0.95rem] font-bold leading-snug text-navy">
                              {fact.value}
                            </dd>
                          </div>
                        ))}
                      </dl>

                      <div className="mt-7">
                        <h4 className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-muted">
                          Programme outline
                        </h4>
                        <ul className="mt-3 divide-y divide-line border-y border-line">
                          {edition.programme.map((item) => (
                            <li key={item} className="py-2.5 text-[0.83rem] text-body">
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                        <a
                          href={site.links.programmePdf}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-underline text-[0.8rem]"
                        >
                          Previous programme PDF
                          <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
                        </a>
                        <a
                          href={site.links.official}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-underline text-[0.8rem]"
                        >
                          Edition archive
                          <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
                        </a>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            <div className="mt-16 border-t border-line pt-8">
              <h2 className="font-display text-[1.15rem] font-semibold text-navy">
                Institutions in the series
              </h2>
              <ul className="mt-5 grid gap-x-8 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {partners.map((partner) => (
                  <li
                    key={partner.name}
                    className="flex items-baseline justify-between gap-3 border-b border-line pb-2.5 text-[0.83rem]"
                  >
                    <span className="text-navy">{partner.name}</span>
                    <span className="text-[0.62rem] uppercase tracking-[0.1em] text-muted">
                      {partner.detail}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 max-w-2xl text-[0.74rem] leading-relaxed text-muted">
                Historical details are limited to published records. Attendance
                figures, acceptance rates and photographs are added only when
                supplied and approved by the organising committee.
              </p>
            </div>
          </div>
        </section>

        <CtaBand
          title="Be part of the next edition"
          description="ATED 2027 continues the series at VIT-AP University in Amaravati, Andhra Pradesh."
          primary={{ label: "About ATED 2027", href: "/about" }}
          secondary={{ label: "Call for papers", href: "/call-for-papers" }}
        />
      </main>
      <SiteFooter />
    </>
  );
}
