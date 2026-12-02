import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "Privacy information for the ATED 2027 conference website, hosted by VIT-AP University.",
};

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="shell max-w-3xl py-20 sm:py-24">
        <a
          href="/"
          className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-muted transition-colors hover:text-navy"
        >
          ← Back to ATED 2027
        </a>
        <h1 className="mt-6 text-[clamp(2rem,4vw,3rem)] font-semibold">
          Privacy policy
        </h1>
        <p className="mt-4 text-[0.8rem] uppercase tracking-[0.14em] text-muted">
          Placeholder · to be replaced by the official host policy
        </p>

        <div className="mt-10 space-y-6 text-[0.95rem] leading-[1.8] text-body">
          <p>
            This website presents information about the 2027 ATED conference.
            It does not include analytics, advertising trackers or account
            registration, and it does not set cookies of its own.
          </p>
          <p>
            If you contact the conference secretariat by email, the information
            you send — including your name, institution and message — is used
            only to respond to your enquiry and to administer conference
            correspondence.
          </p>
          <p>
            This site links to external services, including the official
            conference portal and submission forms. Those services operate
            under their own privacy policies.
          </p>
          <p>
            For questions about how your data is handled, contact{" "}
            <a
              href={`mailto:${site.contact.email}`}
              className="link-underline text-[0.95rem]"
            >
              {site.contact.email}
            </a>
            .
          </p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
