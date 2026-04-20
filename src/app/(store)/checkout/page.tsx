"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { useCart } from "@/features/cart/cart-context";
import { formatPrice, getCartItemHref, parsePrice } from "@/lib/cart";
import { createMockOrder, saveOrder } from "@/lib/orders";

type CheckoutForm = {
  receiverName: string;
  phoneNumber: string;
  shippingAddress: string;
};

type CheckoutErrors = Partial<Record<keyof CheckoutForm, string>>;

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, itemCount, isReady, clearItems } = useCart();
  const isSubmittingOrder = useRef(false);

  const [form, setForm] = useState<CheckoutForm>({
    receiverName: "",
    phoneNumber: "",
    shippingAddress: "",
  });
  const [errors, setErrors] = useState<CheckoutErrors>({});

  const isCartEmpty = isReady && !items.length;

  useEffect(() => {
    if (isCartEmpty && !isSubmittingOrder.current) {
      router.replace("/cart");
    }
  }, [isCartEmpty, router]);

  const validateForm = (): CheckoutErrors => {
    const nextErrors: CheckoutErrors = {};

    if (!form.receiverName.trim()) {
      nextErrors.receiverName = "Vui lòng nhập tên người nhận.";
    }

    if (!form.phoneNumber.trim()) {
      nextErrors.phoneNumber = "Vui lòng nhập số điện thoại.";
    }

    if (!form.shippingAddress.trim()) {
      nextErrors.shippingAddress = "Vui lòng nhập địa chỉ nhận hàng.";
    }

    return nextErrors;
  };

  const isFormValid = useMemo(() => {
    return (
      form.receiverName.trim().length > 0 &&
      form.phoneNumber.trim().length > 0 &&
      form.shippingAddress.trim().length > 0
    );
  }, [form.phoneNumber, form.receiverName, form.shippingAddress]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validateForm();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0 || !items.length) {
      return;
    }


    // Create and save order snapshot before clearing cart
    const mockOrder = createMockOrder(
      items,
      subtotal,
      form.receiverName,
      form.phoneNumber,
      form.shippingAddress,
    );
    saveOrder(mockOrder);

    isSubmittingOrder.current = true;
    clearItems();
    router.push("/checkout/success");
  };

  if (!isReady) {
    return (
      <section className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="glass-card rounded-[32px] p-6 text-sm text-muted sm:p-8">
          Đang tải thông tin checkout...
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_360px]">
        <form
          onSubmit={handleSubmit}
          className="glass-card rounded-[32px] p-5 sm:p-6"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
            Checkout
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Thông tin nhận hàng
          </h1>
          <p className="mt-2 text-sm leading-6 text-muted">
            Vui lòng nhập thông tin người nhận và kiểm tra lại đơn hàng trước
            khi đặt.
          </p>

          <div className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="receiverName"
                className="mb-2 block text-sm font-medium text-foreground"
              >
                Tên người nhận
              </label>
              <input
                id="receiverName"
                type="text"
                value={form.receiverName}
                onChange={(event) =>
                  setForm((currentForm) => ({
                    ...currentForm,
                    receiverName: event.target.value,
                  }))
                }
                className="h-12 w-full rounded-2xl border border-border bg-white px-4 text-sm text-foreground outline-none transition focus:border-accent"
                placeholder="Nhập họ tên người nhận"
              />
              {errors.receiverName ? (
                <p className="mt-2 text-xs text-red-600">
                  {errors.receiverName}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="phoneNumber"
                className="mb-2 block text-sm font-medium text-foreground"
              >
                Số điện thoại
              </label>
              <input
                id="phoneNumber"
                type="tel"
                value={form.phoneNumber}
                onChange={(event) =>
                  setForm((currentForm) => ({
                    ...currentForm,
                    phoneNumber: event.target.value,
                  }))
                }
                className="h-12 w-full rounded-2xl border border-border bg-white px-4 text-sm text-foreground outline-none transition focus:border-accent"
                placeholder="Nhập số điện thoại"
              />
              {errors.phoneNumber ? (
                <p className="mt-2 text-xs text-red-600">
                  {errors.phoneNumber}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="shippingAddress"
                className="mb-2 block text-sm font-medium text-foreground"
              >
                Địa chỉ nhận hàng
              </label>
              <textarea
                id="shippingAddress"
                value={form.shippingAddress}
                onChange={(event) =>
                  setForm((currentForm) => ({
                    ...currentForm,
                    shippingAddress: event.target.value,
                  }))
                }
                rows={4}
                className="w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm text-foreground outline-none transition focus:border-accent"
                placeholder="Nhập địa chỉ giao hàng"
              />
              {errors.shippingAddress ? (
                <p className="mt-2 text-xs text-red-600">
                  {errors.shippingAddress}
                </p>
              ) : null}
            </div>
          </div>

          <div className="mt-6 rounded-[24px] border border-border bg-[rgba(248,250,252,0.8)] p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">
              Phương thức thanh toán
            </p>
            <div className="mt-3 flex items-center gap-3 rounded-2xl border border-[rgba(11,77,187,0.2)] bg-white px-4 py-3">
              <input
                id="cod"
                type="radio"
                checked
                readOnly
                className="h-4 w-4 accent-accent"
              />
              <label
                htmlFor="cod"
                className="text-sm font-medium text-foreground"
              >
                Thanh toán khi nhận hàng (COD)
              </label>
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <button
              type="submit"
              disabled={!isFormValid || !items.length}
              className="flex h-12 items-center justify-center rounded-full bg-surface-strong px-5 text-sm font-semibold text-white transition-all duration-300 ease-out enabled:hover:-translate-y-px enabled:hover:bg-accent enabled:hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60 disabled:bg-slate-400"
            >
              Đặt hàng
            </button>
            <Link
              href="/cart"
              className="flex h-12 items-center justify-center rounded-full border border-border bg-white px-5 text-sm font-semibold text-foreground transition hover:border-[rgba(11,77,187,0.2)] hover:text-surface-strong"
            >
              Quay lại giỏ hàng
            </Link>
          </div>
        </form>

        <aside className="lg:sticky lg:top-6 lg:h-fit">
          <div className="glass-card rounded-[32px] p-5 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
              Sản phẩm đặt mua
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-foreground">
              {itemCount} sản phẩm
            </h2>

            <div className="mt-4 space-y-3">
              {items.map((item) => (
                <div
                  key={item.product.id}
                  className="rounded-[20px] border border-border bg-white p-3"
                >
                  <div className="flex items-start gap-3">
                    <Link
                      href={getCartItemHref(item.product)}
                      className="relative h-16 w-16 overflow-hidden rounded-xl border border-border bg-slate-100"
                    >
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </Link>

                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-2 text-sm font-semibold text-foreground">
                        {item.product.name}
                      </p>
                      <p className="mt-1 text-xs text-muted">
                        SL: {item.quantity}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-foreground">
                        {formatPrice(
                          parsePrice(item.product.price) * item.quantity,
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-[22px] border border-border bg-[rgba(248,250,252,0.8)] p-4">
              <div className="flex items-center justify-between text-sm text-muted">
                <span>Tạm tính</span>
                <span className="font-medium text-foreground">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <div className="mt-2 flex items-center justify-between text-sm text-muted">
                <span>Phí vận chuyển</span>
                <span className="font-medium text-foreground">Tạm tính</span>
              </div>
              <div className="mt-3 border-t border-border pt-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted">Tổng cộng</span>
                  <span className="text-xl font-semibold text-foreground">
                    {formatPrice(subtotal)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
