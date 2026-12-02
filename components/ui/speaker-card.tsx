import Image from "next/image";
import Link from "next/link";
import type { Speaker } from "@/lib/content";
import { cn } from "@/lib/utils";

export function SpeakerCard({
  speaker,
  className,
  priority = false,
  showCountry = true,
}: {
  speaker: Speaker;
  className?: string;
  priority?: boolean;
  showCountry?: boolean;
}) {
  return (
    <article className={cn("group", className)}>
      <Link
        href={`/speakers/${speaker.slug}`}
        className="block focus-visible:outline-offset-4"
        aria-label={`${speaker.name} — view profile`}
      >
        <div className="relative aspect-[4/4.9] overflow-hidden rounded-[3px] bg-mist">
          <Image
            src={speaker.image}
            alt={`Portrait of ${speaker.name}`}
            fill
            priority={priority}
            sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 22vw"
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/35 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <span className="absolute bottom-3 left-3 translate-y-2 bg-white/95 px-2.5 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.14em] text-navy opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            View profile
          </span>
        </div>
      </Link>

      <div className="mt-4 border-t border-line pt-4">
        <p className="text-[0.56rem] font-semibold uppercase tracking-[0.16em] text-royal">
          {speaker.affiliation}
          {showCountry ? (
            <span className="text-muted"> · {speaker.country}</span>
          ) : null}
        </p>
        <h3 className="mt-2 font-display text-[0.98rem] font-semibold leading-snug tracking-[-0.015em] text-navy">
          <Link href={`/speakers/${speaker.slug}`} className="hover:text-royal">
            {speaker.name}
          </Link>
        </h3>
        <p className="mt-1.5 text-[0.76rem] leading-[1.55] text-body">
          {speaker.role}
        </p>
      </div>
    </article>
  );
}
