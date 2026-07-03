import { HeroCarousel } from "@/components/home/HeroCarousel";
import { BrandPillarsMarquee } from "@/components/home/BrandPillarsMarquee";
import { NewArrivals } from "@/components/home/NewArrivals";
import { CategoryTiles } from "@/components/home/CategoryTiles";
import { PhilosophySection } from "@/components/home/PhilosophySection";
import { FeaturedCollectionRail } from "@/components/home/FeaturedCollectionRail";
import { FirstOrderIncentive } from "@/components/home/FirstOrderIncentive";
import { TestimonialsStrip } from "@/components/home/TestimonialsStrip";
import { InstagramStrip } from "@/components/home/InstagramStrip";
import { TrustBadges } from "@/components/home/TrustBadges";

export default function HomePage() {
  return (
    <>
      <HeroCarousel />
      <BrandPillarsMarquee />
      <NewArrivals />
      <TrustBadges />
      <CategoryTiles />
      <PhilosophySection />
      <FeaturedCollectionRail />
      <FirstOrderIncentive />
      <TestimonialsStrip />
      <InstagramStrip />
    </>
  );
}
