"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  HeartIcon,
} from "../Icons";
import { fetchProducts, fetchSubCategories } from "@/lib/api/products";
import { fetchHomeData } from "@/lib/api/home";
import type { BackendProduct, HomeData, HomeProductItem } from "@/lib/api/types";
import { useCartWishlist } from "@/context/CartWishlistContext";

type Product = {
  id: string;
  name: string;
  category: string;
  material: string;
  price: string;
  originalPrice?: string;
  discountBadge?: string;
  numericPrice: number;
  variants: string;
  badge?: "Bestseller" | "New" | "Trending" | "Sale";
  image: string;
};

const TABS = ["All", "New", "Best Sellers", "On Sale", "Gifts"] as const;
type Tab = (typeof TABS)[number];

function mapHomeProductToItem(
  hp: HomeProductItem,
  defaultCategory = "Jewellery",
  defaultBadge?: "Bestseller" | "New" | "Trending" | "Sale"
): Product {
  const priceVal = hp.discountedPrice || hp.originalPrice || 0;
  const hasDiscount = Boolean(
    hp.discountedPrice && hp.originalPrice && hp.originalPrice > hp.discountedPrice
  );
  const discountPercent = hasDiscount
    ? Math.round(((hp.originalPrice - hp.discountedPrice) / hp.originalPrice) * 100)
    : 0;

  return {
    id: String(hp.id),
    name: hp.name,
    category: defaultCategory,
    material: hp.description || "18K Gold · Fine Jewellery",
    price: `$${Math.round(priceVal).toLocaleString()}`,
    originalPrice: hasDiscount ? `$${Math.round(hp.originalPrice).toLocaleString()}` : undefined,
    discountBadge: hasDiscount ? `-${discountPercent}%` : undefined,
    numericPrice: Math.round(priceVal),
    variants: "2 variants",
    badge: hasDiscount ? "Sale" : defaultBadge || "Bestseller",
    image: hp.imageUrl,
  };
}

