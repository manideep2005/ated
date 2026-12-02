import { Info } from "lucide-react";
import { milestones, site } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function ImportantDates() {
  return (
    <section id="dates" className="py-20 sm:py-24 lg:py-28">
      <div className="shell">
        <SectionHeading
          eyebrow="Important dates"
          title="The 2027 timeline"
          description="Milestones for the 2027 edition are being confirmed by the organising committee. This page will be updated as each date is approved."
        />

        {/* Desktop: horizontal timeline */}
        <div className="mt-14 hidden lg:block">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute left-0 right-0 top-[5px] h-px bg-line"
            />
            <div
              aria-hidden="true"
              className="absolute left-0 right-0 top-[4px] h-[3px] w-[18%] bg-gradient-to-r from-royal to-cyan"
            />
            <ol className="grid grid-cols-6 gap-5">
              {milestones.map((milestone, index) => (
                <li key={milestone.label} className="relative pt-8">
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 size-[11px] rounded-full border-2 border-white bg-navy ring-1 ring-line"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute left-[5px] top-[11px] h-4 w-px bg-line"
                  />
                  <p className="text-[0.56rem] font-semibold uppercase tracking-[0.18em] text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <p
                    className={
                      milestone.emphasis
                        ? "mt-2 font-display text-[0.95rem] font-bold leading-snug text-royal"
                        : "mt-2 font-display text-[0.95rem] font-semibold leading-snug text-navy"
                    }
                  >
                    {milestone.value}
                  </p>
                  <p className="mt-1.5 text-[0.78rem] font-medium leading-snug text-navy/85">
                    {milestone.label}
                  </p>
                  <p className="mt-1 text-[0.7rem] leading-snug text-muted">
                    {milestone.note}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Mobile: vertical timeline */}
        <ol className="mt-10 space-y-0 lg:hidden">
          {milestones.map((milestone, index) => (
            <Reveal key={milestone.label} delay={index * 0.04} y={14}>
              <li className="relative border-l border-line pb-7 pl-6 last:pb-0">
                <span
                  aria-hidden="true"
                  className="absolute -left-[5.5px] top-1 size-[11px] rounded-full border-2 border-white bg-navy ring-1 ring-line"
                />
                <p className="text-[0.56rem] font-semibold uppercase tracking-[0.18em] text-muted">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <div className="mt-1.5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <p className="font-display text-[1rem] font-semibold text-navy">
                    {milestone.label}
                  </p>
                  <span className="border border-line bg-mist px-2 py-0.5 text-[0.62rem] font-semibold uppercase tracking-[0.1em] text-navy/70">
                    {milestone.value}
                  </span>
                </div>
                <p className="mt-1 text-[0.78rem] leading-snug text-body">
                  {milestone.note}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={0.1} y={12}>
          <div className="mt-10 flex flex-col gap-3 border border-line bg-mist/70 px-5 py-4 sm:flex-row sm:items-center sm:gap-4">
            <Info className="size-4 shrink-0 text-royal" strokeWidth={1.75} />
            <p className="text-[0.8rem] leading-relaxed text-body">
              <span className="font-medium text-navy">
                All 2027 dates are pending confirmation.
              </span>{" "}
              For reference, the previous edition ran {site.previousEdition}.
              Subscribe to committee announcements through{" "}
              <a
                href={`mailto:${site.contact.email}`}
                className="link-underline text-[0.8rem]"
              >
                {site.contact.email}
              </a>
              .
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
