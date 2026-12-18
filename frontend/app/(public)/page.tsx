import { BrandStorySection } from "@/components/home/BrandStorySection";
import { BrandValuesStrip } from "@/components/home/BrandValuesStrip";
import { CollectionSection } from "@/components/home/CollectionSection";
import { FabricJournalSection } from "@/components/home/FabricJournalSection";
import { FaqSection } from "@/components/home/FaqSection";
import { HeroSection } from "@/components/home/HeroSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { TailoringProcessSection } from "@/components/home/TailoringProcessSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { VisitInvitationSection } from "@/components/home/VisitInvitationSection";

export default function Home() {
  return (
    <div className="flex w-full flex-col bg-paper text-ink">
      <HeroSection />
      <BrandValuesStrip />
      <CollectionSection />
      <ServicesSection />
      <BrandStorySection />
      <TailoringProcessSection />
      <FabricJournalSection />
      <TestimonialsSection />
      <VisitInvitationSection />
      <FaqSection />
    </div>
  );
}
