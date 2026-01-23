import Image from "next/image";
import HeroSection from "@/components/LandingPage/HeroSection/HeroSection";
import CommunitySection from "@/components/LandingPage/CommunitySection/CommunitySection";
import FeatureSection from "@/components/FeatureSection/FeatureSection";
import HighlightSection from "@/components/HighlightSection/HighlightSection";
import ContactSection from "@/components/ContactSection/ContactSection";

export default function Home() {
  return (
    <> 
      <HeroSection />
      <CommunitySection />
      <HighlightSection />
      <FeatureSection />
      <ContactSection />
    </>
  );
}
