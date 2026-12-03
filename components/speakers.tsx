import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { featuredSpeakers, speakers, speakerCountries } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button-link";
import { SpeakerCard } from "@/components/ui/speaker-card";

export function Speakers() {
  return (
    <section
      id="speakers"
      className="relative overflow-hidden bg-mist/55 py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-8 size-[28rem] rounded-full border border-line/70"
      />
      <div className="shell relative">
        <SectionHeading
          eyebrow="Keynote speakers"
          title="Voices shaping the field"
          description={`${speakers.length} keynote faculty from ${speakerCountries.length} countries — researchers, university leaders and industry practitioners presenting at ATED.`}
          action={
            <ButtonLink href="/speakers" variant="outline">
              View all speakers
            </ButtonLink>
          }
        />

        <div className="mt-12 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {featuredSpeakers.map((speaker, index) => (
            <Reveal key={speaker.slug} delay={index * 0.05} y={20}>
              <SpeakerCard speaker={speaker} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.08} y={12}>
          <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-[0.8rem] leading-relaxed text-body">
              Names, designations, institutions and portraits are published by
              the ATED conference. Individual biographies are added once
              released by each speaker.
            </p>
            <Link href="/speakers" className="link-underline shrink-0 text-[0.85rem]">
              Speaker directory
              <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
