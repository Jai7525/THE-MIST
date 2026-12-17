"use client";

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
  useEffect,
} from "react";
import { SHOWROOM_GARMENTS, type ShowroomGarment } from "@/lib/showroom-data";

export interface CartItem {
  id: string;
  title: string;
  slug: string;
  price: number;
  size?: string;
  color?: string;
  image?: string;
  bgSheet?: string;
  bgPosition?: string;
  quantity: number;
}

export interface WishlistItem {
  id: string;
  title: string;
  slug: string;
  price: number;
  category?: string;
  image?: string;
}

const CART_STORAGE_KEY = "maison_elan_cart_v1";
const WISHLIST_STORAGE_KEY = "maison_elan_wishlist_v1";

interface CartContextValue {
  items: CartItem[];
  wishlist: WishlistItem[];
  totalItems: number;
  subtotal: number;
  isCartOpen: boolean;
  isWishlistOpen: boolean;
  isSearchOpen: boolean;
  isMobileMenuOpen: boolean;
  focusedGarment: ShowroomGarment;
  openCart: () => void;
  closeCart: () => void;
  openWishlist: () => void;
  closeWishlist: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  openMobileMenu: () => void;
  closeMobileMenu: () => void;
  addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  updateQuantity: (
    id: string,
    size: string | undefined,
    quantity: number,
    color?: string
  ) => void;
  removeItem: (id: string, size?: string, color?: string) => void;
  clearCart: () => void;
  toggleWishlist: (item: WishlistItem) => void;
  removeFromWishlist: (id: string) => void;
  isInWishlist: (id: string) => boolean;
  setFocusedGarment: (garment: ShowroomGarment) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [focusedGarment, setFocusedGarment] = useState<ShowroomGarment>(
    SHOWROOM_GARMENTS[4] ?? SHOWROOM_GARMENTS[0]
  );

  useEffect(() => {
    try {
      const savedCart = window.localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        const parsed = JSON.parse(savedCart);
        if (Array.isArray(parsed)) setItems(parsed);
      }
      const savedWishlist = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (savedWishlist) {
        const parsed = JSON.parse(savedWishlist);
        if (Array.isArray(parsed)) setWishlist(parsed);
      }
    } catch {
      // Ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {}
  }, [items, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {}
  }, [wishlist, hydrated]);

  const closeAllOverlays = useCallback(() => {
    setIsCartOpen(false);
    setIsWishlistOpen(false);
    setIsSearchOpen(false);
    setIsMobileMenuOpen(false);
  }, []);

  const openCart = useCallback(() => {
    closeAllOverlays();
    setIsCartOpen(true);
  }, [closeAllOverlays]);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const openWishlist = useCallback(() => {
    closeAllOverlays();
    setIsWishlistOpen(true);
  }, [closeAllOverlays]);
  const closeWishlist = useCallback(() => setIsWishlistOpen(false), []);

  const openSearch = useCallback(() => {
    closeAllOverlays();
    setIsSearchOpen(true);
  }, [closeAllOverlays]);
  const closeSearch = useCallback(() => setIsSearchOpen(false), []);

  const openMobileMenu = useCallback(() => {
    closeAllOverlays();
    setIsMobileMenuOpen(true);
  }, [closeAllOverlays]);
  const closeMobileMenu = useCallback(() => setIsMobileMenuOpen(false), []);

  const addItem = useCallback(
    (item: Omit<CartItem, "quantity">, quantity = 1) => {
      setItems((prev) => {
        const idx = prev.findIndex(
          (i) => i.id === item.id && i.size === item.size && i.color === item.color
        );
        if (idx > -1) {
          const updated = [...prev];
          updated[idx] = {
            ...updated[idx],
            quantity: updated[idx].quantity + quantity,
          };
          return updated;
        }
        return [...prev, { ...item, quantity }];
      });
      closeAllOverlays();
      setIsCartOpen(true);
    },
    [closeAllOverlays]
  );

  const updateQuantity = useCallback(
    (id: string, size: string | undefined, quantity: number, color?: string) => {
      const matches = (i: CartItem) =>
        i.id === id && i.size === size && (color === undefined || i.color === color);
      if (quantity <= 0) {
        setItems((prev) => prev.filter((i) => !matches(i)));
        return;
      }
      setItems((prev) =>
        prev.map((i) => (matches(i) ? { ...i, quantity } : i))
      );
    },
    []
  );

  const removeItem = useCallback((id: string, size?: string, color?: string) => {
    setItems((prev) =>
      prev.filter(
        (i) =>
          !(i.id === id && i.size === size && (color === undefined || i.color === color))
      )
    );
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const toggleWishlist = useCallback((item: WishlistItem) => {
    setWishlist((prev) => {
      const exists = prev.some((w) => w.id === item.id);
      if (exists) return prev.filter((w) => w.id !== item.id);
      return [...prev, item];
    });
  }, []);

  const removeFromWishlist = useCallback((id: string) => {
    setWishlist((prev) => prev.filter((w) => w.id !== id));
  }, []);

  const isInWishlist = useCallback(
    (id: string) => wishlist.some((w) => w.id === id),
    [wishlist]
  );

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  return (
    <CartContext.Provider
      value={{
        items,
        wishlist,
        totalItems,
        subtotal,
        isCartOpen,
        isWishlistOpen,
        isSearchOpen,
        isMobileMenuOpen,
        focusedGarment,
        openCart,
        closeCart,
        openWishlist,
        closeWishlist,
        openSearch,
        closeSearch,
        openMobileMenu,
        closeMobileMenu,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        toggleWishlist,
        removeFromWishlist,
        isInWishlist,
        setFocusedGarment,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
