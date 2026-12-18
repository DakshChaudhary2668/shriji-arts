"use client";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { Address, CartLine, DemoOrder } from "@/types/commerce";
import { resolveLines } from "@/lib/commerce";
type CommerceState = {
  cart: CartLine[];
  wishlist: string[];
  orders: DemoOrder[];
  addresses: Address[];
  profile: { name: string; email: string };
  hydrated: boolean;
  add: (productId: string, variantId?: string, quantity?: number) => void;
  update: (productId: string, variantId: string, quantity: number) => void;
  remove: (productId: string, variantId: string) => void;
  toggleWish: (id: string) => void;
  clearCart: () => void;
  saveOrder: (order: DemoOrder) => void;
  saveAddress: (address: Address) => void;
  removeAddress: (id: string) => void;
  saveProfile: (profile: { name: string; email: string }) => void;
  logout: () => void;
};
export const useCommerce = create<CommerceState>()(
  persist(
    (set) => ({
      cart: [],
      wishlist: [],
      orders: [],
      addresses: [],
      profile: { name: "", email: "" },
      hydrated: false,
      add: (productId, variantId = "standard", quantity = 1) =>
        set((state) => {
          if (!resolveLines([{ productId, variantId, quantity }]).length)
            return state;
          const existing = state.cart.find(
            (i) => i.productId === productId && i.variantId === variantId,
          );
          return {
            cart: existing
              ? state.cart.map((i) =>
                  i === existing
                    ? { ...i, quantity: Math.min(99, i.quantity + quantity) }
                    : i,
                )
              : [...state.cart, { productId, variantId, quantity }],
          };
        }),
      update: (productId, variantId, quantity) =>
        set((state) => ({
          cart: state.cart.map((i) =>
            i.productId === productId && i.variantId === variantId
              ? {
                  ...i,
                  quantity: Math.max(1, Math.min(99, Math.round(quantity))),
                }
              : i,
          ),
        })),
      remove: (productId, variantId) =>
        set((state) => ({
          cart: state.cart.filter(
            (i) => i.productId !== productId || i.variantId !== variantId,
          ),
        })),
      toggleWish: (id) =>
        set((state) => ({
          wishlist: state.wishlist.includes(id)
            ? state.wishlist.filter((i) => i !== id)
            : [...state.wishlist, id],
        })),
      clearCart: () => set({ cart: [] }),
      saveOrder: (order) =>
        set((state) => ({
          orders: [order, ...state.orders].slice(0, 20),
          cart: [],
        })),
      saveAddress: (address) =>
        set((state) => ({
          addresses: [
            ...state.addresses.filter((a) => a.id !== address.id),
            address,
          ],
        })),
      removeAddress: (id) =>
        set((state) => ({
          addresses: state.addresses.filter((a) => a.id !== id),
        })),
      saveProfile: (profile) => set({ profile }),
      logout: () =>
        set({ profile: { name: "", email: "" }, addresses: [], orders: [] }),
    }),
    {
      name: "shriji-commerce-v1",
      storage: createJSONStorage(() => window.localStorage),
      partialize: (state) => ({
        cart: state.cart,
        wishlist: state.wishlist,
        orders: state.orders,
        addresses: state.addresses,
        profile: state.profile,
      }),
      onRehydrateStorage: () => () => {
        queueMicrotask(() => useCommerce.setState({ hydrated: true }));
      },
    },
  ),
);
