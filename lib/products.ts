// Product catalogue. Prices are placeholders: replace them with the brand's real prices.
// Later this moves into a Supabase "products" table; the shape stays the same.

export type Layer = { name: string; color: string };

export type Product = {
  slug: string;
  name: string;
  short: string;
  description: string;
  price: number; // naira, regular size
  // Real photo/video from Google Flow. Flavours without one get the drawn layer cup.
  image?: string;
  imageExploded?: string; // shown when a card is hovered
  video?: string;
  // Top to bottom: topping, cream, scoop, drink.
  layers: [Layer, Layer, Layer, Layer];
  accent: string;
  tint: string; // card and page background for this flavour
};

export const SIZES = [
  { id: "regular", label: "Regular", extra: 0 },
  { id: "large", label: "Large", extra: 1000 },
] as const;

export const ADD_ONS = [
  { id: "extra-scoop", label: "Extra scoop", price: 1000 },
  { id: "extra-topping", label: "Extra topping", price: 500 },
  { id: "less-sugar", label: "Less sugar", price: 0 },
] as const;

export type SizeId = (typeof SIZES)[number]["id"];
export type AddOnId = (typeof ADD_ONS)[number]["id"];

export const PRODUCTS: Product[] = [
  {
    slug: "ice-cream-black-tea",
    name: "Ice Cream Black Tea",
    short: "Vanilla ice cream and whipped cream over strong black tea.",
    description:
      "Black tea brewed strong and poured over ice, a scoop of vanilla ice cream, whipped cream, biscuit crumble and caramel on top. Sip it layered or stir it smooth.",
    price: 4500,
    image: "/products/ice-cream-black-tea.webp",
    imageExploded: "/products/ice-cream-black-tea-exploded.webp",
    video: "/videos/ice-cream-black-tea-orbit.mp4",
    layers: [
      { name: "Biscuit crumble and caramel", color: "#8A5A3B" },
      { name: "Whipped cream", color: "#FBF5EA" },
      { name: "Vanilla ice cream", color: "#F1E4C6" },
      { name: "Black tea over ice", color: "#8B4A1C" },
    ],
    accent: "#8B4A1C",
    tint: "#ecdfc7",
  },
  {
    slug: "matcha-ice-cream-latte",
    name: "Matcha Ice Cream Latte",
    short: "Iced matcha milk under vanilla ice cream and toasted rice.",
    description:
      "Ceremonial matcha whisked into cold milk, topped with vanilla ice cream, whipped cream and crunchy toasted rice. Earthy, creamy, not too sweet.",
    price: 5000,
    layers: [
      { name: "Toasted rice crunch", color: "#C9A46B" },
      { name: "Whipped cream", color: "#FBF5EA" },
      { name: "Vanilla ice cream", color: "#F1E4C6" },
      { name: "Iced matcha milk", color: "#88A94E" },
    ],
    accent: "#5E7A2E",
    tint: "#dce7bd",
  },
  {
    slug: "zobo-ice-cream-float",
    name: "Zobo Ice Cream Float",
    short: "Chilled zobo with coconut cream and a vanilla scoop.",
    description:
      "Hibiscus zobo with ginger and pineapple, served over ice with a vanilla scoop and coconut cream that slowly turns it pink.",
    price: 4000,
    layers: [
      { name: "Ginger crumble", color: "#D9A441" },
      { name: "Coconut cream", color: "#FBF5EA" },
      { name: "Vanilla ice cream", color: "#F1E4C6" },
      { name: "Zobo over ice", color: "#8E1B3A" },
    ],
    accent: "#8E1B3A",
    tint: "#f6cfd5",
  },
  {
    slug: "caramel-coffee-float",
    name: "Caramel Coffee Float",
    short: "Cold brew, coffee ice cream and caramel shards.",
    description:
      "Slow-steeped cold brew over ice with a scoop of coffee ice cream, whipped cream and broken caramel on top. For the afternoons that need it.",
    price: 5000,
    layers: [
      { name: "Caramel shards", color: "#C68642" },
      { name: "Whipped cream", color: "#FBF5EA" },
      { name: "Coffee ice cream", color: "#C9A27E" },
      { name: "Cold brew over ice", color: "#3B2214" },
    ],
    accent: "#5A3418",
    tint: "#ecd0aa",
  },
  {
    slug: "mango-yoghurt-tea",
    name: "Mango Yoghurt Tea",
    short: "Jasmine green tea, mango sorbet and thick yoghurt.",
    description:
      "Jasmine green tea over ice, a scoop of mango sorbet, thick yoghurt and fresh mango cubes. The lightest cup on the menu.",
    price: 4500,
    layers: [
      { name: "Fresh mango cubes", color: "#F2A93B" },
      { name: "Thick yoghurt", color: "#FFF8EC" },
      { name: "Mango sorbet", color: "#F6B94A" },
      { name: "Jasmine green tea", color: "#D3BC62" },
    ],
    accent: "#B9771A",
    tint: "#ffd9a6",
  },
];

export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);

// Single source of truth for pricing, used by both the cart and the server checkout.
export function unitPrice(slug: string, size: string, addOns: string[]) {
  const product = getProduct(slug);
  if (!product) return null;
  const s = SIZES.find((x) => x.id === size);
  if (!s) return null;
  let total = product.price + s.extra;
  for (const id of addOns) {
    const a = ADD_ONS.find((x) => x.id === id);
    if (!a) return null;
    total += a.price;
  }
  return total;
}
