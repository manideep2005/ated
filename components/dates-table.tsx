import { milestones } from "@/lib/content";
import { cn } from "@/lib/utils";

type DatesTableProps = {
  /** Hide the explanatory column and the opening milestone, for tight spaces. */
  compact?: boolean;
  className?: string;
};

/** The 2027 milestone schedule as a ruled table. */
export function DatesTable({ compact = false, className }: DatesTableProps) {
  const rows = compact
    ? milestones.filter((milestone) => milestone.key !== "announcement")
    : milestones;

  return (
    <div className={cn("border-y border-line", className)}>
      <table className="w-full border-collapse text-left">
        <caption className="sr-only">
          ATED 2027 conference milestones and deadlines
        </caption>
        <thead>
          <tr className="border-b border-line">
            <th
              scope="col"
              className="w-9 py-3 pr-3 text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-muted"
            >
              No.
            </th>
            <th
              scope="col"
              className="py-3 pr-4 text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-muted"
            >
              Milestone
            </th>
            {!compact ? (
              <th
                scope="col"
                className="hidden py-3 pr-4 text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-muted md:table-cell"
              >
                Detail
              </th>
            ) : null}
            <th
              scope="col"
              className="py-3 text-right text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-muted"
            >
              Date
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((milestone, index) => (
            <tr
              key={milestone.key}
              className="border-b border-line/70 transition-colors duration-200 last:border-0 hover:bg-wash-deep/50"
            >
              <td className="py-4 pr-3 align-top font-display text-[0.62rem] font-bold tabular-nums text-cyan">
                {String(index + 1).padStart(2, "0")}
              </td>
              <td className="py-4 pr-4 align-top">
                <span
                  className={cn(
                    "font-display text-[0.95rem] font-semibold leading-snug",
                    milestone.emphasis ? "text-royal" : "text-navy",
                  )}
                >
                  {milestone.label}
                </span>
                {compact ? (
                  <span className="mt-1 block text-[0.76rem] leading-snug text-body md:hidden">
                    {milestone.note}
                  </span>
                ) : null}
              </td>
              {!compact ? (
                <td className="hidden py-4 pr-4 align-top text-[0.8rem] leading-snug text-body md:table-cell">
                  {milestone.note}
                </td>
              ) : null}
              <td className="whitespace-nowrap py-4 text-right align-top text-[0.8rem] font-medium tabular-nums text-muted">
                {milestone.value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
