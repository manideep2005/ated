import Image from "next/image";
import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  breadcrumb: string;
  image?: { src: string; alt: string };
  aside?: ReactNode;
  tone?: "mist" | "white";
  children?: ReactNode;
  compact?: boolean;
  imageMask?: "arch" | "organic";
};

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumb,
  image,
  aside,
  tone = "mist",
  children,
  compact = false,
  imageMask = "arch",
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden border-b border-line",
        tone === "mist" ? "bg-mist/70" : "bg-white",
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-24 size-[30rem] rounded-full border border-navy/5"
      />
      <div className="shell relative">
        <div className="pt-7">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: breadcrumb }]} />
        </div>

        <div
          className={cn(
            "grid items-center gap-10 pb-14 pt-8 sm:pb-16 lg:gap-16",
            image
              ? "lg:grid-cols-[1.05fr_0.95fr] lg:pb-20 lg:pt-12"
              : compact
                ? "pb-12 pt-7 sm:pb-14"
                : "pb-16 pt-10 sm:pb-20 sm:pt-14",
          )}
        >
          <div className={cn("max-w-[42rem]", !image && "max-w-[52rem]")}>
            <Reveal y={12}>
              <span className="eyebrow">{eyebrow}</span>
            </Reveal>
            <Reveal delay={0.05} y={18}>
              <h1
                className={cn(
                  "mt-5 font-semibold leading-[0.98] tracking-[-0.04em]",
                  compact
                    ? "text-[clamp(2.1rem,5vw,3.6rem)]"
                    : "text-[clamp(2.5rem,5.6vw,4.4rem)]",
                )}
              >
                {title}
              </h1>
            </Reveal>
            {description ? (
              <Reveal delay={0.1} y={16}>
                <div className="mt-6 max-w-[36rem] text-[1rem] leading-[1.8] text-body sm:text-[1.05rem]">
                  {description}
                </div>
              </Reveal>
            ) : null}
            {aside ? (
              <Reveal delay={0.16} y={12}>
                <div className="mt-7">{aside}</div>
              </Reveal>
            ) : null}
          </div>

          {image ? (
            <Reveal delay={0.08} y={24} className="relative">
              <div className="relative mx-auto max-w-[30rem] lg:max-w-none">
                <div
                  aria-hidden="true"
                  className="absolute -right-3 -top-3 h-[94%] w-[92%] border border-royal/20 sm:-right-5 sm:-top-5"
                />
                <figure
                  className={cn(
                    "relative aspect-[4/3.4] w-full overflow-hidden bg-mist shadow-[0_28px_60px_-40px_rgba(16,42,67,0.55)]",
                    imageMask === "arch"
                      ? "rounded-tl-[7rem] rounded-br-[1.5rem]"
                      : "rounded-[46%_54%_48%_52%/56%_44%_56%_44%]",
                  )}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 92vw, 44vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/25 via-transparent to-transparent" />
                </figure>
              </div>
            </Reveal>
          ) : null}
        </div>

        {children ? (
          <div className="border-t border-line py-7">{children}</div>
        ) : null}
      </div>
    </section>
  );
}
