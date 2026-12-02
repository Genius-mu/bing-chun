import { PRODUCTS } from "@/lib/products";
import ProductCard, { FeaturedProductCard } from "./ProductCard";

// The signature cup as a wide card, then every other flavour in an even grid.
export default function ProductGrid() {
  const [featured, ...rest] = PRODUCTS;
  return (
    <div className="space-y-10 md:space-y-14">
      <FeaturedProductCard product={featured} />
      <div className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 lg:grid-cols-4">
        {rest.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </div>
  );
}
