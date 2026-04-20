"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  addProductToCart,
  clearCart,
  decreaseCartItemQuantity,
  getCartSummary,
  increaseCartItemQuantity,
  loadCart,
  removeCartItem,
  saveCart,
  type CartItem,
  type CartProduct,
} from "@/lib/cart";

type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  isReady: boolean;
  addToCart: (product: CartProduct) => void;
  increaseQuantity: (productId: string) => void;
  decreaseQuantity: (productId: string) => void;
  removeItem: (productId: string) => void;
  clearItems: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: Readonly<{ children: ReactNode }>) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const storedItems = loadCart();

    queueMicrotask(() => {
      setItems(storedItems);
      setIsReady(true);
    });
  }, []);

  useEffect(() => {
    if (!isReady) {
      return;
    }

    saveCart(items);
  }, [isReady, items]);

  const addToCart = useCallback((product: CartProduct) => {
    setItems((currentItems) => addProductToCart(currentItems, product));
  }, []);

  const increaseQuantity = useCallback((productId: string) => {
    setItems((currentItems) =>
      increaseCartItemQuantity(currentItems, productId),
    );
  }, []);

  const decreaseQuantity = useCallback((productId: string) => {
    setItems((currentItems) =>
      decreaseCartItemQuantity(currentItems, productId),
    );
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems((currentItems) => removeCartItem(currentItems, productId));
  }, []);

  const clearItems = useCallback(() => {
    setItems(clearCart());
  }, []);

  const summary = useMemo(() => getCartSummary(items), [items]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      itemCount: summary.itemCount,
      subtotal: summary.subtotal,
      isReady,
      addToCart,
      increaseQuantity,
      decreaseQuantity,
      removeItem,
      clearItems,
    }),
    [
      addToCart,
      clearItems,
      decreaseQuantity,
      increaseQuantity,
      isReady,
      items,
      removeItem,
      summary.itemCount,
      summary.subtotal,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }

  return context;
}
