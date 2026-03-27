import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export interface WishlistItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  image: string;
  author?: string;
  addedAt: number;
}

interface WishlistStore {
  items: WishlistItem[];
  isOpen: boolean;
  
  // Actions
  addItem: (item: Omit<WishlistItem, 'id' | 'addedAt'>) => void;
  removeItem: (productId: string) => void;
  toggleItem: (item: Omit<WishlistItem, 'id' | 'addedAt'>) => void;
  clearWishlist: () => void;
  toggleWishlist: () => void;
  openWishlist: () => void;
  closeWishlist: () => void;
  
  // Computed
  hasItem: (productId: string) => boolean;
  getItemCount: () => number;
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (item) => {
        const items = get().items;
        if (!items.find((i) => i.productId === item.productId)) {
          set({
            items: [
              ...items,
              { ...item, id: crypto.randomUUID(), addedAt: Date.now() },
            ],
          });
        }
      },

      removeItem: (productId) => {
        set({
          items: get().items.filter((i) => i.productId !== productId),
        });
      },

      toggleItem: (item) => {
        const hasItem = get().hasItem(item.productId);
        if (hasItem) {
          get().removeItem(item.productId);
        } else {
          get().addItem(item);
        }
      },

      clearWishlist: () => set({ items: [] }),
      toggleWishlist: () => set({ isOpen: !get().isOpen }),
      openWishlist: () => set({ isOpen: true }),
      closeWishlist: () => set({ isOpen: false }),

      hasItem: (productId) =>
        get().items.some((i) => i.productId === productId),

      getItemCount: () => get().items.length,
    }),
    {
      name: 'chapter-quill-wishlist',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
    }
  )
);
