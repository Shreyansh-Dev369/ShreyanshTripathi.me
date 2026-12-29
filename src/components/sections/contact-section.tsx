import { MapPin } from "lucide-react";
import { siteConfig } from "@/data/site";
import { isResumeAvailable, RESUME_ASSET_RELATIVE_PATH } from "@/lib/resume";
import { SectionIndex } from "@/components/ui/editorial-marks";
import {
  EditorialReveal,
  EditorialRuleDraw,
} from "@/components/animations/motion-primitives";
import { DirectConnectChannels } from "@/components/contact/direct-connect-channels";
import { ResumeButton } from "@/components/contact/resume-button";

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
  const resumeAvailable = isResumeAvailable();

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-vertical-pinstripes relative scroll-mt-16 overflow-x-clip border-b border-rule bg-paper"
    >
      <div className="editorial-container px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-x-12">
          <div className="min-w-0 lg:col-span-6">
            <SectionIndex index="07" label="Connect" className="mb-5" />

            <h2
              id="contact-heading"
              className="font-display text-[clamp(2.35rem,5vw,4.15rem)] leading-[0.98] font-semibold tracking-[-0.035em] text-ink"
            >
              <span className="text-ink-muted">Let&apos;s build something</span>
              <br />
              <span className="highlighter-mark font-semibold text-ink italic">
                useful.
              </span>
            </h2>

            <p className="mt-6 max-w-[54ch] text-base leading-[1.72] text-ink-muted sm:text-[17px]">
              I am open to conversations around engineering roles, internships, meaningful
              technical collaborations, and open-source work. Reach out directly through
              email, LinkedIn, or GitHub.
            </p>

            <EditorialRuleDraw className="my-8" />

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

            <div className="mt-8 border-t border-rule pt-5">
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

          <EditorialReveal delay={0.06} className="min-w-0 lg:col-span-6 lg:pt-2">
            <DirectConnectChannels />
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
}
