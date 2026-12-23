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

export function ShopJewellery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState<"default" | "low" | "high">("default");
  const [showAll, setShowAll] = useState(false);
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

  const visibleProducts = showAll ? filtered : filtered.slice(0, 4);

  return (
    <section className="bg-cream-50 pt-6 pb-8 sm:pt-8 sm:pb-10">
      <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-10">
        {/* Title & Controls */}
        <div className="flex items-center justify-between gap-3">
          <h1 className="font-serif text-2xl text-ink sm:text-[32px]">
            Shop Jewellery
          </h1>

          <div className="flex items-center gap-2">
            <Link
              href="/category"
              className="inline-flex h-8 items-center rounded-full border border-line bg-white px-3 text-[12px] font-medium text-ink transition-colors hover:border-ink"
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
              className="inline-flex h-8 cursor-pointer items-center rounded-full border border-line bg-white px-3 text-[12px] font-medium text-ink transition-colors hover:border-ink"
            >
              {sortBy === "low" ? "Price: Low" : sortBy === "high" ? "Price: High" : "Sort"}
            </button>
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  setShowAll(false);
                }}
                className={`h-8 shrink-0 cursor-pointer rounded-full px-4 text-[12px] font-medium transition-colors ${
                  isActive
                    ? "bg-[#1c1815] text-white"
                    : "border border-line bg-white text-[#524941] hover:border-[#1c1815]"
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

        {/* View all button */}
        {!isLoading && filtered.length > 4 && (
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="mt-4 flex h-10 w-full cursor-pointer items-center justify-center rounded-lg border border-line bg-white text-[12.5px] font-medium text-ink transition-colors hover:bg-cream-100"
          >
            {showAll ? "Show less" : `View all ${filtered.length} pieces`}
          </button>
        )}

        {/* The Gold Edit Promo Banner */}
        <div className="relative mt-6 overflow-hidden rounded-xl border border-line/60 bg-cream-200">
          <div className="grid grid-cols-1 items-center sm:grid-cols-[1fr_1.2fr]">
            <div className="relative z-10 p-5 sm:p-8 lg:p-10">
              <p className="text-[10px] font-medium tracking-[0.2em] text-muted uppercase">
                Curated Collection
              </p>
              <h2 className="mt-1.5 font-serif text-2xl leading-tight text-ink sm:text-4xl">
                The Gold Edit
              </h2>
              <p className="mt-1.5 text-[12.5px] text-ink-soft sm:text-[14px]">
                Made to be worn on repeat.
              </p>
              <Link
                href="/category"
                className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#1c1815] px-4 py-2 text-[12px] font-medium text-white transition-colors hover:bg-ink-soft"
              >
                <span>Shop now</span>
                <ArrowRightIcon width={13} height={13} />
              </Link>
            </div>
            <div className="relative h-44 w-full sm:h-64 lg:h-72">
              <Image
                src={heroSecImg}
                alt="The Gold Edit"
                fill
                sizes="(max-width: 640px) 100vw, 60vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ShopJewellery;