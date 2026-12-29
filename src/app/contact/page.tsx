import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, MapPin } from "lucide-react";
import { Header } from "@/components/layout/header";
import { SiteFooter } from "@/components/layout/site-footer";
import { DirectConnectChannels } from "@/components/contact/direct-connect-channels";
import { ResumeButton } from "@/components/contact/resume-button";
import { siteConfig } from "@/data/site";
import { isResumeAvailable, RESUME_ASSET_RELATIVE_PATH } from "@/lib/resume";

export const metadata: Metadata = {
  title: "Contact",
  description: `Connect directly with ${siteConfig.name} via email, LinkedIn, or GitHub for AI/ML engineering roles, software engineering opportunities, collaborations, and open-source work.`,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact — ${siteConfig.name}`,
    description:
      "Connect directly via email, LinkedIn, or GitHub for AI/ML engineering opportunities, software roles, and open-source collaborations.",
    url: `${siteConfig.url}/contact`,
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact — ${siteConfig.name}`,
    description:
      "Connect directly via email, LinkedIn, or GitHub for engineering roles and open-source collaborations.",
  },
};

export default function ContactPage() {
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
                  Connect <br />
                  <span className="highlighter-mark">directly</span>
                </h1>

                <p className="mt-5 max-w-[46ch] text-base leading-[1.7] text-ink-muted sm:text-[17px]">
                  Interested in AI/ML engineering roles, software engineering and
                  full-stack opportunities, technical collaborations, and open-source
                  projects. Reach out directly through email, LinkedIn, or GitHub.
                </p>

                <dl className="mt-8 divide-y divide-rule border-y border-rule text-sm">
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
                  <div className="flex items-baseline justify-between gap-4 py-3.5">
                    <dt className="type-meta shrink-0 text-ink-subtle">Channels</dt>
                    <dd className="text-right font-medium text-ink">
                      Email · LinkedIn · GitHub
                    </dd>
                  </div>
                </dl>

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
                <DirectConnectChannels />
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
