"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "../Icons";
import heroSecImg from "@/app/images/heroSecImg.jpeg";

export function SpotlightBanner() {
  return (
    <section className="bg-enriched py-5 sm:py-9">
      <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-10">
        <h2 className="font-serif text-[22px] leading-tight tracking-[-0.015em] text-ink-editorial sm:text-[32px]">
          In the Spotlight
        </h2>

        <div className="mt-4 overflow-hidden rounded-[8px] bg-spotlight-surface">
          <div className="grid grid-cols-[1.05fr_0.95fr] items-stretch sm:grid-cols-[1fr_1.05fr]">
            <div className="flex min-w-0 flex-col justify-between p-3.5 sm:p-8 lg:p-10">
              <div>
                <p className="text-[9.3px] font-bold tracking-[0.08em] text-spotlight-label uppercase sm:text-[10.5px]">
                  Selected Piece
                </p>
                <h3 className="mt-2 font-serif text-[24px] leading-[1.12] tracking-[-0.01em] text-ink-editorial sm:mt-3 sm:text-4xl lg:text-[42px]">
                  Emerald
                  <br />
                  Pendant
                </h3>
                <p className="mt-1.5 text-[11px] text-ink-editorial sm:mt-2.5 sm:text-[13.5px]">
                  SERA • 18K Gold
                </p>
                <div className="mt-2 flex items-baseline gap-2 sm:mt-3">
                  <span className="text-[18px] font-bold text-ink-editorial sm:text-[22px]">
                    $560
                  </span>
                  <span className="text-[12px] text-muted-editorial line-through sm:text-[13.5px]">
                    $700
                  </span>
                </div>
              </div>

              <Link
                href="/category"
                className="mt-4 inline-flex h-[32px] w-fit items-center gap-2 rounded-[4px] bg-ink-editorial px-3 text-[12px] font-bold text-[#fffdf8] transition-colors hover:bg-[#342f2a] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus-ring sm:mt-6 sm:h-10 sm:px-5 sm:text-[13px]"
              >
                <span>View details</span>
                <ArrowRightIcon width={13} height={13} />
              </Link>
            </div>

            <div className="relative min-h-[202px] w-full overflow-hidden rounded-[7px] sm:min-h-[290px] lg:min-h-[340px]">
              <Image
                src={heroSecImg}
                alt="Emerald Pendant"
                fill
                sizes="(max-width: 640px) 48vw, 50vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* Beautiful finds under $500 banner */}
        <Link
          href="/gifts"
          className="mt-4 block overflow-hidden rounded-[7px] bg-forest px-4 py-3.5 text-forest-ink transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus-ring sm:mt-5 sm:px-7 sm:py-5"
        >
          <p className="font-serif text-[18px] leading-snug tracking-[-0.01em] sm:text-2xl">
            Beautiful finds under $500
          </p>
          <span className="mt-1 inline-flex items-center gap-1.5 text-[11px] font-bold text-forest-ink sm:text-[12.5px]">
            <span>Explore gifts</span>
            <ArrowRightIcon width={12} height={12} />
          </span>
        </Link>
      </div>
    </section>
  );
}

export default SpotlightBanner;