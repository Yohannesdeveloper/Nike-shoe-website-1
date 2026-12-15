"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { Product } from "@/data/catalog";

const STORAGE_KEY = "air_velocity_products";

export interface CartItem {
  id: string;
  name: string;
  shoeNo?: string;
  price: number;
  size: string;
  imageUrl?: string;
  accent: string;
  quantity: number;
}

interface CartContextValue {
  // Store Products (managed via /admin)
  products: Product[];
  addProduct: (product: Omit<Product, "id" | "createdAt">) => Product;
  deleteProduct: (id: string) => void;
  clearProducts: () => void;

  // Cart
  items: CartItem[];
  isOpen: boolean;
  totalItems: number;
  subtotal: number;
  openCart: () => void;
  closeCart: () => void;
  addItem: (item: Omit<CartItem, "quantity">) => void;
  updateQuantity: (id: string, size: string, delta: number) => void;
  removeItem: (id: string, size: string) => void;
  clearCart: () => void;

  // Wishlist
  wishlistIds: string[];
  wishlistCount: number;
  isWishlistOpen: boolean;
  openWishlist: () => void;
  closeWishlist: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;

  // Recently Viewed
  recentlyViewedIds: string[];
  trackViewed: (productId: string) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [hydrated, setHydrated] = useState(false);

  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setProducts(parsed);
        }
      }
    } catch {
      // Ignore invalid localStorage payload
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    } catch {
      // Ignore storage quota errors
    }
  }, [products, hydrated]);

  const addProduct = (incoming: Omit<Product, "id" | "createdAt">): Product => {
    const created: Product = {
      ...incoming,
      id: `prod-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: new Date().toISOString()
    };
    setProducts((prev) => [created, ...prev]);
    return created;
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    setWishlistIds((prev) => prev.filter((wid) => wid !== id));
    setRecentlyViewedIds((prev) => prev.filter((rid) => rid !== id));
  };

  const clearProducts = () => {
    setProducts([]);
    setWishlistIds([]);
    setRecentlyViewedIds([]);
  };

  const addItem = (incoming: Omit<CartItem, "quantity">) => {
    setItems((prev) => {
      const existing = prev.find(
        (item) => item.id === incoming.id && item.size === incoming.size
      );
      if (existing) {
        return prev.map((item) =>
          item.id === incoming.id && item.size === incoming.size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...incoming, quantity: 1 }];
    });
    setIsWishlistOpen(false);
    setIsOpen(true);
  };

  const updateQuantity = (id: string, size: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.id === id && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id: string, size: string) => {
    setItems((prev) =>
      prev.filter((item) => !(item.id === id && item.size === size))
    );
  };

  const clearCart = () => setItems([]);

  const toggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [productId, ...prev]
    );
  };

  const trackViewed = (productId: string) => {
    setRecentlyViewedIds((prev) =>
      [productId, ...prev.filter((id) => id !== productId)].slice(0, 6)
    );
  };

  const value = useMemo<CartContextValue>(() => {
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    return {
      products,
      addProduct,
      deleteProduct,
      clearProducts,
      items,
      isOpen,
      totalItems,
      subtotal,
      openCart: () => {
        setIsWishlistOpen(false);
        setIsOpen(true);
      },
      closeCart: () => setIsOpen(false),
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      wishlistIds,
      wishlistCount: wishlistIds.length,
      isWishlistOpen,
      openWishlist: () => {
        setIsOpen(false);
        setIsWishlistOpen(true);
      },
      closeWishlist: () => setIsWishlistOpen(false),
      toggleWishlist,
      isWishlisted: (id: string) => wishlistIds.includes(id),
      recentlyViewedIds,
      trackViewed
    };
  }, [products, items, isOpen, wishlistIds, isWishlistOpen, recentlyViewedIds]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
