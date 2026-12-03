import { Info } from "lucide-react";
import { DatesTable } from "@/components/dates-table";
import { site } from "@/lib/content";
import { SectionHeading } from "@/components/ui/section-heading";

export function ImportantDates() {
  return (
    <section id="dates" className="py-16 sm:py-20 lg:py-24">
      <div className="shell">
        <SectionHeading
          eyebrow="Important dates"
          title="The 2027 schedule"
          description="The milestones from call for papers to the conference itself. Dates appear here once the organising committee confirms them."
        />

        <DatesTable className="mt-12" />

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-start gap-2.5 text-[0.8rem] leading-relaxed text-body">
            <Info
              className="mt-px size-4 shrink-0 text-royal"
              strokeWidth={1.75}
            />
            <span>
              <span className="font-medium text-navy">
                All 2027 dates are pending confirmation.
              </span>{" "}
              For reference, the previous edition ran {site.previousEdition}.
            </span>
          </p>
          <a
            href={`mailto:${site.contact.email}`}
            className="link-underline shrink-0 text-[0.8rem]"
          >
            Ask the secretariat
          </a>
        </div>
      </div>
    </section>
  );
}
