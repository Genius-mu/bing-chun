import type { Metadata } from "next";
import CheckoutForm from "@/components/CheckoutForm";

export const metadata: Metadata = { title: "Checkout" };

export default function CheckoutPage() {
  return (
    <section className="px-5 pb-28 pt-32 md:px-10 md:pt-40">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-display text-6xl leading-[0.9] md:text-8xl">Checkout</h1>
        <CheckoutForm />
      </div>
    </section>
  );
}
