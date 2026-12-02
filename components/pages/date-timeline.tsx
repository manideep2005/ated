"use client";

import { useEffect, useState } from "react";
import { CalendarClock, CircleDot } from "lucide-react";
import { milestones } from "@/lib/content";
import { cn } from "@/lib/utils";

type Status = "past" | "upcoming" | "pending";

function statusFor(date: string | null): Status {
  if (!date) return "pending";
  const target = new Date(date).getTime();
  if (Number.isNaN(target)) return "pending";
  return target < Date.now() ? "past" : "upcoming";
}

function Countdown({ iso }: { iso: string }) {
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setRemaining(new Date(iso).getTime() - Date.now());
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [iso]);

  if (remaining === null) {
    return <span className="text-[0.72rem] text-white/50">Calculating…</span>;
  }

  const total = Math.max(0, remaining);
  const days = Math.floor(total / 86_400_000);
  const hours = Math.floor((total % 86_400_000) / 3_600_000);
  const minutes = Math.floor((total % 3_600_000) / 60_000);

  return (
    <div className="flex items-end gap-4" aria-live="off">
      {[
        { value: days, label: "days" },
        { value: hours, label: "hrs" },
        { value: minutes, label: "min" },
      ].map((unit) => (
        <div key={unit.label}>
          <span className="font-display text-[1.6rem] font-bold leading-none tabular-nums">
            {String(unit.value).padStart(2, "0")}
          </span>
          <span className="ml-1 text-[0.55rem] uppercase tracking-[0.12em] text-white/50">
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  );
}

export function DateTimeline() {
  const next = milestones.find((milestone) => statusFor(milestone.date) === "upcoming");

  return (
    <div>
      {/* Countdown / status panel */}
      <div className="relative overflow-hidden bg-navy px-6 py-7 sm:px-8">
        <svg
          aria-hidden="true"
          viewBox="0 0 300 300"
          className="pointer-events-none absolute -right-16 -top-16 size-64 text-white/10"
          fill="none"
        >
          <circle cx="150" cy="150" r="140" stroke="currentColor" />
          <circle cx="150" cy="150" r="96" stroke="currentColor" />
          <circle cx="150" cy="150" r="52" stroke="currentColor" />
        </svg>
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-cyan">
              <CalendarClock className="size-3.5" strokeWidth={1.75} />
              {next ? "Next deadline" : "Awaiting confirmation"}
            </span>
            <p className="mt-2.5 font-display text-[1.15rem] font-semibold text-white">
              {next ? next.label : "2027 dates not yet published"}
            </p>
            <p className="mt-1 max-w-md text-[0.78rem] leading-relaxed text-white/55">
              {next
                ? next.note
                : "The organising committee has not confirmed the 2027 schedule. This countdown activates automatically when dates are added to the conference data source."}
            </p>
          </div>
          {next?.date ? (
            <Countdown iso={next.date} />
          ) : (
            <div className="flex items-center gap-2 border border-white/15 px-3 py-2 text-[0.66rem] font-medium uppercase tracking-[0.14em] text-white/60">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-2 animate-ping rounded-full bg-cyan/70" />
                <span className="relative inline-flex size-2 rounded-full bg-cyan" />
              </span>
              To be announced
            </div>
          )}
        </div>
      </div>

      {/* Timeline */}
      <ol className="mt-10 space-y-0 lg:grid lg:grid-cols-4 lg:gap-x-6 lg:gap-y-10 lg:space-y-0">
        {milestones.map((milestone, index) => {
          const status = statusFor(milestone.date);
          return (
            <li
              key={milestone.key}
              className={cn(
                "relative border-l border-line pb-8 pl-6 lg:border-l-0 lg:border-t lg:pb-0 lg:pl-0 lg:pt-7",
                index === milestones.length - 1 && "pb-0",
                status === "past" && "opacity-55",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "absolute -left-[5.5px] top-1.5 size-[11px] rounded-full border-2 border-white ring-1",
                  "lg:-top-[6px] lg:left-0",
                  status === "upcoming"
                    ? "bg-royal ring-royal"
                    : status === "past"
                      ? "bg-muted ring-line"
                      : "bg-white ring-navy/25",
                )}
              />
              <span className="absolute left-0 top-0 hidden h-px w-full bg-line lg:block" />

              <div className="flex items-center justify-between gap-3">
                <span className="font-display text-[0.58rem] font-bold uppercase tracking-[0.16em] text-cyan">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {status !== "pending" ? (
                  <span className="text-[0.55rem] font-semibold uppercase tracking-[0.12em] text-muted">
                    {status === "past" ? "Passed" : "Upcoming"}
                  </span>
                ) : null}
              </div>

              <p
                className={cn(
                  "mt-2 font-display text-[0.95rem] font-semibold leading-snug",
                  milestone.emphasis ? "text-royal" : "text-navy",
                )}
              >
                {milestone.value}
              </p>
              <p className="mt-1.5 flex items-center gap-1.5 text-[0.82rem] font-medium leading-snug text-navy/85">
                {status === "upcoming" ? (
                  <CircleDot className="size-3 shrink-0 text-royal" strokeWidth={2} />
                ) : null}
                {milestone.label}
              </p>
              <p className="mt-1 text-[0.74rem] leading-snug text-muted">
                {milestone.note}
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
