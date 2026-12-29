import { ArrowUpRight } from "lucide-react";
import { homepageSections, plannedRoutes, siteConfig } from "@/data/site";

export default function HomePage() {
  return (
    <main className="bg-paper-grid min-h-svh">
      <div className="editorial-container px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
        <header className="editorial-rule flex flex-wrap items-center justify-between gap-4 border-b pb-5">
          <div className="flex items-center gap-3">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-accent ring-1 ring-ink" />
            <span className="type-meta text-ink">{siteConfig.domain}</span>
          </div>
          <span className="type-meta text-ink-subtle">
            [ Phase 01 / 06 — Foundation &amp; Design System ]
          </span>
        </header>

        <section
          aria-labelledby="foundation-heading"
          className="editorial-rule grid grid-cols-1 gap-10 border-b py-14 lg:grid-cols-12 lg:items-end lg:py-20"
        >
          <div className="lg:col-span-8">
            <p className="type-meta mb-5 text-ink-subtle">
              00 // Editorial Monograph System Ready
            </p>
            <h1 id="foundation-heading" className="type-hero text-ink">
              Shreyansh <br />
              <span className="highlighter-mark">Tripathi</span>
            </h1>
            <p className="mt-7 max-w-[60ch] text-lg leading-relaxed text-ink-muted sm:text-xl">
              {siteConfig.positioning}
            </p>
          </div>

          <aside className="lg:col-span-4">
            <div className="border border-rule-strong bg-paper-elevated p-5">
              <div className="editorial-rule flex items-center justify-between border-b pb-3">
                <span className="type-meta text-ink">Dossier</span>
                <span className="type-meta bg-accent px-1.5 py-0.5 text-ink">2026</span>
              </div>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="type-meta text-ink-subtle">Role</dt>
                  <dd className="font-medium text-ink">{siteConfig.role}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="type-meta text-ink-subtle">Base</dt>
                  <dd className="text-ink">{siteConfig.location}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="type-meta text-ink-subtle">Stack</dt>
                  <dd className="text-right text-ink">Next.js 16 · TS · TW v4</dd>
                </div>
              </dl>
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-between bg-ink px-4 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-accent hover:text-ink"
              >
                <span>View repository</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
            <p className="type-hand mt-3 text-right text-ink-muted" aria-hidden="true">
              ↗ sections 01–07 land in prompts 2 &amp; 3
            </p>
          </aside>
        </section>

        <section
          aria-labelledby="roadmap-heading"
          className="grid grid-cols-1 gap-12 py-12 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <h2 id="roadmap-heading" className="type-meta mb-4 text-ink-subtle">
              Planned Homepage Sequence (01–07)
            </h2>
            <ol className="editorial-rule divide-y divide-rule border-y">
              {homepageSections.map((section) => (
                <li
                  key={section.index}
                  className="grid grid-cols-[3rem_1fr_auto] items-baseline gap-4 py-3.5"
                >
                  <span className="type-meta text-ink-subtle">[{section.index}]</span>
                  <span className="font-medium text-ink">{section.label}</span>
                  <span className="type-meta text-ink-subtle">
                    {section.targetPrompt}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5">
            <h2 className="type-meta mb-4 text-ink-subtle">Intended App Routes</h2>
            <ul className="editorial-rule divide-y divide-rule border-y">
              {plannedRoutes.map((route) => (
                <li
                  key={route.href}
                  className="flex items-baseline justify-between gap-4 py-3.5 text-sm"
                >
                  <code className="font-mono text-xs text-ink">{route.href}</code>
                  <span className="text-right text-ink-muted">{route.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
