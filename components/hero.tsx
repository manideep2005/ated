import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { site } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button-link";

const facts = [
  {
    label: "Conference dates",
    value: "October 2027",
    note: "Exact dates to be announced",
  },
  {
    label: "Venue",
    value: "VIT-AP University",
    note: "Amaravati, Andhra Pradesh, India",
  },
  {
    label: "Research tracks",
    value: "Five disciplines",
    note: "Peer reviewed proceedings",
  },
];

export function Hero() {
  return (
    <section id="top" className="relative border-b border-line bg-white">
      <div className="shell">
        <div className="grid items-start gap-10 py-12 lg:grid-cols-[1.04fr_0.96fr] lg:gap-16 lg:py-16">
          <Reveal y={12} className="max-w-[36rem]">
            <span className="eyebrow">International Conference · 2027</span>

            <h1 className="mt-5 font-display text-[clamp(2.9rem,6vw,4.9rem)] font-extrabold leading-[0.94] tracking-[-0.045em] text-navy">
              ATED <span className="text-royal">2027</span>
            </h1>

            <p className="mt-5 max-w-[32rem] font-display text-[1.05rem] font-semibold leading-[1.6] text-navy/85">
              {site.officialName}
            </p>

            <p className="mt-4 max-w-[31rem] border-l-2 border-cyan pl-4 text-[1rem] leading-[1.6] text-navy">
              “{site.theme}”
            </p>

            <p className="mt-5 max-w-[34rem] text-[0.9875rem] leading-[1.8] text-body">
              Hosted by {site.host}, ATED brings together researchers, academics
              and industry practitioners to share peer-reviewed work across
              artificial intelligence, engineering and design — and to turn
              research into practical impact.
            </p>

            <dl className="mt-7 grid grid-cols-1 gap-x-8 gap-y-4 border-y border-line py-5 sm:grid-cols-3">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-muted">
                    {fact.label}
                  </dt>
                  <dd className="mt-1.5 font-display text-[0.95rem] font-semibold leading-snug text-navy">
                    {fact.value}
                    <span className="mt-0.5 block font-sans text-[0.74rem] font-normal leading-snug text-body">
                      {fact.note}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink href="/call-for-papers">Call for papers</ButtonLink>
              <ButtonLink
                href="#about"
                variant="outline"
                icon={<ArrowDown className="size-4" strokeWidth={1.75} />}
              >
                Explore Conference
              </ButtonLink>
            </div>

            <p className="mt-4 text-[0.72rem] leading-relaxed text-muted">
              Submission and registration open through the official conference
              portal. 2027 dates to be announced.
            </p>
          </Reveal>

          <Reveal delay={0.08} y={16}>
            <figure>
              <div className="relative aspect-[4/3.2] w-full overflow-hidden rounded-[4px] bg-mist">
                <Image
                  src="/images/vitap/campus-aerial.jpg"
                  alt="Aerial view of the VIT-AP University academic block, central lawn and flag mast, Amaravati"
                  fill
                  priority
                  sizes="(max-width: 1024px) 92vw, 44vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between gap-4 border-t border-line pt-2.5 text-[0.68rem] leading-snug text-muted">
                <span>VIT-AP University campus, Amaravati</span>
                <span className="uppercase tracking-[0.14em]">Host campus</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
