import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "../Icons";

import img1 from "@/app/images/img1.png";
import img2 from "@/app/images/img2.png";
import img3 from "@/app/images/img3.png";
import img4 from "@/app/images/img4.png";
import img5 from "@/app/images/img5.png";
import img6 from "@/app/images/img6.png";
import img7 from "@/app/images/img7.png";
import img8 from "@/app/images/img8.png";
import img9 from "@/app/images/img9.png";

type CategoryItem = {
  name: string;
  href: string;
  image: StaticImageData;
};

type OccasionItem = {
  title: string;
  subtitle: string;
  href: string;
  image: StaticImageData;
};

const CATEGORIES: CategoryItem[] = [
  { name: "Rings", href: "/category", image: img1 },
  { name: "Necklaces", href: "/category", image: img2 },
  { name: "Earrings", href: "/category", image: img3 },
  { name: "Bracelets", href: "/category", image: img4 },
  { name: "Pendants", href: "/category", image: img5 },
  { name: "Wedding & Engagement", href: "/category", image: img6 },
  { name: "Men's Jewellery", href: "/category", image: img7 },
  { name: "Sets", href: "/category", image: img8 },
  { name: "Fine Jewellery", href: "/category", image: img9 },
];

const OCCASIONS: OccasionItem[] = [
  {
    title: "Everyday",
    subtitle: "Subtle brilliance",
    href: "/category",
    image: img2,
  },
  {
    title: "Wedding",
    subtitle: "Forever moments",
    href: "/category",
    image: img6,
  },
  {
    title: "Gifting",
    subtitle: "Thoughtful pieces",
    href: "/category",
    image: img8,
  },
];

export function ShopByCategory() {
  return (
    <section
      aria-labelledby="shop-by-category-title"
      className="pt-10 pb-6 sm:pt-12 sm:pb-8"
    >
      <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-10">
        {/* Shop by Category Header */}
        <div className="mb-6 flex items-baseline justify-between sm:mb-8">
          <h2
            id="shop-by-category-title"
            className="font-serif text-2xl text-ink sm:text-[30px]"
          >
            Shop by Category
          </h2>
          <Link
            href="/category"
            className="group flex shrink-0 cursor-pointer items-center gap-1 text-[12px] font-medium text-ink-soft transition-colors hover:text-ink sm:text-[12.5px]"
          >
            <span>View All Categories</span>
            <ArrowRightIcon
              width={13}
              height={13}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* Circular Category Items */}
        <div className="flex w-full gap-3.5 overflow-x-auto pb-2 pt-1 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-5 sm:gap-4 sm:overflow-visible sm:pb-0 sm:pt-0 md:gap-5 lg:grid-cols-9 lg:gap-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              href={cat.href}
              className="group flex w-21 shrink-0 snap-start cursor-pointer flex-col items-center text-center sm:w-auto"
            >
              <div className="relative aspect-square w-full max-w-31 overflow-hidden rounded-full border border-line/60 bg-[#efe4d9] p-2 shadow-2xs transition-all duration-300 group-hover:-translate-y-1 group-hover:border-sand-400 group-hover:shadow-md">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 640px) 84px, (max-width: 1024px) 20vw, 11vw"
                  className="object-contain p-1 transition-transform duration-300 group-hover:scale-108"
                />
              </div>

              <span className="mt-2.5 text-[11.5px] font-medium leading-snug text-ink transition-colors group-hover:text-rose-gold-dark sm:text-[12.5px]">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>

        {/* Shop by Occasion */}
        <div className="mt-10 sm:mt-12">
          <div className="mb-5 flex items-baseline justify-between">
            <h2 className="font-serif text-2xl text-ink sm:text-[28px]">
              Shop by Occasion
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-2.5 sm:gap-4 lg:gap-5">
            {OCCASIONS.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group relative aspect-4/5 overflow-hidden rounded-lg border border-line/60 bg-[#f2e8dd] sm:aspect-16/10"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 33vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#1c1815]/65 via-[#1c1815]/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-2.5 sm:p-4 lg:p-5">
                  <h3 className="font-serif text-[14px] leading-tight text-white sm:text-xl lg:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 hidden text-[12px] text-white/85 sm:block">
                    {item.subtitle}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}