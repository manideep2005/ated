import type { Metadata } from "next";
import { Info } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { AnnouncementList } from "@/components/pages/announcement-list";
import { CtaBand } from "@/components/ui/cta-band";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Announcements",
  description:
    "Official ATED 2027 announcements: submission updates, deadline changes, registration updates, conference news and important notices.",
};

export default function AnnouncementsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          eyebrow="Announcements"
          breadcrumb="Announcements"
          title={
            <>
              Conference
              <br />
              announcements
            </>
          }
          description="Official notices from the organising committee: submission updates, deadline changes, registration information and conference news."
          compact
        />

        <section className="py-16 sm:py-20 lg:py-24">
          <div className="shell">
            <SectionHeading
              eyebrow="Latest"
              title="Notice board"
              description="Announcements are published here and sent to registered authors by email. Filters narrow the list by category."
            />

            <div className="mt-10">
              <AnnouncementList />
            </div>

            <p className="mt-12 flex max-w-3xl items-start gap-2.5 border-t border-line pt-6 text-[0.76rem] leading-relaxed text-muted">
              <Info className="mt-px size-3.5 shrink-0" strokeWidth={1.75} />
              Announcements are dated when published. Items without a confirmed
              publication date are shown as &ldquo;date to be announced&rdquo;
              rather than assigned an invented date.
            </p>
          </div>
        </section>

        <CtaBand
          title="Stay informed"
          description="Deadline changes and submission updates are announced here first, and by email to authors with an active submission."
          primary={{ label: "Important dates", href: "/important-dates" }}
          secondary={{ label: "Contact the team", href: "/contact" }}
          note={`Enquiries: ${site.contact.email}`}
        />
      </main>
      <SiteFooter />
    </>
  );
}
