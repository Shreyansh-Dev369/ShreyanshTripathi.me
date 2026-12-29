import { beyondContent } from "@/data/beyond";
import { SectionIndex } from "@/components/ui/editorial-marks";
import { CornerReticles } from "@/components/ui/architectural-frame";
import { EditorialReveal } from "@/components/animations/motion-primitives";

export function BeyondEngineeringSection() {
  const { openSource, researchLearning, mindset } = beyondContent;

  return (
    <section
      id="beyond"
      aria-labelledby="beyond-heading"
      className="bg-ruled-paper relative scroll-mt-16 border-b border-rule bg-paper-subtle/40"
    >
      <div className="editorial-container px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-x-12">
          {/* Left reflective column */}
          <div className="min-w-0 lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <SectionIndex index="06" label="Beyond Engineering" className="mb-5" />

              <h2
                id="beyond-heading"
                className="font-display text-[clamp(2.15rem,4vw,3.35rem)] leading-[1.01] font-semibold tracking-[-0.03em] text-ink"
              >
                <span className="text-ink-muted">Beyond building</span>
                <br />
                <span className="font-semibold text-ink italic">applications.</span>
              </h2>

              <p className="mt-6 max-w-[46ch] text-base leading-[1.72] text-ink-muted sm:text-[17px]">
                {beyondContent.introLead}
              </p>

              {/* Single quiet dual-theme field note slip */}
              <aside className="relative mt-8 border border-rule-strong/45 bg-note p-5 text-note-ink sm:max-w-[38ch]">
                <CornerReticles />
                <p className="type-hand">{beyondContent.marginNote}</p>
                <p className="mt-2.5 text-xs leading-relaxed opacity-85">
                  {beyondContent.introNote}
                </p>
              </aside>
            </div>
          </div>

          {/* Right three-theme editorial cards */}
          <div className="min-w-0 space-y-10 lg:col-span-7">
            {/* Theme 01: Open Source */}
            <EditorialReveal className="relative border border-rule bg-paper-elevated p-6 sm:p-8">
              <CornerReticles />
              <div className="flex items-baseline justify-between gap-3 border-b border-rule pb-3">
                <span className="type-meta text-ink">
                  [{openSource.index}] {openSource.label}
                </span>
                <span className="font-mono text-[10px] tracking-[0.06em] text-ink-subtle uppercase">
                  Direction
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl leading-[1.15] font-semibold tracking-[-0.025em] text-ink sm:text-[1.7rem]">
                {openSource.headline}
              </h3>

              <div className="mt-4 max-w-[62ch] space-y-3.5 text-[15px] leading-[1.72] text-ink-muted sm:text-base">
                {openSource.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-rule py-4 sm:grid-cols-2">
                {openSource.focusTracks.map((track) => (
                  <div key={track.title} className="min-w-0">
                    <dt className="text-sm font-semibold text-ink">{track.title}</dt>
                    <dd className="mt-1 text-sm leading-[1.58] text-ink-muted">
                      {track.detail}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="mt-3.5 font-mono text-[11px] leading-relaxed text-ink-muted">
                {openSource.honestyNote}
              </p>
            </EditorialReveal>

            {/* Theme 02: Research & Learning */}
            <EditorialReveal
              delay={0.05}
              className="relative border border-rule bg-paper-elevated p-6 sm:p-8"
            >
              <div className="border-b border-rule pb-3">
                <span className="type-meta text-ink-subtle">
                  [{researchLearning.index}] {researchLearning.label}
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl leading-[1.15] font-semibold tracking-[-0.025em] text-ink sm:text-[1.7rem]">
                {researchLearning.headline}
              </h3>

              <p className="mt-3 max-w-[60ch] text-[15px] leading-[1.68] text-ink-muted">
                {researchLearning.summary}
              </p>

              <ul className="mt-5 divide-y divide-rule border-y border-rule">
                {researchLearning.topics.map((topic) => (
                  <li
                    key={topic.title}
                    className="grid grid-cols-1 gap-1.5 py-3.5 sm:grid-cols-12 sm:gap-4"
                  >
                    <span className="text-sm font-semibold text-ink sm:col-span-5">
                      {topic.title}
                    </span>
                    <span className="text-sm leading-[1.6] text-ink-muted sm:col-span-7">
                      {topic.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </EditorialReveal>

            {/* Theme 03: Engineering Mindset */}
            <EditorialReveal
              delay={0.08}
              className="relative border border-rule bg-paper-elevated p-6 sm:p-8"
            >
              <div className="border-b border-rule pb-3">
                <span className="type-meta text-ink-subtle">
                  [{mindset.index}] {mindset.label}
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl leading-[1.15] font-semibold tracking-[-0.025em] text-ink sm:text-[1.7rem]">
                {mindset.headline}
              </h3>

              <ul className="mt-5 space-y-4">
                {mindset.principles.map((item) => (
                  <li
                    key={item.title}
                    className="grid grid-cols-[1.25rem_1fr] gap-3 border-b border-rule pb-4 last:border-b-0 last:pb-0"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 bg-accent ring-1 ring-ink/40"
                    />
                    <div>
                      <p className="font-display text-lg leading-[1.25] font-medium tracking-[-0.015em] text-ink">
                        {item.title}
                      </p>
                      <p className="mt-1 max-w-[58ch] text-sm leading-[1.62] text-ink-muted">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
