"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { unitPrice } from "./products";

export type CartItem = {
  id: string;
  slug: string;
  size: string;
  addOns: string[];
  qty: number;
};

type CartState = {
  items: CartItem[];
  isOpen: boolean;
  add: (item: Omit<CartItem, "id" | "qty">, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  open: () => void;
  close: () => void;
};

const makeId = (slug: string, size: string, addOns: string[]) =>
  [slug, size, [...addOns].sort().join("+")].join("|");

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      isOpen: false,
      add: (item, qty = 1) =>
        set((state) => {
          const id = makeId(item.slug, item.size, item.addOns);
          const existing = state.items.find((i) => i.id === id);
          const items = existing
            ? state.items.map((i) => (i.id === id ? { ...i, qty: i.qty + qty } : i))
            : [...state.items, { ...item, id, qty }];
          return { items, isOpen: true };
        }),
      setQty: (id, qty) =>
        set((state) => ({
          items:
            qty <= 0
              ? state.items.filter((i) => i.id !== id)
              : state.items.map((i) => (i.id === id ? { ...i, qty } : i)),
        })),
      remove: (id) => set((state) => ({ items: state.items.filter((i) => i.id !== id) })),
      clear: () => set({ items: [] }),
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
    }),
    { name: "bing-chun-cart", partialize: (s) => ({ items: s.items }) }
  )
);

export const lineTotal = (item: CartItem) => (unitPrice(item.slug, item.size, item.addOns) ?? 0) * item.qty;
export const cartSubtotal = (items: CartItem[]) => items.reduce((sum, i) => sum + lineTotal(i), 0);
export const cartCount = (items: CartItem[]) => items.reduce((sum, i) => sum + i.qty, 0);
