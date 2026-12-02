"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { Speaker } from "@/lib/content";
import { SpeakerCard } from "@/components/ui/speaker-card";
import { cn } from "@/lib/utils";

export function SpeakerDirectory({
  speakers,
  countries,
}: {
  speakers: Speaker[];
  countries: string[];
}) {
  const [country, setCountry] = useState<string>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return speakers.filter((speaker) => {
      const matchesCountry = country === "All" || speaker.country === country;
      const matchesQuery =
        !term ||
        [speaker.name, speaker.role, speaker.affiliation, speaker.country]
          .join(" ")
          .toLowerCase()
          .includes(term);
      return matchesCountry && matchesQuery;
    });
  }, [speakers, country, query]);

  return (
    <div>
      <div className="flex flex-col gap-6 border-y border-line py-6 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter speakers by country"
        >
          {["All", ...countries].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCountry(item)}
              aria-pressed={country === item}
              className={cn(
                "min-h-9 rounded-[3px] border px-3.5 py-1.5 text-[0.72rem] font-semibold transition-colors duration-200",
                country === item
                  ? "border-navy bg-navy text-white"
                  : "border-line bg-white text-navy/70 hover:border-navy/30 hover:text-navy",
              )}
            >
              {item}
              {item !== "All" ? (
                <span className="ml-1.5 text-[0.6rem] font-medium opacity-60">
                  {speakers.filter((s) => s.country === item).length}
                </span>
              ) : null}
            </button>
          ))}
        </div>

        <label className="flex min-h-11 w-full items-center gap-2.5 border border-line bg-white px-3.5 lg:w-72">
          <Search className="size-4 shrink-0 text-muted" strokeWidth={1.75} />
          <span className="sr-only">Search speakers</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search name or institution"
            className="w-full bg-transparent py-2.5 text-[0.83rem] text-navy outline-none placeholder:text-muted"
          />
        </label>
      </div>

      <p aria-live="polite" className="mt-5 text-[0.72rem] text-muted">
        Showing {filtered.length} of {speakers.length} keynote faculty
        {country !== "All" ? ` · ${country}` : ""}
      </p>

      {filtered.length > 0 ? (
        <div className="mt-8 grid gap-x-7 gap-y-11 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((speaker, index) => (
            <SpeakerCard
              key={speaker.slug}
              speaker={speaker}
              priority={index < 4}
            />
          ))}
        </div>
      ) : (
        <div className="mt-10 border border-line bg-mist/60 px-6 py-12 text-center">
          <p className="font-display text-[1rem] font-semibold text-navy">
            No speakers match that search.
          </p>
          <button
            type="button"
            onClick={() => {
              setCountry("All");
              setQuery("");
            }}
            className="link-underline mt-3 text-[0.83rem]"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
