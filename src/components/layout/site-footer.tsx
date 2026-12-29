import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";

/**
 * Quiet editorial colophon acting as a clean boundary until Prompt 3 builds
 * Sections 03–07 (Selected Work, Experience, Technical Arsenal, Beyond, Contact).
 */
export function SiteFooter() {
  return (
    <footer className="bg-paper-subtle/60">
      <div className="editorial-container flex flex-col gap-6 px-5 py-8 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-muted">
          <span className="font-medium text-ink">{siteConfig.name}</span>
          <span aria-hidden="true" className="text-rule-strong/40">
            /
          </span>
          <span className="font-mono text-xs text-ink-subtle">{siteConfig.domain}</span>
        </div>

        <p className="type-meta text-ink-subtle">
          Experience, technical arsenal &amp; contact sections coming next
        </p>

        <div className="flex flex-wrap items-center gap-5 text-sm">
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex min-h-[36px] items-center gap-1 text-ink-muted transition-colors hover:text-ink"
          >
            <span>Email</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          </a>
          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[36px] items-center gap-1 text-ink-muted transition-colors hover:text-ink"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          </a>
          <a
            href={siteConfig.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[36px] items-center gap-1 text-ink-muted transition-colors hover:text-ink"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
