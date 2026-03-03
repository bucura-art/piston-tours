import Hero from "@/components/home/Hero";
import FeaturedDestinations from "@/components/home/FeaturedDestinations";
import FeaturedPackages from "@/components/home/FeaturedPackages";
import PromoBanner from "@/components/layout/PromoBanner";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import OurServices from "@/components/home/OurServices";
import FAQs from "@/components/home/FAQs";

export default function Home() {
  return (
    <>
      <Hero />
      <OurServices />
      <FeaturedPackages />
      <WhyChooseUs />
      <FeaturedDestinations />
      <FAQs />
      <PromoBanner />
    </>
  );
}
