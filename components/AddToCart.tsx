"use client";

import { useState } from "react";
import { ADD_ONS, SIZES, unitPrice, type Product } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { formatNaira } from "@/lib/format";
import Magnetic from "./Magnetic";

export default function AddToCart({ product }: { product: Product }) {
  const add = useCart((s) => s.add);
  const [size, setSize] = useState<string>("regular");
  const [addOns, setAddOns] = useState<string[]>([]);
  const [qty, setQty] = useState(1);

  const each = unitPrice(product.slug, size, addOns) ?? product.price;
  const toggle = (id: string) =>
    setAddOns((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));

  const chip = (on: boolean) =>
    `rounded-full border-[1.5px] px-5 py-2.5 text-[0.95rem] transition-colors ${
      on ? "border-steep bg-steep text-foam" : "border-steep/25 hover:border-steep"
    }`;

  return (
    <div className="mt-10 space-y-8">
      <fieldset>
        <legend className="mb-3 font-medium">Size</legend>
        <div className="flex flex-wrap gap-2">
          {SIZES.map((s) => (
            <button key={s.id} type="button" aria-pressed={size === s.id} onClick={() => setSize(s.id)} className={chip(size === s.id)}>
              {s.label}
              {s.extra > 0 && <span className="opacity-70"> +{formatNaira(s.extra)}</span>}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 font-medium">Extras</legend>
        <div className="flex flex-wrap gap-2">
          {ADD_ONS.map((a) => {
            const on = addOns.includes(a.id);
            return (
              <button key={a.id} type="button" aria-pressed={on} onClick={() => toggle(a.id)} className={chip(on)}>
                {a.label}
                {a.price > 0 && <span className="opacity-70"> +{formatNaira(a.price)}</span>}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center rounded-full border-[1.5px] border-steep/25">
          <button type="button" aria-label="One fewer" onClick={() => setQty((q) => Math.max(1, q - 1))} className="h-12 w-12 text-lg">
            −
          </button>
          <span className="w-8 text-center tabular-nums" aria-live="polite">{qty}</span>
          <button type="button" aria-label="One more" onClick={() => setQty((q) => Math.min(20, q + 1))} className="h-12 w-12 text-lg">
            +
          </button>
        </div>
        <Magnetic>
          <button
            type="button"
            onClick={() => add({ slug: product.slug, size, addOns }, qty)}
            className="rounded-full bg-steep px-8 py-4 font-medium text-foam transition-colors hover:bg-amber"
          >
            Add to cart for <span className="tabular-nums">{formatNaira(each * qty)}</span>
          </button>
        </Magnetic>
      </div>
    </div>
  );
}
