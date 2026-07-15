import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FormSection from "@/components/FormSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import InstitutionalSection from "@/components/InstitutionalSection";
import WhatWeDoSection from "@/components/WhatWeDoSection";
import PlansSection from "@/components/PlansSection";
import TeamSection from "@/components/TeamSection";
import PhotographySection from "@/components/PhotographySection";
import ClientsSection from "@/components/ClientsSection";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";

const Index = () => {
  useScrollAnimation();

  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <FormSection />
      <TestimonialsSection />
      <InstitutionalSection />
      <WhatWeDoSection />
      <PlansSection />
      <TeamSection />
      <PhotographySection />
      <ClientsSection />
      <FaqSection />
      <Footer />
    </main>
  );
};

export default Index;
