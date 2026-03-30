import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { api } from '../api';

export interface CartItem {
  cartItemId: string; // The unique ID for this cart variation (mongo subdoc _id or local composite)
  productId: string;  // The actual product _id
  name: string;
  price: number;
  image: string;
  quantity: number;
  size?: string;
  color?: string;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: Omit<CartItem, 'cartItemId'>) => Promise<void>;
  removeFromCart: (cartItemId: string) => Promise<void>;
  updateQuantity: (cartItemId: string, quantity: number) => Promise<void>;
  clearCart: () => void;
  cartCount: number;
  totalPrice: number;
  loadCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

/** Map a backend cart-product to our local CartItem shape */
const mapBackendProduct = (p: any): CartItem | null => {
  const prod = p.productId;
  if (!prod || typeof prod !== 'object') return null;
  return {
    cartItemId: p._id || '', // This is the unique MongoDB _id for this array entry
    productId: prod._id,
    name: prod.name,
    price: prod.price,
    image: prod.images?.[0] || 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400',
    quantity: p.quantity,
    size: p.size || '',
    color: p.color || '',
  };
};

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => {
    // Attempt to load purely initial cart state from local storage.
    const saved = localStorage.getItem('localCart');
    return saved ? JSON.parse(saved) : [];
  });

  const loadCart = useCallback(async () => {
    if (!api.isLoggedIn()) {
      const saved = localStorage.getItem('localCart');
      if (saved) {
        setCart(JSON.parse(saved));
      }
      return;
    }
    try {
      const data = await api.getCart();
      if (data && data.products) {
        const items: CartItem[] = data.products
          .map(mapBackendProduct)
          .filter(Boolean) as CartItem[];
        setCart(items);
        localStorage.setItem('localCart', JSON.stringify(items));
      }
    } catch (err) {
      console.error('Failed to load cart:', err);
    }
  }, []);

  // Load cart from backend on mount and when auth changes
  useEffect(() => {
    loadCart();
    const handleStorage = () => loadCart();
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [loadCart]);

  useEffect(() => {
    if (!api.isLoggedIn()) {
      localStorage.setItem('localCart', JSON.stringify(cart));
    }
  }, [cart]);

  const addToCart = async (item: Omit<CartItem, 'cartItemId'>) => {
    const itemSize = item.size || '';
    const itemColor = item.color || '';

    // Generate a temporary local ID for optimistic updates
    const tempId = `${item.productId}-${itemSize}-${itemColor}`;

    // Optimistic local update
    setCart((prev) => {
      const existing = prev.find(
        (i) => i.productId === item.productId && (i.size || '') === itemSize && (i.color || '') === itemColor
      );
      if (existing) {
        return prev.map((i) =>
          i.cartItemId === existing.cartItemId
            ? { ...i, quantity: i.quantity + item.quantity }
            : i
        );
      }
      return [...prev, { ...item, size: itemSize, color: itemColor, cartItemId: tempId }];
    });

    // Sync with backend if logged in
    if (api.isLoggedIn()) {
      try {
        await api.addToCart(item.productId, item.quantity, itemSize, itemColor);
        await loadCart(); // re-sync to get accurate MongoDB cartItemIds
      } catch (err) {
        console.error('Failed to sync cart with backend:', err);
      }
    }
  };

  const removeFromCart = async (cartItemId: string) => {
    setCart((prev) => prev.filter((i) => i.cartItemId !== cartItemId));
    if (api.isLoggedIn()) {
      try {
        await api.removeFromCart(cartItemId);
        await loadCart();
      } catch (err) {
        console.error('Failed to remove from backend cart:', err);
      }
    }
  };

  const updateQuantity = async (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      await removeFromCart(cartItemId);
      return;
    }
    setCart((prev) => prev.map((i) => (i.cartItemId === cartItemId ? { ...i, quantity } : i)));
    if (api.isLoggedIn()) {
      try {
        await api.updateCartQuantity(cartItemId, quantity);
      } catch (err) {
        console.error('Failed to update cart quantity on backend:', err);
      }
    }
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        totalPrice,
        loadCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
