import { getProductSlug, type Product } from "@/lib/products";

export const CART_STORAGE_KEY = "sdm_cart_v1";

export type CartProduct = Pick<
  Product,
  "id" | "name" | "price" | "oldPrice" | "tag" | "color" | "image"
>;

export type CartItem = {
  product: CartProduct;
  quantity: number;
};

export type CartSummary = {
  itemCount: number;
  subtotal: number;
};

const priceFormatter = new Intl.NumberFormat("vi-VN");

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isCartProduct(value: unknown): value is CartProduct {
  if (!isObject(value)) {
    return false;
  }

  return (
    typeof value.id === "string" &&
    typeof value.name === "string" &&
    typeof value.price === "string" &&
    typeof value.oldPrice === "string" &&
    typeof value.tag === "string" &&
    typeof value.color === "string" &&
    typeof value.image === "string"
  );
}

function isCartItem(value: unknown): value is CartItem {
  if (!isObject(value)) {
    return false;
  }

  return isCartProduct(value.product) && typeof value.quantity === "number";
}

function getStorage(): Storage | null {
  if (typeof window === "undefined") {
    return null;
  }

  return window.localStorage;
}

export function parsePrice(price: string): number {
  const parsedPrice = Number(price.replace(/[^\d]/g, ""));

  return Number.isNaN(parsedPrice) ? 0 : parsedPrice;
}

export function formatPrice(amount: number): string {
  return `${priceFormatter.format(amount)}đ`;
}

export function getCartSummary(items: CartItem[]): CartSummary {
  return items.reduce<CartSummary>(
    (summary, item) => {
      summary.itemCount += item.quantity;
      summary.subtotal += parsePrice(item.product.price) * item.quantity;

      return summary;
    },
    { itemCount: 0, subtotal: 0 },
  );
}

export function loadCart(): CartItem[] {
  const storage = getStorage();
  if (!storage) {
    return [];
  }

  const rawCart = storage.getItem(CART_STORAGE_KEY);
  if (!rawCart) {
    return [];
  }

  try {
    const parsedCart = JSON.parse(rawCart) as unknown;

    if (!Array.isArray(parsedCart)) {
      return [];
    }

    return parsedCart.filter(isCartItem).map((item) => ({
      product: item.product,
      quantity: Math.max(1, Math.floor(item.quantity)),
    }));
  } catch {
    return [];
  }
}

export function saveCart(items: CartItem[]): void {
  const storage = getStorage();
  if (!storage) {
    return;
  }

  storage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
}

export function addProductToCart(
  items: CartItem[],
  product: CartProduct,
): CartItem[] {
  const existingItem = items.find((item) => item.product.id === product.id);

  if (existingItem) {
    return items.map((item) =>
      item.product.id === product.id
        ? { ...item, quantity: item.quantity + 1 }
        : item,
    );
  }

  return [...items, { product, quantity: 1 }];
}

export function increaseCartItemQuantity(
  items: CartItem[],
  productId: string,
): CartItem[] {
  return items.map((item) =>
    item.product.id === productId
      ? { ...item, quantity: item.quantity + 1 }
      : item,
  );
}

export function decreaseCartItemQuantity(
  items: CartItem[],
  productId: string,
): CartItem[] {
  return items.flatMap((item) => {
    if (item.product.id !== productId) {
      return [item];
    }

    if (item.quantity <= 1) {
      return [];
    }

    return [{ ...item, quantity: item.quantity - 1 }];
  });
}

export function removeCartItem(
  items: CartItem[],
  productId: string,
): CartItem[] {
  return items.filter((item) => item.product.id !== productId);
}

export function clearCart(): CartItem[] {
  return [];
}

export function getCartItemHref(product: CartProduct): string {
  return `/products/${getProductSlug(product)}`;
}
