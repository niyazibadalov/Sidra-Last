"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRightIcon, ChevronLeftIcon, ChevronRightIcon } from "../Icons";

import about1 from "@/app/images/about1.png";
import craftedImg from "@/app/images/craftedImg.png";

type Brand = {
  name: string;
  renderLogo: () => React.ReactNode;
};

type IndependentJeweller = {
  name: string;
  slug: string;
  description: string;
  image: StaticImageData;
};

const INDEPENDENT_JEWELLERS: IndependentJeweller[] = [
  {
    name: "AURA",
    slug: "maison-eclat",
    description: "Fine gold and diamonds",
    image: craftedImg,
  },
  {
    name: "SERA",
    slug: "veluna",
    description: "Colourful modern pieces",
    image: about1,
  },
];

const BRANDS: Brand[] = [
  {
    name: "Cartier",
    renderLogo: () => (
      <span className="font-serif italic text-2xl tracking-wider text-ink/80 transition-colors hover:text-ink sm:text-[26px]">
        Cartier
      </span>
    ),
  },
  {
    name: "TIFFANY & CO.",
    renderLogo: () => (
      <span className="font-serif text-[15px] font-medium tracking-[0.28em] text-ink/80 transition-colors hover:text-ink sm:text-[17px]">
        TIFFANY &amp; CO.
      </span>
    ),
  },
  {
    name: "BVLGARI",
    renderLogo: () => (
      <span className="font-serif text-[17px] font-bold tracking-[0.24em] text-ink/80 transition-colors hover:text-ink sm:text-[19px]">
        BVLGARI
      </span>
    ),
  },
  {
    name: "Chopard",
    renderLogo: () => (
      <span className="font-script text-2xl font-bold tracking-wide text-ink/80 transition-colors hover:text-ink sm:text-[28px]">
        Chopard
      </span>
    ),
  },
  {
    name: "MIKIMOTO",
    renderLogo: () => (
      <span className="font-serif text-[15px] font-medium tracking-[0.26em] text-ink/80 transition-colors hover:text-ink sm:text-[17px]">
        MIKIMOTO
      </span>
    ),
  },
  {
    name: "MESSIKA",
    renderLogo: () => (
      <span className="font-sans text-[15px] font-medium tracking-[0.24em] text-ink/80 transition-colors hover:text-ink sm:text-[17px]">
        MESSIKA
      </span>
    ),
  },
  {
    name: "PANDÖRA",
    renderLogo: () => (
      <span className="font-sans text-[16px] font-semibold tracking-[0.22em] text-ink/80 transition-colors hover:text-ink sm:text-[18px]">
        PANDÖRA
      </span>
    ),
  },
  {
    name: "VAN CLEEF & ARPELS",
    renderLogo: () => (
      <span className="font-serif text-[13px] font-medium tracking-[0.25em] text-ink/80 transition-colors hover:text-ink sm:text-[15px]">
        VAN CLEEF &amp; ARPELS
      </span>
    ),
  },
  {
    name: "HARRY WINSTON",
    renderLogo: () => (
      <span className="font-serif text-[14px] font-medium tracking-[0.25em] text-ink/80 transition-colors hover:text-ink sm:text-[16px]">
        HARRY WINSTON
      </span>
    ),
  },
  {
    name: "GRAFF",
    renderLogo: () => (
      <span className="font-serif text-[17px] font-bold tracking-[0.3em] text-ink/80 transition-colors hover:text-ink sm:text-[19px]">
        GRAFF
      </span>
    ),
  },
];

