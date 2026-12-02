import type { Metadata } from "next";
import { ArrowUpRight, Info, Users } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { CtaBand } from "@/components/ui/cta-band";
import { committeeGroups, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Committees",
  description:
    "The ATED conference chairs, organising committee and scientific committee guiding the conference series.",
};

export default function CommitteesPage() {
  const total = committeeGroups.reduce((sum, group) => sum + group.members.length, 0);

  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          eyebrow="Committees"
          breadcrumb="Committees"
          title={
            <>
              Academic
              <br />
              leadership
            </>
          }
          description="The conference is guided by chairs from the host and partner institutions, with an organising committee and a scientific committee responsible for review and the programme."
          aside={
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-line pt-5">
              <div>
                <p className="text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-muted">
                  Committee roles
                </p>
                <p className="mt-1 font-display text-[1.2rem] font-bold text-navy">
                  {committeeGroups.length}
                </p>
              </div>
              <div>
                <p className="text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-muted">
                  Members listed
                </p>
                <p className="mt-1 font-display text-[1.2rem] font-bold text-navy">
                  {total}
                </p>
              </div>
              <div>
                <p className="text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-muted">
                  Edition
                </p>
                <p className="mt-1 font-display text-[1.2rem] font-bold text-navy">
                  2027
                </p>
              </div>
            </div>
          }
        />

        <section className="py-16 sm:py-20 lg:py-24">
          <div className="shell">
            <SectionHeading
              eyebrow="Directory"
              title="Who guides the conference"
              description="Committee names, designations and institutions are shown exactly as published by the conference secretariat."
            />

            <p className="mt-6 flex max-w-3xl items-start gap-2.5 border border-line bg-mist/60 px-4 py-3.5 text-[0.78rem] leading-relaxed text-body">
              <Info className="mt-px size-3.5 shrink-0 text-royal" strokeWidth={1.75} />
              The lists below are the published ATED committee appointments. 2027
              appointments at {site.host} and any additional advisory or technical
              programme committees are published once confirmed. No member is
              listed before their appointment is confirmed.
            </p>

            <div className="mt-12 space-y-16">
              {committeeGroups.map((group, groupIndex) => (
                <section key={group.title} id={group.title.replace(/\s+/g, "-").toLowerCase()}>
                  <div className="flex flex-col gap-3 border-b border-navy/15 pb-5 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <span className="eyebrow">
                        {String(groupIndex + 1).padStart(2, "0")} · Committee
                      </span>
                      <h2 className="mt-3 font-display text-[clamp(1.5rem,3vw,2rem)] font-semibold leading-tight">
                        {group.title}
                      </h2>
                    </div>
                    <p className="max-w-md text-[0.8rem] leading-relaxed text-body sm:text-right">
                      {group.note}
                    </p>
                  </div>

                  <ul className="mt-2 divide-y divide-line">
                    {group.members.map((member, index) => (
                      <Reveal key={`${group.title}-${member.name}`} delay={index * 0.02} y={10}>
                        <li className="grid gap-1.5 py-4 sm:grid-cols-[auto_1fr_1.2fr] sm:items-baseline sm:gap-6">
                          <span className="font-display text-[0.6rem] font-bold tracking-[0.1em] text-cyan sm:w-6">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <p className="font-display text-[0.95rem] font-semibold leading-snug text-navy">
                            {member.name}
                          </p>
                          <p className="text-[0.82rem] leading-snug text-body">
                            {member.affiliation}
                          </p>
                        </li>
                      </Reveal>
                    ))}
                  </ul>
                </section>
              ))}
            </div>

            <div className="mt-16 grid gap-6 border-t border-line pt-8 md:grid-cols-3">
              {[
                {
                  title: "General chairs",
                  note: "Confirmed with the 2027 host institution.",
                },
                {
                  title: "International advisory committee",
                  note: "Advisory appointments from partner universities.",
                },
                {
                  title: "Technical programme committee",
                  note: "Track reviewers for the 2027 programme.",
                },
              ].map((item) => (
                <div key={item.title} className="border border-dashed border-line px-5 py-6">
                  <div className="flex items-center gap-2.5">
                    <Users className="size-4 text-muted" strokeWidth={1.75} />
                    <h3 className="font-display text-[0.95rem] font-semibold text-navy/80">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-[0.78rem] leading-relaxed text-muted">
                    {item.note}
                  </p>
                  <p className="mt-3 text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">
                    Appointments to be published
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-xl text-[0.8rem] leading-relaxed text-body">
                Corrections to a name, designation or institution should be sent
                to the conference secretariat.
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                <a
                  href={`mailto:${site.contact.email}?subject=ATED%202027%20committee%20correction`}
                  className="link-underline text-[0.82rem]"
                >
                  Contact the secretariat
                </a>
                <a
                  href={site.links.official}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline text-[0.82rem]"
                >
                  Official committee pages
                  <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
                </a>
              </div>
            </div>
          </div>
        </section>

        <CtaBand
          title="Work with the committee"
          description="Reviewers, session chairs and workshop organisers are appointed by the scientific committee. Write to the secretariat to express interest."
          primary={{ label: "Contact the team", href: "/contact" }}
          secondary={{ label: "Keynote speakers", href: "/speakers" }}
        />
      </main>
      <SiteFooter />
    </>
  );
}
