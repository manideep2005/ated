import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "light" | "quiet";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
  icon?: ReactNode;
  ariaLabel?: string;
};

const variants: Record<Variant, string> = {
  primary:
    "bg-navy text-white border border-navy hover:bg-navy-soft hover:border-navy-soft shadow-[0_1px_0_rgba(255,255,255,0.08)_inset]",
  outline:
    "border border-line bg-white text-navy hover:border-navy/40 hover:bg-mist",
  light:
    "bg-white text-navy border border-white hover:bg-mist hover:border-mist",
  quiet:
    "border border-transparent bg-transparent text-navy hover:bg-mist px-0",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  external = false,
  icon,
  ariaLabel,
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-[3px] px-6 py-3.5 text-[0.9375rem] font-semibold tracking-[0.005em] transition-all duration-300 ease-out",
        variants[variant],
        className,
      )}
    >
      <span>{children}</span>
      <span className="transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
        {icon ?? <ArrowUpRight className="size-4" strokeWidth={1.75} />}
      </span>
    </a>
  );
}
