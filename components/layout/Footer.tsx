"use client";

import Link from "next/link";
import { ArrowRightIcon } from "../Icons";

const FOOTER_LINKS = [
  { label: "Shop jewellery", href: "/category" },
  { label: "New arrivals", href: "/category" },
  { label: "Gifts under $500", href: "/category" },
  { label: "My wishlist", href: "/wishlist" },
  { label: "Shopping bag", href: "/cart" },
  { label: "Our story", href: "/about" },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-line/70 bg-[#f6f1ea] pt-10 pb-8 text-[#1c1815]">
      <div className="mx-auto max-w-360 px-5 sm:px-8 lg:px-10">
        {/* Centered Brand Logo */}
        <div className="text-center">
          <Link href="/" className="inline-block">
            <span className="font-serif text-[34px] leading-none tracking-[0.22em] text-[#1c1815] sm:text-[40px]">
              SIDRA
            </span>
            <p className="mt-2 text-[10px] font-medium tracking-[0.28em] text-[#6d6258] uppercase">
              Jewellery lives further
            </p>
          </Link>
        </div>

        {/* 2-Column Arrow Links */}
        <nav
          aria-label="Footer"
          className="mx-auto mt-8 grid max-w-2xl grid-cols-2 gap-x-8 gap-y-4 sm:mt-10 sm:gap-x-16"
        >
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="group flex items-center justify-between border-b border-transparent py-1 text-[13.5px] text-[#3a332d] transition-colors hover:border-[#cfc6ba] hover:text-[#1c1815] sm:text-[14.5px]"
            >
              <span>{link.label}</span>
              <ArrowRightIcon
                width={15}
                height={15}
                className="text-[#5c5147] transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          ))}
        </nav>

        {/* Bottom Copyright & Back to Top */}
        <div className="mt-10 flex items-center justify-between border-t border-[#e3dbd0] pt-5 text-[12px] text-[#6d6258]">
          <p>© SIDRA</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-[#1c1815] transition-opacity hover:opacity-75"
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