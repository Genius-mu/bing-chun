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
  const others = PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <>
      <section className="px-5 pb-24 pt-24 md:px-10 md:pt-28">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.05fr_1fr] md:gap-16">
          <div className="md:sticky md:top-24 md:self-start">
            <div
              className="group relative aspect-[4/5] overflow-hidden rounded-[32px]"
              style={{ background: product.image ? "#cbb79c" : `color-mix(in srgb, ${product.accent} 16%, #efe3cd)` }}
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
            <Link href="/shop" className="text-sm text-steep/70 underline-offset-4 hover:underline">
              Back to the menu
            </Link>
            <h1 className="mt-5 font-display text-5xl leading-[0.92] md:text-7xl">{product.name}</h1>
            <p className="mt-4 text-2xl tabular-nums">{formatNaira(product.price)}</p>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-steep/80">{product.description}</p>

            <h2 className="mt-10 font-medium">In the cup, top to bottom</h2>
            <FallingTags layers={product.layers} />

            <AddToCart product={product} />
          </div>
        </div>
      </section>

      <section className="px-5 pb-28 md:px-10">
        <div className="mx-auto max-w-6xl border-t-[1.5px] border-steep/15 pt-14">
          <h2 className="font-display text-4xl md:text-5xl">Try another cup</h2>
          <div className="mt-10 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
