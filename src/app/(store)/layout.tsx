import Footer from "@/components/layout/Footer";
import SiteHeader from "@/components/layout/site-header";
import { CartProvider } from "@/features/cart/cart-context";

export default function StoreLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <CartProvider>
      <div className="page-shell flex min-h-full flex-col">
        <main className="content-layer flex-1">
          <SiteHeader />
          {children}
        </main>
      </div>
      <Footer />
    </CartProvider>
  );
}
