import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { site } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";
import { Parallax } from "@/components/ui/parallax";
import { ButtonLink } from "@/components/ui/button-link";

function HeroCollage() {
  return (
    <div className="relative mx-auto w-full max-w-[33rem] lg:max-w-[37rem]">
      {/* Soft backdrop wash + geometry */}
      <div
        aria-hidden="true"
        className="absolute -inset-x-10 -top-14 bottom-0 -z-10 bg-[radial-gradient(ellipse_at_62%_26%,#e7f2f7_0%,transparent_64%)]"
      />
      <div
        aria-hidden="true"
        className="dot-grid absolute -right-3 -top-5 h-20 w-20 opacity-40 sm:h-24 sm:w-24"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 200 200"
        className="absolute -left-10 bottom-[20%] hidden h-28 w-28 text-cyan/40 lg:block"
        fill="none"
      >
        <circle cx="100" cy="100" r="88" stroke="currentColor" strokeWidth="1" strokeDasharray="2 7" />
        <circle cx="100" cy="100" r="58" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      </svg>

      <div className="relative aspect-[10/10.6] w-full">
        {/* Offset cyan echo of the organic mask */}
        <div
          aria-hidden="true"
          className="absolute left-[9%] right-0 top-[2%] h-[72%] translate-x-4 translate-y-4 bg-cyan/25"
          style={{ borderRadius: "52% 48% 42% 58% / 44% 40% 60% 56%" }}
        />

        {/* Primary photograph — a wide organic mask across the top */}
        <figure
          className="absolute left-[5%] right-0 top-0 h-[72%] overflow-hidden bg-mist shadow-[0_34px_80px_-46px_rgba(16,42,67,0.6)]"
          style={{ borderRadius: "52% 48% 42% 58% / 44% 40% 60% 56%" }}
        >
          <Image
            src="/images/vitap/campus-aerial.jpg"
            alt="Aerial view of the VIT-AP University academic block, central lawn and flag mast, Amaravati"
            fill
            priority
            sizes="(max-width: 1024px) 92vw, 42vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/15 via-transparent to-navy/10" />
        </figure>

        {/* Tall arch crop — campus at dusk */}
        <div className="absolute bottom-0 left-0 w-[45%] overflow-hidden rounded-t-[999px] rounded-b-[14px] bg-white p-[8px] shadow-[0_28px_64px_-32px_rgba(16,42,67,0.65)]">
          <div className="overflow-hidden rounded-t-[999px] rounded-b-[10px] bg-mist">
            <div className="relative aspect-[3/4.15] w-full">
              <Image
                src="/images/vitap/ab1.jpg"
                alt="VIT-AP University campus buildings under a sunset sky"
                fill
                sizes="(max-width: 1024px) 40vw, 18vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Soft-cornered card — the entrance sign, tipped slightly */}
        <figure className="absolute bottom-[5%] right-[1%] w-[39%] rotate-[2deg] overflow-hidden rounded-[22px] bg-white p-[8px] shadow-[0_26px_56px_-30px_rgba(16,42,67,0.65)]">
          <div className="overflow-hidden rounded-[16px] bg-mist">
            <div className="relative aspect-[3/3.2] w-full">
              <Image
                src="/images/vitap/sign-tower.jpg"
                alt="The VIT-AP University entrance sign at the campus gate"
                fill
                sizes="(max-width: 1024px) 34vw, 15vw"
                className="object-cover object-[50%_45%]"
              />
            </div>
          </div>
        </figure>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-16 pt-10 sm:pb-20 lg:pb-24 lg:pt-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[42rem] bg-gradient-to-b from-mist/80 via-white to-white"
      />
      {/* Faint campus photograph behind the whole hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] [mask-image:radial-gradient(ellipse_at_72%_28%,black_12%,transparent_68%)]"
      >
        <Image
          src="/images/vitap/central-block.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-24 -z-10 size-[34rem] rounded-full border border-line/60"
      />
      <div
        aria-hidden="true"
        className="ambient-orb pointer-events-none absolute -left-24 top-10 -z-10 size-[26rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(69,184,209,0.22),transparent_68%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="ambient-orb-slow pointer-events-none absolute right-[-6rem] top-40 -z-10 size-[30rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.14),transparent_70%)] blur-2xl"
      />

      <div className="shell">
        <div className="grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 xl:gap-16">
          {/* Editorial copy */}
          <div className="max-w-[36rem]">
            <Reveal y={14}>
              <span className="eyebrow">
                International Conference · 2027
              </span>
            </Reveal>

            <Reveal delay={0.06} y={22}>
              <h1 className="mt-6 font-display text-[clamp(3.9rem,9vw,7.25rem)] font-extrabold leading-[0.88] tracking-[-0.05em] text-navy">
                ATED <span className="text-royal">2027</span>
              </h1>
            </Reveal>

            <Reveal delay={0.12} y={18}>
              <p className="mt-7 max-w-[31rem] font-display text-[1.02rem] font-semibold leading-[1.65] tracking-[-0.005em] text-navy/80 sm:text-[1.12rem]">
                International Conference on Artificial Intelligence,
                Technology, Engineering and Design
              </p>
            </Reveal>

            <Reveal delay={0.18} y={16}>
              <p className="mt-5 max-w-[30rem] border-l-2 border-cyan pl-4 font-display text-[1.05rem] leading-[1.55] text-navy">
                “{site.theme}”
              </p>
            </Reveal>

            <Reveal delay={0.24} y={16}>
              <p className="mt-6 max-w-[30rem] text-[0.9875rem] leading-[1.8] text-body">
                Hosted by {site.host}, ATED brings together researchers,
                academics and industry practitioners to share peer-reviewed
                work across artificial intelligence, engineering and design —
                and to turn research into practical impact.
              </p>
            </Reveal>

            <Reveal delay={0.3} y={16}>
              <dl className="mt-8 grid max-w-[30rem] grid-cols-1 gap-y-4 border-y border-line py-5 sm:grid-cols-2 sm:gap-x-6">
                <div>
                  <dt className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-muted">
                    Conference dates
                  </dt>
                  <dd className="mt-1.5 flex flex-wrap items-center gap-2 font-display text-[0.95rem] font-semibold text-navy">
                    October 2027
                    <span className="border border-cyan/40 bg-cyan/10 px-1.5 py-0.5 text-[0.55rem] font-semibold uppercase tracking-[0.12em] text-navy/70">
                      TBC
                    </span>
                  </dd>
                </div>
                <div>
                  <dt className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-muted">
                    Venue
                  </dt>
                  <dd className="mt-1.5 font-display text-[0.95rem] font-semibold leading-snug text-navy">
                    {site.venue.name}
                    <span className="mt-0.5 block font-sans text-[0.75rem] font-normal text-body">
                      {site.venue.display}
                    </span>
                  </dd>
                </div>
              </dl>
            </Reveal>

            <Reveal delay={0.36} y={16}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <ButtonLink href={site.links.submit} external>
                  Submit Your Paper
                </ButtonLink>
                <ButtonLink
                  href="#about"
                  variant="outline"
                  icon={<ArrowDown className="size-4" strokeWidth={1.75} />}
                >
                  Explore Conference
                </ButtonLink>
              </div>
              <p className="mt-4 text-[0.72rem] leading-relaxed text-muted">
                Submission and registration open through the official
                conference portal. 2027 dates to be announced.
              </p>
            </Reveal>
          </div>

          {/* Art-directed photography */}
          <Reveal delay={0.18} y={30} className="relative">
            <Parallax distance={26} className="relative">
              <HeroCollage />
            </Parallax>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
