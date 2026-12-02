import { Preloader } from "@/components/ui/Preloader";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { BrandAmbassador } from "@/components/sections/BrandAmbassador";
import { ImpactTelemetry } from "@/components/sections/ImpactTelemetry";
import { PillarsBento } from "@/components/sections/PillarsBento";
import { SchoolAdvantage } from "@/components/sections/SchoolAdvantage";
import { ProgramJourney } from "@/components/sections/ProgramJourney";
import { Testimonials } from "@/components/sections/Testimonials";
import { PartnersSection } from "@/components/sections/PartnersSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Preloader />
      {/* The page sits above the loader and opens out of its disc as a growing circle. */}
      <div className="gp-page" data-gp-page>
      <Navbar />
      <main>
        <Hero />
        <BrandAmbassador />
        <ImpactTelemetry />
        <PillarsBento />
        <SchoolAdvantage />
        <ProgramJourney />
        <Testimonials />
        <PartnersSection />
        <ContactSection />
      </main>
      <Footer />
      </div>
    </>
  );
}
