import { Header } from "@/components/layout/header";
import { SiteFooter } from "@/components/layout/site-footer";
import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { SelectedWorkSection } from "@/components/sections/selected-work-section";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <HeroSection />
        <AboutSection />
        <SelectedWorkSection />
      </main>
      <SiteFooter />
    </>
  );
}
