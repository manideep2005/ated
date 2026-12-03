import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { DatesTable } from "@/components/dates-table";
import { CtaBand } from "@/components/ui/cta-band";
import { registration, site, tracks } from "@/lib/content";

export const metadata: Metadata = {
  title: "At a glance",
  description:
    "ATED 2027 in one page: conference dates, venue, host institution, research tracks, key deadlines, registration status, publication policy and secretariat contacts.",
};

const facts = [
  { label: "Conference", value: site.officialName },
  { label: "Edition", value: "2027 — hosted by VIT-AP University" },
  { label: "Dates", value: `${site.dates.display} (${site.dates.detail.toLowerCase()})` },
  { label: "Venue", value: `${site.venue.name}, ${site.venue.display}` },
  { label: "Language", value: "English" },
  { label: "Research tracks", value: "Five: AI, mechanical, electrical, civil, AI design" },
  { label: "Submission", value: "Abstract first, then full paper" },
  { label: "Peer review", value: "Reviewed by the international scientific committee" },
  { label: "Proceedings", value: "Peer reviewed, published with an ISBN, subject to quality" },
  { label: "Registration", value: "Not yet open — 2027 rates to be set by the host" },
];

export default function AtAGlancePage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          eyebrow="At a glance"
          breadcrumb="At a glance"
          title="ATED 2027 in one page"
          description="The facts a delegate, author or partner needs, without searching the site: what the conference is, when and where it happens, how work is submitted and who to contact."
          compact
        />

        <section className="py-14 sm:py-16 lg:py-20">
          <div className="shell">
            <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
              <div>
                <SectionHeading
                  eyebrow="Conference facts"
                  title="What, when, where"
                  description="The conference identity for the 2027 edition. Items still under confirmation by the organising committee are stated as such."
                />
                <dl className="mt-8 divide-y divide-line border-y border-line">
                  {facts.map((fact) => (
                    <div
                      key={fact.label}
                      className="grid gap-1 py-3.5 sm:grid-cols-[10rem_1fr] sm:gap-6"
                    >
                      <dt className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-muted sm:pt-0.5">
                        {fact.label}
                      </dt>
                      <dd className="text-[0.875rem] leading-relaxed text-navy">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div>
                <h2 className="font-display text-[1.05rem] font-semibold text-navy">
                  Key dates
                </h2>
                <DatesTable compact className="mt-4" />
                <Link
                  href="/important-dates"
                  className="link-underline mt-5 text-[0.82rem]"
                >
                  Full schedule
                  <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
                </Link>

                <h2 className="mt-10 font-display text-[1.05rem] font-semibold text-navy">
                  Secretariat
                </h2>
                <ul className="mt-4 space-y-3.5 border-t border-line pt-4">
                  <li>
                    <a
                      href={`mailto:${site.contact.email}`}
                      className="flex items-start gap-2.5 text-[0.85rem] text-body transition-colors hover:text-navy"
                    >
                      <Mail
                        className="mt-0.5 size-3.5 shrink-0 text-cyan"
                        strokeWidth={1.75}
                      />
                      {site.contact.email}
                    </a>
                  </li>
                  <li>
                    <a
                      href={`tel:${site.contact.phone.replace(/[^+\d]/g, "")}`}
                      className="flex items-start gap-2.5 text-[0.85rem] text-body transition-colors hover:text-navy"
                    >
                      <Phone
                        className="mt-0.5 size-3.5 shrink-0 text-cyan"
                        strokeWidth={1.75}
                      />
                      {site.contact.phone}
                    </a>
                  </li>
                  <li className="flex items-start gap-2.5 text-[0.82rem] leading-relaxed text-body">
                    <MapPin
                      className="mt-0.5 size-3.5 shrink-0 text-cyan"
                      strokeWidth={1.75}
                    />
                    <span>
                      {site.venue.name}
                      <br />
                      {site.venue.address}
                    </span>
                  </li>
                </ul>
                <p className="mt-3 text-[0.72rem] leading-relaxed text-muted">
                  {site.contact.note}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-line bg-mist/60 py-14 sm:py-16 lg:py-20">
          <div className="shell">
            <SectionHeading
              eyebrow="Research tracks"
              title="Five disciplines, one programme"
              description="Original, unpublished research is invited across five tracks, each reviewed within its own field."
              action={
                <Link href="/tracks" className="link-underline text-[0.82rem]">
                  Explore tracks
                  <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
                </Link>
              }
            />
            <ol className="mt-9 divide-y divide-line border-y border-line">
              {tracks.map((track) => (
                <li
                  key={track.id}
                  className="grid gap-2 py-4 sm:grid-cols-[3rem_1fr_1fr] sm:gap-6"
                >
                  <span className="font-display text-[0.65rem] font-bold tracking-[0.1em] text-cyan sm:pt-1">
                    {track.index}
                  </span>
                  <span className="font-display text-[0.95rem] font-semibold text-navy">
                    {track.title}
                  </span>
                  <span className="text-[0.82rem] leading-snug text-body">
                    {track.topics.slice(0, 4).join(" · ")}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="py-14 sm:py-16 lg:py-20">
          <div className="shell">
            <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
              <div>
                <SectionHeading
                  eyebrow="Registration"
                  title="Delegate registration"
                  description={registration.status}
                />
                <p className="mt-5 text-[0.85rem] leading-relaxed text-body">
                  {registration.notes[0]}
                </p>
                <Link
                  href="/registration"
                  className="link-underline mt-5 text-[0.82rem]"
                >
                  Registration details
                  <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
                </Link>
              </div>

              <div>
                <h2 className="font-display text-[1.05rem] font-semibold text-navy">
                  Start here
                </h2>
                <ul className="mt-4 divide-y divide-line border-y border-line">
                  {[
                    {
                      label: "Call for papers",
                      note: "Scope, tracks and what the committee looks for",
                      href: "/call-for-papers",
                    },
                    {
                      label: "Submission guidelines",
                      note: "Templates, formatting and review process",
                      href: "/submission",
                    },
                    {
                      label: "Venue & travel",
                      note: "Getting to Amaravati and staying near campus",
                      href: "/venue",
                    },
                    {
                      label: "Committees",
                      note: "Chairs, organising and scientific committees",
                      href: "/committees",
                    },
                    {
                      label: "Contact",
                      note: "Reach the conference secretariat",
                      href: "/contact",
                    },
                  ].map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="group flex items-start justify-between gap-4 py-3.5"
                      >
                        <span>
                          <span className="block font-display text-[0.9rem] font-semibold text-navy">
                            {link.label}
                          </span>
                          <span className="mt-0.5 block text-[0.78rem] leading-snug text-body">
                            {link.note}
                          </span>
                        </span>
                        <ArrowUpRight
                          className="mt-1 size-4 shrink-0 text-cyan transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          strokeWidth={1.75}
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <CtaBand
          title="Submit your paper to ATED 2027"
          description="Original research across five tracks, reviewed internationally and presented at VIT-AP University in October 2027."
          primary={{
            label: "Call for papers",
            href: "/call-for-papers",
          }}
          secondary={{ label: "Important dates", href: "/important-dates" }}
        />
      </main>
      <SiteFooter />
    </>
  );
}
