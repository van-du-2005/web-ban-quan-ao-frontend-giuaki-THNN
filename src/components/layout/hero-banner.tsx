import Image from "next/image";

const highlights = [
  { value: "1.2K+", label: "sản phẩm mới mỗi tháng" },
  { value: "24h", label: "xử lý đơn nhanh" },
  { value: "4.8/5", label: "điểm hài lòng khách hàng" },
];

export default function HeroBanner() {
  return (
    <section className="mx-auto max-w-360 px-4 pt-4 sm:px-6 lg:px-8">
      <div
        className="relative overflow-hidden rounded-[36px] text-white shadow-[0_24px_70px_rgba(15,23,42,0.18)]"
        style={{
          background:
            "linear-gradient(135deg, #07142e 0%, #0c2c66 46%, #1347aa 100%)",
        }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.18),transparent_36%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-size-[22px_22px] opacity-40" />
        <div className="relative grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="flex flex-col justify-between px-6 py-8 sm:px-8 lg:px-10 lg:py-10">
            <div className="space-y-5">
              <span className="inline-flex w-fit rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.28em] text-white/90">
                New season 2026
              </span>
              <div className="max-w-2xl space-y-4">
                <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                  Trang phục tinh gọn cho nhịp sống hiện đại.
                </h1>
                <p className="max-w-xl text-sm leading-7 text-white/78 sm:text-base">
                  Bộ sưu tập dựng theo tinh thần editorial: hero mạnh, khoảng
                  trắng vừa đủ, lưới sản phẩm rõ ràng và tối ưu cho
                  mobile-first.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-surface-strong transition hover:-translate-y-px hover:opacity-95">
                Mua ngay
              </button>
              <button className="rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/15">
                Xem bộ sưu tập
              </button>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-3xl border border-white/10 bg-white/8 px-4 py-4 backdrop-blur-sm"
                >
                  <div className="text-2xl font-semibold">{item.value}</div>
                  <div className="mt-1 text-sm text-white/72">{item.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative border-t border-white/10 p-6 sm:p-8 lg:border-l lg:border-t-0">
            <div className="relative min-h-[420px] overflow-hidden rounded-[32px] border border-white/10 bg-slate-900 sm:min-h-[460px] lg:min-h-[560px]">
              <Image
                src="/hero-banner.jpg"
                alt="Bộ sưu tập quần áo nổi bật"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover object-center"
              />

              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,12,28,0.10)_0%,rgba(5,12,28,0.18)_42%,rgba(5,12,28,0.72)_100%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.24),transparent_30%)]" />

              <div className="absolute left-5 top-5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-white/90 backdrop-blur-sm">
                New season 2026
              </div>

              <div className="absolute bottom-5 left-5 right-5 space-y-3 rounded-[26px] border border-white/15 bg-white/10 p-4 text-white backdrop-blur-md sm:left-6 sm:right-6">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-white/60">
                      Bộ sưu tập nổi bật
                    </p>
                    <p className="mt-1 text-lg font-semibold sm:text-xl">
                      Lookbook premium
                    </p>
                  </div>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-surface-strong">
                    -20%
                  </span>
                </div>

                <p className="max-w-md text-sm leading-6 text-white/78">
                  Ảnh thật theo phong cách fashion retail, phù hợp để tạo cảm
                  giác cửa hàng hiện đại giống mẫu tham chiếu.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
