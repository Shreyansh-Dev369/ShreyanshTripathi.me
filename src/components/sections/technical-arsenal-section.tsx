import { skillGroups, totalSkillCount } from "@/data/skills";
import { SectionIndex } from "@/components/ui/editorial-marks";
import { EditorialReveal } from "@/components/animations/motion-primitives";
import { ArsenalLedger } from "@/components/sections/arsenal-filter";

export function TechnicalArsenalSection() {
  return (
    <section
      id="arsenal"
      aria-labelledby="arsenal-heading"
      className="relative scroll-mt-16 border-b border-rule bg-paper"
    >
      <div className="editorial-container px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-28">
        {/* Section header */}
        <div className="grid grid-cols-1 gap-6 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionIndex index="05" label="Technical Arsenal" className="mb-5" />
            <h2 id="arsenal-heading" className="type-section text-ink">
              Capabilities, <br />
              <span className="font-medium italic">scoped with honesty</span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:text-right">
            <p className="max-w-[44ch] text-sm leading-[1.65] text-ink-muted sm:text-[15px] lg:ml-auto">
              Organized by engineering layer rather than a wall of badges. No fake
              percentage bars or inflated expertise claims — just tools connected to real
              repositories, internship tasks, and active study.
            </p>
            <p className="type-meta mt-3 text-ink-subtle">
              [ 05 Categories · {totalSkillCount} Entries ]
            </p>
          </div>
        </div>

        {/* Interactive hairline ledger */}
        <EditorialReveal>
          <ArsenalLedger groups={skillGroups} totalCount={totalSkillCount} />
        </EditorialReveal>

        {/* Quiet grounding note */}
        <div className="mt-8 flex flex-col gap-2 text-xs leading-relaxed text-ink-subtle sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
          <p className="max-w-[72ch]">
            Scope key: PostgreSQL is used in NBOS (with pgvector), AgeIS-X, and this
            portfolio&apos;s Supabase schema. MySQL, phpMyAdmin, cPanel, and GoDaddy come
            from Metrics Mart Infoline internship work. Items noted as exploration or
            learning are actively practiced without overstating production seniority.
          </p>
          <span className="type-meta shrink-0 text-ink-subtle">No Numeric Scores</span>
        </div>
      </div>
    </section>
  );
}
