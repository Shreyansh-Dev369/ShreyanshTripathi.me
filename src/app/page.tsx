import { Header } from "@/components/layout/header";
import { SiteFooter } from "@/components/layout/site-footer";
import { HatchDivider } from "@/components/ui/architectural-frame";
import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { SelectedWorkSection } from "@/components/sections/selected-work-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { TechnicalArsenalSection } from "@/components/sections/technical-arsenal-section";
import { BeyondEngineeringSection } from "@/components/sections/beyond-engineering-section";
import { ContactSection } from "@/components/sections/contact-section";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <HeroSection />
        <AboutSection />
        <HatchDivider />
        <SelectedWorkSection />
        <HatchDivider />
        <ExperienceSection />
        <HatchDivider />
        <TechnicalArsenalSection />
        <BeyondEngineeringSection />
        <HatchDivider />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
