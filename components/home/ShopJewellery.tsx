"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRightIcon, ChevronDownIcon, HeartIcon } from "../Icons";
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

function FilterIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width={16}
      height={16}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M2 7h5m4 0h11M2 17h11m4 0h5M11 7a2.3 2.3 0 1 1-4.6 0 2.3 2.3 0 0 1 4.6 0M17.6 17a2.3 2.3 0 1 1-4.6 0 2.3 2.3 0 0 1 4.6 0" />
    </svg>
  );
}

function SortIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width={15}
      height={15}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M6 21V3L2 7M6 3l4 4M18 3v18l-4-4m4 4 4-4" />
    </svg>
  );
}

export function ShopJewellery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState<"default" | "low" | "high">("default");
  const [visibleCount, setVisibleCount] = useState(STEP);
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);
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
                bp.discountedPrice &&
                  bp.originalPrice &&
                  bp.originalPrice > bp.discountedPrice
              );
              const discountPercent = hasDiscount
                ? Math.round(
                    ((bp.originalPrice - bp.discountedPrice) / bp.originalPrice) * 100
                  )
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
                material: materialParts.length ? materialParts.join(" • ") : "18K Gold",
                price: `$${Math.round(priceVal).toLocaleString()}`,
                originalPrice: hasDiscount
                  ? `$${Math.round(bp.originalPrice).toLocaleString()}`
                  : undefined,
                discountBadge: hasDiscount ? `−${discountPercent}%` : undefined,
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
              hp.discountedPrice &&
                hp.originalPrice &&
                hp.originalPrice > hp.discountedPrice
            );
            const discountPercent = hasDiscount
              ? Math.round(
                  ((hp.originalPrice - hp.discountedPrice) / hp.originalPrice) * 100
                )
              : 0;

            return {
              id: String(hp.id),
              name: hp.name,
              category: "Jewellery",
              material: hp.description || "18K Gold • Fine Jewellery",
              price: `$${Math.round(priceVal).toLocaleString()}`,
              originalPrice: hasDiscount
                ? `$${Math.round(hp.originalPrice).toLocaleString()}`
                : undefined,
              discountBadge: hasDiscount ? `−${discountPercent}%` : undefined,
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
  const remainingCount = Math.max(0, filtered.length - visibleCount);
  const isSortActive = sortBy !== "default";

  return (
    <section
      ref={sectionRef}
      className="border-b border-rule bg-paper pt-5 pb-0 sm:pt-7"
    >
      <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-10">
        {/* Title & Controls */}
        <div className="flex items-center justify-between gap-2">
          <h1 className="font-serif text-[24px] leading-tight tracking-[-0.025em] text-ink-ref sm:text-[30px]">
            Shop Jewellery
          </h1>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <Link
              href="/category"
              className="inline-flex h-[35px] items-center gap-1.5 rounded-full border border-rule bg-paper px-3 text-[13px] font-normal text-ink-ref transition-colors hover:border-stone-border hover:bg-stone-hover focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus-ring sm:h-9 sm:px-4"
            >
              <FilterIcon />
              <span>Filters</span>
            </Link>
            <button
              type="button"
              onClick={() =>
                setSortBy((prev) =>
                  prev === "default" ? "low" : prev === "low" ? "high" : "default"
                )
              }
              aria-pressed={isSortActive}
              className={`inline-flex h-[35px] cursor-pointer items-center gap-1.5 rounded-full border px-3 text-[13px] font-normal transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus-ring sm:h-9 sm:px-4 ${
                isSortActive
                  ? "border-ink-ref bg-ink-ref text-white hover:bg-[#2c2824]"
                  : "border-rule bg-paper text-ink-ref hover:border-stone-border hover:bg-stone-hover"
              }`}
            >
              <SortIcon />
              <span>
                {sortBy === "low"
                  ? "Price: Low"
                  : sortBy === "high"
                    ? "Price: High"
                    : "Sort"}
              </span>
            </button>
          </div>
        </div>

        {/* Category Pills */}
        <div className="-mx-4 mt-3.5 overflow-x-auto px-4 pb-3 scrollbar-none sm:mx-0 sm:px-0">
          <div className="flex w-max items-center gap-1.5 sm:gap-2">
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
                  aria-pressed={isActive}
                  className={`h-[33px] shrink-0 cursor-pointer rounded-full border px-3.5 text-[12.8px] tracking-[-0.01em] whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus-ring sm:h-9 sm:px-4 sm:text-[13px] ${
                    isActive
                      ? "border-ink-ref bg-ink-ref font-bold text-paper hover:bg-[#2c2824]"
                      : "border-transparent bg-pill font-normal text-ink-ref hover:bg-pill-hover"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Reference hairline divider between pills and product grid */}
      <div className="border-t border-rule" />

      <div className="mx-auto max-w-360 px-4 pt-3 pb-6 sm:px-6 sm:pt-5 sm:pb-8 lg:px-10">
        {/* Products Grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {isLoading
            ? Array.from({ length: STEP }).map((_, i) => (
                <div
                  key={i}
                  className="animate-pulse overflow-hidden rounded-[2px] border border-card-border bg-card-surface"
                >
                  <div className="aspect-4/3 w-full bg-[#efe4d9]" />
                  <div className="space-y-2 p-2.5 sm:p-3">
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
                    className="group relative flex flex-col overflow-hidden rounded-[2px] border border-card-border bg-card-surface transition-shadow hover:shadow-sm"
                  >
                    <div className="relative aspect-4/3 w-full overflow-hidden bg-[#f2e8dd]">
                      {(product.discountBadge || product.badge) && (
                        <span
                          className={`pointer-events-none absolute top-2 left-2 z-10 rounded-[2px] px-1.5 py-[3px] text-[9.7px] leading-none font-bold ${
                            product.discountBadge
                              ? "bg-sale-bg text-sale"
                              : "bg-badge-new-bg text-badge-new-ink"
                          }`}
                        >
                          {product.discountBadge || product.badge}
                        </span>
                      )}

                      <Link
                        href={`/category/${product.id}`}
                        className="absolute inset-0 z-0 block cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus-ring"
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
                        className="absolute top-2 right-2 z-10 grid size-[25px] cursor-pointer place-items-center rounded-full bg-[#fffefa] text-ink-ref shadow-2xs transition-colors hover:bg-white hover:text-sale focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus-ring"
                      >
                        <HeartIcon
                          width={12}
                          height={12}
                          className={isLiked ? "fill-sale text-sale" : "text-ink-ref"}
                        />
                      </button>
                    </div>

                    <Link
                      href={`/category/${product.id}`}
                      className="flex flex-1 flex-col p-[11px] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus-ring sm:p-3"
                    >
                      <h3 className="line-clamp-1 font-serif text-[13.5px] leading-snug tracking-[-0.01em] text-ink-ref transition-colors group-hover:text-rose-gold-dark sm:text-[14.5px]">
                        {product.name}
                      </h3>
                      <p className="mt-1 line-clamp-1 text-[10.9px] text-muted-ref sm:text-[11.5px]">
                        {product.material}
                      </p>
                      <div className="mt-2.5 flex items-baseline justify-between gap-2 border-t border-card-border pt-2">
                        <div className="flex min-w-0 items-baseline gap-1.5">
                          <span
                            className={`text-[13.1px] font-bold sm:text-[13.5px] ${
                              product.originalPrice ? "text-sale" : "text-ink-ref"
                            }`}
                          >
                            {product.price}
                          </span>
                          {product.originalPrice && (
                            <span className="text-[10px] text-muted-ref line-through sm:text-[11px]">
                              {product.originalPrice}
                            </span>
                          )}
                        </div>
                        <span className="shrink-0 text-[10px] text-muted-ref">
                          {product.variants}
                        </span>
                      </div>
                    </Link>
                  </article>
                );
              })}
        </div>

        {/* Empty State */}
        {!isLoading && filtered.length === 0 && (
          <div className="py-12 text-center">
            <p className="font-serif text-xl text-ink-ref">No matching jewellery</p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("All");
                setSortBy("default");
                setVisibleCount(STEP);
              }}
              className="mt-4 inline-flex h-11 cursor-pointer items-center justify-center rounded-full bg-ink-ref px-6 text-[14px] font-bold text-white transition-colors hover:bg-[#2c2824] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus-ring"
            >
              Shop all jewellery
            </button>
          </div>
        )}

        {/* View more (4-4) button */}
        {!isLoading && filtered.length > STEP && (
          <div className="mt-4 sm:mt-5">
            {hasMore ? (
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + STEP)}
                className="flex h-[44px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border border-button-outline bg-paper text-[14px] font-bold text-ink-ref transition-colors hover:bg-stone-hover focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus-ring"
              >
                <span>
                  View more ({remainingCount} left)
                </span>
                <ChevronDownIcon width={16} height={16} />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setVisibleCount(STEP);
                  sectionRef.current?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
                }}
                className="flex h-[44px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border border-button-outline bg-paper text-[14px] font-bold text-ink-ref transition-colors hover:bg-stone-hover focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus-ring"
              >
                <span>Show fewer</span>
                <ChevronDownIcon width={16} height={16} className="rotate-180" />
              </button>
            )}
          </div>
        )}
      </div>

      {/* The Gold Edit Promo Banner */}
      <div className="bg-enriched py-3 sm:py-5">
        <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-10">
          <div className="relative h-[168px] w-full overflow-hidden rounded-[9px] bg-[#efe5d5] sm:h-[260px] lg:h-[310px]">
            <Image
              src={heroSecImg}
              alt="The Gold Edit"
              fill
              sizes="(max-width: 640px) 100vw, 1440px"
              className="object-cover object-[76%_center] sm:object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(249,240,225,0.92) 0%, rgba(249,240,225,0.72) 44%, rgba(249,240,225,0) 70%)",
              }}
            />
            <div className="relative z-10 flex h-full max-w-[68%] flex-col justify-center px-4 py-4 sm:max-w-md sm:px-9 sm:py-8 lg:px-12">
              <p className="text-[9px] font-bold tracking-[0.11em] text-gold-label uppercase sm:text-[10.5px]">
                Curated Collection
              </p>
              <h2 className="mt-1 font-serif text-[25px] leading-[1.08] tracking-[-0.015em] text-ink-editorial sm:mt-1.5 sm:text-4xl lg:text-5xl">
                The Gold
                <br className="sm:hidden" /> Edit
              </h2>
              <p className="mt-1.5 text-[10.5px] leading-snug text-ink-editorial sm:mt-2.5 sm:text-[14.5px]">
                Made to be worn on repeat.
              </p>
              <Link
                href="/category"
                className="mt-3.5 inline-flex h-[30px] w-fit items-center gap-2 rounded-[4px] bg-ink-editorial px-3 text-[12px] font-bold text-[#fffdf8] transition-colors hover:bg-[#342f2a] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus-ring sm:mt-5 sm:h-10 sm:px-5 sm:text-[13px]"
              >
                <span>Shop now</span>
                <ArrowRightIcon width={13} height={13} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ShopJewellery;