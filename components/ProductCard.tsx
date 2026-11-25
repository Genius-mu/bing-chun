import Link from "next/link";
import type { Product } from "@/lib/products";
import { formatNaira } from "@/lib/format";
import ProductVisual from "./ProductVisual";

export default function ProductCard({ product, featured = false }: { product: Product; featured?: boolean }) {
  return (
    <Link
      href={`/product/${product.slug}`}
      className={`group flex flex-col ${featured ? "sm:col-span-2 lg:row-span-2" : ""}`}
    >
      <div
        className={`relative overflow-hidden rounded-[28px] ${featured ? "aspect-[4/3] lg:aspect-auto lg:flex-1" : "aspect-[4/5]"}`}
        style={{ background: product.image ? "#e7d7bc" : `color-mix(in srgb, ${product.accent} 16%, #efe3cd)` }}
      >
        <ProductVisual product={product} className="absolute inset-0 h-full w-full" />
      </div>
      <div className="mt-4 flex items-start justify-between gap-4 px-1">
        <div>
          <h3 className={`font-display leading-tight ${featured ? "text-3xl md:text-4xl" : "text-2xl"}`}>{product.name}</h3>
          <p className="mt-1 max-w-sm text-[0.95rem] text-steep/70">{product.short}</p>
        </div>
        <p className="shrink-0 pt-1 font-medium tabular-nums">{formatNaira(product.price)}</p>
      </div>
    </Link>
  );
}
