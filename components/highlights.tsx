import { CalendarDays, Clock3, Layers3, MapPin } from "lucide-react";
import { highlights } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";

const icons = {
  calendar: CalendarDays,
  clock: Clock3,
  pin: MapPin,
  layers: Layers3,
} as const;

export function Highlights() {
  return (
    <section
      aria-label="Conference at a glance"
      className="border-y border-line bg-mist/70"
    >
      <div className="shell">
        <div className="grid divide-y divide-line sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {highlights.map((item, index) => {
            const Icon = icons[item.icon];
            return (
              <Reveal
                key={item.label}
                delay={index * 0.06}
                y={12}
                className="px-0 py-6 sm:px-6 sm:py-8 lg:first:pl-0 lg:last:pr-0"
              >
                <div className="flex items-start gap-4">
                  <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center border border-line/80 bg-white text-royal">
                    <Icon className="size-[1.05rem]" strokeWidth={1.6} />
                  </span>
                  <div>
                    <p className="text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-muted">
                      {item.label}
                    </p>
                    <p className="mt-1.5 font-display text-[1.0625rem] font-bold leading-snug tracking-[-0.01em] text-navy">
                      {item.value}
                    </p>
                    <p className="mt-1 text-[0.72rem] leading-snug text-body/85">
                      {item.note}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