export function FeaturedProducts() {
  const [activeTab, setActiveTab] = useState<Tab>("All");
  const { isInWishlist, toggleWishlist: contextToggleWishlist } = useCartWishlist();
  const [products, setProducts] = useState<Product[]>([]);
  const [homeData, setHomeData] = useState<HomeData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  useEffect(() => {
    let isMounted = true;
    async function loadData() {
      try {
        const [backendProducts, subCategories, homeRes] = await Promise.all([
          fetchProducts().catch(() => []),
          fetchSubCategories().catch(() => []),
          fetchHomeData().catch(() => null),
        ]);

        if (!isMounted) return;

        if (homeRes) {
          setHomeData(homeRes);
        }

        const subCatMap: Record<number, string> = {};
        subCategories.forEach((sc) => {
          subCatMap[sc.id] = sc.name;
        });

        let mapped: Product[] = [];

        if (Array.isArray(backendProducts) && backendProducts.length > 0) {
          mapped = backendProducts
            .filter((bp: BackendProduct) => bp.colorAndSizes?.[0]?.imageUrls?.[0])
            .map((bp: BackendProduct, idx: number) => {
              const categoryName = subCatMap[bp.subCategoryId] || "Jewellery";
              const imageUrl = bp.colorAndSizes[0].imageUrls[0];

              const materialParts = [
                bp.specifications?.purity,
                bp.specifications?.material,
                bp.specifications?.stone && bp.specifications.stone !== "None"
                  ? bp.specifications.stone
                  : null,
              ].filter(Boolean);
              const material = materialParts.length
                ? materialParts.join(" · ")
                : "18K Gold";

              const priceVal = bp.discountedPrice || bp.originalPrice || 0;
              const hasDiscount = Boolean(
                bp.discountedPrice && bp.originalPrice && bp.originalPrice > bp.discountedPrice
              );
              const discountPercent = hasDiscount
                ? Math.round(((bp.originalPrice - bp.discountedPrice) / bp.originalPrice) * 100)
                : 0;

              const variantCount = Math.max(
                bp.colorAndSizes?.length || 1,
                Object.keys(bp.colorAndSizes?.[0]?.sizeStockMap || {}).length || 1
              );

              return {
                id: String(bp.id),
                name: bp.name,
                category: categoryName,
                material,
                price: `$${Math.round(priceVal).toLocaleString()}`,
                originalPrice: hasDiscount
                  ? `$${Math.round(bp.originalPrice).toLocaleString()}`
                  : undefined,
                discountBadge: hasDiscount ? `-${discountPercent}%` : undefined,
                numericPrice: Math.round(priceVal),
                variants: `${variantCount} variant${variantCount > 1 ? "s" : ""}`,
                badge: hasDiscount
                  ? "Sale"
                  : bp.salesCount > 0
                    ? "Bestseller"
                    : idx === 0
                      ? "New"
                      : undefined,
                image: imageUrl,
              };
            });
        }

        if (mapped.length === 0 && homeRes?.famousProducts) {
          mapped = homeRes.famousProducts.map((hp) =>
            mapHomeProductToItem(hp, "Jewellery", "Bestseller")
          );
        }

        setProducts(mapped);
      } catch (err) {
        console.error("Backend products load error:", err);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    loadData();
    return () => {
      isMounted = false;
    };
  }, []);

  let filtered: Product[] = [];
  if (activeTab === "Best Sellers") {
    filtered = (homeData?.famousProducts || []).map((hp) =>
      mapHomeProductToItem(hp, "Best Sellers", "Bestseller")
    );
  } else if (activeTab === "On Sale") {
    filtered = (homeData?.discountedProducts || []).map((hp) =>
      mapHomeProductToItem(hp, "On Sale", "Sale")
    );
  } else if (activeTab === "New") {
    filtered = (homeData?.recommendedProducts || []).map((hp) =>
      mapHomeProductToItem(hp, "New", "New")
    );
  } else if (activeTab === "Gifts") {
    filtered = (homeData?.mostFavoriteProducts || []).map((hp) =>
      mapHomeProductToItem(hp, "Gifts", "Trending")
    );
  } else {
    if (products.length > 0) {
      filtered = products;
    } else if (homeData) {
      const allUnique = new Map<string, Product>();
      [
        ...(homeData.famousProducts || []),
        ...(homeData.discountedProducts || []),
        ...(homeData.mostFavoriteProducts || []),
        ...(homeData.flashProducts || []),
        ...(homeData.recommendedProducts || []),
      ].forEach((hp) => {
        const id = String(hp.id);
        if (!allUnique.has(id)) {
          allUnique.set(id, mapHomeProductToItem(hp, "Jewellery"));
        }
      });
      filtered = Array.from(allUnique.values());
    }
  }

  if (filtered.length === 0 && products.length > 0) {
    filtered = products;
  }

  const handleToggleWishlist = (product: Product, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    contextToggleWishlist({
      id: product.id,
      name: product.name,
      price: product.numericPrice,
      image: product.image,
      category: product.category,
      metal: product.material,
      brand: "SIDRA",
      rating: 5,
      reviewsCount: 124,
      stockStatus: "in_stock",
      stockText: "In Stock",
    });
  };

  const updateScrollState = () => {
    const track = trackRef.current;
    if (!track) return;
    setCanScrollPrev(track.scrollLeft > 4);
    setCanScrollNext(
      track.scrollLeft + track.clientWidth < track.scrollWidth - 4
    );
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: 0 });
    updateScrollState();
  }, [activeTab, products, homeData]);

  const scrollByPage = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({
      left: direction * track.clientWidth * 0.9,
      behavior: "smooth",
    });
  };

  return (
    <section
      aria-labelledby="featured-products-title"
      className="py-8 sm:py-10 lg:py-12"
    >
      <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-10">
        {/* Header Row */}
        <div className="flex items-center justify-between gap-4">
          <h2
            id="featured-products-title"
            className="font-serif text-2xl text-ink sm:text-[30px]"
          >
            Featured Products
          </h2>

          <Link
            href="/category"
            className="group inline-flex shrink-0 cursor-pointer items-center gap-1 text-[12.5px] font-medium text-ink-soft transition-colors hover:text-ink"
          >
            <span>View all</span>
            <ArrowRightIcon
              width={13}
              height={13}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* Pill Filter Tabs */}
        <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`h-8 shrink-0 cursor-pointer rounded-full px-4 text-[12px] font-medium transition-colors ${
                  isActive
                    ? "bg-[#1c1815] text-white"
                    : "border border-line bg-white text-[#524941] hover:border-[#1c1815]"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Products Carousel */}
        <div className="relative mt-6">
          <div
            ref={trackRef}
            onScroll={updateScrollState}
            className="scrollbar-none grid grid-flow-col auto-cols-[calc((100%-0.75rem)/2)] gap-3 overflow-x-auto scroll-smooth snap-x snap-mandatory sm:auto-cols-[calc((100%-2rem)/3)] sm:gap-4 md:auto-cols-[calc((100%-3rem)/4)] lg:auto-cols-[calc((100%-4rem)/4)] xl:auto-cols-[calc((100%-5rem)/5)]"
          >
            {/* Loading Skeletons */}
            {isLoading &&
              Array.from({ length: 5 }).map((_, i) => (
                <div
                  key={i}
                  className="flex snap-start flex-col overflow-hidden rounded-lg border border-[#eee7de] bg-[#fbf9f6] animate-pulse"
                >
                  <div className="aspect-4/3 w-full bg-[#efe4d9]" />
                  <div className="space-y-2 p-3">
                    <div className="h-4 w-3/4 rounded-sm bg-[#efe4d9]" />
                    <div className="h-3 w-1/2 rounded-sm bg-[#efe4d9]/70" />
                    <div className="h-4 w-1/3 rounded-sm bg-[#efe4d9]" />
                  </div>
                </div>
              ))}

            {/* Product Cards */}
            {!isLoading &&
              filtered.map((product) => {
                const isLiked = isInWishlist(product.id);
                return (
                  <article
                    key={product.id}
                    className="group relative flex snap-start flex-col overflow-hidden rounded-lg border border-[#eee7de] bg-[#fbf9f6] transition-shadow hover:shadow-sm"
                  >
                    {/* Image Frame */}
                    <div className="relative aspect-4/3 w-full overflow-hidden bg-[#f2e8dd]">
                      {product.badge && (
                        <span
                          className={`pointer-events-none absolute top-2 left-2 z-10 rounded-full px-2 py-0.5 text-[10px] font-medium tracking-wide ${
                            product.discountBadge
                              ? "bg-[#9c4b37] text-white"
                              : product.badge === "Bestseller"
                                ? "bg-[#fbe4be] text-[#6b4715]"
                                : "bg-white/90 text-[#1c1815]"
                          }`}
                        >
                          {product.discountBadge || product.badge}
                        </span>
                      )}

                      <Link
                        href={`/category/${product.id}`}
                        className="absolute inset-0 z-0 block cursor-pointer"
                      >
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 20vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </Link>

                      {/* Wishlist Button */}
                      <button
                        type="button"
                        onClick={(e) => handleToggleWishlist(product, e)}
                        aria-label={isLiked ? "Remove from wishlist" : "Add to wishlist"}
                        className="absolute top-2 right-2 z-10 grid size-7 cursor-pointer place-items-center rounded-full bg-white/85 text-ink shadow-2xs backdrop-blur-xs transition-all hover:bg-white hover:text-[#b74134] active:scale-110"
                      >
                        <HeartIcon
                          width={14}
                          height={14}
                          className={`transition-colors ${
                            isLiked ? "fill-[#b74134] text-[#b74134]" : "text-ink"
                          }`}
                        />
                      </button>
                    </div>

                    {/* Product Details */}
                    <Link
                      href={`/category/${product.id}`}
                      className="relative z-10 flex flex-1 flex-col p-3 cursor-pointer"
                    >
                      <h3 className="line-clamp-1 font-serif text-[14px] font-normal text-[#1c1815] transition-colors group-hover:text-rose-gold-dark">
                        {product.name}
                      </h3>
                      <p className="mt-0.5 line-clamp-1 text-[11px] text-muted">
                        {product.material}
                      </p>

                      <div className="mt-2.5 flex items-baseline justify-between border-t border-[#f0eae1] pt-2">
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-[13.5px] font-semibold text-[#1c1815]">
                            {product.price}
                          </span>
                          {product.originalPrice && (
                            <span className="text-[11px] text-muted line-through">
                              {product.originalPrice}
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] text-muted">
                          {product.variants}
                        </span>
                      </div>
                    </Link>
                  </article>
                );
              })}
          </div>

          {/* Carousel Controls */}
          <div className="mt-4 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => scrollByPage(-1)}
              disabled={!canScrollPrev}
              aria-label="Previous products"
              className={`grid size-8 cursor-pointer place-items-center rounded-full border border-line bg-white text-ink transition-colors hover:bg-cream-100 ${
                canScrollPrev ? "opacity-100" : "opacity-40 cursor-not-allowed"
              }`}
            >
              <ChevronLeftIcon width={15} height={15} />
            </button>

            <button
              type="button"
              onClick={() => scrollByPage(1)}
              disabled={!canScrollNext}
              aria-label="Next products"
              className={`grid size-8 cursor-pointer place-items-center rounded-full border border-line bg-white text-ink transition-colors hover:bg-cream-100 ${
                canScrollNext ? "opacity-100" : "opacity-40 cursor-not-allowed"
              }`}
            >
              <ChevronRightIcon width={15} height={15} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}