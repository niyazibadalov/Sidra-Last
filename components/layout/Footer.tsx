"use client";

import Link from "next/link";
import { ArrowRightIcon, PlusIcon } from "../Icons";

const FOOTER_LINKS = [
  { label: "Shop Jewellery", href: "/category", icon: "plus" },
  { label: "New arrivals", href: "/category", icon: "plus" },
  { label: "Gifts under $500", href: "/gifts", icon: "plus" },
  { label: "Restock alerts", href: "/newsletter", icon: "plus" },
  { label: "Explore more", href: "/collections", icon: "arrow" },
  { label: "About us", href: "/stories", icon: "plus" },
  { label: "Categories", href: "/category", icon: "plus" },
  { label: "Jewellers", href: "/brands", icon: "plus" },
  { label: "My account", href: "/account", icon: "plus" },
  { label: "Customer support", href: "/help", icon: "plus" },
  { label: "Join the waitlist", href: "/create-account", icon: "plus" },
  { label: "Buyer early access", href: "/join", icon: "plus" },
  { label: "Seller early access", href: "/contact", icon: "plus" },
] as const;

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="mt-2 bg-[#faf8f6] pt-[9px] pb-[calc(85px+env(safe-area-inset-bottom))] text-[#201d19] lg:pb-10">
      <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-10">
        {/* Centered Brand Mark */}
        <div className="text-center">
          <Link href="/" className="inline-block">
            <span
              className="text-[25px] leading-[1.05] font-bold tracking-[0.39em] text-[#201d19] sm:text-[32px]"
              style={{ fontFamily: "var(--font-bodoni), Georgia, serif" }}
            >
              SIDRA
            </span>
            <p className="mt-1 text-[7px] font-bold tracking-[0.20em] text-[#201d19] uppercase sm:text-[9px]">
              Jewellery lives further
            </p>
          </Link>
        </div>

        {/* 2-Column Links */}
        <nav
          aria-label="Footer"
          className="mx-auto mt-[13px] grid max-w-2xl grid-cols-2 gap-x-[22px] gap-y-[2px] sm:mt-6 sm:gap-x-14 sm:gap-y-2"
        >
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="group flex items-center justify-between px-[2px] py-[5px] text-[13px] font-normal text-[#201d19] transition-opacity hover:opacity-70"
            >
              <span className="truncate pr-2">{link.label}</span>
              {link.icon === "arrow" ? (
                <ArrowRightIcon width={15} height={15} className="shrink-0" />
              ) : (
                <PlusIcon width={14} height={14} className="shrink-0" />
              )}
            </Link>
          ))}
        </nav>

        {/* Bottom Back to top */}
        <div className="flex justify-end pt-[7px]">
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex cursor-pointer items-center gap-1 text-[12px] font-normal text-[#201d19] transition-opacity hover:opacity-70"
          >
            <span>Back to top</span>
            <span aria-hidden="true">↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;