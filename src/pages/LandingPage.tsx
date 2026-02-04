import { motion } from "framer-motion";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { HeroSection } from "@/sections/hero/HeroSection";
import { HowItWorksSection } from "@/sections/how/HowItWorksSection";
import { DifferentialsSection } from "@/sections/diff/DifferentialsSection";
import { DeepDiveSection } from "@/sections/hero/DeepDiveSection";
import { RoadmapSection } from "@/sections/roadmap/RoadmapSection";
import { LeadSection } from "@/sections/lead/LeadSection";
import { Footer } from "@/sections/footer/Footer";
import { ContentCareerSection } from "@/sections/blog/ContentCareerSection";

export function LandingPage() {
  useSmoothScroll("nav");

  return (
    <motion.main
      id="top"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.2, 1, 0.2, 1] }}
    >
      <HeroSection />
      <HowItWorksSection />
      <DifferentialsSection />
      <ContentCareerSection />
      <DeepDiveSection />
      <RoadmapSection />
      <LeadSection />
      <Footer />
    </motion.main>
  );
}
