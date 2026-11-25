import type { Metadata } from "next";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS } from "@/lib/products";

export const metadata: Metadata = {
  title: "Menu",
  description: "Every Bing Chun ice cream drink, from Ice Cream Black Tea to Zobo Ice Cream Float.",
};

export default function ShopPage() {
  return (
    <section className="px-5 pb-28 pt-32 md:px-10 md:pt-40">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-display text-6xl leading-[0.9] md:text-9xl">The menu</h1>
        <p className="mt-5 max-w-md text-lg text-steep/75">
          Every drink comes in regular or large, with extra scoops and toppings if you want them.
        </p>
        <div className="mt-14 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((p, i) => (
            <ProductCard key={p.slug} product={p} featured={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
