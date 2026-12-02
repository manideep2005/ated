"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { useId, useState } from "react";
import { cn } from "@/lib/utils";

export type AccordionItem = {
  id?: string;
  question: string;
  answer: string;
  meta?: string;
};

export function Accordion({
  items,
  className,
  defaultOpen = 0,
}: {
  items: AccordionItem[];
  className?: string;
  defaultOpen?: number | null;
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const baseId = useId();
  const reduceMotion = useReducedMotion();

  return (
    <div className={cn("border-t border-line", className)}>
      {items.map((item, index) => {
        const isOpen = open === index;
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-button-${index}`;
        return (
          <div key={item.id ?? item.question} className="border-b border-line">
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : index)}
                className="flex w-full items-start justify-between gap-6 py-5 text-left transition-colors hover:text-royal"
              >
                <span className="flex gap-4">
                  {item.meta ? (
                    <span className="mt-0.5 hidden w-24 shrink-0 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-muted sm:block">
                      {item.meta}
                    </span>
                  ) : null}
                  <span className="font-display text-[0.95rem] font-semibold leading-snug tracking-[-0.01em] text-navy">
                    {item.question}
                  </span>
                </span>
                <Plus
                  aria-hidden="true"
                  className={cn(
                    "mt-0.5 size-4 shrink-0 text-royal transition-transform duration-300",
                    isOpen && "rotate-45",
                  )}
                  strokeWidth={1.75}
                />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-[46rem] pb-6 text-[0.875rem] leading-[1.8] text-body sm:pl-28">
                    {item.answer}
                  </p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
