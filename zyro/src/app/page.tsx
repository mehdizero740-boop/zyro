import { Hero } from "@/components/home/Hero";
import { WhyZyro } from "@/components/home/WhyZyro";
import { ScooterShowcase } from "@/components/home/ScooterShowcase";
import { Gallery } from "@/components/home/Gallery";
import { PricingSection } from "@/components/home/PricingSection";
import { CTA } from "@/components/home/CTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhyZyro />
      <ScooterShowcase />
      <Gallery />
      <PricingSection />
      <CTA />
    </>
  );
}
