import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCartStore = create()(
  persist(
    (set) => ({
      cart: [],
      addToCart: (product: any) => set((state: any) => {
        const item = state.cart.find((i: any) => i.id === product.id);
        if (item) {
          return { cart: state.cart.map((i: any) => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i) };
        }
        return { cart: [...state.cart, { ...product, quantity: 1 }] };
      }),
      updateQuantity: (id: number, qty: number) => set((state: any) => ({
        cart: state.cart.map((i: any) => i.id === id ? { ...i, quantity: Math.max(1, qty) } : i)
      })),
      removeFromCart: (id: number) => set((state: any) => ({
        cart: state.cart.filter((i: any) => i.id !== id)
      })),
      clearCart: () => set({ cart: [] }),
    }),
    { name: 'cart-storage' } 
  )
);
