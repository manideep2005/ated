"use client";

import { useMemo, useState } from "react";
import { announcements } from "@/lib/content";
import { AnnouncementCard } from "@/components/ui/announcement-card";
import { cn } from "@/lib/utils";

export function AnnouncementList() {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(announcements.map((item) => item.category)))],
    [],
  );
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const items = announcements.filter((item) => {
    const matchesCategory = category === "All" || item.category === category;
    const term = query.trim().toLowerCase();
    const matchesQuery =
      !term ||
      `${item.title} ${item.excerpt} ${item.category}`.toLowerCase().includes(term);
    return matchesCategory && matchesQuery;
  });

  return (
    <div>
      <div className="flex flex-col gap-5 border-y border-line py-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter announcements">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={cn(
                "min-h-9 rounded-[3px] border px-3.5 py-1.5 text-[0.72rem] font-semibold transition-colors",
                category === item
                  ? "border-navy bg-navy text-white"
                  : "border-line bg-white text-navy/70 hover:border-navy/30 hover:text-navy",
              )}
            >
              {item}
            </button>
          ))}
        </div>
        <label className="flex min-h-11 items-center border border-line bg-white px-3.5 sm:w-64">
          <span className="sr-only">Search announcements</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search announcements"
            className="w-full bg-transparent py-2.5 text-[0.83rem] text-navy outline-none placeholder:text-muted"
          />
        </label>
      </div>

      {items.length > 0 ? (
        <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <AnnouncementCard key={item.slug} announcement={item} />
          ))}
        </div>
      ) : (
        <p className="mt-10 border border-line bg-mist/60 px-6 py-10 text-center text-[0.86rem] text-body">
          No announcements match that search.
        </p>
      )}
    </div>
  );
}
