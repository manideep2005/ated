import Link from "next/link";
import { site } from "@/lib/content";

/**
 * Conference dateline, shown above the header on every page.
 * The same three facts in the same place, the way research conferences do it.
 */
export function DatelineBar() {
  return (
    <div className="bg-navy text-white/70">
      <div className="shell">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2 text-[0.66rem] leading-relaxed tracking-[0.03em]">
          <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="font-semibold text-white">ATED 2027</span>
            <span aria-hidden="true" className="text-white/25">
              /
            </span>
            <span className="hidden sm:inline">{site.officialName}</span>
            <span className="sm:hidden">International Conference</span>
          </p>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="text-white/85">October 2027</span>
            <span className="hidden text-white/25 sm:inline" aria-hidden="true">
              /
            </span>
            <span>VIT-AP University, Amaravati, India</span>
            <Link
              href="/important-dates"
              className="font-medium text-cyan transition-colors hover:text-white"
            >
              Dates
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
