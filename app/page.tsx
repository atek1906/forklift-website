import { ContactSection } from "@/components/sections/ContactSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { Footer } from "@/components/sections/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { PartsSearchSection } from "@/components/sections/PartsSearchSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ProductsSection } from "@/components/sections/ProductsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { TrustSection } from "@/components/sections/TrustSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <TrustSection />
      <ServicesSection />
      <ProductsSection />
      <PartsSearchSection />
      <WhyChooseUsSection />
      <ProcessSection />
      <TestimonialsSection />
      <FinalCtaSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
