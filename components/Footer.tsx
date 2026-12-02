import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-steep px-5 pb-10 pt-20 text-foam md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-[18vw] leading-[0.8] pb-[0.2em] md:text-[9rem]">Bing Chun</p>
          <p className="mt-5 max-w-sm text-foam/70">Ice cream drinks made fresh in Lagos and delivered cold.</p>
        </div>
        <nav className="flex gap-6 text-sm text-foam/80">
          <Link href="/shop" className="hover:text-foam">Menu</Link>
          <Link href="/checkout" className="hover:text-foam">Checkout</Link>
        </nav>
      </div>
      <p className="mx-auto mt-14 max-w-6xl text-xs text-foam/50">© {new Date().getFullYear()} Bing Chun</p>
    </footer>
  );
}
