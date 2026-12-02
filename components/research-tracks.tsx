import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { site, tracks } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button-link";
import { cn } from "@/lib/utils";

/** Each track gets its own intentional crop — no repeated rectangle grid. */
const imageTreatment = [
  "rounded-tl-[7rem] rounded-br-[1.5rem]",
  "rounded-tr-[1.5rem] rounded-bl-[5rem]",
  "rounded-t-[999px] rounded-b-[1.25rem]",
  "rounded-t-[1.25rem] rounded-br-[6rem]",
  "rounded-tr-[6rem] rounded-bl-[1.5rem]",
];

export function ResearchTracks() {
  const [featured, ...rest] = tracks;

  return (
    <section id="tracks" className="relative bg-mist/60 py-20 sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-line"
      />
      <div className="shell">
        <SectionHeading
          eyebrow="Research tracks"
          title={
            <>
              Five disciplines.
              <br />
              One conversation.
            </>
          }
          description="ATED 2027 invites original, unpublished research across five tracks, reviewed by an international scientific committee."
          action={
            <ButtonLink href={site.links.submit} external variant="primary">
              Submit Your Paper
            </ButtonLink>
          }
        />

        {/* Call for papers note */}
        <Reveal delay={0.08} y={14}>
          <div
            id="call-for-papers"
            className="mt-12 flex flex-col gap-5 border-y border-line bg-white/70 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7"
          >
            <div className="flex items-start gap-4">
              <span className="mt-1 hidden h-9 w-px bg-royal sm:block" />
              <p className="max-w-2xl text-[0.875rem] leading-relaxed text-body">
                <span className="font-display font-semibold text-navy">
                  Call for papers.
                </span>{" "}
                Abstract and full-paper guidelines for the 2027 edition are
                being finalised. Submission windows and templates will be
                published on the official conference portal.
              </p>
            </div>
            <a
              href={site.links.official}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline shrink-0 text-[0.82rem]"
            >
              Submission guidelines
              <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
            </a>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {/* Featured track */}
          <Reveal
            className="md:col-span-2"
            delay={0.04}
          >
            <article className="group grid h-full gap-7 border-t border-navy/15 pt-7 md:grid-cols-[0.95fr_1.05fr] md:items-start md:gap-9">
              <div className="relative aspect-[4/3.2] overflow-hidden bg-white">
                <Image
                  src={featured.image}
                  alt={featured.imageAlt}
                  fill
                  sizes="(max-width: 768px) 92vw, (max-width: 1024px) 44vw, 30vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <span className="absolute left-4 top-4 flex size-9 items-center justify-center bg-white/95 font-display text-[0.65rem] font-bold tracking-[0.08em] text-navy">
                  {featured.index}
                </span>
              </div>

              <div className="flex h-full flex-col">
                <p className="text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-royal">
                  Track {featured.index}
                </p>
                <h3 className="mt-2.5 font-display text-[1.5rem] font-semibold leading-[1.15] tracking-[-0.025em]">
                  {featured.title}
                </h3>
                <p className="mt-3 text-[0.875rem] leading-[1.75] text-body">
                  {featured.description}
                </p>
                <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5">
                  {featured.topics.slice(0, 4).map((topic) => (
                    <li
                      key={topic}
                      className="text-[0.72rem] leading-snug text-body/85 before:mr-1.5 before:text-cyan before:content-['—']"
                    >
                      {topic}
                    </li>
                  ))}
                </ul>
                <a
                  href={site.links.official}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline mt-auto pt-6 text-[0.82rem]"
                >
                  Explore topics
                  <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
                </a>
              </div>
            </article>
          </Reveal>

          {rest.map((track, index) => (
            <Reveal
              key={track.id}
              delay={0.04 + index * 0.05}
              className={cn(index === 0 && "md:col-span-1")}
            >
              <article className="group flex h-full flex-col border-t border-navy/15 pt-7">
                <div
                  className={cn(
                    "relative aspect-[4/3] overflow-hidden bg-white",
                    imageTreatment[index + 1],
                  )}
                >
                  <Image
                    src={track.image}
                    alt={track.imageAlt}
                    fill
                    sizes="(max-width: 768px) 92vw, (max-width: 1024px) 44vw, 28vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>

                <div className="mt-5 flex items-baseline gap-3">
                  <span className="font-display text-[0.62rem] font-bold tracking-[0.1em] text-cyan">
                    {track.index}
                  </span>
                  <h3 className="font-display text-[1.125rem] font-semibold leading-[1.2] tracking-[-0.02em]">
                    {track.title}
                  </h3>
                </div>
                <p className="mt-2.5 text-[0.845rem] leading-[1.7] text-body">
                  {track.description}
                </p>
                <a
                  href={site.links.official}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline mt-auto pt-5 text-[0.78rem]"
                >
                  Explore topics
                  <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
