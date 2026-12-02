"use client";

import { useMemo, useState } from "react";
import { Clock3, Info, MapPin } from "lucide-react";
import { programmeDays, tracks } from "@/lib/content";
import { cn } from "@/lib/utils";

const typeStyles: Record<string, string> = {
  Keynote: "border-royal/30 bg-royal/[0.06] text-royal",
  Technical: "border-cyan/40 bg-cyan/[0.08] text-navy/75",
  Workshop: "border-navy/20 bg-navy/[0.05] text-navy/75",
  Networking: "border-line bg-mist text-navy/60",
  Ceremony: "border-line bg-white text-navy/60",
};

export function ProgrammeSchedule() {
  const [dayId, setDayId] = useState(programmeDays[0].id);
  const [track, setTrack] = useState("All tracks");

  const day = programmeDays.find((item) => item.id === dayId) ?? programmeDays[0];

  const sessions = useMemo(
    () =>
      day.sessions.filter(
        (session) =>
          track === "All tracks" ||
          !session.track ||
          session.track === track ||
          session.track === "All tracks",
      ),
    [day, track],
  );

  const slots = ["Morning", "Afternoon", "Evening"];

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-5 border-y border-line py-5">
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Conference days"
        >
          {programmeDays.map((item) => (
            <button
              key={item.id}
              role="tab"
              type="button"
              aria-selected={dayId === item.id}
              onClick={() => setDayId(item.id)}
              className={cn(
                "flex min-h-11 items-center gap-2.5 rounded-[3px] border px-4 py-2.5 text-left transition-colors",
                dayId === item.id
                  ? "border-navy bg-navy text-white"
                  : "border-line bg-white text-navy/70 hover:border-navy/30 hover:text-navy",
              )}
            >
              <span
                className={cn(
                  "font-display text-[0.55rem] font-bold uppercase tracking-[0.14em]",
                  dayId === item.id ? "text-cyan" : "text-cyan/80",
                )}
              >
                {item.day}
              </span>
              <span className="text-[0.78rem] font-semibold">{item.title}</span>
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by track">
          {["All tracks", ...tracks.map((item) => item.title)].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setTrack(item)}
              aria-pressed={track === item}
              className={cn(
                "min-h-9 rounded-[3px] border px-3 py-1.5 text-[0.7rem] font-semibold transition-colors",
                track === item
                  ? "border-cyan/60 bg-cyan/10 text-navy"
                  : "border-line bg-white text-navy/60 hover:border-navy/25 hover:text-navy",
              )}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h3 className="font-display text-[1.3rem] font-semibold leading-tight">
            {day.day} · {day.title}
          </h3>
          <p className="text-[0.72rem] uppercase tracking-[0.12em] text-muted">
            Indicative timings · to be confirmed
          </p>
        </div>
        <p className="mt-1.5 max-w-2xl text-[0.84rem] leading-relaxed text-body">
          {day.summary}
        </p>

        <div className="mt-7 space-y-8">
          {slots.map((slot) => {
            const slotSessions = sessions.filter((session) => session.time === slot);
            if (slotSessions.length === 0) return null;
            return (
              <div key={slot} className="grid gap-4 sm:grid-cols-[7rem_1fr] sm:gap-8">
                <div className="flex items-start gap-2 border-t border-navy/15 pt-3 sm:border-t-0 sm:pt-2">
                  <Clock3 className="mt-0.5 size-3.5 text-cyan" strokeWidth={1.75} />
                  <span className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-muted">
                    {slot}
                  </span>
                </div>

                <ul className="space-y-3">
                  {slotSessions.map((session, index) => (
                    <li
                      key={`${session.title}-${session.track ?? index}`}
                      className="border border-line bg-white p-4 transition-colors hover:border-navy/25 sm:p-5"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={cn(
                            "border px-2 py-0.5 text-[0.55rem] font-semibold uppercase tracking-[0.12em]",
                            typeStyles[session.type] ?? typeStyles.Technical,
                          )}
                        >
                          {session.type}
                        </span>
                        {session.track ? (
                          <span className="text-[0.62rem] font-medium uppercase tracking-[0.1em] text-muted">
                            {session.track}
                          </span>
                        ) : null}
                      </div>
                      <h4 className="mt-2.5 font-display text-[0.98rem] font-semibold leading-snug text-navy">
                        {session.title}
                      </h4>
                      {session.detail ? (
                        <p className="mt-1.5 text-[0.8rem] leading-relaxed text-body">
                          {session.detail}
                        </p>
                      ) : null}
                      <p className="mt-2.5 flex items-center gap-1.5 text-[0.66rem] uppercase tracking-[0.1em] text-muted">
                        <MapPin className="size-3" strokeWidth={1.75} />
                        Room to be allocated
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {sessions.length === 0 ? (
          <div className="mt-8 border border-line bg-mist/60 px-6 py-10 text-center">
            <p className="text-[0.86rem] text-body">
              No sessions in this track on {day.day}.
            </p>
          </div>
        ) : null}

        <p className="mt-8 flex max-w-2xl items-start gap-2.5 border-t border-line pt-5 text-[0.75rem] leading-relaxed text-muted">
          <Info className="mt-px size-3.5 shrink-0" strokeWidth={1.75} />
          Session times, rooms and speaker allocations are published in the
          final programme once the scientific programme is approved.
        </p>
      </div>
    </div>
  );
}
