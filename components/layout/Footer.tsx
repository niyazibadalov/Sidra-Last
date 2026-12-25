"use client";

import Link from "next/link";
import { ArrowRightIcon } from "../Icons";

const FOOTER_LINKS = [
  { label: "Shop jewellery", href: "/category" },
  { label: "New arrivals", href: "/category" },
  { label: "Gifts under $500", href: "/gifts" },
  { label: "My wishlist", href: "/wishlist" },
  { label: "Shopping bag", href: "/cart" },
  { label: "Our story", href: "/stories" },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-rule-soft bg-footer-surface pt-8 pb-6 text-ink-editorial sm:pt-10 sm:pb-8">
      <div className="mx-auto max-w-360 px-4 sm:px-8 lg:px-10">
        {/* Centered Brand Logo */}
        <div className="text-center">
          <Link
            href="/"
            className="inline-block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            <span className="font-serif text-[29px] leading-none font-bold tracking-[0.14em] text-ink-editorial sm:text-[38px]">
              SIDRA
            </span>
            <p className="mt-1.5 text-[7.5px] font-normal tracking-[0.26em] text-muted-editorial uppercase sm:mt-2 sm:text-[10px]">
              Jewellery lives further
            </p>
          </Link>
        </div>

        {/* 2-Column Arrow Links */}
        <nav
          aria-label="Footer"
          className="mx-auto mt-6 grid max-w-xl grid-cols-2 gap-x-6 gap-y-2.5 sm:mt-9 sm:max-w-2xl sm:gap-x-16 sm:gap-y-3.5"
        >
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="group flex items-center justify-between rounded-sm border-b border-transparent py-1 text-[11.6px] font-normal text-ink-editorial transition-colors hover:border-rule-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring sm:text-[14px]"
            >
              <span>{link.label}</span>
              <ArrowRightIcon
                width={12}
                height={12}
                className="shrink-0 text-ink-editorial transition-transform group-hover:translate-x-0.5 sm:h-[14px] sm:w-[14px]"
              />
            </Link>
          ))}
        </nav>

        {/* Bottom Copyright & Back to Top */}
        <div className="mt-6 flex items-center justify-between border-t border-rule-soft pt-4 text-[10.8px] text-muted-editorial sm:mt-9 sm:pt-5 sm:text-[12px]">
          <p>© SIDRA</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm font-bold text-ink-editorial transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            <span>Back to top</span>
            <svg
              viewBox="0 0 24 24"
              width={12}
              height={12}
              fill="none"
              stroke="currentColor"
              strokeWidth={1.65}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 21V3M5 10l7-7 7 7" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;