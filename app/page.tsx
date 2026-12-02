import Link from "next/link";
import FrameStory from "@/components/FrameStory";
import ProductGrid from "@/components/ProductGrid";
import { DELIVERY_ZONES } from "@/lib/delivery";
import { formatNaira } from "@/lib/format";

const STEPS = [
  { title: "Pick a cup", body: "Five ice cream drinks, each built in four layers you can see." },
  { title: "Make it yours", body: "Regular or large. Add an extra scoop or topping, or ask for less sugar." },
  { title: "Pay and wait", body: "Pay with card, bank transfer or USSD on Paystack. Your cups arrive cold." },
];

export default function Home() {
  const zones = DELIVERY_ZONES.filter((z) => z.id !== "pickup");

  return (
    <>
      <FrameStory />

      <section id="menu" className="scroll-mt-20 bg-cream px-5 pb-24 pt-20 md:px-10 md:pb-32 md:pt-28">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <h2 className="font-display text-5xl leading-[0.95] md:text-8xl">Pick your cup.</h2>
            <p className="max-w-sm text-lg text-steep/75 md:pb-2">
              Five ice cream drinks, each built in four layers. Point at a cup to pull it apart.
            </p>
          </div>
          <div className="mt-12 md:mt-16">
            <ProductGrid />
          </div>
        </div>
      </section>

      <section className="bg-cream px-5 pb-24 md:px-10 md:pb-32" aria-labelledby="how-heading">
        <div className="mx-auto max-w-6xl">
          <h2 id="how-heading" className="font-display text-4xl leading-[0.95] md:text-6xl">
            How ordering works
          </h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
            {STEPS.map((step, i) => (
              <li key={step.title} className="rounded-[28px] bg-foam p-7 ring-1 ring-steep/5 md:p-8">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-caramel font-display text-xl text-steep">
                  {i + 1}
                </span>
                <h3 className="mt-6 font-display text-2xl md:text-3xl">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-steep/75">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-cream px-5 pb-24 md:px-10 md:pb-32">
        <div className="mx-auto grid max-w-6xl gap-10 overflow-hidden rounded-[32px] bg-amber p-7 text-foam md:grid-cols-[1fr_1.2fr] md:gap-14 md:p-14">
          <div>
            <h2 className="font-display text-4xl leading-[0.95] md:text-6xl">Delivered cold across Lagos.</h2>
            <p className="mt-5 max-w-sm text-lg leading-relaxed text-foam/90">
              Or pick your order up from the store for free. You&apos;ll see the delivery fee before you pay.
            </p>
            <Link
              href="/shop"
              className="mt-8 inline-block rounded-full bg-foam px-7 py-4 font-medium text-steep transition-colors hover:bg-caramel"
            >
              Start an order
            </Link>
          </div>
          <ul className="grid content-start gap-2 sm:grid-cols-2" aria-label="Delivery areas and fees">
            {zones.map((z) => (
              <li key={z.id} className="flex items-center justify-between gap-3 rounded-2xl bg-foam/10 px-5 py-4 ring-1 ring-foam/15">
                <span className="font-medium">{z.label}</span>
                <span className="tabular-nums text-foam/90">{formatNaira(z.fee)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
