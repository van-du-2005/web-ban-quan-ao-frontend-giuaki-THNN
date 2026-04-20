import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AddToCartButton from "@/features/cart/add-to-cart-button";
import { getProductBySlug } from "@/lib/products";

type ProductDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors duration-200 hover:text-foreground"
      >
        <span aria-hidden="true">←</span>
        Quay lại danh sách sản phẩm
      </Link>

      <article className="mt-4 overflow-hidden rounded-[26px] border border-border bg-white shadow-[0_16px_40px_rgba(15,23,42,0.06)]">
        <div className="grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div className="relative bg-[linear-gradient(165deg,#f8fbff_0%,#eef4ff_34%,#ffffff_100%)] p-3 sm:p-4 lg:p-5">
            <div className="absolute left-6 top-6 z-10 rounded-full bg-surface-strong px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white">
              {product.tag}
            </div>

            <div className="relative aspect-square overflow-hidden rounded-[20px] lg:aspect-4/5">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 1024px) 100vw, 52vw"
                className="object-cover"
                priority
              />
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 p-5 sm:p-6 lg:p-7">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[rgba(11,77,187,0.08)] px-3 py-1 text-xs font-semibold text-accent">
                  {product.color}
                </span>
                <span className="rounded-full border border-border px-3 py-1 text-xs font-medium text-muted">
                  Mã SP: {product.id.toUpperCase()}
                </span>
              </div>

              <h1 className="mt-4 text-2xl font-semibold leading-tight text-foreground sm:text-3xl lg:text-4xl">
                {product.name}
              </h1>

              <div className="mt-5 rounded-2xl border border-border bg-[rgba(248,250,252,0.75)] p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">
                  Giá sản phẩm
                </p>
                <div className="mt-2 flex items-end gap-3">
                  <span className="text-3xl font-semibold leading-none text-foreground sm:text-4xl">
                    {product.price}
                  </span>
                  <span className="text-base text-muted line-through">
                    {product.oldPrice}
                  </span>
                </div>
              </div>
            </div>

            <AddToCartButton product={product} label="Thêm vào giỏ hàng" />
          </div>
        </div>
      </article>
    </section>
  );
}
