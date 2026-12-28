import Link from "next/link";
import { ArrowRightIcon } from "../Icons";

const CATEGORIES = [
  {
    name: "Rings",
    href: "/category",
    image: "https://sidra-jewelry-storefront.sediporg.chatgpt.site/assets/ring.jpg",
  },
  {
    name: "Necklaces",
    href: "/category",
    image: "https://sidra-jewelry-storefront.sediporg.chatgpt.site/assets/necklace.jpg",
  },
  {
    name: "Earrings",
    href: "/category",
    image: "https://sidra-jewelry-storefront.sediporg.chatgpt.site/assets/earring.jpg",
  },
  {
    name: "Bracelets",
    href: "/category",
    image: "https://sidra-jewelry-storefront.sediporg.chatgpt.site/assets/bracelet.jpg",
  },
];

const OCCASIONS = [
  {
    title: "Everyday",
    href: "/category",
    image: "https://sidra-jewelry-storefront.sediporg.chatgpt.site/assets/everyday.jpg",
  },
  {
    title: "Wedding",
    href: "/category",
    image: "https://sidra-jewelry-storefront.sediporg.chatgpt.site/assets/wedding.jpg",
  },
  {
    title: "Gifting",
    href: "/gifts",
    image: "https://sidra-jewelry-storefront.sediporg.chatgpt.site/assets/gifting.jpg",
  },
  {
    title: "Celebration",
    href: "/category",
    image: "https://sidra-jewelry-storefront.sediporg.chatgpt.site/assets/celebration.jpg",
  },
];

export function ShopByCategory() {
  return (
    <section aria-labelledby="shop-by-category-title" className="bg-[#faf8f6] py-2 sm:py-6">
      <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-10">
        <div className="mb-3 flex items-baseline justify-between gap-3 sm:mb-5">
          <h2
            id="shop-by-category-title"
            className="font-serif text-[25px] leading-[1.2] font-normal tracking-[-0.035em] text-[#201d19] sm:text-[30px]"
          >
            Shop by Category
          </h2>
          <Link
            href="/category"
            className="inline-flex shrink-0 items-center gap-1 text-[12px] font-bold text-[#201d19] hover:opacity-75"
          >
            <span>View All Categories</span>
            <ArrowRightIcon width={17} height={17} />
          </Link>
        </div>

        <div className="grid grid-cols-4 gap-[8px] sm:gap-5 lg:gap-7">
          {CATEGORIES.map((cat) => (
            <Link key={cat.name} href={cat.href} className="group flex flex-col items-center text-center">
              <div className="relative aspect-square w-full max-w-[144px] overflow-hidden rounded-full shadow-[inset_0_0_0_1px_rgba(0,0,0,0.06)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <span className="mt-[6px] text-[13px] font-bold text-[#201d19]">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ShopByOccasion() {
  return (
    <section aria-labelledby="shop-by-occasion-title" className="bg-[#faf8f6] py-3 sm:py-6">
      <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-10">
        <h2
          id="shop-by-occasion-title"
          className="mb-3 font-serif text-[25px] leading-[1.2] font-normal tracking-[-0.035em] text-[#201d19] sm:mb-5 sm:text-[28px]"
        >
          Shop by Occasion
        </h2>

        <div className="grid grid-cols-4 gap-[8px] sm:gap-4 lg:gap-5">
          {OCCASIONS.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group relative aspect-[0.82] overflow-hidden rounded-[9px] bg-[#ccc1b5] sm:aspect-[4/3]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.image}
                alt={item.title}
                className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-[45%] bottom-0"
                style={{
                  background: "linear-gradient(transparent, #20140fc4)",
                }}
              />
              <span className="absolute inset-x-1 bottom-[7px] text-center text-[12px] font-bold text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.27)] sm:bottom-3.5 sm:text-[15px]">
                {item.title}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ShopByCategory;