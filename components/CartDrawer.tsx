"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useCart, cartSubtotal, lineTotal } from "@/lib/cart";
import { getProduct, SIZES, ADD_ONS } from "@/lib/products";
import { formatNaira } from "@/lib/format";
import { useHydrated } from "@/lib/useHydrated";
import { getLenis } from "./SmoothScroll";
import ProductVisual from "./ProductVisual";

export const describeOptions = (size: string, addOns: string[]) =>
  [SIZES.find((s) => s.id === size)?.label, ...addOns.map((a) => ADD_ONS.find((x) => x.id === a)?.label)]
    .filter(Boolean)
    .join(", ");

export default function CartDrawer() {
  const { items, isOpen, close, setQty, remove } = useCart();
  const hydrated = useHydrated();
  const subtotal = cartSubtotal(items);

  useEffect(() => {
    if (!isOpen) return;
    getLenis()?.stop();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      getLenis()?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close]);

  return (
    <AnimatePresence>
      {hydrated && isOpen && (
        <>
          <motion.div
            key="backdrop"
            className="fixed inset-0 z-[60] bg-steep/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />
          <motion.aside
            key="drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Your cart"
            className="fixed right-0 top-0 z-[61] flex h-dvh w-full max-w-md flex-col bg-foam text-steep shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 280 }}
          >
            <div className="flex items-center justify-between px-6 pb-4 pt-6">
              <h2 className="font-display text-3xl">Your cart</h2>
              <button type="button" onClick={close} className="rounded-full px-3 py-1 text-sm underline-offset-4 hover:underline">
                Close
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-start gap-4 px-6 pt-6">
                <p className="text-lg">Your cart is empty.</p>
                <Link href="/shop" onClick={close} className="rounded-full bg-steep px-6 py-3 text-foam">
                  See the menu
                </Link>
              </div>
            ) : (
              <>
                <ul data-lenis-prevent className="flex-1 divide-y divide-steep/10 overflow-y-auto px-6">
                  {items.map((item) => {
                    const product = getProduct(item.slug);
                    if (!product) return null;
                    return (
                      <li key={item.id} className="flex gap-4 py-5">
                        <div
                          className="h-24 w-20 shrink-0 overflow-hidden rounded-2xl"
                          style={{ background: product.image ? "#e7d7bc" : `color-mix(in srgb, ${product.accent} 16%, #efe3cd)` }}
                        >
                          <ProductVisual product={product} className="relative h-full w-full" />
                        </div>
                        <div className="flex flex-1 flex-col">
                          <div className="flex justify-between gap-3">
                            <p className="font-medium leading-snug">{product.name}</p>
                            <p className="tabular-nums">{formatNaira(lineTotal(item))}</p>
                          </div>
                          <p className="text-sm text-steep/60">{describeOptions(item.size, item.addOns)}</p>
                          <div className="mt-auto flex items-center justify-between pt-2">
                            <div className="flex items-center rounded-full border border-steep/20">
                              <button type="button" aria-label="One fewer" onClick={() => setQty(item.id, item.qty - 1)} className="h-8 w-8">
                                −
                              </button>
                              <span className="w-6 text-center tabular-nums">{item.qty}</span>
                              <button type="button" aria-label="One more" onClick={() => setQty(item.id, item.qty + 1)} className="h-8 w-8">
                                +
                              </button>
                            </div>
                            <button type="button" onClick={() => remove(item.id)} className="text-sm text-steep/60 underline-offset-4 hover:underline">
                              Remove
                            </button>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
                <div className="border-t border-steep/10 px-6 pb-6 pt-5">
                  <div className="flex justify-between text-lg">
                    <span>Subtotal</span>
                    <span className="font-medium tabular-nums">{formatNaira(subtotal)}</span>
                  </div>
                  <p className="mt-1 text-sm text-steep/60">Delivery is added at checkout.</p>
                  <Link
                    href="/checkout"
                    onClick={close}
                    className="mt-5 block rounded-full bg-steep py-4 text-center font-medium text-foam transition-colors hover:bg-amber"
                  >
                    Go to checkout
                  </Link>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
