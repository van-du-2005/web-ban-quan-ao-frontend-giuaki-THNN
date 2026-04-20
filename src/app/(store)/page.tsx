import Image from "next/image";
import Link from "next/link";
import AddToCartButton from "@/features/cart/add-to-cart-button";
import { getProductSlug, products } from "@/lib/products";
import HeroBanner from "@/components/layout/hero-banner";

const categories = [
  "Tất cả",
  "Áo thun",
  "Áo sơ mi",
  "Quần",
  "Outerwear",
  "Set đồ",
  "Phụ kiện",
];

const filters = [
  "Mới về",
  "Bán chạy",
  "Nam",
  "Nữ",
  "Unisex",
  "Giảm giá",
  "Hàng premium",
];

export default function Home() {
  return (
    <>
      <HeroBanner />

      <section
        id="san-pham"
        className="mx-auto grid max-w-360 gap-4 px-4 sm:px-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:px-8"
      >
        <aside className="glass-card hidden rounded-[28px] p-5 lg:block">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-[0.24em] text-foreground">
              Danh mục
            </h2>
            <span className="rounded-full bg-[rgba(11,77,187,0.08)] px-2.5 py-1 text-xs font-semibold text-accent">
              07
            </span>
          </div>

          <div className="mt-4 space-y-2">
            {categories.map((category, index) => (
              <button
                key={category}
                className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm font-medium transition ${
                  index === 0
                    ? "border-[rgba(11,77,187,0.18)] bg-[rgba(11,77,187,0.08)] text-accent"
                    : "border-border bg-white text-foreground hover:border-[rgba(11,77,187,0.18)]"
                }`}
              >
                <span>{category}</span>
                <span className="text-xs text-muted">{index + 1}</span>
              </button>
            ))}
          </div>

          <div className="mt-6 rounded-3xl bg-surface-strong p-4 text-white">
            <p className="text-xs uppercase tracking-[0.24em] text-white/60">
              Bộ sưu tập
            </p>
            <p className="mt-2 text-lg font-semibold leading-tight">
              Chọn outfit theo nhịp sống đô thị, tối giản nhưng có điểm nhấn.
            </p>
            <button className="mt-4 rounded-full bg-white px-4 py-2 text-sm font-semibold text-surface-strong transition hover:opacity-90">
              Xem lookbook
            </button>
          </div>
        </aside>

        <div className="space-y-4">
          <section
            id="bo-suu-tap"
            className="glass-card rounded-[28px] p-4 sm:p-5"
          >
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
                  Bộ lọc nhanh
                </p>
                <h3 className="section-title mt-2 text-2xl font-semibold sm:text-3xl">
                  Sản phẩm mới theo danh mục
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {filters.map((filter, index) => (
                  <button
                    key={filter}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                      index === 0
                        ? "bg-surface-strong text-white"
                        : "border border-border bg-white text-muted hover:border-[rgba(11,77,187,0.2)] hover:text-foreground"
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>
          </section>

          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            {products.map((product, index) => {
              const productHref = `/products/${getProductSlug(product)}`;

              return (
                <article
                  key={product.id}
                  className="product-card glass-card overflow-hidden rounded-[28px] border border-border bg-white"
                >
                  <Link
                    href={productHref}
                    className="group block cursor-pointer transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <div className="relative aspect-4/5 overflow-hidden bg-[linear-gradient(160deg,#eef2ff_0%,#dbeafe_28%,#ffffff_68%)] p-4">
                      <div className="absolute inset-4 rounded-3xl border border-white/70 bg-white/40" />

                      <div className="absolute left-4 top-4 rounded-full bg-surface-strong px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white">
                        {product.tag}
                      </div>

                      <div className="absolute right-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-semibold text-accent shadow-sm">
                        {product.color}
                      </div>

                      <div className="absolute inset-x-0 bottom-0 flex items-end justify-center px-5 pb-4">
                        <div className="relative h-75 w-full overflow-hidden rounded-[28px] bg-white/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] sm:h-82.5 lg:h-85">
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            sizes="(max-width: 1280px) 50vw, 25vw"
                            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                            priority={index < 2}
                          />
                          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.06)_0%,transparent_40%,rgba(15,23,42,0.08)_100%)]" />
                        </div>
                      </div>

                      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-[20px] border border-white/70 bg-white/88 px-4 py-3 backdrop-blur-md">
                        <div>
                          <p className="text-xs uppercase tracking-[0.22em] text-muted">
                            Look {String(index + 1).padStart(2, "0")}
                          </p>
                          <h4 className="mt-1 text-base font-semibold text-foreground">
                            {product.name}
                          </h4>
                        </div>
                        <div className="h-10 w-10 rounded-full bg-surface-strong" />
                      </div>
                    </div>
                  </Link>

                  <div className="space-y-4 p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <Link
                          href={productHref}
                          className="text-sm text-muted cursor-pointer transition-colors duration-200 hover:text-foreground"
                        >
                          {product.name}
                        </Link>
                        <div className="mt-1 flex items-center gap-2">
                          <span className="text-lg font-semibold text-foreground">
                            {product.price}
                          </span>
                          <span className="text-sm text-muted line-through">
                            {product.oldPrice}
                          </span>
                        </div>
                      </div>
                      <span className="rounded-full bg-[rgba(11,77,187,0.08)] px-3 py-1 text-xs font-semibold text-accent">
                        -15%
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-sm text-muted">
                      <span>{product.color}</span>
                      <span>Giao trong 24h</span>
                    </div>

                    <AddToCartButton
                      product={product}
                      label="Thêm vào giỏ"
                      addedLabel="Đã thêm vào giỏ"
                    />
                  </div>
                </article>
              );
            })}
          </section>

          <section id="faq" className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="glass-card rounded-[28px] p-5 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
                Câu hỏi thường gặp
              </p>
              <h3 className="section-title mt-2 text-2xl font-semibold sm:text-3xl">
                Mua sắm dễ hiểu, rõ ràng và nhanh chóng.
              </h3>

              <div className="mt-5 space-y-3">
                {[
                  "Có hỗ trợ đổi size không?",
                  "Bao lâu thì nhận được hàng?",
                  "Có kiểm tra hàng trước khi thanh toán không?",
                ].map((question) => (
                  <details
                    key={question}
                    className="group rounded-[20px] border border-border bg-white px-4 py-3"
                  >
                    <summary className="cursor-pointer list-none text-sm font-medium text-foreground">
                      {question}
                    </summary>
                    <p className="mt-3 text-sm leading-6 text-muted">
                      Hệ thống hỗ trợ tư vấn size, giao hàng nhanh và xử lý đổi
                      trả theo chính sách của cửa hàng.
                    </p>
                  </details>
                ))}
              </div>
            </div>

            <div
              id="uu-dai"
              className="gradient-panel subtle-grid rounded-[28px] p-5 text-white sm:p-6"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/70">
                Ưu đãi hôm nay
              </p>
              <h3 className="mt-3 text-3xl font-semibold tracking-tight">
                Giảm tới 20% cho outfit đầu tiên.
              </h3>
              <p className="mt-3 max-w-md text-sm leading-6 text-white/80">
                Thiết kế theo phong cách premium retail: banner nổi bật, thông
                điệp rõ ràng, phù hợp với trải nghiệm mobile.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  "Miễn phí vận chuyển đơn từ 499k",
                  "Tư vấn phối đồ theo phong cách",
                  "Hỗ trợ trả hàng trong 7 ngày",
                  "Nhiều size, dễ chọn, dễ mua",
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-[20px] border border-white/10 bg-white/10 px-4 py-3 text-sm text-white/90 backdrop-blur-sm"
                  >
                    {item}
                  </div>
                ))}
              </div>

              <button className="mt-6 rounded-full bg-white px-6 py-3 text-sm font-semibold text-surface-strong transition hover:opacity-95">
                Nhận ưu đãi ngay
              </button>
            </div>
          </section>
        </div>
      </section>
    </>
  );
}
