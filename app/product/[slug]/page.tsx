import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PRODUCTS, getProduct } from "@/lib/products";
import { formatNaira } from "@/lib/format";
import ProductVisual from "@/components/ProductVisual";
import ProductCard from "@/components/ProductCard";
import AddToCart from "@/components/AddToCart";
import FallingTags from "@/components/FallingTags";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.short,
    openGraph: product.image ? { images: [product.image] } : undefined,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const others = PRODUCTS.filter((p) => p.slug !== product.slug);

  return (
    <>
      <section
        className="px-5 pb-24 pt-24 md:px-10 md:pt-28"
        style={{
          background: `linear-gradient(180deg, color-mix(in srgb, ${product.tint} 65%, var(--color-cream)) 0%, var(--color-cream) 720px)`,
        }}
      >
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.05fr_1fr] md:gap-16">
          <div className="md:sticky md:top-24 md:self-start">
            <div
              className="group relative aspect-[4/5] overflow-hidden rounded-[32px] ring-1 ring-steep/5"
              style={{ background: product.tint }}
            >
              {product.video ? (
                <video
                  src={product.video}
                  poster={product.image}
                  autoPlay
                  muted
                  loop
                  playsInline
                  aria-label={`${product.name} with its layers floating apart`}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : (
                <ProductVisual product={product} className="absolute inset-0 h-full w-full" />
              )}
            </div>
          </div>

          <div className="md:pt-10">
            <Link href="/shop" className="group inline-flex items-center gap-2 text-sm font-medium text-steep/70 hover:text-steep">
              <svg viewBox="0 0 20 20" fill="none" aria-hidden className="h-4 w-4 transition-transform group-hover:-translate-x-0.5">
                <path d="M16 10H5m4.5-4.5L5 10l4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Back to the menu
            </Link>
            <h1 className="mt-5 font-display text-5xl leading-[0.92] md:text-7xl">{product.name}</h1>
            <p className="mt-4 text-2xl tabular-nums">{formatNaira(product.price)}</p>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-steep/80">{product.description}</p>

            <h2 className="mt-10 font-medium">In the cup, top to bottom</h2>
            <FallingTags layers={product.layers} />

            <AddToCart product={product} />

            <ul className="mt-10 grid gap-4 border-t border-steep/10 pt-6 text-[0.95rem] leading-snug text-steep/75 sm:grid-cols-2">
              <li className="flex gap-3">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-caramel" />
                Delivered cold across Lagos, or pick up from the store. Fees show at checkout.
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-caramel" />
                Pay with card, bank transfer or USSD through Paystack.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="px-5 pb-28 md:px-10">
        <div className="mx-auto max-w-6xl border-t-[1.5px] border-steep/15 pt-14">
          <h2 className="font-display text-4xl md:text-5xl">Try another cup</h2>
          <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 lg:grid-cols-4">
            {others.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
