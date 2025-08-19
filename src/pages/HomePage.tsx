import { Header } from "@/components/Header/Header";
import { HeroSection } from "@/components/Hero/HeroSection";
import { FeaturedProducts } from "@/components/Products/FeaturedProducts";
import { TrendingProducts } from "@/components/Products/TrendingProducts";
import { Footer } from "@/components/Footer/Footer";

export const HomePage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <FeaturedProducts />
        <TrendingProducts />
      </main>
      <Footer />
    </div>
  );
};