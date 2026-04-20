"use client";

import { useEffect, useState } from "react";
import { useCart } from "@/features/cart/cart-context";
import type { CartProduct } from "@/lib/cart";

type AddToCartButtonProps = {
  product: CartProduct;
  label: string;
  addedLabel?: string;
  className?: string;
};

export default function AddToCartButton({
  product,
  label,
  addedLabel = "Đã thêm vào giỏ",
  className = "",
}: AddToCartButtonProps) {
  const { addToCart } = useCart();
  const [isAdded, setIsAdded] = useState(false);

  useEffect(() => {
    if (!isAdded) {
      return undefined;
    }

    const timeoutId = window.setTimeout(() => setIsAdded(false), 1200);

    return () => window.clearTimeout(timeoutId);
  }, [isAdded]);

  const handleClick = () => {
    addToCart(product);
    setIsAdded(true);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`flex h-12 w-full items-center justify-center rounded-full bg-surface-strong text-sm font-semibold text-white transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-accent hover:shadow-lg ${className}`}
    >
      {isAdded ? addedLabel : label}
    </button>
  );
}
