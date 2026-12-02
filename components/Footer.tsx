import Link from "next/link";
import { PRODUCTS } from "@/lib/products";
import { DELIVERY_ZONES } from "@/lib/delivery";

// Cream melting over the top edge of the footer. A pattern tile, so drips never stretch.
function Drip() {
  const drips = [
    [40, 30, 52],
    [142, 14, 26],
    [232, 22, 42],
    [334, 12, 20],
    [410, 34, 58],
    [522, 16, 32],
    [610, 24, 46],
    [690, 10, 22],
  ]; // x, width, depth
  const band = 6; // covers the seam with the section above
  let d = `M0 0 V${band}`;
  for (const [x, w, depth] of drips) {
    const r = w / 2;
    d += ` H${x - 10} C${x - 3} ${band} ${x} ${band + 4} ${x} ${band + 12} V${depth - r} A${r} ${r} 0 0 0 ${x + w} ${depth - r} V${band + 12} C${x + w} ${band + 4} ${x + w + 3} ${band} ${x + w + 10} ${band}`;
  }
  d += " H720 V0 Z";

  return (
    <svg aria-hidden className="absolute inset-x-0 -top-px h-16 w-full">
      <defs>
        <pattern id="footer-drip" width="720" height="64" patternUnits="userSpaceOnUse">
          <path d={d} className="fill-cream" />
        </pattern>
      </defs>
      <rect width="100%" height="64" fill="url(#footer-drip)" />
    </svg>
  );
}

const heading = "text-xs font-medium uppercase tracking-[0.16em] text-caramel";

export default function Footer() {
  return (
    <footer className="relative bg-steep px-5 pb-10 pt-24 text-foam md:px-10 md:pt-28">
      <Drip />
      <div className="mx-auto max-w-6xl">
        <p className="font-display text-[18vw] leading-[0.8] pb-[0.2em] md:text-[9rem]">Bing Chun</p>

        <div className="mt-4 grid gap-10 sm:grid-cols-2 md:grid-cols-[1.3fr_1fr_1fr_1fr] md:gap-8">
          <p className="max-w-xs text-lg leading-relaxed text-foam/75">Ice cream drinks made fresh in Lagos and delivered cold.</p>

          <div>
            <h2 className={heading}>The menu</h2>
            <ul className="mt-4 space-y-2.5 text-foam/80">
              {PRODUCTS.map((p) => (
                <li key={p.slug}>
                  <Link href={`/product/${p.slug}`} className="underline-offset-4 hover:text-foam hover:underline">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={heading}>We deliver to</h2>
            <ul className="mt-4 space-y-2.5 text-foam/80">
              {DELIVERY_ZONES.map((z) => (
                <li key={z.id}>{z.id === "pickup" ? "Or pick up from the store" : z.label}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={heading}>Paying</h2>
            <p className="mt-4 leading-relaxed text-foam/80">Card, bank transfer or USSD, through Paystack.</p>
            <Link
              href="/checkout"
              className="mt-5 inline-block rounded-full border-[1.5px] border-foam/30 px-5 py-2.5 text-sm font-medium transition-colors hover:border-foam hover:bg-foam hover:text-steep"
            >
              Go to checkout
            </Link>
          </div>
        </div>

        <p className="mt-16 border-t border-foam/10 pt-6 text-xs text-foam/50">© {new Date().getFullYear()} Bing Chun</p>
      </div>
    </footer>
  );
}
