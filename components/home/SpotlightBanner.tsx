"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "../Icons";
import heroSecImg from "@/app/images/heroSecImg.jpeg";

export function SpotlightBanner() {
  return (
    <section className="bg-cream-50 py-6 sm:py-10">
      <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-10">
        <h2 className="font-serif text-2xl text-ink sm:text-[32px]">
          In the Spotlight
        </h2>

        <div className="mt-4 overflow-hidden rounded-xl border border-line/60 bg-[#f6f1ea]">
          <div className="grid grid-cols-1 items-center sm:grid-cols-[1fr_1.1fr]">
            <div className="p-5 sm:p-8 lg:p-10">
              <p className="text-[10px] font-medium tracking-[0.2em] text-muted uppercase">
                Selected Piece
              </p>
              <h3 className="mt-2 font-serif text-2xl leading-tight text-ink sm:text-4xl">
                Emerald Pendant
              </h3>
              <p className="mt-2 text-[12px] text-ink-soft sm:text-[14px]">
                SERA · 18K Gold
              </p>
              <div className="mt-2.5 flex items-baseline gap-2">
                <span className="text-[18px] font-semibold text-ink sm:text-[20px]">
                  $560
                </span>
                <span className="text-[13px] text-muted line-through">
                  $700
                </span>
              </div>
              <Link
                href="/category"
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#1c1815] px-5 py-2.5 text-[12.5px] font-medium text-white transition-colors hover:bg-ink-soft"
              >
                <span>View details</span>
                <ArrowRightIcon width={14} height={14} />
              </Link>
            </div>

            <div className="relative h-60 w-full sm:h-72 lg:h-80">
              <Image
                src={heroSecImg}
                alt="Emerald Pendant"
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* Beautiful finds under $500 banner */}
        <Link
          href="/category"
          className="mt-5 block overflow-hidden rounded-xl bg-[#18392b] px-5 py-4 text-white transition-opacity hover:opacity-95 sm:px-8 sm:py-5"
        >
          <p className="font-serif text-xl sm:text-2xl">
            Beautiful finds under $500
          </p>
          <span className="mt-1 inline-flex items-center gap-1.5 text-[12px] font-medium text-white/90 sm:text-[13px]">
            <span>Explore gifts</span>
            <ArrowRightIcon width={13} height={13} />
          </span>
        </Link>
      </div>
    </section>
  );
}

export default SpotlightBanner;