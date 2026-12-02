import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  Banknote,
  CalendarClock,
  Info,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { Accordion } from "@/components/ui/accordion";
import { Reveal } from "@/components/ui/reveal";
import { CtaBand } from "@/components/ui/cta-band";
import { ButtonLink } from "@/components/ui/button-link";
import { faqs, milestones, registration, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Registration",
  description:
    "ATED 2027 registration categories, delegate rates, deadlines, benefits, payment instructions and policies. 2027 rates are set by the host institution.",
};

const categories = [
  {
    title: "Author registration",
    text: "At least one author of each accepted paper must register as a presenting author for the paper to appear in the programme and proceedings.",
  },
  {
    title: "Student registration",
    text: "Available to students who can provide a certificate issued by their institution. Student rates apply to the published 2026 schedule shown below.",
  },
  {
    title: "Academic & industry delegates",
    text: "Delegates from universities and research institutions register at the academic rate; company delegates register at the industry rate.",
  },
  {
    title: "Group registration",
    text: "Companies and institutions registering three or more participants receive the published group discount.",
  },
];

const registrationFaqs = faqs.filter((faq) => faq.category === "Registration");

function RateTable({
  data,
  title,
  currency,
}: {
  data: (typeof registration)["international"];
  title: string;
  currency: string;
}) {
  return (
    <Reveal y={16}>
      <div className="border border-line bg-white">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line px-5 py-4">
          <h3 className="font-display text-[1rem] font-semibold text-navy">
            {title}
          </h3>
          <span className="text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-muted">
            {currency}
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-left">
            <caption className="sr-only">
              {title} registration rates in {currency}
            </caption>
            <thead>
              <tr className="bg-mist/70 text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-muted">
                <th scope="col" className="px-5 py-3 font-semibold">
                  Full registration (two days)
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Early bird
                </th>
                <th scope="col" className="px-5 py-3 font-semibold">
                  Full rate
                </th>
              </tr>
            </thead>
            <tbody>
              {data.rows.map((row) => (
                <tr key={row[0]} className="border-t border-line/80">
                  <th
                    scope="row"
                    className="px-5 py-3.5 text-[0.84rem] font-medium text-navy"
                  >
                    {row[0]}
                  </th>
                  <td className="px-4 py-3.5 text-[0.84rem] tabular-nums text-body">
                    {row[1]}
                  </td>
                  <td className="px-5 py-3.5 text-[0.84rem] tabular-nums text-body">
                    {row[2]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="border-t border-line px-5 py-3 text-[0.66rem] leading-relaxed text-muted">
          Early-bird window and the full-rate start date are set by the host
          institution for 2027.
        </p>
      </div>
    </Reveal>
  );
}

export default function RegistrationPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          eyebrow="Registration"
          breadcrumb="Registration"
          title={
            <>
              Registration
              <br />
              &amp; rates
            </>
          }
          description="Delegate registration for ATED 2027 opens once the programme and dates are confirmed. The rates shown are the published 2026 conference rates, provided for reference."
          image={{
            src: "/images/design.jpg",
            alt: "Conference materials and delegate desk",
          }}
          aside={
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={site.links.register} external>
                Register Now
              </ButtonLink>
              <ButtonLink href="/faq" variant="outline">
                Registration FAQ
              </ButtonLink>
            </div>
          }
        />

        <section className="py-20 sm:py-24">
          <div className="shell">
            <div className="grid gap-12 lg:grid-cols-[1fr_0.8fr] lg:gap-16">
              <div>
                <SectionHeading
                  eyebrow="Introduction"
                  title="One registration, the full programme"
                  description="Registration covers the technical programme, keynote sessions, workshops, conference catering and the delegate materials. The technical tour is booked separately."
                />
                <p className="mt-6 flex items-start gap-2.5 border border-line bg-mist/60 px-4 py-3.5 text-[0.78rem] leading-relaxed text-body">
                  <Info className="mt-px size-3.5 shrink-0 text-royal" strokeWidth={1.75} />
                  {registration.status}
                </p>
              </div>

              <Reveal y={16}>
                <div className="border border-line bg-mist/50 p-6">
                  <h3 className="flex items-center gap-2.5 font-display text-[0.62rem] font-bold uppercase tracking-[0.18em] text-navy">
                    <CalendarClock className="size-4 text-royal" strokeWidth={1.75} />
                    Registration deadlines
                  </h3>
                  <ul className="mt-4 divide-y divide-line">
                    {milestones
                      .filter((item) =>
                        ["early-registration", "registration", "conference"].includes(item.key),
                      )
                      .map((item) => (
                        <li
                          key={item.key}
                          className="flex flex-wrap items-baseline justify-between gap-2 py-3"
                        >
                          <span className="text-[0.82rem] text-navy">{item.label}</span>
                          <span className="text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-royal">
                            {item.value}
                          </span>
                        </li>
                      ))}
                  </ul>
                  <Link href="/important-dates" className="link-underline mt-4 text-[0.8rem]">
                    Full timeline
                    <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="border-y border-line bg-mist/60 py-20 sm:py-24">
          <div className="shell">
            <SectionHeading
              eyebrow="Categories"
              title="Who registers how"
            />
            <div className="mt-9 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
              {categories.map((category) => (
                <div key={category.title} className="bg-white p-6">
                  <h3 className="font-display text-[0.98rem] font-semibold leading-snug">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-[0.82rem] leading-[1.7] text-body">
                    {category.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 sm:py-24">
          <div className="shell">
            <SectionHeading
              eyebrow="Reference rates"
              title="Published 2026 registration rates"
              description="These are the rates published for the previous edition. 2027 rates, currency arrangements and the early-bird window are set by VIT-AP University and will replace this table before registration opens."
            />

            <div className="mt-10 grid gap-8 lg:grid-cols-2">
              <RateTable
                data={registration.international}
                title="International delegates"
                currency="USD"
              />
              <RateTable
                data={registration.local}
                title="Local delegates"
                currency="VND"
              />
            </div>

            <ul className="mt-8 grid gap-2.5 border-t border-line pt-6 sm:grid-cols-2">
              {registration.notes.map((note) => (
                <li key={note} className="flex gap-2.5 text-[0.75rem] leading-relaxed text-muted">
                  <span aria-hidden="true" className="mt-1.5 size-1 shrink-0 rounded-full bg-line" />
                  {note}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-y border-line bg-mist/60 py-20 sm:py-24">
          <div className="shell">
            <div className="grid gap-12 lg:grid-cols-3 lg:gap-10">
              <div>
                <h2 className="flex items-center gap-2.5 font-display text-[1.2rem] font-semibold">
                  <BadgeCheck className="size-4 text-royal" strokeWidth={1.75} />
                  What registration includes
                </h2>
                <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
                  {registration.benefits.map((benefit) => (
                    <li key={benefit} className="flex gap-2.5 text-[0.83rem] leading-relaxed text-body">
                      <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 rounded-full bg-cyan" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="flex items-center gap-2.5 font-display text-[1.2rem] font-semibold">
                  <Banknote className="size-4 text-royal" strokeWidth={1.75} />
                  Payment instructions
                </h2>
                <div className="mt-5 space-y-3 border-t border-line pt-5 text-[0.83rem] leading-[1.75] text-body">
                  <p>
                    Bank transfer is the standard payment route for the
                    conference. The 2027 account details, transfer reference
                    format and local-currency arrangements are published before
                    registration opens.
                  </p>
                  <a
                    href={site.links.paymentGuide}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline text-[0.82rem]"
                  >
                    Published payment guide
                    <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
                  </a>
                  <p className="flex items-start gap-2 border-t border-line pt-3 text-[0.72rem] leading-relaxed text-muted">
                    <ShieldCheck className="mt-px size-3.5 shrink-0" strokeWidth={1.75} />
                    Never send card numbers or banking credentials by email. This
                    site does not collect payment details and has no card form.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="flex items-center gap-2.5 font-display text-[1.2rem] font-semibold">
                  <RotateCcw className="size-4 text-royal" strokeWidth={1.75} />
                  Refund &amp; cancellation
                </h2>
                <div className="mt-5 space-y-3 border-t border-line pt-5 text-[0.83rem] leading-[1.75] text-body">
                  <p>
                    The 2027 cancellation, transfer and refund policy is being
                    set by the host institution. It will be published with the
                    registration terms and included in the confirmation email for
                    every registration.
                  </p>
                  <p className="text-[0.78rem] text-muted">
                    Until the policy is published, refund questions should be
                    directed to the secretariat before any payment is made.
                  </p>
                  <a
                    href={`mailto:${site.contact.email}?subject=ATED%202027%20registration%20enquiry`}
                    className="link-underline text-[0.82rem]"
                  >
                    Ask about registration
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 sm:py-24">
          <div className="shell">
            <SectionHeading
              eyebrow="Registration FAQ"
              title="Common questions"
              description="Published information only. Anything still under decision is labelled as such."
            />
            <div className="mt-9 grid gap-10 lg:grid-cols-[0.65fr_1.35fr]">
              <div className="h-fit border border-line bg-white p-6">
                <p className="font-display text-[0.95rem] font-semibold text-navy">
                  Registration portal
                </p>
                <p className="mt-2 text-[0.82rem] leading-relaxed text-body">
                  Registration opens once the 2027 dates and programme are
                  confirmed. The portal is operated by the conference
                  secretariat.
                </p>
                <a
                  href={site.links.register}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-11 w-full items-center justify-between gap-2 rounded-[3px] bg-navy px-4 py-3 text-[0.8rem] font-semibold text-white transition-colors hover:bg-navy-soft"
                >
                  Open registration portal
                  <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
                </a>
              </div>
              <Accordion items={registrationFaqs} />
            </div>
          </div>
        </section>

        <CtaBand
          title="Register for ATED 2027"
          description="Join the conference at VIT-AP University for keynotes, technical sessions, workshops and the conference dinner."
          primary={{ label: "Register Now", href: site.links.register, external: true }}
          secondary={{ label: "Venue & travel", href: "/venue" }}
        />
      </main>
      <SiteFooter />
    </>
  );
}
