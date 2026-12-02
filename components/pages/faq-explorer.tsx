"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { faqs } from "@/lib/content";
import { Accordion } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

export function FaqExplorer() {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(faqs.map((item) => item.category)))],
    [],
  );
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const items = faqs.filter((faq) => {
    const matchesCategory = category === "All" || faq.category === category;
    const term = query.trim().toLowerCase();
    const matchesQuery =
      !term || `${faq.question} ${faq.answer}`.toLowerCase().includes(term);
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="grid gap-10 lg:grid-cols-[0.62fr_1.38fr] lg:gap-16">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <label className="flex min-h-12 items-center gap-2.5 border border-line bg-white px-3.5">
          <Search className="size-4 shrink-0 text-muted" strokeWidth={1.75} />
          <span className="sr-only">Search questions</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search questions"
            className="w-full bg-transparent py-3 text-[0.85rem] text-navy outline-none placeholder:text-muted"
          />
        </label>

        <div className="mt-5" role="group" aria-label="Filter questions by category">
          <p className="text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-muted">
            Categories
          </p>
          <ul className="mt-3 space-y-0.5">
            {categories.map((item) => (
              <li key={item}>
                <button
                  type="button"
                  onClick={() => setCategory(item)}
                  aria-pressed={category === item}
                  className={cn(
                    "flex min-h-10 w-full items-center justify-between gap-3 border-l-2 px-3 py-2 text-left text-[0.83rem] transition-colors",
                    category === item
                      ? "border-royal bg-mist font-semibold text-navy"
                      : "border-transparent text-body hover:border-line hover:text-navy",
                  )}
                >
                  {item}
                  <span className="text-[0.65rem] tabular-nums text-muted">
                    {item === "All"
                      ? faqs.length
                      : faqs.filter((faq) => faq.category === item).length}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div>
        <p aria-live="polite" className="text-[0.72rem] text-muted">
          {items.length} question{items.length === 1 ? "" : "s"}
          {category !== "All" ? ` in ${category}` : ""}
        </p>

        {items.length > 0 ? (
          <Accordion
            key={`${category}-${query}`}
            className="mt-4"
            items={items.map((faq, index) => ({
              id: `${category}-${index}`,
              meta: faq.category,
              question: faq.question,
              answer: faq.answer,
            }))}
          />
        ) : (
          <div className="mt-4 border border-line bg-mist/60 px-6 py-12 text-center">
            <p className="font-display text-[0.98rem] font-semibold text-navy">
              No questions match that search.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory("All");
                setQuery("");
              }}
              className="link-underline mt-3 text-[0.82rem]"
            >
              Reset search
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
