"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart, cartCount } from "@/lib/cart";
import { useHydrated } from "@/lib/useHydrated";

export default function Nav() {
  const pathname = usePathname();
  const items = useCart((s) => s.items);
  const open = useCart((s) => s.open);
  const hydrated = useHydrated();
  const count = hydrated ? cartCount(items) : 0;
  const onHome = pathname === "/";

  return (
    <header
      className={`tone-ink fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-4 md:px-10 md:py-5 ${
        onHome ? "" : "bg-milk/85 backdrop-blur-md"
      }`}
    >
      <Link href="/" className="font-display text-2xl leading-none md:text-[1.7rem]">
        Bing Chun
      </Link>
      <nav className="flex items-center gap-5 text-[0.95rem] font-medium md:gap-8">
        <Link href="/shop" className="underline-offset-4 hover:underline">
          Menu
        </Link>
        <button
          type="button"
          onClick={open}
          className="flex items-center gap-1.5 rounded-full border-[1.5px] border-current px-4 py-1.5"
          aria-label={count > 0 ? `Open cart, ${count} items` : "Open cart"}
        >
          Cart{count > 0 && <span className="tabular-nums">({count})</span>}
        </button>
      </nav>
    </header>
  );
}
