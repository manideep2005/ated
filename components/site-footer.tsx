import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { partners, secondaryNav, site } from "@/lib/content";

const navigate = [
  { label: "Home", href: "/" },
  { label: "At a Glance", href: "/at-a-glance" },
  { label: "About", href: "/about" },
  { label: "Call for Papers", href: "/call-for-papers" },
  { label: "Research Tracks", href: "/tracks" },
  { label: "Programme", href: "/programme" },
  { label: "Submission guidelines", href: "/submission" },
];

const conferenceLinks = [
  { label: "Important Dates", href: "/important-dates" },
  { label: "Keynote Speakers", href: "/speakers" },
  { label: "Committees", href: "/committees" },
  { label: "Publication", href: "/about#publication" },
  { label: "Previous Editions", href: "/previous-editions" },
];

export function SiteFooter() {
  return (
    <footer id="contact" className="border-t border-line bg-white">
      <div className="shell">
        <div className="grid gap-12 py-16 lg:grid-cols-[1.45fr_0.75fr_0.85fr_1.05fr] lg:gap-10">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <svg viewBox="0 0 40 40" aria-hidden="true" className="size-10">
                <rect width="40" height="40" rx="2" fill="#102A43" />
                <path
                  d="M11.5 28 20 11.5 28.5 28"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2.2"
                  strokeLinecap="square"
                />
                <path
                  d="M15.6 22.4h8.8"
                  stroke="#45B8D1"
                  strokeWidth="2.2"
                  strokeLinecap="square"
                />
              </svg>
              <span className="font-display text-[1.3rem] font-extrabold tracking-[-0.03em] text-navy">
                ATED <span className="text-royal">2027</span>
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-[0.8rem] leading-relaxed text-body">
              {site.officialName}. Hosted by {site.host}, Amaravati, India.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <span className="flex h-10 w-14 items-center justify-center border border-line bg-mist px-1">
                <Image
                  src="/images/partners/vit-ap.png"
                  alt="VIT-AP University"
                  width={52}
                  height={28}
                  className="h-6 w-auto object-contain"
                />
              </span>
              <span className="text-[0.65rem] font-medium uppercase leading-[1.5] tracking-[0.12em] text-muted">
                Host institution
                <span className="mt-1 block normal-case tracking-normal text-navy/70">
                  VIT-AP University
                </span>
              </span>
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-muted">
              Navigate
            </h2>
            <ul className="mt-4 space-y-2.5">
              {navigate.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-[0.83rem] text-body transition-colors hover:text-navy"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Conference links">
            <h2 className="text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-muted">
              Conference
            </h2>
            <ul className="mt-4 space-y-2.5">
              {conferenceLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-[0.83rem] text-body transition-colors hover:text-navy"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              {secondaryNav.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-[0.83rem] text-body transition-colors hover:text-navy"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-muted">
              Conference secretariat
            </h2>
            <ul className="mt-4 space-y-3.5">
              <li>
                <a
                  href={`mailto:${site.contact.email}`}
                  className="flex items-start gap-2.5 text-[0.83rem] text-body transition-colors hover:text-navy"
                >
                  <Mail className="mt-0.5 size-3.5 shrink-0 text-cyan" strokeWidth={1.75} />
                  {site.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${site.contact.phone.replace(/[^+\d]/g, "")}`}
                  className="flex items-start gap-2.5 text-[0.83rem] text-body transition-colors hover:text-navy"
                >
                  <Phone className="mt-0.5 size-3.5 shrink-0 text-cyan" strokeWidth={1.75} />
                  {site.contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-[0.8rem] leading-relaxed text-body">
                <MapPin className="mt-0.5 size-3.5 shrink-0 text-cyan" strokeWidth={1.75} />
                <span>
                  {site.venue.name}
                  <br />
                  {site.venue.address}
                </span>
              </li>
            </ul>

            <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
              <Link
                href="/contact"
                className="text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-navy/70 transition-colors hover:text-navy"
              >
                Contact the team
              </Link>
              <a
                href={site.links.official}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-navy/70 transition-colors hover:text-navy"
              >
                Official site
                <ArrowUpRight className="size-3" strokeWidth={1.75} />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line py-6">
          <span className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-muted">
            Partners
          </span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {partners.slice(0, 5).map((partner) => (
              <Image
                key={partner.name}
                src={partner.logo}
                alt={partner.name}
                width={88}
                height={26}
                className="h-5 w-auto max-w-[6.5rem] object-contain opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0"
              />
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-line py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.7rem] leading-relaxed text-muted">
            © 2027 ATED · {site.host}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link
              href="/privacy"
              className="text-[0.7rem] text-muted transition-colors hover:text-navy"
            >
              Privacy policy
            </Link>
            <span className="hidden text-line sm:block" aria-hidden="true">|</span>
            <Link
              href="/faq"
              className="text-[0.7rem] text-muted transition-colors hover:text-navy"
            >
              FAQ
            </Link>
            <span className="hidden text-line sm:block" aria-hidden="true">|</span>
            <p className="text-[0.7rem] text-muted">
              Conference identity for the 2027 edition
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
