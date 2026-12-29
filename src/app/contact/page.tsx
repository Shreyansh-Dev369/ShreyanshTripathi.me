import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Mail, MapPin } from "lucide-react";
import { Header } from "@/components/layout/header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ContactForm } from "@/components/contact/contact-form";
import { CopyEmailButton } from "@/components/contact/copy-email-button";
import { ResumeButton } from "@/components/contact/resume-button";
import { siteConfig } from "@/data/site";
import { isContactFormConfigured } from "@/lib/supabase-server";
import { isResumeAvailable, RESUME_ASSET_RELATIVE_PATH } from "@/lib/resume";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${siteConfig.name} for AI/ML engineering roles, software engineering and full-stack opportunities, technical collaborations, and open-source work.`,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact — ${siteConfig.name}`,
    description:
      "AI/ML engineering opportunities, software & full-stack roles, technical collaborations, and open-source conversations.",
    url: `${siteConfig.url}/contact`,
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact — ${siteConfig.name}`,
    description:
      "AI/ML engineering opportunities, software & full-stack roles, and open-source collaborations.",
  },
};

export default function ContactPage() {
  const formConfigured = isContactFormConfigured();
  const resumeAvailable = isResumeAvailable();

  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <section
          aria-labelledby="contact-page-title"
          className="bg-paper-grid overflow-x-clip border-b border-rule bg-paper"
        >
          <div className="editorial-container px-5 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-5">
              <Link
                href="/#contact"
                className="inline-flex min-h-[38px] items-center gap-2 font-mono text-xs tracking-[0.05em] text-ink-muted uppercase transition-colors hover:text-ink"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to Homepage</span>
              </Link>
              <span className="type-meta text-ink-subtle">Section 07 // Direct</span>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
              <div className="min-w-0 lg:col-span-5">
                <h1
                  id="contact-page-title"
                  className="font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-[0.98] font-bold tracking-[-0.04em] text-ink"
                >
                  Start a <br />
                  <span className="highlighter-mark">conversation</span>
                </h1>

                <p className="mt-5 max-w-[46ch] text-base leading-[1.7] text-ink-muted sm:text-[17px]">
                  Interested in AI/ML engineering roles, software engineering and
                  full-stack opportunities, technical collaborations, and open-source
                  projects.
                </p>

                <dl className="mt-8 divide-y divide-rule border-y border-rule text-sm">
                  <div className="flex items-baseline justify-between gap-4 py-3.5">
                    <dt className="type-meta shrink-0 text-ink-subtle">Email</dt>
                    <dd className="min-w-0 text-right">
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="font-medium break-all text-ink underline decoration-rule-strong/50 underline-offset-4 hover:decoration-ink"
                      >
                        {siteConfig.email}
                      </a>
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-3.5">
                    <dt className="type-meta shrink-0 text-ink-subtle">GitHub</dt>
                    <dd>
                      <a
                        href={siteConfig.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-ink underline decoration-rule-strong/50 underline-offset-4 hover:decoration-ink"
                      >
                        <span>Shreyansh-Dev369</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-3.5">
                    <dt className="type-meta shrink-0 text-ink-subtle">LinkedIn</dt>
                    <dd>
                      <a
                        href={siteConfig.links.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-ink underline decoration-rule-strong/50 underline-offset-4 hover:decoration-ink"
                      >
                        <span>in/shreyansh369</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-3.5">
                    <dt className="type-meta shrink-0 text-ink-subtle">Location</dt>
                    <dd className="inline-flex items-center gap-1.5 text-ink">
                      <MapPin
                        className="h-3.5 w-3.5 text-ink-subtle"
                        aria-hidden="true"
                      />
                      <span>{siteConfig.location}</span>
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className={cn(
                      buttonVariants({ variant: "primary", size: "md" }),
                      "w-full sm:w-auto",
                    )}
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Open email client</span>
                  </a>
                  <CopyEmailButton
                    email={siteConfig.email}
                    className="w-full sm:w-auto"
                  />
                </div>

                <div className="mt-8 border border-rule bg-paper-elevated p-5">
                  <p className="type-meta text-ink">Resume</p>
                  <div className="mt-3">
                    <ResumeButton available={resumeAvailable} />
                  </div>
                  {!resumeAvailable ? (
                    <p className="mt-2.5 text-xs leading-relaxed text-ink-muted">
                      No resume PDF is currently stored in this repository. Add the
                      verified file at{" "}
                      <code className="font-mono text-[11px] [overflow-wrap:anywhere] text-ink">
                        {RESUME_ASSET_RELATIVE_PATH}
                      </code>{" "}
                      to enable downloads automatically.
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="min-w-0 lg:col-span-7">
                <ContactForm isConfigured={formConfigured} />

                {!formConfigured ? (
                  <aside className="mt-6 border border-rule bg-paper-elevated p-5">
                    <p className="type-meta text-ink">Activation Checklist (Supabase)</p>
                    <ol className="mt-3 space-y-2 text-sm leading-relaxed text-ink-muted">
                      <li>
                        1. Run{" "}
                        <code className="font-mono text-xs [overflow-wrap:anywhere] text-ink">
                          supabase/migrations/20261229000001_create_contact_inquiries.sql
                        </code>{" "}
                        and{" "}
                        <code className="font-mono text-xs [overflow-wrap:anywhere] text-ink">
                          supabase/migrations/20261229000002_harden_contact_inquiries_rls.sql
                        </code>{" "}
                        on your Supabase project.
                      </li>
                      <li>
                        2. Set{" "}
                        <code className="font-mono text-xs [overflow-wrap:anywhere] text-ink">
                          NEXT_PUBLIC_SUPABASE_URL
                        </code>{" "}
                        and server-only{" "}
                        <code className="font-mono text-xs [overflow-wrap:anywhere] text-ink">
                          SUPABASE_SECRET_KEY
                        </code>{" "}
                        (or legacy{" "}
                        <code className="font-mono text-xs [overflow-wrap:anywhere] text-ink">
                          SUPABASE_SERVICE_ROLE_KEY
                        </code>
                        ) in{" "}
                        <code className="font-mono text-xs text-ink">.env.local</code> and
                        Vercel (never prefix secret keys with{" "}
                        <code className="font-mono text-xs text-ink">NEXT_PUBLIC_</code>).
                      </li>
                      <li>3. Rebuild or redeploy to activate form submissions.</li>
                    </ol>
                  </aside>
                ) : null}
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
