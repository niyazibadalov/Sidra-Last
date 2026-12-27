"use client";

import Link from "next/link";
import { ArrowRightIcon } from "../Icons";

export function SpotlightBanner() {
  return (
    <section className="bg-[#faf8f6] py-5 sm:py-8">
      <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-10">
        <h2 className="mb-3 font-serif text-[25px] leading-[1.2] font-normal tracking-[-0.035em] text-[#201d19] sm:mb-4 sm:text-[30px]">
          In the Spotlight
        </h2>

        <Link
          href="/category"
          className="group relative block min-h-[158px] w-full overflow-hidden rounded-[12px] bg-[#c0c8d0] aspect-[2.45] sm:min-h-[260px] sm:aspect-auto lg:h-[320px]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://sidra-jewelry-storefront.sediporg.chatgpt.site/assets/silver-premium.jpg"
            alt="Sculpted Silver Cuff"
            className="absolute inset-y-0 right-0 h-full w-[68%] object-cover object-right transition-transform duration-500 group-hover:scale-[1.02] sm:w-[62%]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #d5dce1 0%, #d5dce1 30%, rgba(213,220,225,0.66) 43%, transparent 66%)",
            }}
          />
          <div className="relative z-10 flex h-full max-w-[57%] flex-col justify-center px-[14px] py-[13px] sm:max-w-md sm:px-10 lg:px-14">
            <p className="mb-[7px] text-[10px] leading-[1.2] font-bold tracking-[0.13em] text-[#201d19] uppercase sm:text-[11px]">
              Selected Piece
            </p>
            <h3 className="mb-[5px] max-w-[12ch] font-serif text-[19px] leading-[1.12] font-normal tracking-[-0.03em] text-[#201d19] sm:max-w-none sm:text-4xl lg:text-5xl">
              Sculpted Silver Cuff
            </h3>
            <p className="mb-[3px] text-[11.5px] leading-[1.35] text-[#201d19] sm:text-[14px]">
              925 Sterling Silver
            </p>
            <p className="mb-[7px] text-[20px] leading-[1.1] font-bold text-[#201d19] sm:mb-4 sm:text-[24px]">
              $240
            </p>
            <span className="inline-flex h-[33px] w-fit items-center gap-[7px] rounded-[7px] bg-[#171613] px-[12px] text-[12px] leading-[1.2] font-bold text-white transition-colors group-hover:bg-[#2c2a26] sm:h-10 sm:px-5 sm:text-[13px]">
              <span>View details</span>
              <ArrowRightIcon width={15} height={15} />
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}

export default SpotlightBanner;