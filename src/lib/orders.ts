import { type CartItem } from "@/lib/cart";

export const ORDER_STORAGE_KEY = "sdm_order_mock_v1";

export type OrderStatus = "Đang xử lý" | "Đã giao" | "Đã hủy";

export type MockOrder = {
  id: string;
  items: CartItem[];
  subtotal: number;
  receiverName: string;
  phoneNumber: string;
  shippingAddress: string;
  status: OrderStatus;
  createdAt: string;
};

function getStorage(): Storage | null {
  if (typeof window === "undefined") {
    return null;
  }

  return window.sessionStorage;
}

export function generateOrderId(): string {
  return `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
}

export function saveOrder(order: MockOrder): void {
  const storage = getStorage();
  if (!storage) {
    return;
  }

  storage.setItem(ORDER_STORAGE_KEY, JSON.stringify(order));
}

export function loadOrder(): MockOrder | null {
  const storage = getStorage();
  if (!storage) {
    return null;
  }

  const rawOrder = storage.getItem(ORDER_STORAGE_KEY);
  if (!rawOrder) {
    return null;
  }

  try {
    const order = JSON.parse(rawOrder) as unknown;

    if (
      typeof order === "object" &&
      order !== null &&
      "id" in order &&
      "items" in order &&
      "subtotal" in order &&
      "receiverName" in order &&
      "phoneNumber" in order &&
      "shippingAddress" in order &&
      "status" in order &&
      "createdAt" in order
    ) {
      return order as MockOrder;
    }

    return null;
  } catch {
    return null;
  }
}

export function createMockOrder(
  items: CartItem[],
  subtotal: number,
  receiverName: string,
  phoneNumber: string,
  shippingAddress: string,
): MockOrder {
  return {
    id: generateOrderId(),
    items,
    subtotal,
    receiverName,
    phoneNumber,
    shippingAddress,
    status: "Đang xử lý",
    createdAt: new Date().toISOString(),
  };
}
