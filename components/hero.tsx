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

      <div className="relative aspect-[10/10.8] w-full">
        {/* Background photograph panel — the campus behind the framed shots */}
        <div
          aria-hidden="true"
          className="absolute -inset-x-6 -bottom-8 -top-6 overflow-hidden rounded-[3rem] border border-line/70"
        >
          <Image
            src="/images/vitap/main-gate.jpg"
            alt=""
            fill
            sizes="(max-width: 1024px) 100vw, 46vw"
            className="scale-110 object-cover opacity-[0.22] blur-[1px] saturate-[0.85]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/75 via-white/55 to-white/85" />
        </div>

        {/* Offset cyan echo behind the main frame */}
        <div
          aria-hidden="true"
          className="absolute left-[8%] right-0 top-[3%] h-[60%] translate-x-3 translate-y-4 bg-cyan/25"
          style={{ borderRadius: "2.5rem 8rem 2.5rem 8rem" }}
        />

        {/* Primary photograph — a leaf frame: alternating tight and sweeping corners */}
        <figure
          className="absolute left-[4%] right-0 top-0 h-[61%] overflow-hidden bg-mist shadow-[0_34px_80px_-46px_rgba(16,42,67,0.6)]"
          style={{ borderRadius: "2.5rem 8rem 2.5rem 8rem" }}
        >
          <Image
            src="/images/vitap/campus-aerial.jpg"
            alt="Aerial view of the VIT-AP University academic block, central lawn and flag mast, Amaravati"
            fill
            priority
            sizes="(max-width: 1024px) 92vw, 42vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/12 via-transparent to-navy/12" />
        </figure>

        {/* Campus at dusk — a tall arch, angled off the grid */}
        <div className="absolute bottom-[1%] left-0 w-[34%] -rotate-[4deg] overflow-hidden rounded-t-[999px] rounded-b-[1.1rem] bg-white p-[8px] shadow-[0_28px_64px_-32px_rgba(16,42,67,0.65)]">
          <div className="overflow-hidden rounded-t-[999px] rounded-b-[0.6rem] bg-mist">
            <div className="relative aspect-[3/4.55] w-full">
              <Image
                src="/images/vitap/ab1.jpg"
                alt="VIT-AP University campus buildings under a sunset sky"
                fill
                sizes="(max-width: 1024px) 32vw, 15vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Entrance sign — an upright ellipse, which follows the tower instead of cropping it */}
        <figure className="absolute bottom-[2%] right-[1%] w-[42%] overflow-hidden rounded-full bg-white p-[8px] shadow-[0_26px_56px_-30px_rgba(16,42,67,0.65)]">
          <div className="overflow-hidden rounded-full bg-mist">
            <div className="relative aspect-[3/4.1] w-full">
              <Image
                src="/images/vitap/sign-tower.jpg"
                alt="The VIT-AP University entrance sign at the campus gate"
                fill
                sizes="(max-width: 1024px) 36vw, 17vw"
                className="object-cover object-[50%_42%]"
              />
            </div>
          </div>
        </figure>

        {/* Thin dashed ring, an ornamental accent behind the lower frames */}
        <svg
          aria-hidden="true"
          viewBox="0 0 200 200"
          fill="none"
          className="pointer-events-none absolute bottom-[-6%] left-[32%] h-[26%] w-[26%] text-navy/20"
        >
          <circle cx="100" cy="100" r="96" stroke="currentColor" strokeWidth="1.2" strokeDasharray="1 9" />
        </svg>

        {/* Floating fact chip */}
        <div className="absolute bottom-[24%] right-[7%] flex items-center gap-2 border border-line bg-white/95 px-3 py-2 shadow-[0_18px_40px_-26px_rgba(16,42,67,0.55)] backdrop-blur-sm">
          <span className="size-1.5 rounded-full bg-cyan" />
          <span className="font-display text-[0.6rem] font-bold uppercase tracking-[0.16em] text-navy">
            Amaravati · India
          </span>
        </div>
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
