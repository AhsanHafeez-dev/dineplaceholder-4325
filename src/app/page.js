import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import FeaturedDishes from "@/components/FeaturedDishes";
import AmbienceSection from "@/components/AmbienceSection";
import Testimonials from "@/components/Testimonials";
import ReservationSection from "@/components/ReservationSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <FeaturedDishes />
        <AmbienceSection />
        <Testimonials />
        <ReservationSection />
      </main>
      <Footer />
    </>
  );
}
