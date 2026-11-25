# Bing Chun

3D scroll story + ice cream drink store. Next.js 15, Tailwind 4, GSAP ScrollTrigger, Lenis, Framer Motion, Zustand, Paystack.

## Run it

```bash
npm install
cp .env.example .env.local   # add your Paystack test secret key
npm run dev
```

Open http://localhost:3000.

## How the homepage works

Your five Google Flow clips are already cut into WebP frames in `public/frames/` (explode, orbit, dive, pour, assemble, 94 frames each, about 13 MB total). `components/FrameStory.tsx` draws them on a canvas as you scroll, crossfades between clips, blasts the BING CHUN wordmark apart with the cup, and fades the chapter text in and out. The order and frame counts live in `lib/story.ts`.

To re-cut a clip (or add one):

```bash
npm run frames -- path/to/clip.mp4 explode
```

Then update its frame count in `lib/story.ts`.

## Things to replace before launch

- Prices, sizes and extras: `lib/products.ts`
- Delivery areas and fees: `lib/delivery.ts`
- Copy that makes promises about the business (made that morning, delivery areas, "we'll call you"): `components/FrameStory.tsx`, `app/page.tsx`, `app/checkout/success/page.tsx`
- The four other flavours use a drawn layer cup until you generate their own photos. Run the hero image prompt for each, save to `public/products/<slug>.webp`, and add `image:` to that product.

## Payments (Paystack)

1. Put your secret key in `.env.local` as `PAYSTACK_SECRET_KEY` (use `sk_test_...` while building).
2. Checkout sends the cart to `/api/checkout`, which recalculates the total on the server and opens Paystack's payment page.
3. Paystack sends the customer back to `/checkout/success`, which verifies the payment and clears the cart.
4. In the Paystack dashboard, set the webhook URL to `https://your-domain.com/api/paystack/webhook`. It logs paid orders for now.

## Next: Supabase

Move `PRODUCTS` into a `products` table and save paid orders from the webhook into an `orders` table.

## Deploy

Push to GitHub, import on Vercel, add `PAYSTACK_SECRET_KEY` and `NEXT_PUBLIC_SITE_URL` in the project's environment variables.
