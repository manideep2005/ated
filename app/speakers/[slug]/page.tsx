import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, BookUser, Globe2, Info, Landmark } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Reveal } from "@/components/ui/reveal";
import { SpeakerCard } from "@/components/ui/speaker-card";
import { ButtonLink } from "@/components/ui/button-link";
import { getSpeaker, site, speakers } from "@/lib/content";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return speakers.map((speaker) => ({ slug: speaker.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const speaker = getSpeaker(slug);
  if (!speaker) return { title: "Speaker not found" };
  return {
    title: speaker.name,
    description: `${speaker.name} — ${speaker.role}, ${speaker.affiliation} (${speaker.country}). Keynote faculty at ATED 2027.`,
  };
}

export default async function SpeakerProfilePage({ params }: Params) {
  const { slug } = await params;
  const speaker = getSpeaker(slug);
  if (!speaker) notFound();

  const related = speakers
    .filter((item) => item.country === speaker.country && item.slug !== speaker.slug)
    .slice(0, 4);
  const others = (
    related.length > 0
      ? related
      : speakers.filter((item) => item.slug !== speaker.slug).slice(0, 4)
  ).slice(0, 4);

  return (
    <>
      <SiteHeader />
      <main id="main">
        <section className="border-b border-line bg-mist/60">
          <div className="shell">
            <div className="pt-7">
              <Breadcrumbs
                items={[
                  { label: "Home", href: "/" },
                  { label: "Speakers", href: "/speakers" },
                  { label: speaker.name },
                ]}
              />
            </div>

            <div className="grid gap-10 py-12 lg:grid-cols-[0.62fr_1fr] lg:gap-16 lg:py-16">
              <Reveal y={20}>
                <div className="relative mx-auto w-full max-w-[24rem] lg:mx-0">
                  <div
                    aria-hidden="true"
                    className="absolute -left-3 -top-3 h-[94%] w-[92%] border border-royal/25"
                  />
                  <figure className="relative aspect-[4/4.9] overflow-hidden rounded-[3px] bg-white shadow-[0_28px_60px_-40px_rgba(16,42,67,0.55)]">
                    <Image
                      src={speaker.image}
                      alt={`Portrait of ${speaker.name}`}
                      fill
                      priority
                      sizes="(max-width: 1024px) 88vw, 30vw"
                      className="object-cover object-top"
                    />
                  </figure>
                </div>
              </Reveal>

              <div className="max-w-[40rem]">
                <Reveal y={12}>
                  <span className="eyebrow">Keynote speaker</span>
                </Reveal>
                <Reveal delay={0.05} y={16}>
                  <h1 className="mt-5 text-[clamp(2.1rem,4.4vw,3.3rem)] font-semibold leading-[1.03]">
                    {speaker.name}
                  </h1>
                </Reveal>
                <Reveal delay={0.1} y={14}>
                  <p className="mt-5 font-display text-[1.02rem] font-semibold leading-relaxed text-navy/85">
                    {speaker.role}
                  </p>
                  <p className="mt-1.5 text-[0.95rem] text-body">
                    {speaker.affiliation}
                  </p>
                </Reveal>

                <Reveal delay={0.16} y={14}>
                  <dl className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2">
                    <div className="bg-white p-4">
                      <dt className="flex items-center gap-2 text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-muted">
                        <Landmark className="size-3.5 text-cyan" strokeWidth={1.75} />
                        Institution
                      </dt>
                      <dd className="mt-1.5 text-[0.83rem] leading-snug text-navy">
                        {speaker.affiliation}
                      </dd>
                    </div>
                    <div className="bg-white p-4">
                      <dt className="flex items-center gap-2 text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-muted">
                        <Globe2 className="size-3.5 text-cyan" strokeWidth={1.75} />
                        Country
                      </dt>
                      <dd className="mt-1.5 text-[0.83rem] leading-snug text-navy">
                        {speaker.country}
                      </dd>
                    </div>
                  </dl>
                </Reveal>

                <Reveal delay={0.2} y={14}>
                  <div className="mt-8 border-t border-line pt-6">
                    <h2 className="font-display text-[0.62rem] font-bold uppercase tracking-[0.18em] text-royal">
                      Biography
                    </h2>
                    {speaker.bio ? (
                      <p className="mt-3 text-[0.92rem] leading-[1.8] text-body">
                        {speaker.bio}
                      </p>
                    ) : (
                      <p className="mt-3 flex items-start gap-2.5 text-[0.85rem] leading-relaxed text-body">
                        <Info className="mt-0.5 size-3.5 shrink-0 text-muted" strokeWidth={1.75} />
                        The official biography and keynote title for{" "}
                        {speaker.name.split(" ").slice(-1)[0]} will be published
                        once released by the speaker. Designation and institution
                        shown above are as published by the conference.
                      </p>
                    )}

                    {speaker.interests && speaker.interests.length > 0 ? (
                      <div className="mt-6">
                        <h2 className="font-display text-[0.62rem] font-bold uppercase tracking-[0.18em] text-royal">
                          Research interests
                        </h2>
                        <ul className="mt-3 flex flex-wrap gap-2">
                          {speaker.interests.map((interest) => (
                            <li
                              key={interest}
                              className="border border-line bg-white px-2.5 py-1 text-[0.72rem] text-navy/80"
                            >
                              {interest}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </div>
                </Reveal>

                <Reveal delay={0.24} y={12}>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <ButtonLink href="/speakers" variant="outline" icon={<ArrowLeft className="size-4" />}>
                      All speakers
                    </ButtonLink>
                    <a
                      href={site.links.official}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline px-1 text-[0.83rem]"
                    >
                      Official conference record
                      <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
                    </a>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="shell">
            <div className="flex items-baseline justify-between gap-6 border-b border-line pb-4">
              <h2 className="flex items-center gap-2.5 font-display text-[1.1rem] font-semibold text-navy">
                <BookUser className="size-4 text-royal" strokeWidth={1.75} />
                More keynote faculty
              </h2>
              <Link href="/speakers" className="link-underline text-[0.78rem]">
                View directory
              </Link>
            </div>
            <div className="mt-8 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {others.map((item) => (
                <SpeakerCard key={item.slug} speaker={item} showCountry={false} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
