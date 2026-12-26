"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "../Icons";
import emeraldPendantImg from "@/app/images/emerald-pendant.jpg";

export function SpotlightBanner() {
  return (
    <section className="bg-[#f8f4ee] py-5 sm:py-9">
      <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-10">
        <h2 className="font-serif text-[22px] leading-tight font-bold tracking-[-0.015em] text-[#201e1b] sm:text-[32px]">
          In the Spotlight
        </h2>

        <div className="mt-4 overflow-hidden rounded-[8px] bg-[#eee7db]">
          <div className="grid grid-cols-[1.04fr_0.96fr] items-stretch sm:grid-cols-[1fr_320px] md:grid-cols-[1fr_360px] lg:grid-cols-[1fr_440px]">
            {/* Left: Content */}
            <div className="flex min-w-0 flex-col justify-between px-3.5 py-4 sm:p-8 lg:px-14 lg:py-12">
              <div>
                <p className="text-[9.3px] font-bold tracking-[0.08em] text-[#806443] uppercase sm:text-[11px]">
                  Selected Piece
                </p>
                <h3 className="mt-2 font-serif text-[25px] leading-[1.12] font-normal tracking-[-0.01em] text-[#201e1b] sm:mt-3 sm:text-4xl lg:text-[50px]">
                  Emerald
                  <br />
                  Pendant
                </h3>
                <p className="mt-1.5 text-[11px] text-[#201e1b] sm:mt-3 sm:text-[14px] lg:text-[15px]">
                  SERA • 18K Gold
                </p>
                <div className="mt-2 flex items-baseline gap-2 sm:mt-3.5">
                  <span className="text-[18px] font-bold text-[#201e1b] sm:text-[22px] lg:text-[26px]">
                    $560
                  </span>
                  <span className="text-[12px] text-[#776e63] line-through sm:text-[14px] lg:text-[15px]">
                    $700
                  </span>
                </div>
              </div>

              <Link
                href="/category"
                className="mt-5 inline-flex h-[32px] w-[130px] items-center justify-between rounded-[4px] bg-[#201e1b] px-3 text-[12px] font-bold text-[#fffdf8] transition-colors hover:bg-[#342f2a] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#a56d28] sm:mt-6 sm:h-11 sm:w-[168px] sm:px-5 sm:text-[13.5px]"
              >
                <span>View details</span>
                <ArrowRightIcon width={13} height={13} />
              </Link>
            </div>

            {/* Right: Square Image (prevents cropping on desktop) */}
            <div className="relative min-h-[202px] w-full overflow-hidden rounded-[7px] sm:aspect-square sm:min-h-0">
              <Image
                src={emeraldPendantImg}
                alt="Emerald Pendant"
                fill
                sizes="(max-width: 640px) 48vw, (max-width: 1024px) 360px, 440px"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* Beautiful finds under $500 banner */}
        <Link
          href="/gifts"
          className="mt-4 block overflow-hidden rounded-[7px] bg-[#18392f] px-3.5 py-3 text-[#f7f2e8] transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#a56d28] sm:mt-5 sm:px-7 sm:py-5"
        >
          <p className="font-serif text-[18px] leading-snug font-normal tracking-[-0.01em] sm:text-2xl">
            Beautiful finds under $500
          </p>
          <span className="mt-1 inline-flex items-center gap-1.5 text-[11px] font-bold text-[#f7f2e8] sm:text-[12.5px]">
            <span>Explore gifts</span>
            <ArrowRightIcon width={12} height={12} />
          </span>
        </Link>
      </div>
    </section>
  );
}

export default SpotlightBanner;