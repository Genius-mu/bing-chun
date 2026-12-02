import type { Metadata } from "next";
import ProductGrid from "@/components/ProductGrid";
import { PRODUCTS } from "@/lib/products";

export const metadata: Metadata = {
  title: "Menu",
  description: "Every Bing Chun ice cream drink, from Ice Cream Black Tea to Zobo Ice Cream Float.",
};

export default function ShopPage() {
  return (
    <section className="px-5 pb-28 pt-28 md:px-10 md:pt-36">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.14em] text-amber">{PRODUCTS.length} ice cream drinks</p>
            <h1 className="mt-3 font-display text-6xl leading-[0.9] md:text-9xl">The menu</h1>
          </div>
          <p className="max-w-sm text-lg text-steep/75 md:pb-3">
            Every drink comes in regular or large, with extra scoops and toppings if you want them.
          </p>
        </div>
        <div className="mt-12 md:mt-16">
          <ProductGrid />
        </div>
      </div>
    </section>
  );
}
