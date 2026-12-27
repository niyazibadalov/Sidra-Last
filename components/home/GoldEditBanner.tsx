import Link from "next/link";
import { ArrowRightIcon } from "../Icons";

export function GoldEditBanner() {
  return (
    <section className="bg-[#faf8f6] pt-3 pb-2 sm:pt-5">
      <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-10">
        <Link
          href="/category"
          className="group relative block min-h-[146px] w-full overflow-hidden rounded-[12px] bg-[#b9b29c] aspect-[2.45] sm:min-h-[260px] sm:aspect-auto lg:h-[320px]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://sidra-jewelry-storefront.sediporg.chatgpt.site/assets/gold-premium.jpg"
            alt="Gold, Your Way"
            className="absolute inset-y-0 right-0 h-full w-[68%] object-cover object-right transition-transform duration-500 group-hover:scale-[1.02] sm:w-[62%]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #cfcbba 0%, #cfcbba 30%, rgba(207,203,186,0.67) 43%, transparent 65%)",
            }}
          />
          <div className="relative z-10 flex h-full max-w-[60%] flex-col justify-center px-[14px] py-[16px] sm:max-w-md sm:px-10 lg:px-14">
            <p className="mb-[7px] text-[10px] leading-[1.2] font-bold tracking-[0.13em] text-[#201d19] uppercase sm:text-[11px]">
              Curated Collection
            </p>
            <h2 className="mb-[5px] font-serif text-[23px] leading-[1.08] font-normal tracking-[-0.03em] text-[#201d19] sm:text-4xl lg:text-5xl">
              Gold, Your Way
            </h2>
            <p className="mb-[9px] text-[11.5px] leading-[1.35] text-[#201d19] sm:mb-4 sm:text-[14.5px]">
              Discover yellow, white and rose gold.
            </p>
            <span className="inline-flex h-[33px] w-fit items-center gap-[7px] rounded-[7px] bg-[#171613] px-[12px] text-[12px] leading-[1.2] font-bold text-white transition-colors group-hover:bg-[#2c2a26] sm:h-10 sm:px-5 sm:text-[13px]">
              <span>Shop gold</span>
              <ArrowRightIcon width={15} height={15} />
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}

export default GoldEditBanner;