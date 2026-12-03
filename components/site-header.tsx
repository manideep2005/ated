"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/lib/content";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduceMotion = useReducedMotion();
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenDropdown(null);
    };
    const onPointer = (event: MouseEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
    };
  }, []);

  const openWithDelay = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenDropdown(label);
  };

  const closeWithDelay = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenDropdown(null), 120);
  };

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href.split("#")[0]);

  return (
    <header
      ref={headerRef}
      className={cn(
        "sticky top-0 z-50 border-b bg-white/95 backdrop-blur-md transition-shadow duration-300",
        scrolled
          ? "border-line shadow-[0_10px_30px_-24px_rgba(16,42,67,0.5)]"
          : "border-line/70",
      )}
    >
      <div className="shell">
        <div className="flex h-[4.5rem] items-center justify-between gap-4 lg:h-20">
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-3"
            aria-label="ATED 2027 — home"
          >
            <span className="relative flex size-9 shrink-0 items-center justify-center">
              <svg
                viewBox="0 0 40 40"
                aria-hidden="true"
                className="size-9 transition-transform duration-500 group-hover:rotate-6"
              >
                <rect width="40" height="40" rx="2" fill="#102A43" />
                <path
                  d="M11.5 28 20 11.5 28.5 28"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2.2"
                  strokeLinecap="square"
                />
                <path
                  d="M15.6 22.4h8.8"
                  stroke="#45B8D1"
                  strokeWidth="2.2"
                  strokeLinecap="square"
                />
              </svg>
            </span>
            <span className="flex flex-col whitespace-nowrap leading-none">
              <span className="font-display text-[1.1rem] font-extrabold tracking-[-0.02em] text-navy">
                ATED <span className="text-royal">2027</span>
              </span>
              <span className="mt-1.5 text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-muted">
                International Conference
              </span>
            </span>
            <span
              className="ml-1.5 hidden items-center gap-2 border-l border-line pl-3 lg:flex"
              title="Host institution"
            >
              <span className="flex h-9 w-[5.2rem] items-center justify-center border border-line bg-white px-1.5">
                <Image
                  src="/images/partners/vit-ap-logo.png"
                  alt="VIT-AP University"
                  width={1600}
                  height={495}
                  className="h-5 w-auto object-contain"
                />
              </span>
              <span className="hidden max-w-[7rem] text-[0.55rem] font-medium leading-[1.35] text-muted 2xl:block">
                VIT-AP University, India
              </span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center xl:flex">
            <ul className="flex items-center">
              {nav.map((item) => {
                const children = item.children;
                const isOpen = openDropdown === item.label;
                const active = isActive(item.href);
                return (
                  <li
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => children && openWithDelay(item.label)}
                    onMouseLeave={() => children && closeWithDelay()}
                  >
                    {children ? (
                      <button
                        type="button"
                        className={cn(
                          "flex items-center gap-1 whitespace-nowrap px-2.5 py-2 text-[0.78rem] font-medium transition-colors duration-200",
                          isOpen || active
                            ? "text-navy"
                            : "text-navy/70 hover:text-navy",
                        )}
                        aria-expanded={isOpen}
                        aria-haspopup="true"
                        onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                      >
                        {item.label}
                        <ChevronDown
                          className={cn(
                            "size-3.5 text-muted transition-transform duration-200",
                            isOpen && "rotate-180",
                          )}
                          strokeWidth={1.75}
                        />
                      </button>
                    ) : (
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "block whitespace-nowrap px-2.5 py-2 text-[0.78rem] font-medium transition-colors duration-200",
                          active
                            ? "text-navy"
                            : "text-navy/70 hover:text-navy",
                        )}
                      >
                        {item.label}
                      </Link>
                    )}
                    {active ? (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-2.5 -bottom-0.5 h-px bg-cyan"
                      />
                    ) : null}

                    <AnimatePresence>
                      {children && isOpen ? (
                        <motion.div
                          initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 4 }}
                          transition={{ duration: 0.18, ease: "easeOut" }}
                          className="absolute left-0 top-full w-[16rem] pt-3"
                        >
                          <div className="border border-line bg-white p-2 shadow-[0_24px_60px_-30px_rgba(16,42,67,0.45)]">
                            <span className="block px-3 pb-2 pt-1 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-muted">
                              {item.label}
                            </span>
                            <ul>
                              {children.map((child) => (
                                <li key={child.label}>
                                  <Link
                                    href={child.href}
                                    onClick={() => setOpenDropdown(null)}
                                    className="flex items-center justify-between gap-3 px-3 py-2.5 text-[0.8125rem] font-medium text-navy/75 transition-colors hover:bg-mist hover:text-navy"
                                  >
                                    {child.label}
                                    <span aria-hidden="true" className="text-cyan">→</span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/call-for-papers"
              className="hidden whitespace-nowrap rounded-[3px] bg-navy px-4 py-2.5 text-[0.75rem] font-semibold text-white transition-colors duration-300 hover:bg-navy-soft xl:inline-flex"
            >
              Submit Paper
            </Link>
            <Link
              href="/registration"
              className="hidden whitespace-nowrap rounded-[3px] border border-line px-4 py-2.5 text-[0.75rem] font-semibold text-navy transition-colors duration-300 hover:border-navy/35 hover:bg-mist md:inline-flex"
            >
              Register
            </Link>
            <button
              type="button"
              className="flex size-11 items-center justify-center rounded-[3px] border border-line text-navy transition-colors hover:bg-mist xl:hidden"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="size-5" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            className="fixed inset-0 z-[70] xl:hidden"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <button
              type="button"
              aria-label="Close navigation menu"
              className="absolute inset-0 bg-navy/35 backdrop-blur-[2px]"
              onClick={() => setMobileOpen(false)}
              tabIndex={-1}
            />
            <motion.div
              id="mobile-navigation"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              className="absolute right-0 top-0 flex h-full w-[min(88vw,23rem)] flex-col overflow-y-auto bg-white shadow-2xl"
              initial={reduceMotion ? false : { x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center justify-between border-b border-line px-5 py-4">
                <span className="font-display text-base font-extrabold tracking-tight text-navy">
                  ATED <span className="text-royal">2027</span>
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="flex size-10 items-center justify-center border border-line text-navy"
                  aria-label="Close navigation menu"
                >
                  <X className="size-5" strokeWidth={1.75} />
                </button>
              </div>

              <nav aria-label="Mobile" className="flex-1 px-5 py-4">
                <ul className="divide-y divide-line/80">
                  {nav.map((item) => {
                    const children = item.children;
                    const expanded = mobileSection === item.label;
                    const id = `mobile-${item.label.replace(/\s+/g, "-").toLowerCase()}`;
                    return (
                      <li key={item.label} className="py-1">
                        <div className="flex items-center justify-between">
                          <Link
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className="flex-1 py-3 font-display text-[1.0625rem] font-semibold text-navy"
                          >
                            {item.label}
                          </Link>
                          {children ? (
                            <button
                              type="button"
                              aria-expanded={expanded}
                              aria-controls={id}
                              aria-label={`Toggle ${item.label} submenu`}
                              onClick={() =>
                                setMobileSection(expanded ? null : item.label)
                              }
                              className="flex size-9 items-center justify-center text-muted"
                            >
                              <ChevronDown
                                className={cn(
                                  "size-4 transition-transform",
                                  expanded && "rotate-180",
                                )}
                              />
                            </button>
                          ) : null}
                        </div>
                        {children ? (
                          <AnimatePresence initial={false}>
                            {expanded ? (
                              <motion.ul
                                id={id}
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.25, ease: "easeOut" }}
                                className="overflow-hidden pb-2 pl-3"
                              >
                                {children.map((child) => (
                                  <li key={child.label}>
                                    <Link
                                      href={child.href}
                                      onClick={() => setMobileOpen(false)}
                                      className="block border-l border-line py-2 pl-4 text-sm text-body transition-colors hover:text-navy"
                                    >
                                      {child.label}
                                    </Link>
                                  </li>
                                ))}
                              </motion.ul>
                            ) : null}
                          </AnimatePresence>
                        ) : null}
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-line pt-4">
                  <Link
                    href="/important-dates"
                    onClick={() => setMobileOpen(false)}
                    className="py-1.5 text-[0.8rem] text-body hover:text-navy"
                  >
                    Important dates
                  </Link>
                  <Link
                    href="/venue"
                    onClick={() => setMobileOpen(false)}
                    className="py-1.5 text-[0.8rem] text-body hover:text-navy"
                  >
                    Venue & travel
                  </Link>
                  <Link
                    href="/announcements"
                    onClick={() => setMobileOpen(false)}
                    className="py-1.5 text-[0.8rem] text-body hover:text-navy"
                  >
                    Announcements
                  </Link>
                  <Link
                    href="/faq"
                    onClick={() => setMobileOpen(false)}
                    className="py-1.5 text-[0.8rem] text-body hover:text-navy"
                  >
                    FAQ
                  </Link>
                  <Link
                    href="/contact"
                    onClick={() => setMobileOpen(false)}
                    className="py-1.5 text-[0.8rem] text-body hover:text-navy"
                  >
                    Contact
                  </Link>
                  <Link
                    href="/previous-editions"
                    onClick={() => setMobileOpen(false)}
                    className="py-1.5 text-[0.8rem] text-body hover:text-navy"
                  >
                    Previous editions
                  </Link>
                </div>
              </nav>

              <div className="border-t border-line p-5">
                <Link
                  href="/call-for-papers"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center bg-navy px-5 py-3.5 text-sm font-semibold text-white"
                >
                  Submit Your Paper
                </Link>
                <Link
                  href="/registration"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2.5 flex w-full items-center justify-center border border-line px-5 py-3.5 text-sm font-semibold text-navy"
                >
                  Register
                </Link>
                <p className="mt-4 text-center text-[0.7rem] leading-relaxed text-muted">
                  {site.host} · {site.venue.display}
                </p>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
