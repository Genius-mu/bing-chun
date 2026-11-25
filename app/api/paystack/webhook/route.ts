import crypto from "node:crypto";

// Paystack calls this after a payment. Point it here in the Paystack dashboard:
// https://your-domain.com/api/paystack/webhook
export async function POST(req: Request) {
  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret) return new Response("Not configured", { status: 500 });

  const raw = await req.text();
  const signature = req.headers.get("x-paystack-signature") ?? "";
  const expected = crypto.createHmac("sha512", secret).update(raw).digest("hex");
  const valid =
    signature.length === expected.length &&
    crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected));
  if (!valid) return new Response("Invalid signature", { status: 401 });

  const event = JSON.parse(raw) as { event: string; data: { reference: string; amount: number; metadata?: unknown } };
  if (event.event === "charge.success") {
    // Next step: save the order to Supabase (orders table) and notify the store.
    console.log("Paid order", event.data.reference, event.data.amount / 100, event.data.metadata);
  }

  return new Response("ok");
}
