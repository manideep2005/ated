import { Info } from "lucide-react";
import { programmeDays, site } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button-link";
import { cn } from "@/lib/utils";

export function Programme() {
  return (
    <section id="programme" className="py-20 sm:py-24 lg:py-28">
      <div className="shell">
        <SectionHeading
          eyebrow="Programme preview"
          title="Three days of research, dialogue and exchange"
          description="An indicative structure for the 2027 edition, following the format of previous ATED conferences. Session times will be confirmed in the final programme."
          action={
            <ButtonLink href={site.links.official} external variant="outline">
              View Full Programme
            </ButtonLink>
          }
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {programmeDays.map((day, index) => (
            <Reveal key={day.day} delay={index * 0.07} y={20}>
              <article
                className={cn(
                  "flex h-full flex-col border border-line p-6 transition-colors duration-300 sm:p-7",
                  index === 1
                    ? "bg-mist/70"
                    : "bg-white hover:border-navy/20",
                )}
              >
                <div className="flex items-center justify-between border-b border-line pb-4">
                  <span className="font-display text-[0.6rem] font-bold uppercase tracking-[0.22em] text-royal">
                    {day.day}
                  </span>
                  <span className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">
                    {index === 2 ? "Half day" : "Full day"}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-[1.35rem] font-semibold leading-[1.2] tracking-[-0.025em]">
                  {day.title}
                </h3>
                <p className="mt-2 text-[0.83rem] leading-relaxed text-body">
                  {day.summary}
                </p>

                <ul className="mt-6 flex-1 divide-y divide-line/80 border-t border-line/80">
                  {day.sessions.map((session, index) => (
                    <li
                      key={`${day.day}-${session.title}-${session.track ?? index}`}
                      className="flex gap-3 py-3"
                    >
                      <span className="w-[4.6rem] shrink-0 pt-px text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-muted">
                        {session.time}
                      </span>
                      <span className="text-[0.82rem] leading-snug text-navy/85">
                        {session.title}
                      </span>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 text-[0.6rem] font-medium uppercase tracking-[0.14em] text-muted">
                  Timings to be confirmed
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 flex max-w-3xl items-start gap-2.5 text-[0.75rem] leading-relaxed text-muted">
          <Info className="mt-px size-3.5 shrink-0" strokeWidth={1.75} />
          This outline is indicative. Keynote titles, technical sessions,
          workshops and room allocations for ATED 2027 will be published once
          the scientific programme is approved.
        </p>
      </div>
    </section>
  );
}
