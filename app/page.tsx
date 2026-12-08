import { Preloader } from "@/components/Preloader";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/sections/HeroSection";
import { StorySection } from "@/components/sections/StorySection";
import { LocationSection } from "@/components/sections/LocationSection";
import { TeasersSection } from "@/components/sections/TeasersSection";
import { RootsSection } from "@/components/sections/RootsSection";
import { AmenitiesSection } from "@/components/sections/AmenitiesSection";
import { ViewFromAboveSection } from "@/components/sections/ViewFromAboveSection";
import { InstallmentPlanSection } from "@/components/sections/InstallmentPlanSection";
import { NewsletterSection } from "@/components/sections/NewsletterSection";
import { FooterSection } from "@/components/sections/FooterSection";

export default function HomePage() {
  return (
    <>
      <Preloader />
      <Header />
      <main>
        <HeroSection />
        <StorySection />
        <LocationSection />
        <TeasersSection />
        <RootsSection />
        <AmenitiesSection />
        <ViewFromAboveSection />
        <InstallmentPlanSection />
        <NewsletterSection />
      </main>
      <FooterSection />
    </>
  );
}
