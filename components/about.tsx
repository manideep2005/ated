import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { site } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";

const objectives = [
  {
    index: "01",
    title: "Share rigorous research",
    text: "Provide an international forum for peer-reviewed work in artificial intelligence, engineering and design.",
  },
  {
    index: "02",
    title: "Connect disciplines",
    text: "Bring technical, applied and creative research into a single programme across five complementary tracks.",
  },
  {
    index: "03",
    title: "Translate research into practice",
    text: "Support technology transfer and collaboration between universities, industry and public institutions.",
  },
];

export function About() {
  return (
    <section id="about" className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <div className="shell">
        <div className="grid gap-14 lg:grid-cols-[0.96fr_1.04fr] lg:items-center lg:gap-20">
          <div>
            <Reveal y={14}>
              <span className="eyebrow">About the conference</span>
            </Reveal>

            <Reveal delay={0.06}>
              <h2 className="mt-5 text-[clamp(2rem,3.6vw,3.15rem)] font-semibold leading-[1.08]">
                A forum where research
                <br className="hidden sm:block" /> becomes{" "}
                <span className="relative inline-block">
                  impact
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 200 12"
                    preserveAspectRatio="none"
                    className="absolute -bottom-1.5 left-0 h-2 w-full text-cyan/70"
                  >
                    <path
                      d="M2 8C40 3 90 2 198 6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                .
              </h2>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-7 space-y-5 text-[0.9875rem] leading-[1.85] text-body">
                <p>
                  ATED is the {site.officialName} — an international conference
                  convened by {site.host} with academic partners across Asia,
                  Europe and North America.
                </p>
                <p>
                  The 2027 edition continues that mission under the theme{" "}
                  <span className="font-medium text-navy">
                    “{site.theme}”
                  </span>
                  , creating space for researchers to present original work,
                  exchange methods and build the international collaborations
                  that carry research into practice.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <ol className="mt-9 space-y-0 border-t border-line">
                {objectives.map((item) => (
                  <li
                    key={item.index}
                    className="flex gap-5 border-b border-line py-4"
                  >
                    <span className="mt-0.5 font-display text-[0.65rem] font-bold tracking-[0.12em] text-cyan">
                      {item.index}
                    </span>
                    <div>
                      <h3 className="font-display text-[0.95rem] font-semibold tracking-[-0.005em]">
                        {item.title}
                      </h3>
                      <p className="mt-1 max-w-md text-[0.85rem] leading-relaxed text-body/90">
                        {item.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal delay={0.24}>
              <a
                href={site.links.official}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline mt-8 text-[0.9rem]"
              >
                Explore the official conference site
                <ArrowRight className="size-4" strokeWidth={1.75} />
              </a>
            </Reveal>
          </div>

          {/* Photography with architectural arch crop */}
          <Reveal delay={0.1} y={28} className="relative">
            <div className="relative mx-auto max-w-[24rem] sm:max-w-[26rem] lg:mr-auto lg:ml-auto lg:max-w-[23rem] xl:max-w-[25rem]">
              <div
                aria-hidden="true"
                className="absolute -right-4 -top-4 h-[92%] w-[92%] border border-royal/25 sm:-right-6 sm:-top-6"
              />
              <div
                aria-hidden="true"
                className="dot-grid absolute -bottom-7 -left-5 size-24 opacity-60"
              />

              <figure className="relative aspect-[4/4.6] w-full overflow-hidden rounded-t-[999px] rounded-b-[6px] bg-mist">
                <Image
                  src="/images/vitap/amphitheatre.jpg"
                  alt="Students and faculty gathered at the VIT-AP University amphitheatre"
                  fill
                  sizes="(max-width: 1024px) 90vw, 46vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/40 via-transparent to-transparent" />
              </figure>

              <div className="absolute bottom-6 left-5 max-w-[15rem] border-l-2 border-cyan bg-white/95 px-5 py-4 shadow-[0_20px_45px_-28px_rgba(16,42,67,0.6)] backdrop-blur-sm sm:left-7">
                <p className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-muted">
                  Host institution
                </p>
                <p className="mt-1.5 font-display text-[0.9rem] font-bold leading-snug text-navy">
                  {site.host}
                </p>
                <p className="mt-1 text-[0.7rem] text-body">
                  Amaravati, Andhra Pradesh, India
                </p>
              </div>

              <div className="absolute -right-2 top-[18%] hidden bg-navy px-3 py-2 text-white sm:block">
                <span className="font-display text-[0.6rem] font-bold uppercase tracking-[0.2em]">
                  Host · VIT-AP
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
