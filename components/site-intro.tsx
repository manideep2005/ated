"use client";

import { useEffect, useState } from "react";

const WORDMARK = "VIT-AP";
const TOTAL_MS = 3000;
const REDUCED_MOTION_MS = 1400;

/**
 * Opening signature: the host name writes itself every time the site is
 * opened, then the page fades in. The timeline is pure CSS so it finishes even
 * on a slow connection; reduced-motion visitors get the same plate held still.
 * Decorative only.
 */
export function SiteIntro() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const timer = window.setTimeout(
      () => setHidden(true),
      reduceMotion ? REDUCED_MOTION_MS : TOTAL_MS,
    );
    return () => window.clearTimeout(timer);
  }, []);

  if (hidden) return null;

  return (
    <div className="site-intro" aria-hidden="true">
      <div className="flex flex-col items-center px-6">
        <span className="site-intro__mark">
          {WORDMARK.split("").map((character, index) => (
            <span
              key={`${character}-${index}`}
              className="site-intro__char"
              style={{ animationDelay: `${0.22 + index * 0.13}s` }}
            >
              {character}
            </span>
          ))}
        </span>

        <span className="site-intro__rule mt-3" />

        <span
          className="site-intro__fade mt-4 text-[0.55rem] font-semibold uppercase tracking-[0.42em] text-navy/45"
          style={{ animationDelay: "1.15s" }}
        >
          University
          <span className="mx-2 text-cyan">·</span>
          Amaravati
        </span>

        <span className="site-intro__track mt-7" />
      </div>
    </div>
  );
}
