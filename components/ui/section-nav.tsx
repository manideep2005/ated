"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/lib/content";
import { cn } from "@/lib/utils";

/**
 * Sub-navigation for the section the current page belongs to, derived from the
 * primary nav. Renders nothing on pages outside the conference structure.
 */
export function SectionNav() {
  const pathname = usePathname();

  const group = nav.find((item) =>
    item.children?.some((child) => {
      const path = child.href.split("#")[0];
      if (path === pathname) return true;
      return path !== "/" && pathname.startsWith(`${path}/`);
    }),
  );

  if (!group?.children) return null;

  return (
    <nav
      aria-label={`${group.label} section`}
      className="border-t border-line print:hidden"
    >
      <div className="-mx-6 overflow-x-auto px-6 sm:mx-0 sm:px-0">
        <ul className="flex min-w-max items-center gap-6 py-3">
          {group.children.map((child) => {
            const path = child.href.split("#")[0];
            const active = path === pathname && !child.href.includes("#");
            return (
              <li key={child.label}>
                <Link
                  href={child.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative block whitespace-nowrap text-[0.78rem] font-medium transition-colors",
                    active ? "text-navy" : "text-body hover:text-navy",
                  )}
                >
                  {child.label}
                  {active ? (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-1 left-0 right-0 h-px bg-cyan"
                    />
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
