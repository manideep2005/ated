import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/content";

const closingFacts = [
  { label: "Dates", value: "October 2027" },
  { label: "Host", value: "VIT-AP University" },
  { label: "Location", value: "Amaravati, Andhra Pradesh" },
  { label: "Tracks", value: "Five research tracks" },
];

export function FinalCta() {
  return (
    <section id="register" className="border-t border-line bg-navy">
      <div className="shell">
        <div className="grid gap-12 py-14 sm:py-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:py-20">
          <div className="max-w-[38rem]">
            <span className="eyebrow text-white/55 before:bg-cyan">
              Invitation · ATED 2027
            </span>
            <h2 className="mt-4 text-[clamp(1.85rem,3.4vw,2.9rem)] font-semibold leading-[1.08] text-white">
              Be part of the next generation of research and innovation.
            </h2>
            <p className="mt-5 text-[0.9875rem] leading-[1.8] text-white/70">
              Join researchers, academics and technology leaders at VIT-AP
              University for peer-reviewed research, keynote dialogue and
              international collaboration.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/call-for-papers"
                className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-[3px] bg-white px-6 py-3.5 text-[0.9375rem] font-semibold text-navy transition-all duration-300 hover:-translate-y-px hover:bg-mist"
              >
                Call for papers
                <ArrowUpRight
                  className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </Link>
              <Link
                href="/registration"
                className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-[3px] border border-white/30 px-6 py-3.5 text-[0.9375rem] font-semibold text-white transition-all duration-300 hover:-translate-y-px hover:border-white/60 hover:bg-white/5"
              >
                Registration
                <ArrowUpRight
                  className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </Link>
            </div>

            <p className="mt-5 text-[0.72rem] leading-relaxed text-white/50">
              Submission and registration open through the official conference
              portal once the 2027 programme is confirmed. Enquiries:{" "}
              <a
                href={`mailto:${site.contact.email}`}
                className="text-white/75 underline decoration-white/30 underline-offset-2 transition-colors hover:text-white"
              >
                {site.contact.email}
              </a>
            </p>
          </div>

          <div className="lg:pl-10">
            <dl className="divide-y divide-white/15 border-y border-white/15">
              {closingFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex items-baseline justify-between gap-6 py-3.5"
                >
                  <dt className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-white/45">
                    {fact.label}
                  </dt>
                  <dd className="text-right font-display text-[0.9rem] font-semibold text-white">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
            <a
              href={site.links.official}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-white/55 transition-colors hover:text-white"
            >
              Official conference portal
              <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
