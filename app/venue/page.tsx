import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowUpRight,
  BedDouble,
  BusFront,
  Hotel,
  Info,
  MapPin,
  Plane,
  TrainFront,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { CtaBand } from "@/components/ui/cta-band";
import { site, venueGuide } from "@/lib/content";

export const metadata: Metadata = {
  title: "Venue & travel",
  description:
    "ATED 2027 venue information: VIT-AP University campus at Amaravati, Andhra Pradesh, airport and railway access, accommodation, local transport and nearby attractions.",
};

const accessIcons = {
  "By air": Plane,
  "By rail": TrainFront,
  "By road": BusFront,
  "Local transport": MapPin,
} as const;

const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "VIT-AP University, Inavolu, Amaravati, Andhra Pradesh 522237",
)}`;

export default function VenuePage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          eyebrow="Venue & travel"
          breadcrumb="Venue & travel"
          title={
            <>
              Amaravati,
              <br />
              Andhra Pradesh
            </>
          }
          description="ATED 2027 is hosted on the VIT-AP University campus at Inavolu, in the Amaravati capital region on the banks of the Krishna river."
          image={{
            src: "/images/vitap/central-block.jpg",
            alt: "The VIT-AP University academic block at dusk",
          }}
          aside={
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2.5 rounded-[3px] border border-line bg-white px-5 py-3 text-[0.85rem] font-semibold text-navy transition-colors hover:border-navy/40 hover:bg-mist"
              >
                <MapPin className="size-4 text-royal" strokeWidth={1.75} />
                Open in maps
              </a>
              <p className="max-w-xs text-[0.72rem] leading-relaxed text-muted">
                {site.venue.address}
              </p>
            </div>
          }
        />

        <section className="py-20 sm:py-24">
          <div className="shell">
            <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
              <div>
                <SectionHeading
                  eyebrow="The venue"
                  title="A single campus for the whole conference"
                  description={venueGuide.intro}
                />
                <div className="mt-7 space-y-4 text-[0.92rem] leading-[1.85] text-body">
                  {venueGuide.campus.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <Reveal y={20}>
                <div className="grid gap-3 sm:grid-cols-2">
                  <figure className="relative aspect-[3/4] overflow-hidden rounded-t-[999px] rounded-b-[4px] bg-mist sm:col-span-1">
                    <Image
                      src="/images/vitap/central-block.jpg"
                      alt="VIT-AP University academic block at dusk"
                      fill
                      sizes="(max-width: 640px) 92vw, 22vw"
                      className="object-cover"
                    />
                  </figure>
                  <div className="flex flex-col gap-3 sm:col-span-1">
                    <figure className="relative aspect-square overflow-hidden rounded-tr-[3rem] bg-mist">
                      <Image
                        src="/images/vitap/amphitheatre.jpg"
                        alt="Students gathered at the VIT-AP University amphitheatre"
                        fill
                        sizes="(max-width: 640px) 92vw, 22vw"
                        className="object-cover"
                      />
                    </figure>
                    <figure className="relative aspect-square overflow-hidden rounded-bl-[3rem] bg-mist">
                      <Image
                        src="/images/civil.jpg"
                        alt="Regional infrastructure near the venue"
                        fill
                        sizes="(max-width: 640px) 92vw, 22vw"
                        className="object-cover"
                      />
                    </figure>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="mt-16 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: "Host", value: site.host },
                { label: "City", value: "Amaravati" },
                { label: "State", value: "Andhra Pradesh" },
                { label: "Country", value: "India" },
              ].map((item) => (
                <div key={item.label} className="bg-white p-5">
                  <p className="text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-muted">
                    {item.label}
                  </p>
                  <p className="mt-1.5 font-display text-[0.98rem] font-semibold leading-snug text-navy">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-line bg-mist/60 py-20 sm:py-24">
          <div className="shell">
            <SectionHeading
              eyebrow="Getting there"
              title="Airport, rail and road access"
              description="The campus is reached from Vijayawada by road. Conference transfer arrangements are published with the final programme."
              action={
                <a
                  href={mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline text-[0.82rem]"
                >
                  Campus location
                  <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
                </a>
              }
            />

            <div className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2">
              {venueGuide.access.map((item) => {
                const Icon = accessIcons[item.mode as keyof typeof accessIcons] ?? MapPin;
                return (
                  <div key={item.mode} className="bg-white p-6">
                    <div className="flex items-center gap-3">
                      <span className="flex size-10 items-center justify-center border border-line bg-mist text-royal">
                        <Icon className="size-[1.05rem]" strokeWidth={1.6} />
                      </span>
                      <h3 className="font-display text-[1rem] font-semibold text-navy">
                        {item.mode}
                      </h3>
                    </div>
                    <p className="mt-3 text-[0.85rem] leading-[1.75] text-body">
                      {item.detail}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 overflow-hidden border border-line bg-white">
              <div className="relative h-64 bg-mist sm:h-80">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-70"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(16,42,67,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,42,67,0.07) 1px, transparent 1px)",
                    backgroundSize: "48px 48px",
                  }}
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                  <span className="flex size-11 items-center justify-center rounded-full border border-navy/15 bg-white text-royal shadow-sm">
                    <MapPin className="size-5" strokeWidth={1.75} />
                  </span>
                  <p className="mt-4 font-display text-[1.05rem] font-semibold text-navy">
                    {site.venue.name}
                  </p>
                  <p className="mt-1 max-w-sm text-[0.8rem] leading-relaxed text-body">
                    {site.venue.address}
                  </p>
                  <a
                    href={mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-[3px] bg-navy px-4 py-2.5 text-[0.78rem] font-semibold text-white transition-colors hover:bg-navy-soft"
                  >
                    View on Google Maps
                    <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
                  </a>
                </div>
              </div>
              <p className="border-t border-line px-5 py-3 text-[0.68rem] leading-relaxed text-muted">
                Map opens in a new tab. Session room locations are published with
                the final programme.
              </p>
            </div>
          </div>
        </section>

        <section className="py-20 sm:py-24">
          <div className="shell">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <SectionHeading
                  eyebrow="Accommodation"
                  title="Where to stay"
                  description="Accommodation is not included in registration. Recommended hotels and campus guest rooms are published once arrangements are agreed."
                />
                <ul className="mt-7 space-y-3.5">
                  {venueGuide.accommodation.map((item) => (
                    <li key={item} className="flex gap-3 border-b border-line pb-3.5">
                      <Hotel className="mt-0.5 size-3.5 shrink-0 text-cyan" strokeWidth={1.75} />
                      <span className="text-[0.85rem] leading-[1.75] text-body">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 flex items-start gap-2.5 text-[0.75rem] leading-relaxed text-muted">
                  <Info className="mt-px size-3.5 shrink-0" strokeWidth={1.75} />
                  Hotel rates, booking codes and shuttle schedules will be
                  published here; the conference does not book rooms on behalf of
                  delegates.
                </p>
              </div>

              <div>
                <SectionHeading
                  eyebrow="Nearby"
                  title="Around the venue"
                  description="The Amaravati–Vijayawada region has a long riverine and Buddhist heritage, alongside modern capital-region infrastructure."
                />
                <ul className="mt-7 divide-y divide-line border-y border-line">
                  {venueGuide.attractions.map((attraction) => (
                    <li key={attraction.name} className="py-3.5">
                      <p className="font-display text-[0.9rem] font-semibold text-navy">
                        {attraction.name}
                      </p>
                      <p className="mt-1 text-[0.79rem] leading-relaxed text-body">
                        {attraction.detail}
                      </p>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex items-center gap-2.5 border border-line bg-mist/60 px-4 py-3">
                  <BedDouble className="size-4 text-royal" strokeWidth={1.75} />
                  <p className="text-[0.76rem] leading-relaxed text-body">
                    Travel assistance is available from the secretariat before
                    the conference.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-line bg-mist/60 py-16">
          <div className="shell">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-display text-[1.15rem] font-semibold text-navy">
                  Travel assistance
                </h2>
                <p className="mt-1.5 max-w-xl text-[0.85rem] leading-relaxed text-body">
                  Visa invitation letters are normally issued to registered
                  authors on request. Contact the secretariat with your
                  registration details.
                </p>
              </div>
              <a
                href={`mailto:${site.contact.email}?subject=ATED%202027%20travel%20enquiry`}
                className="link-underline shrink-0 text-[0.85rem]"
              >
                {site.contact.email}
                <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
              </a>
            </div>
          </div>
        </section>

        <CtaBand
          title="Join us in Amaravati"
          description="Register for the conference and plan your travel to the VIT-AP University campus."
          primary={{ label: "Register Now", href: "/registration" }}
          secondary={{ label: "Programme", href: "/programme" }}
        />
      </main>
      <SiteFooter />
    </>
  );
}
