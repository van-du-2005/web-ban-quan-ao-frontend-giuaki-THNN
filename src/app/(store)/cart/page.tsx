"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/features/cart/cart-context";
import { formatPrice, getCartItemHref, parsePrice } from "@/lib/cart";

export default function CartPage() {
  const router = useRouter();
  const {
    items,
    itemCount,
    subtotal,
    isReady,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
    clearItems,
  } = useCart();

  const handleCheckout = () => {
    if (!items.length) {
      return;
    }

    router.push("/checkout");
  };

  return (
    <section className="mx-auto w-full max-w-360 px-4 py-5 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
            Giỏ hàng
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Sản phẩm đã thêm
          </h1>
          <p className="mt-2 text-sm leading-6 text-muted">
            Xem lại các sản phẩm trong giỏ, chỉnh số lượng hoặc chuyển sang bước
            thanh toán placeholder.
          </p>
        </div>

        {items.length ? (
          <button
            type="button"
            onClick={clearItems}
            className="inline-flex items-center justify-center rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-foreground transition hover:border-[rgba(11,77,187,0.2)] hover:text-surface-strong"
          >
            Xóa hết
          </button>
        ) : null}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-4">
          {!isReady ? (
            <div className="glass-card rounded-[28px] p-6 text-sm text-muted">
              Đang tải giỏ hàng...
            </div>
          ) : items.length ? (
            items.map((item) => (
              <article
                key={item.product.id}
                className="glass-card rounded-[28px] p-4 sm:p-5"
              >
                <div className="flex flex-col gap-4 sm:flex-row">
                  <Link
                    href={getCartItemHref(item.product)}
                    className="relative h-40 overflow-hidden rounded-[22px] border border-border bg-white sm:h-36 sm:w-36 sm:flex-none"
                  >
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      fill
                      sizes="(max-width: 640px) 100vw, 144px"
                      className="object-cover"
                    />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col gap-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <Link
                          href={getCartItemHref(item.product)}
                          className="block text-base font-semibold text-foreground transition hover:text-accent"
                        >
                          {item.product.name}
                        </Link>
                        <p className="mt-1 text-sm text-muted">
                          {item.product.tag} · {item.product.color}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(item.product.id)}
                        className="rounded-full border border-border bg-white px-3 py-2 text-xs font-medium text-muted transition hover:border-[rgba(11,77,187,0.2)] hover:text-foreground"
                      >
                        Xóa
                      </button>
                    </div>

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => decreaseQuantity(item.product.id)}
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white text-lg font-semibold text-foreground transition hover:border-[rgba(11,77,187,0.2)] hover:text-accent"
                          aria-label={`Giảm số lượng ${item.product.name}`}
                        >
                          -
                        </button>
                        <span className="min-w-11 rounded-full border border-border bg-[rgba(248,250,252,0.85)] px-4 py-2 text-center text-sm font-semibold text-foreground">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => increaseQuantity(item.product.id)}
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white text-lg font-semibold text-foreground transition hover:border-[rgba(11,77,187,0.2)] hover:text-accent"
                          aria-label={`Tăng số lượng ${item.product.name}`}
                        >
                          +
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="text-lg font-semibold text-foreground">
                          {formatPrice(
                            parsePrice(item.product.price) * item.quantity,
                          )}
                        </p>
                        <p className="text-sm text-muted line-through">
                          {item.product.oldPrice}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))
          ) : (
            <div className="glass-card rounded-[28px] p-6 sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">
                Giỏ hàng trống
              </p>
              <h2 className="mt-3 text-2xl font-semibold text-foreground">
                Chưa có sản phẩm nào trong giỏ.
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-muted">
                Quay lại trang chủ để chọn thêm sản phẩm phù hợp với phong cách
                của bạn.
              </p>
              <Link
                href="/"
                className="mt-5 inline-flex items-center justify-center rounded-full bg-surface-strong px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-px hover:bg-accent"
              >
                Tiếp tục mua sắm
              </Link>
            </div>
          )}
        </div>

        <aside className="lg:sticky lg:top-6">
          <div className="glass-card rounded-[28px] p-5 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
              Tóm tắt đơn hàng
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-foreground">
              {itemCount} sản phẩm
            </h2>

            <div className="mt-5 space-y-3 text-sm text-muted">
              <div className="flex items-center justify-between">
                <span>Tạm tính</span>
                <span className="font-medium text-foreground">
                  {formatPrice(subtotal)}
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
                  {formatPrice(subtotal)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              disabled={!items.length}
              className="mt-5 flex h-12 w-full items-center justify-center rounded-full bg-surface-strong text-sm font-semibold text-white transition-all duration-300 ease-out enabled:hover:-translate-y-px enabled:hover:bg-accent enabled:hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60 disabled:bg-slate-400"
            >
              Thanh toán
            </button>

            <Link
              href="/"
              className="mt-3 flex h-12 w-full items-center justify-center rounded-full border border-border bg-white text-sm font-semibold text-foreground transition hover:border-[rgba(11,77,187,0.2)] hover:text-surface-strong"
            >
              Tiếp tục mua sắm
            </Link>

            {!isReady ? null : (
              <p className="mt-4 text-xs leading-5 text-muted">
                Giỏ hàng được lưu tạm trên trình duyệt. Khi tải lại trang, dữ
                liệu vẫn được giữ nguyên.
              </p>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}
