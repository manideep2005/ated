import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { announcements } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

/** Latest committee announcements, as a ruled index rather than cards. */
export function AnnouncementsStrip() {
  const latest = announcements.slice(0, 3);

  return (
    <section id="news" className="border-t border-line py-14 sm:py-16 lg:py-20">
      <div className="shell">
        <SectionHeading
          eyebrow="Announcements"
          title="From the organising committee"
          description="Short notices on the programme, submission and arrangements for the 2027 edition."
          action={
            <Link
              href="/announcements"
              className="link-underline text-[0.82rem]"
            >
              All announcements
              <ArrowRight className="size-3.5" strokeWidth={1.75} />
            </Link>
          }
        />

        <Reveal delay={0.05} y={14}>
          <ul className="mt-9 divide-y divide-line border-y border-line">
            {latest.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/announcements/${item.slug}`}
                  className="group grid gap-2 py-4 transition-colors duration-300 hover:bg-mist/40 sm:grid-cols-[9rem_1fr_auto] sm:items-baseline sm:gap-6"
                >
                  <span className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-cyan sm:pt-1">
                    {item.category}
                  </span>
                  <span className="font-display text-[1rem] font-semibold leading-snug text-navy transition-colors duration-200 group-hover:text-royal">
                    {item.title}
                  </span>
                  <span className="flex items-center gap-1.5 text-[0.75rem] font-medium text-muted">
                    Read
                    <ArrowUpRight
                      className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      strokeWidth={1.75}
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
