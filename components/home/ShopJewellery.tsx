"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRightIcon, HeartIcon } from "../Icons";
import { fetchProducts, fetchSubCategories } from "@/lib/api/products";
import { fetchHomeData } from "@/lib/api/home";
import type { BackendProduct, HomeProductItem } from "@/lib/api/types";
import { useCartWishlist } from "@/context/CartWishlistContext";
import heroSecImg from "@/app/images/heroSecImg.jpeg";

type ProductItem = {
  id: string;
  name: string;
  category: string;
  material: string;
  price: string;
  originalPrice?: string;
  discountBadge?: string;
  numericPrice: number;
  variants: string;
  badge?: string;
  image: string;
};

const CATEGORIES = ["All", "Rings", "Necklaces", "Earrings", "Bracelets"];
const STEP = 4;

export function ShopJewellery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState<"default" | "low" | "high">("default");
  const [visibleCount, setVisibleCount] = useState(STEP);
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { isInWishlist, toggleWishlist } = useCartWishlist();

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const [backendProducts, subCategories, homeRes] = await Promise.all([
          fetchProducts().catch(() => []),
          fetchSubCategories().catch(() => []),
          fetchHomeData().catch(() => null),
        ]);

        if (!mounted) return;

        const subCatMap: Record<number, string> = {};
        subCategories.forEach((sc) => {
          subCatMap[sc.id] = sc.name;
        });

        let mapped: ProductItem[] = [];

        if (Array.isArray(backendProducts) && backendProducts.length > 0) {
          mapped = backendProducts
            .filter((bp: BackendProduct) => bp.colorAndSizes?.[0]?.imageUrls?.[0])
            .map((bp: BackendProduct, idx: number) => {
              const categoryName = subCatMap[bp.subCategoryId] || "Other";
              const priceVal = bp.discountedPrice || bp.originalPrice || 0;
              const hasDiscount = Boolean(
                bp.discountedPrice && bp.originalPrice && bp.originalPrice > bp.discountedPrice
              );
              const discountPercent = hasDiscount
                ? Math.round(((bp.originalPrice - bp.discountedPrice) / bp.originalPrice) * 100)
                : 0;
              const materialParts = [
                bp.specifications?.purity,
                bp.specifications?.material,
                bp.specifications?.stone && bp.specifications.stone !== "None"
                  ? bp.specifications.stone
                  : null,
              ].filter(Boolean);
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
                variants: `${variantCount} variant${variantCount > 1 ? "s" : ""}`,
                badge: hasDiscount ? undefined : idx === 0 ? "New" : undefined,
                image: bp.colorAndSizes[0].imageUrls[0],
              };
            });
        } else if (homeRes?.famousProducts) {
          mapped = homeRes.famousProducts.map((hp: HomeProductItem, idx: number) => {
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
              category: "Jewellery",
              material: hp.description || "18K Gold · Fine Jewellery",
              price: `$${Math.round(priceVal).toLocaleString()}`,
              originalPrice: hasDiscount
                ? `$${Math.round(hp.originalPrice).toLocaleString()}`
                : undefined,
              discountBadge: hasDiscount ? `-${discountPercent}%` : undefined,
              numericPrice: Math.round(priceVal),
              variants: "1 variant",
              badge: hasDiscount ? undefined : idx === 0 ? "New" : undefined,
              image: hp.imageUrl,
            };
          });
        }

        setProducts(mapped);
      } finally {
        if (mounted) setIsLoading(false);
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, []);

  const filtered = products
    .filter((p) => {
      if (activeCategory === "All") return true;
      return p.category.toLowerCase().includes(activeCategory.toLowerCase());
    })
    .sort((a, b) => {
      if (sortBy === "low") return a.numericPrice - b.numericPrice;
      if (sortBy === "high") return b.numericPrice - a.numericPrice;
      return 0;
    });

  const visibleProducts = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  return (
    <section className="bg-cream-50 pt-6 pb-8 sm:pt-8 sm:pb-10">
      <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-10">
        {/* Title & Controls */}
        <div className="flex items-center justify-between gap-2">
          <h1 className="font-serif text-[22px] text-ink sm:text-[30px]">
            Shop Jewellery
          </h1>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <Link
              href="/category"
              className="inline-flex h-8 items-center rounded-full border border-[#d6cec3] bg-[#f2ede6] px-3 text-[12px] font-medium text-[#1c1815] transition-colors hover:border-[#1c1815] hover:bg-[#e8e0d6] sm:h-9 sm:px-4 sm:text-[13px]"
            >
              Filters
            </Link>
            <button
              type="button"
              onClick={() =>
                setSortBy((prev) =>
                  prev === "default" ? "low" : prev === "low" ? "high" : "default"
                )
              }
              className="inline-flex h-8 cursor-pointer items-center rounded-full border border-[#d6cec3] bg-[#f2ede6] px-3 text-[12px] font-medium text-[#1c1815] transition-colors hover:border-[#1c1815] hover:bg-[#e8e0d6] sm:h-9 sm:px-4 sm:text-[13px]"
            >
              {sortBy === "low" ? "Price: Low" : sortBy === "high" ? "Price: High" : "Sort"}
            </button>
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-3.5 flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none [&::-webkit-scrollbar]:hidden">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  setVisibleCount(STEP);
                }}
                className={`h-8 shrink-0 cursor-pointer rounded-full px-3.5 text-[12px] font-medium whitespace-nowrap transition-colors sm:h-9 sm:px-4 sm:text-[13px] ${
                  isActive
                    ? "bg-[#1c1815] text-white"
                    : "border border-[#ddd6cc] bg-[#f2ede6] text-[#3a332d] hover:border-[#1c1815] hover:bg-[#e8e0d6]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Products Grid */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {isLoading
            ? Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="animate-pulse overflow-hidden rounded-lg border border-[#eee7de] bg-[#fbf9f6]"
                >
                  <div className="aspect-4/3 w-full bg-[#efe4d9]" />
                  <div className="space-y-2 p-3">
                    <div className="h-4 w-3/4 rounded-sm bg-[#efe4d9]" />
                    <div className="h-3 w-1/2 rounded-sm bg-[#efe4d9]/70" />
                    <div className="h-4 w-1/3 rounded-sm bg-[#efe4d9]" />
                  </div>
                </div>
              ))
            : visibleProducts.map((product) => {
                const isLiked = isInWishlist(product.id);
                return (
                  <article
                    key={product.id}
                    className="group relative flex flex-col overflow-hidden rounded-lg border border-[#eee7de] bg-[#fbf9f6] transition-shadow hover:shadow-sm"
                  >
                    <div className="relative aspect-4/3 w-full overflow-hidden bg-[#f2e8dd]">
                      {(product.discountBadge || product.badge) && (
                        <span
                          className={`pointer-events-none absolute top-2 left-2 z-10 rounded-full px-2 py-0.5 text-[10px] font-medium ${
                            product.discountBadge
                              ? "bg-[#9c4b37] text-white"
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
                          sizes="(max-width: 640px) 50vw, 25vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </Link>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          toggleWishlist({
                            id: product.id,
                            name: product.name,
                            price: product.numericPrice,
                            image: product.image,
                            category: product.category,
                            metal: product.material,
                            brand: "SIDRA",
                            rating: 5,
                            reviewsCount: 120,
                            stockStatus: "in_stock",
                            stockText: "In Stock",
                          });
                        }}
                        aria-label={isLiked ? "Remove from wishlist" : "Add to wishlist"}
                        className="absolute top-2 right-2 z-10 grid size-7 cursor-pointer place-items-center rounded-full bg-white/85 text-ink shadow-2xs backdrop-blur-xs transition-colors hover:bg-white hover:text-[#b74134]"
                      >
                        <HeartIcon
                          width={14}
                          height={14}
                          className={isLiked ? "fill-[#b74134] text-[#b74134]" : "text-ink"}
                        />
                      </button>
                    </div>

                    <Link
                      href={`/category/${product.id}`}
                      className="flex flex-1 flex-col p-3"
                    >
                      <h3 className="line-clamp-1 font-serif text-[14px] text-[#1c1815] transition-colors group-hover:text-rose-gold-dark">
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

        {/* View more (4-4) button */}
        {!isLoading && filtered.length > STEP && (
          <div className="mt-5 flex items-center gap-3">
            {hasMore ? (
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + STEP)}
                className="flex h-11 w-full cursor-pointer items-center justify-center rounded-full border border-[#cfc6ba] bg-white text-[13.5px] font-medium text-[#1c1815] transition-colors hover:bg-[#f2ede6]"
              >
                View more
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setVisibleCount(STEP)}
                className="flex h-11 w-full cursor-pointer items-center justify-center rounded-full border border-[#cfc6ba] bg-white text-[13.5px] font-medium text-[#1c1815] transition-colors hover:bg-[#f2ede6]"
              >
                Show fewer ↑
              </button>
            )}
          </div>
        )}

        {/* The Gold Edit Promo Banner (Text overlaid cleanly on image) */}
        <div className="relative mt-6 h-56 w-full overflow-hidden rounded-xl sm:h-72 lg:h-80">
          <Image
            src={heroSecImg}
            alt="The Gold Edit"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-linear-to-r from-[#f3ebe1]/95 via-[#f3ebe1]/75 to-transparent" />
          <div className="relative z-10 flex h-full max-w-md flex-col justify-center p-6 sm:p-10 lg:p-12">
            <p className="text-[10px] font-semibold tracking-[0.22em] text-[#5c5147] uppercase">
              Curated Collection
            </p>
            <h2 className="mt-1.5 font-serif text-3xl leading-tight text-[#1c1815] sm:text-4xl lg:text-5xl">
              The Gold Edit
            </h2>
            <p className="mt-2 text-[13px] text-[#3a332d] sm:text-[15px]">
              Made to be worn on repeat.
            </p>
            <Link
              href="/category"
              className="mt-5 inline-flex w-fit items-center gap-2 rounded-lg bg-[#1c1815] px-5 py-2.5 text-[12.5px] font-medium text-white transition-colors hover:bg-[#3a332d]"
            >
              <span>Shop now</span>
              <ArrowRightIcon width={14} height={14} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ShopJewellery;