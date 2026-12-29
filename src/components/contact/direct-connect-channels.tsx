import { ArrowUpRight, Mail } from "lucide-react";
import { siteConfig } from "@/data/site";
import { CopyEmailButton } from "@/components/contact/copy-email-button";
import { CornerReticles } from "@/components/ui/architectural-frame";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function LinkedInMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GitHubMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

type DirectConnectChannelsProps = {
  className?: string;
};

/**
 * Direct contact channels with corner reticles and zero message form:
 * Email (mailto + clipboard copy), LinkedIn, and GitHub.
 */
export function DirectConnectChannels({ className }: DirectConnectChannelsProps) {
  return (
    <div
      className={cn(
        "relative border border-rule-strong/30 bg-paper-elevated",
        className,
      )}
    >
      <CornerReticles size="md" />

      <div className="flex items-center justify-between border-b border-rule px-5 py-3.5 sm:px-6">
        <span className="type-meta text-ink">Direct Channels</span>
        <span className="font-mono text-[10px] tracking-[0.08em] text-ink-subtle uppercase">
          No Form // Direct
        </span>
      </div>

      {/* 01 — Email (primary featured row) */}
      <div className="border-b border-rule p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              <span className="type-meta text-ink-subtle">[01]</span>
              <span className="type-meta text-ink">Email</span>
              <span className="inline-flex border border-ink/30 bg-accent px-1.5 py-0.5 font-mono text-[9px] font-semibold tracking-[0.06em] text-accent-ink uppercase">
                Primary
              </span>
            </div>
            <p className="mt-3 font-display text-xl font-semibold tracking-[-0.02em] break-all text-ink sm:text-[1.4rem] sm:break-normal">
              {siteConfig.email}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
              Best for engineering roles, internships, and technical discussions.
            </p>
          </div>
          <span className="hidden h-10 w-10 shrink-0 items-center justify-center border border-rule-strong/25 bg-paper text-ink sm:flex">
            <Mail className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </span>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${siteConfig.email}`}
            className={cn(
              buttonVariants({ variant: "primary", size: "md" }),
              "w-full justify-between sm:w-auto sm:justify-center",
            )}
          >
            <span className="inline-flex items-center gap-2">
              <Mail className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              <span>Email directly</span>
            </span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
          <CopyEmailButton email={siteConfig.email} className="w-full sm:w-auto" />
        </div>
      </div>

      {/* 02 — LinkedIn */}
      <a
        href={siteConfig.links.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-between gap-4 border-b border-rule p-5 transition-colors duration-200 hover:bg-paper-subtle/75 focus-visible:bg-paper-subtle/75 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink sm:p-6"
      >
        <div className="flex min-w-0 items-start gap-4">
          <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center border border-rule-strong/25 bg-paper text-ink transition-colors duration-200 group-hover:border-ink/40 group-hover:bg-accent group-hover:text-accent-ink">
            <LinkedInMark className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              <span className="type-meta text-ink-subtle">[02]</span>
              <span className="type-meta text-ink">LinkedIn</span>
            </div>
            <p className="mt-1.5 font-display text-lg font-semibold tracking-[-0.02em] text-ink sm:text-xl">
              Connect on LinkedIn
            </p>
            <p className="mt-0.5 font-mono text-xs text-ink-muted">
              linkedin.com/in/shreyansh369
            </p>
          </div>
        </div>
        <ArrowUpRight
          className="h-5 w-5 shrink-0 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </a>

      {/* 03 — GitHub */}
      <a
        href={siteConfig.links.github}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-between gap-4 p-5 transition-colors duration-200 hover:bg-paper-subtle/75 focus-visible:bg-paper-subtle/75 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink sm:p-6"
      >
        <div className="flex min-w-0 items-start gap-4">
          <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center border border-rule-strong/25 bg-paper text-ink transition-colors duration-200 group-hover:border-ink/40 group-hover:bg-accent group-hover:text-accent-ink">
            <GitHubMark className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              <span className="type-meta text-ink-subtle">[03]</span>
              <span className="type-meta text-ink">GitHub</span>
            </div>
            <p className="mt-1.5 font-display text-lg font-semibold tracking-[-0.02em] text-ink sm:text-xl">
              Connect on GitHub
            </p>
            <p className="mt-0.5 font-mono text-xs text-ink-muted">
              github.com/Shreyansh-Dev369
            </p>
          </div>
        </div>
        <ArrowUpRight
          className="h-5 w-5 shrink-0 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </a>
    </div>
  );
}
