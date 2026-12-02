import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { announcements } from "@/lib/content";

type Announcement = (typeof announcements)[number];

export function AnnouncementCard({
  announcement,
}: {
  announcement: Announcement;
}) {
  return (
    <article className="group flex h-full flex-col border-t border-navy/15 pt-5">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
        <span className="border border-line bg-mist px-2 py-0.5 text-[0.55rem] font-semibold uppercase tracking-[0.14em] text-navy/70">
          {announcement.category}
        </span>
        <time className="text-[0.65rem] uppercase tracking-[0.1em] text-muted">
          {announcement.date ?? "Date to be announced"}
        </time>
      </div>

      <h3 className="mt-3 font-display text-[1.1rem] font-semibold leading-[1.3] tracking-[-0.02em]">
        <Link
          href={`/announcements/${announcement.slug}`}
          className="transition-colors hover:text-royal"
        >
          {announcement.title}
        </Link>
      </h3>
      <p className="mt-2.5 flex-1 text-[0.85rem] leading-[1.75] text-body">
        {announcement.excerpt}
      </p>
      <Link
        href={`/announcements/${announcement.slug}`}
        className="mt-4 inline-flex items-center gap-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-navy/70 transition-colors group-hover:text-navy"
      >
        Read announcement
        <ArrowUpRight className="size-3" strokeWidth={2} />
      </Link>
    </article>
  );
}
