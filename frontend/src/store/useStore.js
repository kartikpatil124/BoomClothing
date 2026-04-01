import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useStore = create(
  persist(
    (set, get) => ({
      // --- CART STATE ---
      cart: [],
      addToCart: (product, size, color) => {
        const itemIndex = get().cart.findIndex(
          (item) => item.id === product.id && item.size === size && item.color === color
        );
        if (itemIndex >= 0) {
          const newCart = [...get().cart];
          newCart[itemIndex].quantity += 1;
          set({ cart: newCart });
        } else {
          set({ cart: [...get().cart, { ...product, size, color, quantity: 1 }] });
        }
      },
      removeFromCart: (productId, size, color) => set({
        cart: get().cart.filter(item => !(item.id === productId && item.size === size && item.color === color))
      }),
      updateQuantity: (productId, size, color, increment) => {
         const newCart = [...get().cart];
         const itemIndex = newCart.findIndex(item => item.id === productId && item.size === size && item.color === color);
         if (itemIndex >= 0) {
            newCart[itemIndex].quantity += increment;
            if (newCart[itemIndex].quantity <= 0) {
               newCart.splice(itemIndex, 1);
            }
            set({ cart: newCart });
         }
      },
      clearCart: () => set({ cart: [] }),
      
      cartTotal: () => {
        return get().cart.reduce((total, item) => total + (item.price * item.quantity), 0);
      },

      // --- WISHLIST STATE ---
      wishlist: [],
      toggleWishlist: (product) => {
        const index = get().wishlist.findIndex((item) => item.id === product.id);
        if (index >= 0) {
          set({ wishlist: get().wishlist.filter(item => item.id !== product.id) });
        } else {
          set({ wishlist: [...get().wishlist, product] });
        }
      },

      // --- USER SESSION STATE ---
      user: null,
      login: (userData) => set({ user: userData }),
      logout: () => set({ user: null, cart: [], wishlist: [] }),
    }),
    {
      name: 'boomclothing-storage', // unique name
      partialize: (state) => ({ cart: state.cart, wishlist: state.wishlist, user: state.user }),
    }
  )
);

export default useStore;
