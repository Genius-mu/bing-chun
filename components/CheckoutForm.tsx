"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart, cartSubtotal, lineTotal } from "@/lib/cart";
import { getProduct } from "@/lib/products";
import { DELIVERY_ZONES, getZone } from "@/lib/delivery";
import { formatNaira } from "@/lib/format";
import { useHydrated } from "@/lib/useHydrated";
import { describeOptions } from "./CartDrawer";

const field =
  "mt-2 w-full rounded-2xl border-[1.5px] border-steep/15 bg-foam px-4 py-3.5 text-base outline-none transition-colors hover:border-steep/35 focus:border-steep";

export default function CheckoutForm() {
  const hydrated = useHydrated();
  const items = useCart((s) => s.items);
  const [zone, setZone] = useState<string>(DELIVERY_ZONES[0].id);
  const [error, setError] = useState<string | null>(null);
  const [paying, setPaying] = useState(false);

  if (!hydrated) return <div className="h-96" />;

  if (items.length === 0) {
    return (
      <div className="mt-10 max-w-lg rounded-[28px] bg-foam p-7 ring-1 ring-steep/5 md:p-9">
        <p className="font-display text-3xl">Nothing in the cup yet.</p>
        <p className="mt-3 text-lg text-steep/75">Your cart is empty, so there&apos;s nothing to pay for yet.</p>
        <Link
          href="/shop"
          className="mt-6 inline-block rounded-full bg-steep px-7 py-4 font-medium text-foam transition-colors hover:bg-amber"
        >
          See the menu
        </Link>
      </div>
    );
  }

  const subtotal = cartSubtotal(items);
  const fee = getZone(zone)?.fee ?? 0;
  const total = subtotal + fee;
  const pickup = zone === "pickup";

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setPaying(true);
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map(({ slug, size, addOns, qty }) => ({ slug, size, addOns, qty })),
          customer: { ...data, zone },
        }),
      });
      const json = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !json.url) throw new Error(json.error ?? "Payment couldn't start. Try again.");
      window.location.assign(json.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Payment couldn't start. Try again.");
      setPaying(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-12 grid gap-12 md:grid-cols-[1.2fr_1fr] md:gap-16">
      <div className="space-y-5">
        <label className="block">
          <span className="font-medium">Full name</span>
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block">
            <span className="font-medium">Phone number</span>
            <input name="phone" type="tel" required autoComplete="tel" placeholder="080..." className={field} />
          </label>
          <label className="block">
            <span className="font-medium">Email</span>
            <input name="email" type="email" required autoComplete="email" className={field} />
            <span className="mt-1.5 block text-sm text-steep/60">Your receipt goes here.</span>
          </label>
        </div>
        <label className="block">
          <span className="font-medium">Delivery area</span>
          <select name="zoneSelect" value={zone} onChange={(e) => setZone(e.target.value)} className={field}>
            {DELIVERY_ZONES.map((z) => (
              <option key={z.id} value={z.id}>
                {z.label} {z.fee > 0 ? `(${formatNaira(z.fee)})` : "(free)"}
              </option>
            ))}
          </select>
        </label>
        {!pickup && (
          <label className="block">
            <span className="font-medium">Delivery address</span>
            <textarea name="address" required rows={3} autoComplete="street-address" className={field} />
          </label>
        )}
        <label className="block">
          <span className="font-medium">Note for us</span>
          <span className="text-steep/60"> (optional)</span>
          <input name="note" placeholder="Gate code, landmark, less ice..." className={field} />
        </label>
      </div>

      <aside className="h-fit rounded-[28px] bg-foam p-6 ring-1 ring-steep/5 md:sticky md:top-24 md:p-8">
        <h2 className="font-display text-3xl">Your order</h2>
        <ul className="mt-5 divide-y divide-steep/10">
          {items.map((item) => (
            <li key={item.id} className="flex justify-between gap-4 py-3">
              <div>
                <p className="font-medium">
                  {item.qty} × {getProduct(item.slug)?.name}
                </p>
                <p className="text-sm text-steep/60">{describeOptions(item.size, item.addOns)}</p>
              </div>
              <p className="tabular-nums">{formatNaira(lineTotal(item))}</p>
            </li>
          ))}
        </ul>
        <dl className="mt-4 space-y-2 border-t border-steep/10 pt-4">
          <div className="flex justify-between">
            <dt>Subtotal</dt>
            <dd className="tabular-nums">{formatNaira(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>{pickup ? "Pickup" : "Delivery"}</dt>
            <dd className="tabular-nums">{fee > 0 ? formatNaira(fee) : "Free"}</dd>
          </div>
          <div className="flex justify-between pt-2 text-xl font-medium">
            <dt>Total</dt>
            <dd className="tabular-nums">{formatNaira(total)}</dd>
          </div>
        </dl>
        {error && (
          <p role="alert" className="mt-5 rounded-2xl bg-amber/10 px-4 py-3 text-sm text-amber">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={paying}
          className="mt-6 w-full rounded-full bg-steep py-4 font-medium text-foam transition-colors hover:bg-amber disabled:opacity-60"
        >
          {paying ? "Opening Paystack..." : `Pay ${formatNaira(total)}`}
        </button>
        <p className="mt-3 text-center text-sm text-steep/60">You&apos;ll pay on Paystack, then come back here.</p>
      </aside>
    </form>
  );
}
