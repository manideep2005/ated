import type { Metadata } from "next";
import { ArrowUpRight, Clock3, Mail, MapPin, Phone } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { ContactForm } from "@/components/pages/contact-form";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact the ATED 2027 conference secretariat: enquiries about submissions, registration, the programme, venue and travel.",
};

const enquiryTypes = [
  { title: "Paper submission", detail: "Abstracts, full papers, review status, camera-ready files." },
  { title: "Registration", detail: "Categories, rates, payment, invoices and cancellation." },
  { title: "Programme & speakers", detail: "Session allocation, speaker proposals, special sessions." },
  { title: "Venue & travel", detail: "Campus access, transfers, visa invitation letters." },
  { title: "Partnerships & press", detail: "Sponsorship, institutional partnership, media enquiries." },
];

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          eyebrow="Contact"
          breadcrumb="Contact"
          title={
            <>
              Talk to the
              <br />
              secretariat
            </>
          }
          description="The conference secretariat handles enquiries about submissions, registration, the programme and travel. Use the form or write to the address below."
          compact
        />

        <section className="py-16 sm:py-20 lg:py-24">
          <div className="shell">
            <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
              <div>
                <SectionHeading
                  eyebrow="Official contacts"
                  title="Conference secretariat"
                  description="These are the published conference contact details. Additional 2027 host contacts are added once the local secretariat is appointed."
                />

                <ul className="mt-8 divide-y divide-line border-y border-line">
                  <li className="flex gap-4 py-4">
                    <Mail className="mt-0.5 size-4 shrink-0 text-cyan" strokeWidth={1.75} />
                    <div>
                      <p className="text-[0.55rem] font-semibold uppercase tracking-[0.14em] text-muted">
                        Email
                      </p>
                      <a
                        href={`mailto:${site.contact.email}`}
                        className="mt-1 block text-[0.88rem] font-medium text-navy hover:text-royal"
                      >
                        {site.contact.email}
                      </a>
                      <a
                        href={`mailto:${site.contact.internationalOffice}`}
                        className="mt-1 block text-[0.8rem] text-body hover:text-navy"
                      >
                        {site.contact.internationalOffice} · international office
                      </a>
                    </div>
                  </li>
                  <li className="flex gap-4 py-4">
                    <Phone className="mt-0.5 size-4 shrink-0 text-cyan" strokeWidth={1.75} />
                    <div>
                      <p className="text-[0.55rem] font-semibold uppercase tracking-[0.14em] text-muted">
                        Telephone
                      </p>
                      <a
                        href={`tel:${site.contact.phone.replace(/[^+\d]/g, "")}`}
                        className="mt-1 block text-[0.88rem] font-medium text-navy hover:text-royal"
                      >
                        {site.contact.phone}
                      </a>
                    </div>
                  </li>
                  <li className="flex gap-4 py-4">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-cyan" strokeWidth={1.75} />
                    <div>
                      <p className="text-[0.55rem] font-semibold uppercase tracking-[0.14em] text-muted">
                        Host institution
                      </p>
                      <p className="mt-1 text-[0.88rem] font-medium leading-snug text-navy">
                        {site.hostLong}
                      </p>
                      <p className="mt-1 text-[0.8rem] leading-relaxed text-body">
                        {site.venue.address}
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-4 py-4">
                    <Clock3 className="mt-0.5 size-4 shrink-0 text-cyan" strokeWidth={1.75} />
                    <div>
                      <p className="text-[0.55rem] font-semibold uppercase tracking-[0.14em] text-muted">
                        Response times
                      </p>
                      <p className="mt-1 text-[0.82rem] leading-relaxed text-body">
                        Enquiries are answered during the working week. Include
                        your submission ID or registration reference to help us
                        route the message.
                      </p>
                    </div>
                  </li>
                </ul>

                <p className="mt-5 text-[0.72rem] leading-relaxed text-muted">
                  {site.contact.note}
                </p>
              </div>

              <Reveal y={18}>
                <ContactForm />
              </Reveal>
            </div>
          </div>
        </section>

        <section className="border-y border-line bg-mist/60 py-16 sm:py-20">
          <div className="shell">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <div>
                <SectionHeading
                  eyebrow="Enquiry categories"
                  title="Route your question"
                />
                <p className="mt-4 max-w-sm text-[0.85rem] leading-relaxed text-body">
                  Selecting the right category in the form helps the secretariat
                  answer faster.
                </p>
              </div>
              <div className="grid gap-px border border-line bg-line sm:grid-cols-2">
                {enquiryTypes.map((type) => (
                  <div key={type.title} className="bg-white p-5">
                    <h3 className="font-display text-[0.92rem] font-semibold text-navy">
                      {type.title}
                    </h3>
                    <p className="mt-1.5 text-[0.79rem] leading-relaxed text-body">
                      {type.detail}
                    </p>
                  </div>
                ))}
                <div className="bg-navy p-5 text-white">
                  <h3 className="font-display text-[0.92rem] font-semibold text-white">
                    Official conference portal
                  </h3>
                  <p className="mt-1.5 text-[0.79rem] leading-relaxed text-white/65">
                    Submission and registration forms are hosted by the
                    conference secretariat.
                  </p>
                  <a
                    href={site.links.official}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-cyan hover:text-white"
                  >
                    Open portal
                    <ArrowUpRight className="size-3" strokeWidth={2} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="shell">
            <div className="flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-2xl text-[0.8rem] leading-relaxed text-muted">
                Social media accounts and telephone numbers are published only
                when officially confirmed by the host institution. This page lists
                the conference-series contacts above and no unverified channels.
              </p>
              <a
                href="/privacy"
                className="link-underline shrink-0 text-[0.8rem]"
              >
                Privacy policy
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
