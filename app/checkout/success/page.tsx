import type { Metadata } from "next";
import Link from "next/link";
import ClearCart from "@/components/ClearCart";
import { formatNaira } from "@/lib/format";

export const metadata: Metadata = { title: "Order" };
export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ reference?: string; trxref?: string }> };

async function verify(reference: string) {
  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret) return { status: "unknown" as const };
  try {
    const res = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, {
      headers: { Authorization: `Bearer ${secret}` },
      cache: "no-store",
    });
    const json = (await res.json()) as { status: boolean; data?: { status: string; amount: number } };
    if (json.status && json.data?.status === "success") return { status: "paid" as const, amount: json.data.amount / 100 };
    return { status: "failed" as const };
  } catch {
    return { status: "unknown" as const };
  }
}

export default async function SuccessPage({ searchParams }: Props) {
  const sp = await searchParams;
  const reference = sp.reference ?? sp.trxref;
  const result = reference ? await verify(reference) : { status: "unknown" as const };

  return (
    <section className="grid min-h-[80vh] place-items-center px-5 pb-24 pt-32 md:px-10">
      <div className="max-w-xl text-center">
        {result.status === "paid" ? (
          <>
            <ClearCart />
            <h1 className="font-display text-6xl leading-[0.9] md:text-8xl">Order placed.</h1>
            <p className="mt-6 text-lg leading-relaxed text-steep/80">
              We&apos;ve received {formatNaira(result.amount)}. Your order reference is{" "}
              <span className="font-medium">{reference}</span>. We&apos;ll call the number you gave when your cups leave the store.
            </p>
            <Link href="/shop" className="mt-8 inline-block rounded-full bg-steep px-7 py-4 text-foam">
              Back to the menu
            </Link>
          </>
        ) : result.status === "failed" ? (
          <>
            <h1 className="font-display text-5xl leading-[0.9] md:text-7xl">Payment didn&apos;t go through.</h1>
            <p className="mt-6 text-lg text-steep/80">Your cart is still saved. Go back to checkout to try again.</p>
            <Link href="/checkout" className="mt-8 inline-block rounded-full bg-steep px-7 py-4 text-foam">
              Back to checkout
            </Link>
          </>
        ) : (
          <>
            <h1 className="font-display text-5xl leading-[0.9] md:text-7xl">We couldn&apos;t confirm this payment yet.</h1>
            <p className="mt-6 text-lg text-steep/80">
              If you were charged, keep your Paystack receipt and contact the store. Otherwise, go back to checkout and try again.
            </p>
            <Link href="/checkout" className="mt-8 inline-block rounded-full bg-steep px-7 py-4 text-foam">
              Back to checkout
            </Link>
          </>
        )}
      </div>
    </section>
  );
}
