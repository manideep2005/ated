"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronDown, Minus, Plus } from "lucide-react";
import { site, tracks } from "@/lib/content";
import { cn } from "@/lib/utils";

export function TrackExplorer() {
  const [active, setActive] = useState(tracks[0].id);
  const [openTopic, setOpenTopic] = useState<string | null>(null);

  return (
    <div>
      <div className="flex flex-wrap gap-2 border-y border-line py-5">
        {tracks.map((track) => (
          <button
            key={track.id}
            type="button"
            onClick={() => {
              setActive(track.id);
              setOpenTopic(null);
            }}
            aria-pressed={active === track.id}
            className={cn(
              "flex min-h-10 items-center gap-2 rounded-[3px] border px-3.5 py-2 text-[0.75rem] font-semibold transition-colors",
              active === track.id
                ? "border-navy bg-navy text-white"
                : "border-line bg-white text-navy/70 hover:border-navy/30 hover:text-navy",
            )}
          >
            <span
              className={cn(
                "font-display text-[0.6rem] font-bold",
                active === track.id ? "text-cyan" : "text-cyan/80",
              )}
            >
              {track.index}
            </span>
            {track.title}
          </button>
        ))}
      </div>

      <div className="mt-10 space-y-14">
        {tracks.map((track, index) => {
          const isActive = track.id === active;
          return (
            <article
              key={track.id}
              id={track.id}
              className={cn(
                "scroll-mt-28 border-t border-navy/15 pt-8 transition-opacity duration-300",
                isActive ? "opacity-100" : "opacity-45 hover:opacity-100",
              )}
            >
              <div
                className={cn(
                  "grid gap-8 lg:items-start lg:gap-12",
                  index % 2 === 0
                    ? "lg:grid-cols-[1fr_0.78fr]"
                    : "lg:grid-cols-[0.78fr_1fr]",
                )}
              >
                <div className={cn(index % 2 === 1 && "lg:order-2")}>
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-[0.65rem] font-bold tracking-[0.1em] text-cyan">
                      {track.index}
                    </span>
                    <p className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-royal">
                      Research track
                    </p>
                  </div>
                  <h3 className="mt-3 font-display text-[clamp(1.5rem,3vw,2.1rem)] font-semibold leading-[1.12] tracking-[-0.03em]">
                    {track.title}
                  </h3>
                  <p className="mt-1.5 text-[0.78rem] uppercase tracking-[0.1em] text-muted">
                    {track.theme}
                  </p>
                  <p className="mt-4 max-w-xl text-[0.9rem] leading-[1.8] text-body">
                    {track.description}
                  </p>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenTopic(openTopic === track.id ? null : track.id)
                      }
                      aria-expanded={openTopic === track.id}
                      aria-controls={`topics-${track.id}`}
                      className="flex min-h-11 w-full items-center justify-between gap-4 border-y border-line py-3 text-left text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-navy transition-colors hover:text-royal"
                    >
                      {openTopic === track.id ? "Hide topics" : "Explore topics"}
                      {openTopic === track.id ? (
                        <Minus className="size-4 text-royal" strokeWidth={1.75} />
                      ) : (
                        <Plus className="size-4 text-royal" strokeWidth={1.75} />
                      )}
                    </button>

                    <div
                      id={`topics-${track.id}`}
                      hidden={openTopic !== track.id}
                      className="pt-4"
                    >
                      <ul className="grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                        {track.topics.map((topic) => (
                          <li
                            key={topic}
                            className="flex gap-2.5 text-[0.82rem] leading-[1.65] text-body"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-[0.45rem] size-1 shrink-0 rounded-full bg-cyan"
                            />
                            {topic}
                          </li>
                        ))}
                      </ul>
                      <a
                        href={site.links.official}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-underline mt-5 text-[0.78rem]"
                      >
                        Submit to this track
                        <ChevronDown className="size-3.5 -rotate-90" strokeWidth={1.75} />
                      </a>
                    </div>
                  </div>
                </div>

                <div className={cn("relative", index % 2 === 1 && "lg:order-1")}>
                  <figure
                    className={cn(
                      "relative aspect-[4/3.4] w-full overflow-hidden bg-mist",
                      index === 0 && "rounded-tl-[6rem] rounded-br-[1.5rem]",
                      index === 1 && "rounded-tr-[1.5rem] rounded-bl-[4.5rem]",
                      index === 2 && "rounded-t-[999px] rounded-b-[1.25rem]",
                      index === 3 && "rounded-t-[1.25rem] rounded-br-[5rem]",
                      index === 4 && "rounded-tr-[5rem] rounded-bl-[1.25rem]",
                    )}
                  >
                    <Image
                      src={track.image}
                      alt={track.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 92vw, 40vw"
                      className="object-cover"
                    />
                  </figure>
                  <span className="absolute left-3 top-3 bg-white/95 px-2.5 py-1 font-display text-[0.6rem] font-bold tracking-[0.1em] text-navy">
                    {track.index} / 05
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
