import Link from "next/link";
import type { Product } from "@/lib/products";
import { formatNaira } from "@/lib/format";
import ProductVisual from "./ProductVisual";

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden className={className}>
      <path d="M4 10h11m-4.5-4.5L15 10l-4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/product/${product.slug}`} className="group flex flex-col">
      <div
        className="relative aspect-[4/5] overflow-hidden rounded-[24px] transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:-translate-y-1 md:rounded-[28px]"
        style={{ background: product.tint }}
      >
        <ProductVisual product={product} className="absolute inset-0 h-full w-full" />
        <span className="absolute left-3 top-3 hidden rounded-full bg-foam/90 px-3 py-1 text-sm font-medium tabular-nums sm:block md:left-4 md:top-4">
          {formatNaira(product.price)}
        </span>
        <span className="absolute bottom-3 right-3 grid h-10 w-10 place-items-center rounded-full bg-foam/90 transition-colors duration-300 group-hover:bg-steep group-hover:text-foam md:bottom-4 md:right-4 md:h-11 md:w-11">
          <Arrow className="h-5 w-5" />
        </span>
      </div>
      <h3 className="mt-4 px-1 font-display text-xl leading-tight md:text-2xl">{product.name}</h3>
      <p className="mt-1 px-1 text-sm leading-snug text-steep/70 md:text-[0.95rem]">{product.short}</p>
      <p className="mt-2 px-1 font-medium tabular-nums sm:hidden">{formatNaira(product.price)}</p>
    </Link>
  );
}

// The signature cup: one wide card with its photo, story and layers.
export function FeaturedProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/product/${product.slug}`}
      className="group grid overflow-hidden rounded-[28px] bg-foam ring-1 ring-steep/5 md:grid-cols-[1.3fr_1fr] md:rounded-[32px]"
    >
      <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[460px]" style={{ background: product.tint }}>
        <ProductVisual product={product} className="absolute inset-0 h-full w-full" />
        <span className="absolute left-4 top-4 rounded-full bg-caramel px-3.5 py-1.5 text-sm font-medium text-steep md:left-5 md:top-5">
          Signature cup
        </span>
      </div>
      <div className="flex flex-col justify-between gap-8 p-6 md:p-10">
        <div>
          <h3 className="font-display text-4xl leading-[0.95] md:text-5xl">{product.name}</h3>
          <p className="mt-4 max-w-md leading-relaxed text-steep/75">{product.description}</p>
          <ul className="mt-6 space-y-2.5" aria-label="Layers, top to bottom">
            {product.layers.map((layer) => (
              <li key={layer.name} className="flex items-center gap-3 text-[0.95rem]">
                <span className="h-4 w-4 shrink-0 rounded-full ring-1 ring-steep/15" style={{ background: layer.color }} />
                {layer.name}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-steep/10 pt-6">
          <p className="text-2xl font-medium tabular-nums">{formatNaira(product.price)}</p>
          <span className="inline-flex items-center gap-2 rounded-full bg-steep px-6 py-3.5 font-medium text-foam transition-colors duration-300 group-hover:bg-amber">
            Choose your cup
            <Arrow className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  );
}
