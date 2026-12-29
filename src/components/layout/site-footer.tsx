import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { homepageSections, siteConfig } from "@/data/site";
import { ThemeToggle } from "@/components/theme/theme-toggle";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-vertical-pinstripes bg-paper-subtle/60">
      <div className="editorial-container px-5 py-12 sm:px-8 lg:px-12 lg:py-14">
        <div className="grid grid-cols-1 gap-10 border-b border-rule pb-10 md:grid-cols-12">
          {/* Identity colophon */}
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-ink hover:opacity-80"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-5 w-5 items-center justify-center rounded-[2px] border border-ink/40 bg-accent font-mono text-[9px] font-bold text-accent-ink"
              >
                ST
              </span>
              <span className="font-display text-lg font-semibold tracking-[-0.02em]">
                {siteConfig.name}
              </span>
            </Link>
            <p className="mt-3 max-w-[38ch] text-sm leading-relaxed text-ink-muted">
              {siteConfig.role} based in {siteConfig.location}. Building intelligent
              systems, backend services, and web software with honest engineering craft.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <span className="font-mono text-[11px] tracking-[0.04em] text-ink-subtle">
                {siteConfig.domain}
              </span>
              <ThemeToggle />
            </div>
          </div>

          {/* Section index links */}
          <div className="md:col-span-4">
            <p className="type-meta mb-3 text-ink-subtle">Index (01–07)</p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm">
              {homepageSections.map((section) => (
                <li key={section.id}>
                  <Link
                    href={`/#${section.id}`}
                    className="inline-flex min-h-[36px] items-center gap-1.5 text-ink-muted transition-colors hover:text-ink"
                  >
                    <span className="font-mono text-[10px] text-ink-subtle">
                      {section.index}
                    </span>
                    <span>{section.navLabel}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct external & case-study links */}
          <div className="md:col-span-3">
            <p className="type-meta mb-3 text-ink-subtle">Direct Channels</p>
            <ul className="space-y-1 text-sm">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex min-h-[36px] items-center gap-1.5 text-ink-muted transition-colors hover:text-ink"
                >
                  <span>Email</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1.5 text-ink-muted transition-colors hover:text-ink"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1.5 text-ink-muted transition-colors hover:text-ink"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <Link
                  href="/experience"
                  className="inline-flex min-h-[36px] items-center gap-1.5 text-ink-muted transition-colors hover:text-ink"
                >
                  <span>Experience Case Study</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="type-meta text-ink-subtle">
            © {year} {siteConfig.name} · Next.js App Router
          </p>

          <a
            href="#top"
            className="group inline-flex min-h-[36px] items-center gap-1.5 font-mono text-[11px] tracking-[0.06em] text-ink-muted uppercase transition-colors hover:text-ink"
          >
            <span>Back to top</span>
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
