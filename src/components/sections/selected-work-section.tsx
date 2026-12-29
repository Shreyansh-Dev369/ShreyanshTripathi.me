import { projects } from "@/data/projects";
import { SectionIndex } from "@/components/ui/editorial-marks";
import { EditorialReveal } from "@/components/animations/motion-primitives";
import { SelectedWorkShowcase } from "@/components/sections/selected-work-showcase";

export function SelectedWorkSection() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="bg-vertical-pinstripes relative scroll-mt-16 border-b border-rule bg-paper-subtle/40"
    >
      <div className="editorial-container px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-28">
        {/* Section header */}
        <div className="grid grid-cols-1 gap-6 pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionIndex index="03" label="Selected Work" className="mb-5" />
            <h2 id="work-heading" className="type-section text-ink">
              <span className="text-ink-muted">Three systems,</span>
              <br />
              <span className="font-semibold text-ink italic">documented honestly.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="max-w-[44ch] text-sm leading-[1.65] text-ink-muted sm:text-[15px] lg:ml-auto">
              Switch between visual dossier cards and a compact engineering index. Every
              build is scoped honestly across editorial web, ML security, and multi-tenant
              systems.
            </p>
          </div>
        </div>

        <EditorialReveal>
          <SelectedWorkShowcase projects={projects} />
        </EditorialReveal>
      </div>
    </section>
  );
}
