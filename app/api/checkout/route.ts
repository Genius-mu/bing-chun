import { NextResponse } from "next/server";
import { getProduct, unitPrice } from "@/lib/products";
import { getZone } from "@/lib/delivery";

type IncomingItem = { slug?: unknown; size?: unknown; addOns?: unknown; qty?: unknown };
type IncomingCustomer = Record<string, unknown>;

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
const fail = (error: string, status = 400) => NextResponse.json({ error }, { status });

// Prices are worked out here on the server from lib/products, never trusted from the browser.
export async function POST(req: Request) {
  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret) return fail("Payments aren't set up yet. Add PAYSTACK_SECRET_KEY to .env.local.", 500);

  let body: { items?: unknown; customer?: unknown };
  try {
    body = await req.json();
  } catch {
    return fail("The order couldn't be read. Refresh the page and try again.");
  }

  const rawItems = Array.isArray(body.items) ? (body.items as IncomingItem[]) : [];
  if (rawItems.length === 0) return fail("Your cart is empty.");

  const lines: { name: string; size: string; addOns: string[]; qty: number; amount: number }[] = [];
  for (const it of rawItems) {
    const slug = str(it.slug);
    const size = str(it.size);
    const addOns = Array.isArray(it.addOns) ? it.addOns.filter((a): a is string => typeof a === "string") : [];
    const qty = Number(it.qty);
    const price = unitPrice(slug, size, addOns);
    const product = getProduct(slug);
    if (!product || price === null || !Number.isInteger(qty) || qty < 1 || qty > 20) {
      return fail("Something in your cart is no longer on the menu. Remove it and try again.");
    }
    lines.push({ name: product.name, size, addOns, qty, amount: price * qty });
  }

  const c = (body.customer ?? {}) as IncomingCustomer;
  const name = str(c.name);
  const email = str(c.email);
  const phone = str(c.phone);
  const address = str(c.address);
  const note = str(c.note);
  const zone = getZone(str(c.zone));

  if (!name || !phone) return fail("Add your name and phone number.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("Enter a valid email address for your receipt.");
  if (!zone) return fail("Choose a delivery area.");
  if (zone.id !== "pickup" && !address) return fail("Add a delivery address.");

  const subtotal = lines.reduce((s, l) => s + l.amount, 0);
  const total = subtotal + zone.fee;
  const origin = process.env.NEXT_PUBLIC_SITE_URL || new URL(req.url).origin;

  const res = await fetch("https://api.paystack.co/transaction/initialize", {
    method: "POST",
    headers: { Authorization: `Bearer ${secret}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      email,
      amount: total * 100, // kobo
      currency: "NGN",
      callback_url: `${origin}/checkout/success`,
      metadata: {
        customer: { name, phone, address, zone: zone.label, note },
        items: lines,
        subtotal,
        delivery_fee: zone.fee,
      },
    }),
  });

  const json = (await res.json().catch(() => null)) as
    | { status: boolean; message?: string; data?: { authorization_url: string; reference: string } }
    | null;
  if (!res.ok || !json?.status || !json.data) {
    return fail(json?.message ?? "Paystack couldn't start the payment. Try again in a moment.", 502);
  }

  return NextResponse.json({ url: json.data.authorization_url, reference: json.data.reference });
}
