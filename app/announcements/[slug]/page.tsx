import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { AnnouncementCard } from "@/components/ui/announcement-card";
import { announcements, site } from "@/lib/content";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return announcements.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const item = announcements.find((entry) => entry.slug === slug);
  if (!item) return { title: "Announcement not found" };
  return { title: item.title, description: item.excerpt };
}

export default async function AnnouncementPage({ params }: Params) {
  const { slug } = await params;
  const item = announcements.find((entry) => entry.slug === slug);
  if (!item) notFound();

  const more = announcements.filter((entry) => entry.slug !== item.slug).slice(0, 3);

  return (
    <>
      <SiteHeader />
      <main id="main">
        <article className="border-b border-line">
          <div className="shell max-w-4xl">
            <div className="pt-7">
              <Breadcrumbs
                items={[
                  { label: "Home", href: "/" },
                  { label: "Announcements", href: "/announcements" },
                  { label: item.title },
                ]}
              />
            </div>

            <header className="py-12 sm:py-16">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="border border-line bg-mist px-2 py-0.5 text-[0.55rem] font-semibold uppercase tracking-[0.14em] text-navy/70">
                  {item.category}
                </span>
                <time className="text-[0.68rem] uppercase tracking-[0.1em] text-muted">
                  {item.date ?? "Date to be announced"}
                </time>
              </div>
              <h1 className="mt-5 max-w-3xl text-[clamp(2rem,4.4vw,3.2rem)] font-semibold leading-[1.06]">
                {item.title}
              </h1>
              <p className="mt-5 max-w-2xl text-[1rem] leading-[1.8] text-body">
                {item.excerpt}
              </p>
            </header>

            <div className="max-w-2xl space-y-5 border-t border-line py-10 text-[0.95rem] leading-[1.85] text-body">
              {item.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="flex flex-col gap-3 border-t border-line py-8 sm:flex-row sm:items-center sm:justify-between">
              <Link href="/announcements" className="inline-flex items-center gap-2 text-[0.8rem] font-semibold text-navy">
                <ArrowLeft className="size-3.5" strokeWidth={1.75} />
                All announcements
              </Link>
              <a
                href={`mailto:${site.contact.email}?subject=ATED%202027%20announcement%20enquiry`}
                className="link-underline text-[0.8rem]"
              >
                Ask about this notice
                <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
              </a>
            </div>
          </div>
        </article>

        <section className="py-16">
          <div className="shell">
            <h2 className="font-display text-[1.1rem] font-semibold text-navy">
              More announcements
            </h2>
            <div className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((entry) => (
                <AnnouncementCard key={entry.slug} announcement={entry} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
