"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { formatPrice, parsePrice, getCartItemHref } from "@/lib/cart";
import { loadOrder, type MockOrder } from "@/lib/orders";

export default function OrderDetailPage() {
  const [state, setState] = useState<{
    order: MockOrder | null;
    isLoading: boolean;
  }>({ order: null, isLoading: true });

  useEffect(() => {
    const loadedOrder = loadOrder();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState({ order: loadedOrder, isLoading: false });
  }, []);

  if (state.isLoading) {
    return (
      <section className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="glass-card rounded-[32px] p-6 text-sm text-muted sm:p-8">
          Đang tải thông tin đơn hàng...
        </div>
      </section>
    );
  }

  if (!state.order) {
    return (
      <section className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="glass-card rounded-[32px] p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
            Không tìm thấy đơn
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Không có thông tin đơn hàng
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
            Chúng tôi không tìm thấy đơn hàng trong phiên hiện tại. Vui lòng
            quay lại trang chủ hoặc tiếp tục mua sắm.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Link
              href="/"
              className="inline-flex h-12 items-center justify-center rounded-full bg-surface-strong px-5 text-sm font-semibold text-white transition hover:-translate-y-px hover:bg-accent"
            >
              Về trang chủ
            </Link>
            <Link
              href="/cart"
              className="inline-flex h-12 items-center justify-center rounded-full border border-border bg-white px-5 text-sm font-semibold text-foreground transition hover:border-[rgba(11,77,187,0.2)] hover:text-surface-strong"
            >
              Xem giỏ hàng
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const order = state.order;

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-6">
          <div className="glass-card rounded-[32px] p-5 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
              Chi tiết đơn hàng
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {order.id}
            </h1>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">
                  Người nhận
                </p>
                <p className="mt-2 text-lg font-semibold text-foreground">
                  {order.receiverName}
                </p>
                <p className="mt-1 text-sm text-muted">{order.phoneNumber}</p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">
                  Trạng thái đơn
                </p>
                <div className="mt-2 inline-flex rounded-full bg-[rgba(76,175,80,0.1)] px-3 py-1 text-sm font-semibold text-green-700">
                  {order.status}
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-[22px] border border-border bg-[rgba(248,250,252,0.8)] p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">
                Địa chỉ giao hàng
              </p>
              <p className="mt-2 text-sm leading-6 text-foreground">
                {order.shippingAddress}
              </p>
            </div>
          </div>

          <div className="glass-card rounded-[32px] p-5 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
              Sản phẩm đã mua
            </p>
            <div className="mt-4 space-y-4">
              {order.items.map((item) => (
                <div
                  key={item.product.id}
                  className="rounded-[20px] border border-border bg-white p-4"
                >
                  <div className="flex items-start gap-4">
                    <Link
                      href={getCartItemHref(item.product)}
                      className="relative h-24 w-24 overflow-hidden rounded-xl border border-border bg-slate-100"
                    >
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    </Link>

                    <div className="flex-1">
                      <p className="text-base font-semibold text-foreground">
                        {item.product.name}
                      </p>
                      <p className="mt-1 text-sm text-muted">
                        {item.product.tag} · {item.product.color}
                      </p>
                      <p className="mt-2 text-sm text-muted">
                        Số lượng: {item.quantity}
                      </p>
                      <p className="mt-2 text-lg font-semibold text-foreground">
                        {formatPrice(
                          parsePrice(item.product.price) * item.quantity,
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="lg:sticky lg:top-6 lg:h-fit">
          <div className="glass-card rounded-[32px] p-5 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
              Tóm tắt đơn hàng
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-foreground">
              {order.items.length} sản phẩm
            </h2>

            <div className="mt-5 space-y-3 text-sm text-muted">
              <div className="flex items-center justify-between">
                <span>Tạm tính</span>
                <span className="font-medium text-foreground">
                  {formatPrice(order.subtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Phí vận chuyển</span>
                <span className="font-medium text-foreground">Tạm tính</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Giảm giá</span>
                <span className="font-medium text-foreground">0đ</span>
              </div>
            </div>

            <div className="mt-5 rounded-[22px] border border-border bg-[rgba(248,250,252,0.8)] p-4">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-muted">Tổng cộng</span>
                <span className="text-xl font-semibold text-foreground">
                  {formatPrice(order.subtotal)}
                </span>
              </div>
            </div>

            <Link
              href="/"
              className="mt-5 flex h-12 w-full items-center justify-center rounded-full border border-border bg-white text-sm font-semibold text-foreground transition hover:border-[rgba(11,77,187,0.2)] hover:text-surface-strong"
            >
              Tiếp tục mua sắm
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
