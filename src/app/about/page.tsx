import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Header } from "@/components/layout/header";
import { SiteFooter } from "@/components/layout/site-footer";
import {
  aboutLead,
  aboutParagraphs,
  aboutSnapshot,
  engineeringPrinciples,
} from "@/data/about";
import { beyondContent } from "@/data/beyond";
import { metricsMartExperience } from "@/data/experience";
import { siteConfig } from "@/data/site";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About",
  description: `Background, engineering principles, and learning direction for ${siteConfig.name} — ${siteConfig.role} based in ${siteConfig.location}.`,
  alternates: { canonical: "/about" },
  openGraph: {
    title: `About — ${siteConfig.name}`,
    description: aboutLead,
    url: `${siteConfig.url}/about`,
  },
  twitter: {
    card: "summary_large_image",
    title: `About — ${siteConfig.name}`,
    description: aboutLead,
  },
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <section
          aria-labelledby="about-page-title"
          className="bg-paper-grid border-b border-rule bg-paper"
        >
          <div className="editorial-container px-5 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-5">
              <Link
                href="/#about"
                className="inline-flex min-h-[38px] items-center gap-2 font-mono text-xs tracking-[0.05em] text-ink-muted uppercase transition-colors hover:text-ink"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to Homepage</span>
              </Link>
              <span className="type-meta text-ink-subtle">Profile // Extended</span>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
              <div className="min-w-0 lg:col-span-8">
                <span className="inline-flex items-center border border-ink/30 bg-accent px-2.5 py-1 font-mono text-[11px] font-semibold tracking-[0.06em] text-accent-ink uppercase">
                  {siteConfig.role}
                </span>

                <h1
                  id="about-page-title"
                  className="mt-5 font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-[0.98] font-bold tracking-[-0.04em] text-ink"
                >
                  {siteConfig.name}
                </h1>

                <p className="mt-6 max-w-[46ch] font-display text-[1.4rem] leading-[1.38] font-medium tracking-[-0.02em] text-ink sm:text-[1.75rem]">
                  {aboutLead}
                </p>
              </div>

              <div className="min-w-0 lg:col-span-4">
                <div className="border border-rule bg-paper-elevated p-5">
                  <p className="type-meta border-b border-rule pb-2.5 text-ink-subtle">
                    Profile Snapshot
                  </p>
                  <dl className="mt-2 divide-y divide-rule text-sm">
                    {aboutSnapshot.map((row) => (
                      <div
                        key={row.label}
                        className="flex items-baseline justify-between gap-4 py-2.5"
                      >
                        <dt className="type-meta shrink-0 text-ink-subtle">
                          {row.label}
                        </dt>
                        <dd className="text-right font-medium text-ink">{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Background & Philosophy */}
        <section className="bg-paper">
          <div className="editorial-container grid grid-cols-1 gap-12 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-12 lg:gap-x-10 lg:px-12 lg:py-20">
            <aside className="lg:col-span-4">
              <div className="space-y-6 lg:sticky lg:top-24">
                <p className="type-meta text-ink-subtle">Verified Channels</p>
                <div className="flex flex-col items-start gap-2.5 text-sm">
                  <a
                    href={siteConfig.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 font-medium text-ink underline decoration-rule-strong/50 underline-offset-[5px] hover:decoration-ink"
                  >
                    <span>GitHub — Shreyansh-Dev369</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={siteConfig.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 font-medium text-ink underline decoration-rule-strong/50 underline-offset-[5px] hover:decoration-ink"
                  >
                    <span>LinkedIn — in/shreyansh369</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="inline-flex min-h-[38px] items-center gap-1.5 font-medium break-all text-ink underline decoration-rule-strong/50 underline-offset-[5px] hover:decoration-ink"
                  >
                    <span>{siteConfig.email}</span>
                  </a>
                </div>
              </div>
            </aside>

            <div className="min-w-0 space-y-14 lg:col-span-8">
              <div>
                <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-[1.85rem]">
                  Background &amp; Focus
                </h2>
                <div className="mt-4 max-w-[66ch] space-y-4 text-base leading-[1.72] text-ink-muted">
                  {aboutParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                  <p>
                    During my internship at {metricsMartExperience.company} (
                    {metricsMartExperience.duration}), I worked across ERP/CRM software,
                    business websites, chatbot/RAG workflows, backend development, and
                    shared-hosting deployment operations in{" "}
                    {metricsMartExperience.location}.
                  </p>
                </div>
              </div>

              <div className="border-t border-rule pt-10">
                <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-[1.85rem]">
                  Engineering Principles
                </h2>
                <ol className="mt-6 divide-y divide-rule border-y border-rule">
                  {engineeringPrinciples.map((principle) => (
                    <li
                      key={principle.index}
                      className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-[3.25rem_1fr] sm:gap-4"
                    >
                      <span className="type-meta pt-1 text-ink-subtle">
                        [{principle.index}]
                      </span>
                      <div>
                        <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-ink">
                          {principle.title}
                        </h3>
                        <p className="mt-1.5 max-w-[60ch] text-sm leading-[1.68] text-ink-muted sm:text-[15px]">
                          {principle.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="bg-ruled-paper border-t border-rule pt-10">
                <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-[1.85rem]">
                  Open Source &amp; Learning Direction
                </h2>
                <div className="mt-4 max-w-[66ch] space-y-4 text-base leading-[1.72] text-ink-muted">
                  {beyondContent.openSource.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                  <p className="font-mono text-xs leading-relaxed text-ink-subtle">
                    {beyondContent.openSource.honestyNote}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-rule pt-8">
                <Link
                  href="/experience"
                  className={cn(buttonVariants({ variant: "primary", size: "md" }))}
                >
                  <span>View internship case study</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/#work"
                  className={cn(buttonVariants({ variant: "secondary", size: "md" }))}
                >
                  <span>Selected Work</span>
                </Link>
                <Link
                  href="/contact"
                  className={cn(buttonVariants({ variant: "ghost", size: "md" }))}
                >
                  <span>Contact</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
