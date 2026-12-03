import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Info, Mail } from "lucide-react";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { SpeakerDirectory } from "@/components/pages/speaker-directory";
import { site, speakerCountries, speakers } from "@/lib/content";

export const metadata: Metadata = {
  title: "Keynote speakers",
  description:
    "The ATED keynote faculty: researchers, university leaders and industry practitioners from across Asia, Europe and North America.",
};

export default function SpeakersPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          eyebrow="Speakers"
          breadcrumb="Speakers"
          title={
            <>
              The keynote
              <br />
              faculty
            </>
          }
          description="Distinguished researchers, university leaders and industry practitioners presenting at ATED. Names, designations, institutions and portraits are published by the conference."
          image={{
            src: "/images/vitap/amphitheatre.jpg",
            alt: "Students and faculty gathered at the VIT-AP University amphitheatre",
          }}
          aside={
            <dl className="grid max-w-md grid-cols-3 gap-4 border-t border-line pt-5">
              <div>
                <dt className="text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-muted">
                  Faculty
                </dt>
                <dd className="mt-1 font-display text-[1.35rem] font-bold text-navy">
                  {speakers.length}
                </dd>
              </div>
              <div>
                <dt className="text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-muted">
                  Countries
                </dt>
                <dd className="mt-1 font-display text-[1.35rem] font-bold text-navy">
                  {speakerCountries.length}
                </dd>
              </div>
              <div>
                <dt className="text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-muted">
                  Edition
                </dt>
                <dd className="mt-1 font-display text-[1.35rem] font-bold text-navy">
                  2027
                </dd>
              </div>
            </dl>
          }
        />

        <section className="py-16 sm:py-20 lg:py-24">
          <div className="shell">
            <SectionHeading
              eyebrow="Distinguished keynote speakers"
              title="Researchers leading their fields"
              description="The full published keynote faculty, with portraits and institutional affiliations. Select a speaker to open the profile."
              action={
                <a
                  href={site.links.official}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline text-[0.83rem]"
                >
                  Official speaker pages
                  <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
                </a>
              }
            />

            <div className="mt-10">
              <SpeakerDirectory speakers={speakers} countries={speakerCountries} />
            </div>
          </div>
        </section>

        <section className="border-y border-line bg-mist/60 py-16 sm:py-20">
          <div className="shell">
            <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
              <div>
                <SectionHeading
                  eyebrow="Invited & guest speakers"
                  title="Invited speakers to be announced"
                  description="Special-session and guest speakers for the 2027 edition are confirmed by the scientific committee with the host institution. No invited speaker is listed until the invitation is accepted and the profile approved."
                />
                <p className="mt-6 flex max-w-xl items-start gap-2.5 text-[0.78rem] leading-relaxed text-muted">
                  <Info className="mt-px size-3.5 shrink-0" strokeWidth={1.75} />
                  Speaker biographies, talk titles and session allocations are
                  published only after speaker approval.
                </p>
              </div>

              <Reveal y={16}>
                <div className="border border-line bg-white p-6 sm:p-8">
                  <Image
                    src="/images/partners/vit-ap.png"
                    alt="VIT-AP University"
                    width={120}
                    height={48}
                    className="h-9 w-auto object-contain"
                  />
                  <h3 className="mt-6 font-display text-[1.15rem] font-semibold leading-snug">
                    Propose a speaker or session
                  </h3>
                  <p className="mt-2.5 text-[0.83rem] leading-relaxed text-body">
                    Chairs of special sessions, workshops and invited talks can
                    write to the conference secretariat with the proposed
                    speaker, affiliation and topic.
                  </p>
                  <a
                    href={`mailto:${site.contact.email}?subject=ATED%202027%20speaker%20proposal`}
                    className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-[3px] bg-navy px-5 py-3 text-[0.8rem] font-semibold text-white transition-colors hover:bg-navy-soft"
                  >
                    <Mail className="size-4" strokeWidth={1.75} />
                    Email the secretariat
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="shell">
            <div className="flex flex-col gap-5 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-xl text-[0.83rem] leading-relaxed text-body">
                Speaker information is maintained in the conference data source
                so organisers can add approved biographies and talk titles
                without changing page layouts.
              </p>
              <Link href="/programme" className="link-underline shrink-0 text-[0.85rem]">
                See the programme
                <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