export function TrustedBrands() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [brandsList, setBrandsList] = useState<Brand[]>(BRANDS);

  useEffect(() => {
    let isMounted = true;
    fetch("/api/brands")
      .then((r) => r.json())
      .then((data) => {
        if (!isMounted) return;
        const rawBrands: Array<{ name: string; logoUrl?: string; slug?: string }> = [];
        if (Array.isArray(data?.groups)) {
          data.groups.forEach((g: { brands?: Array<{ name: string; logoUrl?: string; slug?: string }> }) => {
            if (Array.isArray(g?.brands)) {
              rawBrands.push(...g.brands);
            }
          });
        }
        if (Array.isArray(data?.brands)) {
          rawBrands.push(...data.brands);
        }

        if (rawBrands.length > 0) {
          const mapped: Brand[] = rawBrands.map((b) => ({
            name: b.name,
            renderLogo: () =>
              b.logoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={b.logoUrl}
                  alt={b.name}
                  className="h-7 w-auto object-contain opacity-85 hover:opacity-100"
                />
              ) : (
                <span className="font-serif text-[16px] font-semibold tracking-[0.2em] text-ink/80 transition-colors hover:text-ink">
                  {b.name}
                </span>
              ),
          }));
          setBrandsList(mapped);
        }
      })
      .catch(() => {
        // Fallback to luxury default brands gracefully
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const scrollPrev = () => {
    const el = scrollRef.current;
    if (!el) return;
    const scrollAmount = 260;
    if (el.scrollLeft <= 10) {
      el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
    } else {
      el.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    }
  };

  const scrollNext = () => {
    const el = scrollRef.current;
    if (!el) return;
    const scrollAmount = 260;
    if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 10) {
      el.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      el.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      scrollNext();
    }, 3200);

    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <section
      aria-label="Independent Jewellers and Trusted Brands"
      className="border-t border-line/60 bg-cream-50 py-8 sm:py-10"
    >
      <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-10">
        {/* Independent Jewellers Section */}
        <div className="mb-10 sm:mb-12">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <h2 className="font-serif text-2xl text-ink sm:text-[30px]">
                Independent Jewellers
              </h2>
              <p className="mt-1 text-[12.5px] text-muted sm:text-[13.5px]">
                Discover the people behind the pieces.
              </p>
            </div>
            <Link
              href="/brands"
              className="group hidden shrink-0 items-center gap-1 text-[12.5px] font-medium text-ink-soft transition-colors hover:text-ink sm:inline-flex"
            >
              <span>View all brands</span>
              <ArrowRightIcon
                width={13}
                height={13}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-5">
            {INDEPENDENT_JEWELLERS.map((jeweller) => (
              <Link
                key={jeweller.name}
                href={`/brands/${jeweller.slug}`}
                className="group flex flex-col overflow-hidden rounded-lg border border-line/70 bg-white transition-shadow hover:shadow-sm"
              >
                <div className="relative aspect-4/3 w-full overflow-hidden bg-[#f2e8dd] sm:aspect-video">
                  <Image
                    src={jeweller.image}
                    alt={jeweller.name}
                    fill
                    sizes="(max-width: 640px) 50vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-3 sm:p-5">
                  <h3 className="font-serif text-base tracking-[0.14em] text-[#1c1815] sm:text-xl">
                    {jeweller.name}
                  </h3>
                  <p className="mt-0.5 text-[11px] text-muted sm:text-[13px]">
                    {jeweller.description}
                  </p>
                  <span className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-medium text-[#1c1815] transition-colors group-hover:text-rose-gold-dark sm:text-[12.5px]">
                    <span>Discover shop</span>
                    <ArrowRightIcon
                      width={12}
                      height={12}
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Trusted Brands Logos Carousel */}
        <div className="flex flex-col gap-4 border-t border-line/60 pt-6 lg:flex-row lg:items-center lg:gap-8">
          <div className="min-w-max shrink-0">
            <h3 className="whitespace-nowrap text-center font-serif text-lg leading-tight text-ink sm:text-[21px] lg:text-left">
              Trusted Brands,
              <br />
              Extraordinary Jewellery
            </h3>
          </div>

          <div
            className="relative flex flex-1 items-center overflow-hidden"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <button
              type="button"
              onClick={scrollPrev}
              aria-label="Previous brands"
              className="mr-2 grid size-9 shrink-0 cursor-pointer place-items-center rounded-full text-ink-soft transition-colors hover:bg-cream-200 hover:text-ink lg:hidden"
            >
              <ChevronLeftIcon width={20} height={20} />
            </button>

            <div
              ref={scrollRef}
              className="scrollbar-none flex w-full items-center gap-10 overflow-x-auto scroll-smooth py-2 sm:gap-14"
            >
              {brandsList.concat(brandsList).map((brand, idx) => (
                <div
                  key={`${brand.name}-${idx}`}
                  className="shrink-0 select-none opacity-85 transition-opacity hover:opacity-100"
                >
                  {brand.renderLogo()}
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={scrollNext}
              aria-label="Next brands"
              className="ml-2 grid size-9 shrink-0 cursor-pointer place-items-center rounded-full text-ink-soft transition-colors hover:bg-cream-200 hover:text-ink lg:ml-6"
            >
              <ChevronRightIcon width={20} height={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}