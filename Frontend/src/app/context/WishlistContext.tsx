import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { api } from '../api';

export interface WishlistItem {
  id: string;
  name: string;
  price: number;
  image: string;
}

interface WishlistContextType {
  wishlist: WishlistItem[];
  addToWishlist: (item: WishlistItem) => Promise<void>;
  removeFromWishlist: (id: string) => Promise<void>;
  isInWishlist: (id: string) => boolean;
  toggleWishlist: (item: WishlistItem) => Promise<void>;
  loadWishlist: () => Promise<void>;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

const mapBackendProduct = (prod: any): WishlistItem => ({
  id: prod._id,
  name: prod.name,
  price: prod.price,
  image: prod.images?.[0] || 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400',
});

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);

  const loadWishlist = useCallback(async () => {
    if (!api.isLoggedIn()) return;
    try {
      const data = await api.getWishlist();
      if (data && Array.isArray(data.products)) {
        setWishlist(data.products.map(mapBackendProduct));
      }
    } catch (err) {
      console.error('Failed to load wishlist:', err);
    }
  }, []);

  useEffect(() => {
    loadWishlist();
    const handleStorage = () => loadWishlist();
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [loadWishlist]);

  const addToWishlist = async (item: WishlistItem) => {
    if (wishlist.find((i) => i.id === item.id)) return;
    setWishlist((prev) => [...prev, item]); // optimistic
    if (api.isLoggedIn()) {
      try {
        await api.addToWishlist(item.id);
        await loadWishlist();
      } catch (err) {
        console.error('Failed to sync wishlist add:', err);
        setWishlist((prev) => prev.filter((i) => i.id !== item.id)); // rollback
      }
    }
  };

  const removeFromWishlist = async (id: string) => {
    setWishlist((prev) => prev.filter((i) => i.id !== id)); // optimistic
    if (api.isLoggedIn()) {
      try {
        await api.removeFromWishlist(id);
      } catch (err) {
        console.error('Failed to sync wishlist remove:', err);
      }
    }
  };

  const isInWishlist = (id: string) => wishlist.some((i) => i.id === id);

  const toggleWishlist = async (item: WishlistItem) => {
    if (isInWishlist(item.id)) {
      await removeFromWishlist(item.id);
    } else {
      await addToWishlist(item);
    }
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        toggleWishlist,
        loadWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};
