import type { Metadata, Viewport } from "next";
import { Bagel_Fat_One, Instrument_Sans } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import Nav from "@/components/Nav";
import CartDrawer from "@/components/CartDrawer";
import Footer from "@/components/Footer";

const bagel = Bagel_Fat_One({ weight: "400", subsets: ["latin"], variable: "--font-bagel" });
const instrument = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument" });

export const metadata: Metadata = {
  title: { default: "Bing Chun | Ice cream in your tea", template: "%s | Bing Chun" },
  description:
    "Ice Cream Black Tea and other layered ice cream drinks, made fresh in Lagos and delivered cold.",
  openGraph: {
    title: "Bing Chun",
    description: "Ice cream, dropped into black tea.",
    images: ["/products/ice-cream-black-tea.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: "#f5ecdc",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bagel.variable} ${instrument.variable}`}>
      <body>
        <SmoothScroll />
        <Cursor />
        <Nav />
        <main>{children}</main>
        <Footer />
        <CartDrawer />
      </body>
    </html>
  );
}
