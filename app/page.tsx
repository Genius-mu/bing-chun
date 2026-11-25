import FrameStory from "@/components/FrameStory";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS } from "@/lib/products";
import { DELIVERY_ZONES } from "@/lib/delivery";

export default function Home() {
  const areas = DELIVERY_ZONES.filter((z) => z.id !== "pickup").map((z) => z.label);

  return (
    <>
      <FrameStory />

      <section id="menu" className="scroll-mt-20 bg-linear-to-b from-sand to-milk px-5 pb-28 pt-24 md:px-10 md:pt-32">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-5xl leading-[0.95] md:text-8xl">Pick your cup.</h2>
          <p className="mt-5 max-w-md text-lg text-steep/75">
            Five ice cream drinks, each built in four layers. Point at a cup to pull it apart.
          </p>
          <div className="mt-14 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((p, i) => (
              <ProductCard key={p.slug} product={p} featured={i === 0} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-milk px-5 pb-28 md:px-10">
        <div className="mx-auto grid max-w-6xl gap-8 border-t-[1.5px] border-steep/15 pt-14 md:grid-cols-2">
          <h2 className="font-display text-4xl leading-[0.95] md:text-6xl">Delivered cold across Lagos.</h2>
          <div className="text-lg leading-relaxed text-steep/80">
            <p>
              We deliver to {areas.slice(0, -1).join(", ")} and {areas.at(-1)}, or you can pick your order up from
              the store. Delivery fees show at checkout before you pay.
            </p>
            <p className="mt-4">Pay with card, bank transfer or USSD through Paystack.</p>
          </div>
        </div>
      </section>
    </>
  );
}
