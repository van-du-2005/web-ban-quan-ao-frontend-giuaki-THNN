"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { loadOrder, type MockOrder } from "@/lib/orders";

export default function CheckoutSuccessPage() {
  const [state, setState] = useState<{
    order: MockOrder | null;
    isLoading: boolean;
  }>({ order: null, isLoading: true });

  useEffect(() => {
    const loadedOrder = loadOrder();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState({ order: loadedOrder, isLoading: false });
  }, []);

  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="glass-card rounded-[32px] p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
          Order success
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Đặt hàng thành công
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
          Cảm ơn bạn đã đặt hàng. Đơn hàng mock frontend đã được ghi nhận và sẽ
          được xử lý trong bước tiếp theo.
        </p>

        {!state.isLoading && state.order && (
          <div className="mt-4 rounded-[24px] border border-[rgba(76,175,80,0.2)] bg-[rgba(76,175,80,0.05)] p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">
              Mã đơn hàng
            </p>
            <p className="mt-2 text-lg font-semibold text-foreground">
              {state.order.id}
            </p>
          </div>
        )}

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {!state.isLoading && state.order && (
            <Link
              href={`/orders/${encodeURIComponent(state.order.id)}`}
              className="inline-flex h-12 items-center justify-center rounded-full bg-surface-strong px-5 text-sm font-semibold text-white transition hover:-translate-y-px hover:bg-accent"
            >
              Xem chi tiết đơn hàng
            </Link>
          )}
          <Link
            href="/"
            className={`inline-flex h-12 items-center justify-center rounded-full px-5 text-sm font-semibold transition ${
              state.order
                ? "border border-border bg-white text-foreground hover:border-[rgba(11,77,187,0.2)] hover:text-surface-strong"
                : "bg-surface-strong text-white hover:-translate-y-px hover:bg-accent"
            }`}
          >
            Về trang chủ
          </Link>
          <Link
            href="/cart"
            className="inline-flex h-12 items-center justify-center rounded-full border border-border bg-white px-5 text-sm font-semibold text-foreground transition hover:border-[rgba(11,77,187,0.2)] hover:text-surface-strong"
          >
            Xem lại giỏ hàng
          </Link>
        </div>
      </div>
    </section>
  );
}
