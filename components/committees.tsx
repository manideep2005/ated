import { ArrowUpRight } from "lucide-react";
import { committeeChairs, site } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function Committees() {
  return (
    <section id="committees" className="py-16 sm:py-20 lg:py-24">
      <div className="shell">
        <SectionHeading
          eyebrow="Committees"
          title="Academic leadership"
          description="ATED is guided by conference chairs from the host institution and its international partner universities, supported by an organising and scientific committee."
        />

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {committeeChairs.map((chair, index) => (
            <Reveal key={chair.name} delay={index * 0.06} y={16}>
              <article className="h-full border-t border-navy/20 pt-6">
                <p className="flex items-center gap-2 text-[0.56rem] font-semibold uppercase tracking-[0.2em] text-royal">
                  <span className="font-display tracking-normal text-cyan">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {chair.role}
                </p>
                <h3 className="mt-3 font-display text-[1.0625rem] font-semibold leading-snug tracking-[-0.015em]">
                  {chair.name}
                </h3>
                <p className="mt-2 text-[0.8rem] leading-relaxed text-body">
                  {chair.affiliation}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} y={12}>
          <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-[0.78rem] leading-relaxed text-muted">
              The full organising and scientific committee lists for the 2027
              edition are published by {site.host}.
            </p>
            <a
              href={site.links.official}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-[0.8rem]"
            >
              View committee lists
              <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
