import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button-link";

export function FinalCta() {
  return (
    <section id="register" className="pb-20 pt-4 sm:pb-24 lg:pb-28">
      <div className="shell">
        <Reveal y={22}>
          <div className="relative overflow-hidden border border-line bg-mist px-6 py-14 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
            {/* Technology-inspired linework */}
            <svg
              aria-hidden="true"
              viewBox="0 0 420 420"
              className="pointer-events-none absolute -right-24 -top-24 h-[26rem] w-[26rem] text-royal/20 sm:-right-10"
              fill="none"
            >
              <circle cx="210" cy="210" r="200" stroke="currentColor" strokeWidth="1" />
              <circle cx="210" cy="210" r="158" stroke="currentColor" strokeWidth="1" />
              <circle cx="210" cy="210" r="116" stroke="currentColor" strokeWidth="1" />
              <path
                d="M210 10v400M10 210h400"
                stroke="currentColor"
                strokeWidth="0.6"
                strokeDasharray="2 8"
              />
              <circle cx="210" cy="210" r="4" fill="#45B8D1" />
              <circle cx="366" cy="210" r="3" fill="#2563EB" />
            </svg>
            <div
              aria-hidden="true"
              className="dot-grid pointer-events-none absolute -bottom-6 left-8 size-24 opacity-50"
            />

            <div className="relative max-w-[42rem]">
              <span className="eyebrow">Invitation · ATED 2027</span>
              <h2 className="mt-5 text-[clamp(2rem,4.2vw,3.4rem)] font-semibold leading-[1.05]">
                Be Part of the Next Generation of Research and Innovation.
              </h2>
              <p className="mt-5 max-w-[34rem] text-[0.9875rem] leading-[1.8] text-body">
                Join researchers, academics and technology leaders at VIT-AP
                University for peer-reviewed research, keynote dialogue and
                international collaboration.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <ButtonLink href={site.links.submit} external>
                  Submit Your Paper
                </ButtonLink>
                <ButtonLink href={site.links.register} external variant="outline">
                  Register Now
                </ButtonLink>
              </div>

              <p className="mt-5 text-[0.72rem] leading-relaxed text-muted">
                Registration and submission open once the 2027 programme is
                confirmed. Enquiries:{" "}
                <a
                  href={`mailto:${site.contact.email}`}
                  className="link-underline text-[0.72rem]"
                >
                  {site.contact.email}
                </a>
              </p>
            </div>

            <a
              href={site.links.official}
              target="_blank"
              rel="noopener noreferrer"
              className="relative mt-10 inline-flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-navy/60 transition-colors hover:text-navy sm:absolute sm:bottom-10 sm:right-10 sm:mt-0"
            >
              Official conference portal
              <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
