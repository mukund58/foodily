import { HeroSlider } from '../components/home/HeroSlider';
import { JuiceShowcaseSection } from '../components/home/JuiceShowcaseSection';
import { BeverageGridSection } from '../components/home/BeverageGridSection';
import { DealBannerSection } from '../components/home/DealBannerSection';
import { DetoxRecipeSection } from '../components/home/DetoxRecipeSection';
import { UpcomingBeverageSection } from '../components/home/UpcomingBeverageSection';
import { TestimonialSection } from '../components/home/TestimonialSection';
import { BlogSection } from '../components/home/BlogSection';
import { GalleryStripSection } from '../components/home/GalleryStripSection';

export function HomePage({ ready = true }) {
  return (
    <>
      <HeroSlider ready={ready} />
      <JuiceShowcaseSection />
      <BeverageGridSection />
      <DealBannerSection />
      <DetoxRecipeSection />
      <UpcomingBeverageSection />
      <TestimonialSection />
      <BlogSection />
      <GalleryStripSection />
    </>
  );
}
