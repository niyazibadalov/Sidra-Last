import {
  DiamondIcon,
  GlobeIcon,
  HeartIcon,
  ShieldCheckIcon,
  SparklesIcon,
  StoreIcon,
} from "../Icons";

const BENEFITS = [
  { icon: DiamondIcon, title: "Beyond Ordinary Jewellery" },
  { icon: StoreIcon, title: "Discover Independent Designers" },
  { icon: SparklesIcon, title: "Unique & Handcrafted Pieces" },
  { icon: ShieldCheckIcon, title: "Authenticity Matters" },
  { icon: HeartIcon, title: "Your Style, Your Story" },
  { icon: GlobeIcon, title: "A World of Jewellery" },
];

export function TrustBar() {
  return (
    <section aria-label="Why choose Sidra" className="bg-[#faf8f6]">
      <div className="mx-auto max-w-360 px-4 pt-[19px] pb-[23px] sm:px-6 sm:py-8 lg:px-10">
        <ul className="grid grid-cols-2 gap-x-[12px] gap-y-[14px] sm:grid-cols-3 sm:gap-x-6 sm:gap-y-5">
          {BENEFITS.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.title} className="flex min-w-0 items-center gap-[9px]">
                <div className="grid size-[43px] shrink-0 place-items-center rounded-full bg-[#f3ece0] text-[#211e18]">
                  <Icon width={24} height={24} strokeWidth={1.5} />
                </div>
                <strong className="min-w-0 text-[13px] leading-[1.22] font-bold text-[#201d19]">
                  {item.title}
                </strong>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export default TrustBar;