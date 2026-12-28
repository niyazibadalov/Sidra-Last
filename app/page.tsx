import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { GoldEditBanner } from "@/components/home/GoldEditBanner";
import { ShopByCategory, ShopByOccasion } from "@/components/home/Categories";
// import { ShopJewellery } from "@/components/home/ShopJewellery";
import { SpotlightBanner } from "@/components/home/SpotlightBanner";
import { TrustBar } from "@/components/home/TrustBar";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { TopBar } from "@/components/layout/TopBar";

export default function Home() {
  return (
    <>
      <TopBar />
      <Header />
      <main className="flex-1 bg-[#faf8f6] pb-20 lg:pb-0">
        {/* <ShopJewellery /> */}
        <GoldEditBanner />
        <TrustBar />
        <ShopByCategory />
        <FeaturedProducts />
        <ShopByOccasion />
        <SpotlightBanner />
      </main>
      <Footer />
      <MobileBottomNav />
    </>
  );
}