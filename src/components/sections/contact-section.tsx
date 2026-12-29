import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/data/site";
import { isContactFormConfigured } from "@/lib/supabase-server";
import { isResumeAvailable, RESUME_ASSET_RELATIVE_PATH } from "@/lib/resume";
import { SectionIndex } from "@/components/ui/editorial-marks";
import {
  EditorialReveal,
  EditorialRuleDraw,
} from "@/components/animations/motion-primitives";
import { ContactForm } from "@/components/contact/contact-form";
import { CopyEmailButton } from "@/components/contact/copy-email-button";
import { ResumeButton } from "@/components/contact/resume-button";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const opportunityTracks = [
  {
    index: "01",
    label: "AI / ML Engineering",
    detail: "Applied ML systems, evaluation pipelines, RAG workflows, and NLP tooling.",
  },
  {
    index: "02",
    label: "Software & Full-Stack Engineering",
    detail: "Python/FastAPI services, Next.js applications, SQL databases, and APIs.",
  },
  {
    index: "03",
    label: "Technical Collaboration & Open Source",
    detail:
      "Thoughtful engineering partnerships, learning-oriented builds, and Python OSS.",
  },
] as const;

export function ContactSection() {
  const formConfigured = isContactFormConfigured();
  const resumeAvailable = isResumeAvailable();

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-16 overflow-x-clip border-b border-rule bg-paper"
    >
      <div className="editorial-container px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-x-12">
          {/* Left editorial closing column */}
          <div className="min-w-0 lg:col-span-6">
            <SectionIndex index="07" label="Contact" className="mb-5" />

            <h2
              id="contact-heading"
              className="font-display text-[clamp(2.35rem,5vw,4.15rem)] leading-[0.98] font-semibold tracking-[-0.035em] text-ink"
            >
              Let&apos;s build something <br />
              <span className="highlighter-mark font-medium italic">useful</span>
            </h2>

            <p className="mt-6 max-w-[54ch] text-base leading-[1.72] text-ink-muted sm:text-[17px]">
              I am open to conversations around engineering roles, internships, meaningful
              technical collaborations, and open-source work. If my background fits what
              your team is building, send a note.
            </p>

            <EditorialRuleDraw className="my-8" />

            {/* Opportunity focus list */}
            <ul
              className="divide-y divide-rule border-b border-rule"
              aria-label="Areas of interest"
            >
              {opportunityTracks.map((track) => (
                <li
                  key={track.index}
                  className="grid grid-cols-[2.25rem_1fr] gap-3 py-3.5"
                >
                  <span className="type-meta pt-0.5 text-ink-subtle">
                    [{track.index}]
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">{track.label}</p>
                    <p className="mt-0.5 text-sm leading-[1.58] text-ink-muted">
                      {track.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            {/* Direct contact actions */}
            <div className="mt-8 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className={cn(
                    buttonVariants({ variant: "primary", size: "lg" }),
                    "w-full justify-between sm:w-auto sm:justify-center",
                  )}
                >
                  <span className="inline-flex items-center gap-2">
                    <Mail className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    <span className="break-all sm:break-normal">{siteConfig.email}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <CopyEmailButton email={siteConfig.email} className="w-full sm:w-auto" />
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 font-medium text-ink underline decoration-rule-strong/50 underline-offset-[5px] transition-colors hover:decoration-ink sm:min-h-[36px]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={siteConfig.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 font-medium text-ink underline decoration-rule-strong/50 underline-offset-[5px] transition-colors hover:decoration-ink sm:min-h-[36px]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <Link
                  href="/contact"
                  className="group inline-flex min-h-[44px] items-center gap-1.5 font-medium text-ink-muted underline decoration-rule-strong/40 underline-offset-[5px] transition-colors hover:text-ink hover:decoration-ink sm:min-h-[36px]"
                >
                  <span>Dedicated contact page</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              {/* Resume download slot — truthful state until real PDF is added */}
              <div className="border-t border-rule pt-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <ResumeButton available={resumeAvailable} />
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.04em] text-ink-subtle uppercase">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{siteConfig.location}</span>
                  </span>
                </div>
                {!resumeAvailable ? (
                  <p className="mt-2 font-mono text-[11px] leading-relaxed [overflow-wrap:anywhere] text-ink-subtle">
                    Required asset path: <code>{RESUME_ASSET_RELATIVE_PATH}</code>
                  </p>
                ) : null}
              </div>
            </div>
          </div>

          {/* Right accessible message form (honest fallback when Supabase is unconfigured) */}
          <EditorialReveal delay={0.06} className="min-w-0 lg:col-span-6 lg:pt-2">
            <ContactForm isConfigured={formConfigured} compact />
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
}
