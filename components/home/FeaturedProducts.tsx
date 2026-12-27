"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRightIcon, HeartIcon } from "../Icons";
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
    variants: "2 available",
    badge: hasDiscount ? "Sale" : defaultBadge || "Bestseller",
    image: hp.imageUrl,
  };
}

export function FeaturedProducts() {
  const [activeTab, setActiveTab] = useState<Tab>("All");
  const [activeDot, setActiveDot] = useState(0);
  const { isInWishlist, toggleWishlist: contextToggleWishlist } = useCartWishlist();
  const [products, setProducts] = useState<Product[]>([]);
  const [homeData, setHomeData] = useState<HomeData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const trackRef = useRef<HTMLDivElement>(null);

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
        if (homeRes) setHomeData(homeRes);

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
                material: materialParts.length ? materialParts.join(" · ") : "18K Gold",
                price: `$${Math.round(priceVal).toLocaleString()}`,
                originalPrice: hasDiscount
                  ? `$${Math.round(bp.originalPrice).toLocaleString()}`
                  : undefined,
                discountBadge: hasDiscount ? `-${discountPercent}%` : undefined,
                numericPrice: Math.round(priceVal),
                variants: `${variantCount} available`,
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
  } else if (products.length > 0) {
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

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const maxScroll = Math.max(1, track.scrollWidth - track.clientWidth);
    const ratio = track.scrollLeft / maxScroll;
    setActiveDot(ratio < 0.33 ? 0 : ratio < 0.67 ? 1 : 2);
  };

  const scrollToDot = (idx: number) => {
    const track = trackRef.current;
    if (!track) return;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    track.scrollTo({ left: (maxScroll * idx) / 2, behavior: "smooth" });
    setActiveDot(idx);
  };

  return (
    <section
      aria-labelledby="featured-products-title"
      className="bg-[#faf8f6] py-6 sm:py-9"
    >
      <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-10">
        {/* Header Row with Pagination Dots */}
        <div className="flex items-center justify-between gap-2">
          <h2
            id="featured-products-title"
            className="font-serif text-[25px] leading-[1.2] font-normal tracking-[-0.035em] text-[#201d19] sm:text-[30px]"
          >
            Featured Products
          </h2>

          <div className="flex items-center gap-[4px]" aria-label="Featured pages">
            {[0, 1, 2].map((dot) => (
              <button
                key={dot}
                type="button"
                aria-label={`Featured page ${dot + 1}`}
                onClick={() => scrollToDot(dot)}
                className={`size-[7px] cursor-pointer rounded-full transition-colors ${
                  activeDot === dot ? "bg-[#141310]" : "bg-[#ccc7c0]"
                }`}
              />
            ))}
          </div>

          <Link
            href="/category"
            className="inline-flex shrink-0 items-center gap-1 text-[12px] font-bold text-[#201d19] hover:opacity-75"
          >
            <span>View all</span>
            <ArrowRightIcon width={15} height={15} />
          </Link>
        </div>

        {/* Pill Filter Tabs */}
        <div className="mt-[10px] mb-[13px] flex items-center gap-[5px] overflow-x-auto pb-1 scrollbar-none">
          {TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setActiveTab(tab);
                  setActiveDot(0);
                  trackRef.current?.scrollTo({ left: 0 });
                }}
                className={`min-h-[33px] shrink-0 cursor-pointer rounded-full px-[11px] py-[7px] text-[12px] font-bold transition-colors ${
                  isActive
                    ? "bg-[#151411] text-white"
                    : "bg-[#f3ece0] text-[#201d19] hover:bg-[#e5dccd]"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Product Cards Track */}
        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="scrollbar-none grid grid-flow-col auto-cols-[calc((100%-8px)/2)] gap-[8px] overflow-x-auto scroll-smooth snap-x snap-mandatory sm:auto-cols-[calc((100%-24px)/3)] sm:gap-3 lg:auto-cols-[calc((100%-48px)/4)] lg:gap-4"
        >
          {isLoading &&
            Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="flex snap-start flex-col overflow-hidden rounded-[12px] border border-[#e4ddd3] bg-[#fffdf9] animate-pulse"
              >
                <div className="aspect-[5/4] w-full bg-[#efe4d9]" />
                <div className="space-y-2 p-3">
                  <div className="h-4 w-3/4 rounded-sm bg-[#efe4d9]" />
                  <div className="h-3 w-1/2 rounded-sm bg-[#efe4d9]/70" />
                  <div className="h-4 w-1/3 rounded-sm bg-[#efe4d9]" />
                </div>
              </div>
            ))}

          {!isLoading &&
            filtered.map((product) => {
              const isLiked = isInWishlist(product.id);
              const isHot = Boolean(
                product.discountBadge || product.badge === "Bestseller"
              );

              return (
                <article
                  key={product.id}
                  className="group relative flex snap-start flex-col overflow-hidden rounded-[12px] border border-[#e4ddd3] bg-[#fffdf9]"
                >
                  <div className="relative aspect-[5/4] w-full overflow-hidden bg-[#f3ece0]">
                    {product.badge && (
                      <span
                        className={`pointer-events-none absolute top-2 left-2 z-10 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          isHot
                            ? "bg-[#a9623e] text-white"
                            : "bg-[#f0d498] text-[#262018]"
                        }`}
                      >
                        {product.discountBadge || product.badge}
                      </span>
                    )}

                    <Link
                      href={`/category/${product.id}`}
                      className="absolute inset-0 z-0 block cursor-pointer"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={product.image}
                        alt={product.name}
                        className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </Link>

                    <button
                      type="button"
                      onClick={(e) => handleToggleWishlist(product, e)}
                      aria-label={isLiked ? "Remove from wishlist" : "Add to wishlist"}
                      className="absolute top-2 right-2 z-10 grid size-7 cursor-pointer place-items-center rounded-full bg-white/90 text-[#201d19] shadow-2xs transition-colors hover:bg-white"
                    >
                      <HeartIcon
                        width={14}
                        height={14}
                        className={isLiked ? "fill-[#a9623e] text-[#a9623e]" : "text-[#201d19]"}
                      />
                    </button>
                  </div>

                  <Link
                    href={`/category/${product.id}`}
                    className="flex flex-1 flex-col p-2.5 sm:p-3"
                  >
                    <h3 className="line-clamp-1 font-serif text-[14px] leading-[1.25] font-semibold tracking-[-0.025em] text-[#201d19]">
                      {product.name}
                    </h3>
                    <p className="mt-0.5 line-clamp-1 text-[12px] text-[#5f5a51]">
                      {product.material}
                    </p>

                    <div className="mt-2 flex items-baseline justify-between gap-2 border-t border-[#e4ddd3]/70 pt-2">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-[15px] font-bold tracking-[-0.03em] text-[#201d19]">
                          {product.price}
                        </span>
                        {product.originalPrice && (
                          <span className="text-[11px] text-[#746e65] line-through">
                            {product.originalPrice}
                          </span>
                        )}
                      </div>
                      <span className="shrink-0 text-[10.5px] text-[#514b43]">
                        {product.variants}
                      </span>
                    </div>
                  </Link>
                </article>
              );
            })}
        </div>
      </div>
    </section>
  );
}

export default FeaturedProducts;