"use client";

import { useEffect, useState } from "react";

const WORDMARK = "VIT-AP";
const STORAGE_KEY = "ated-intro-seen";
const TOTAL_MS = 2500;

/**
 * First-load signature: the host name writes itself once per browser session,
 * then the site fades in. The timeline is pure CSS so it completes even if
 * hydration is slow; reduced-motion users never see it. Decorative only.
 */
export function SiteIntro() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let seen = false;
    try {
      seen = window.sessionStorage.getItem(STORAGE_KEY) === "1";
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      seen = false;
    }

    if (reduceMotion || seen) {
      setHidden(true);
      return;
    }

    const timer = window.setTimeout(() => setHidden(true), TOTAL_MS);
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
              style={{ animationDelay: `${0.18 + index * 0.11}s` }}
            >
              {character}
            </span>
          ))}
        </span>

        <span className="site-intro__rule mt-3" />

        <span
          className="site-intro__fade mt-4 text-[0.55rem] font-semibold uppercase tracking-[0.42em] text-navy/45"
          style={{ animationDelay: "1s" }}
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
