import { ArrowUpRight, BookOpen, Check, Info } from "lucide-react";
import { partners, site } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const publicationNotes = [
  "Accepted full papers are published in peer-reviewed conference proceedings with an ISBN.",
  "Publication is subject to the relevance of the topic and the quality of the submitted paper.",
  "At least one author of each accepted paper is expected to present at the conference.",
];

export function Publication() {
  return (
    <section
      id="publication"
      className="relative border-y border-line bg-mist/60 py-20 sm:py-24 lg:py-28"
    >
      <div className="shell">
        <SectionHeading
          eyebrow="Publication & partners"
          title="Research that is reviewed, recorded and shared"
          description="ATED proceedings are peer reviewed and published with an ISBN. The 2027 publication arrangements are being confirmed with the host institution and partners."
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
          <div>
            <Reveal delay={0.06} y={16}>
              <div className="relative border border-line bg-white p-6 sm:p-8">
                <span
                  aria-hidden="true"
                  className="absolute -top-px left-0 h-[3px] w-16 bg-royal"
                />
                <div className="flex items-start gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center border border-line bg-mist text-royal">
                    <BookOpen className="size-5" strokeWidth={1.6} />
                  </span>
                  <div>
                    <h3 className="font-display text-[1.15rem] font-semibold tracking-[-0.02em]">
                      Conference proceedings
                    </h3>
                    <p className="mt-2 text-[0.875rem] leading-[1.75] text-body">
                      Full papers presented at ATED are published in
                      peer-reviewed conference proceedings with an ISBN,
                      following the publication policy established for the
                      conference series.
                    </p>
                  </div>
                </div>

                <ul className="mt-6 space-y-3 border-t border-line pt-5">
                  {publicationNotes.map((note) => (
                    <li key={note} className="flex gap-3">
                      <Check
                        className="mt-0.5 size-3.5 shrink-0 text-cyan"
                        strokeWidth={2.25}
                      />
                      <span className="text-[0.82rem] leading-[1.65] text-body">
                        {note}
                      </span>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 flex items-start gap-2 border-t border-line pt-4 text-[0.72rem] leading-relaxed text-muted">
                  <Info className="mt-px size-3.5 shrink-0" strokeWidth={1.75} />
                  Publisher, indexing and proceedings details for 2027 are
                  pending confirmation. No indexing or acceptance guarantee is
                  implied on this page.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.12} y={16}>
              <a
                href={site.links.official}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline mt-7 text-[0.85rem]"
              >
                Read the official publication policy
                <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
              </a>
            </Reveal>
          </div>

          <Reveal delay={0.1} y={18}>
            <div className="flex h-full flex-col border border-line bg-white p-6 sm:p-8">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-[0.95rem] font-semibold tracking-[-0.01em] text-navy">
                  Co-organising partners
                </h3>
                <span className="text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-muted">
                  2026 edition
                </span>
              </div>
              <p className="mt-2 text-[0.78rem] leading-relaxed text-body">
                Universities and institutions collaborating with the host
                institution on the conference series.
              </p>

              <ul className="mt-5 grid flex-1 grid-cols-2 gap-px bg-line sm:grid-cols-3">
                {partners.map((partner) => (
                  <li
                    key={partner.name}
                    className="group flex min-h-[6rem] flex-col justify-between bg-white p-3.5 transition-colors duration-300 hover:bg-mist/70"
                  >
                    <span className="font-display text-[0.68rem] font-bold leading-[1.35] tracking-[-0.005em] text-navy/80">
                      {partner.name}
                    </span>
                    <span className="mt-2 text-[0.55rem] font-medium uppercase tracking-[0.1em] text-muted">
                      {partner.detail}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="mt-5 flex items-start gap-2 text-[0.68rem] leading-relaxed text-muted">
                <Info className="mt-px size-3 shrink-0" strokeWidth={1.75} />
                Institutional names are shown as text placeholders. Official
                partner logos will be supplied and approved by the host
                institution.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
