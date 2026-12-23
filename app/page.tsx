import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { ShopByCategory } from "@/components/home/Categories";
import { ShopJewellery } from "@/components/home/ShopJewellery";
import SpotlightBanner from "@/components/home/SpotlightBanner";
import { StoryBanners } from "@/components/home/StoryBanners";
import { TrustBar } from "@/components/home/TrustBar";
import { TrustedBrands } from "@/components/home/TrustedBrands";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { TopBar } from "@/components/layout/TopBar";

export default function Home() {
  return (
    <>
      <TopBar />
      <Header />
      <main className="flex-1">
        <ShopJewellery />
        <TrustBar />
        <ShopByCategory />
        <FeaturedProducts />
        <SpotlightBanner />
        <StoryBanners />
        <TrustedBrands />
      </main>
      <Footer />
    </>
  );
}