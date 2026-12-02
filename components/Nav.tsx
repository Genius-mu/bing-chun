"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart, cartCount } from "@/lib/cart";
import { useHydrated } from "@/lib/useHydrated";

// On the homepage the nav floats over the story, then gets a backdrop once the menu reaches it.
function usePastStory(onHome: boolean) {
  const [past, setPast] = useState(false);
  useEffect(() => {
    if (!onHome) return;
    const check = () => {
      const menu = document.getElementById("menu");
      setPast(!!menu && menu.getBoundingClientRect().top < 72);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [onHome]);
  return onHome && past;
}

export default function Nav() {
  const pathname = usePathname();
  const items = useCart((s) => s.items);
  const open = useCart((s) => s.open);
  const hydrated = useHydrated();
  const count = hydrated ? cartCount(items) : 0;
  const onHome = pathname === "/";
  const solid = usePastStory(onHome) || !onHome;
  const onMenu = pathname === "/shop" || pathname.startsWith("/product/");

  return (
    <header
      className={`tone-ink fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-3.5 transition-[background-color,box-shadow] duration-300 md:px-10 md:py-4 ${
        solid ? "bg-cream/85 shadow-[0_1px_0_rgba(43,22,11,0.08)] backdrop-blur-md" : ""
      }`}
    >
      <Link href="/" className="font-display text-2xl leading-none md:text-[1.7rem]">
        Bing Chun
      </Link>
      <nav className="flex items-center gap-5 text-[0.95rem] font-medium md:gap-7">
        <Link
          href="/shop"
          aria-current={onMenu ? "page" : undefined}
          className={`underline-offset-[6px] hover:underline ${onMenu ? "underline decoration-caramel decoration-2" : ""}`}
        >
          Menu
        </Link>
        <button
          type="button"
          onClick={open}
          className="tone-fill flex items-center gap-2 rounded-full py-2 pl-4 pr-2 transition-transform hover:scale-[1.03]"
          aria-label={count > 0 ? `Open cart, ${count} items` : "Open cart"}
        >
          Cart
          <span
            className={`grid h-6 min-w-6 place-items-center rounded-full px-1.5 text-xs tabular-nums ${
              count > 0 ? "bg-caramel text-steep" : "bg-current/15"
            }`}
          >
            {count}
          </span>
        </button>
      </nav>
    </header>
  );
}
