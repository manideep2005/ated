import Image from "next/image";
import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { SectionNav } from "@/components/ui/section-nav";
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
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative border-b border-line",
        tone === "mist" ? "bg-mist/60" : "bg-white",
      )}
    >
      <div className="shell">
        <div className="pt-6">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: breadcrumb }]}
          />
        </div>

        <div
          className={cn(
            "grid items-start gap-10 pb-12 pt-7 sm:pb-14 lg:gap-16",
            image
              ? "lg:grid-cols-[1.05fr_0.95fr] lg:pb-16 lg:pt-10"
              : compact
                ? "pb-10 pt-6 sm:pb-12"
                : "pb-14 pt-8 sm:pb-16 sm:pt-10",
          )}
        >
          <div className={cn("max-w-[44rem]", !image && "max-w-[54rem]")}>
            <span className="eyebrow">{eyebrow}</span>
            <h1
              className={cn(
                "mt-4 font-semibold leading-[1.0] tracking-[-0.035em]",
                compact
                  ? "text-[clamp(2rem,4.2vw,3.1rem)]"
                  : "text-[clamp(2.35rem,4.8vw,3.7rem)]",
              )}
            >
              {title}
            </h1>
            {description ? (
              <div className="mt-5 max-w-[38rem] text-[1rem] leading-[1.8] text-body">
                {description}
              </div>
            ) : null}
            {aside ? <div className="mt-6">{aside}</div> : null}
          </div>

          {image ? (
            <figure className="relative aspect-[4/3.2] w-full overflow-hidden rounded-[4px] bg-white">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 44vw"
                className="object-cover"
              />
            </figure>
          ) : null}
        </div>

        <SectionNav />

        {children ? (
          <div className="border-t border-line py-7">{children}</div>
        ) : null}
      </div>
    </section>
  );
}
