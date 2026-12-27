"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BagIcon, GridIcon, HeartIcon, HomeIcon, UserIcon } from "../Icons";

const ITEMS = [
  { label: "Shop", href: "/", icon: HomeIcon },
  { label: "Explore", href: "/category", icon: GridIcon },
  { label: "Saved", href: "/wishlist", icon: HeartIcon },
  { label: "Bag", href: "/bag", icon: BagIcon },
  { label: "Account", href: "/account", icon: UserIcon },
] as const;

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-40 h-[62px] border-t border-[#e4ddd3] bg-[#fffdf9f7] px-[6px] pt-[7px] pb-[calc(7px+env(safe-area-inset-bottom))] backdrop-blur-[12px] lg:hidden"
    >
      <ul className="grid grid-cols-5 items-center gap-[3px]">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

          return (
            <li key={item.label}>
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`flex min-h-[47px] flex-col items-center justify-center gap-[4px] rounded-[9px] px-[1px] py-[4px] text-[11px] leading-[1.1] transition-colors ${
                  isActive
                    ? "bg-[#eee6da] font-bold text-[#26211d]"
                    : "font-normal text-[#797064]"
                }`}
              >
                <Icon width={22} height={22} strokeWidth={1.65} />
                <span>{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default MobileBottomNav;