"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { clearAuthSession, getAuthState } from "@/lib/auth/mock-auth";
import { useCart } from "@/features/cart/cart-context";

export default function SiteHeader() {
  const router = useRouter();
  const pathname = usePathname();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const { itemCount, isReady } = useCart();

  const redirectPath = pathname;

  useEffect(() => {
    const authState = getAuthState();

    queueMicrotask(() => {
      setIsLoggedIn(authState.isAuthenticated);
      setUsername(authState.username);
    });
  }, []);

  const handleLogin = () => {
    router.push(`/login?redirect=${encodeURIComponent(redirectPath)}`);
  };

  const handleLogout = () => {
    clearAuthSession();
    setIsLoggedIn(false);
    setUsername("");
    router.refresh();
  };

  return (
    <section className="mx-auto max-w-360 px-4 pt-4 sm:px-6 lg:px-8">
      <div className="glass-card flex flex-col gap-4 rounded-full px-4 py-3 sm:px-5 lg:flex-row lg:items-center lg:justify-between lg:px-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-accent">
              Sàn Đồ Mới
            </p>
            <p className="mt-1 text-sm text-muted">Fashion store UI</p>
          </div>
          <div className="flex items-center gap-2 lg:hidden">
            <button className="rounded-full border border-border bg-white px-3 py-2 text-xs font-medium text-foreground">
              Menu
            </button>
            <Link
              href="/cart"
              className="relative inline-flex items-center rounded-full bg-surface-strong px-3 py-2 text-xs font-medium text-white transition hover:-translate-y-px hover:bg-accent"
            >
              Giỏ hàng
              {isReady ? (
                <span className="ml-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1.5 text-[11px] font-semibold text-surface-strong">
                  {itemCount}
                </span>
              ) : null}
            </Link>
            {isLoggedIn ? (
              <button
                onClick={handleLogout}
                className="rounded-full border border-border bg-white px-3 py-2 text-xs font-medium text-foreground"
              >
                Đăng xuất
              </button>
            ) : (
              <button
                onClick={handleLogin}
                className="rounded-full border border-border bg-white px-3 py-2 text-xs font-medium text-foreground"
              >
                Đăng nhập
              </button>
            )}
          </div>
        </div>

        <nav className="hidden items-center gap-5 text-sm font-medium text-muted lg:flex">
          <a href="#san-pham" className="transition hover:text-foreground">
            Sản phẩm
          </a>
          <a href="#bo-suu-tap" className="transition hover:text-foreground">
            Bộ sưu tập
          </a>
          <a href="#faq" className="transition hover:text-foreground">
            FAQ
          </a>
          <a href="#uu-dai" className="transition hover:text-foreground">
            Ưu đãi
          </a>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <button className="rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-foreground">
            Tìm kiếm
          </button>
          <Link
            href="/cart"
            className="relative inline-flex items-center rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-foreground transition hover:-translate-y-px hover:border-[rgba(11,77,187,0.2)] hover:text-surface-strong"
          >
            Giỏ hàng
            {isReady ? (
              <span className="ml-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[rgba(11,77,187,0.08)] px-1.5 text-[11px] font-semibold text-accent">
                {itemCount}
              </span>
            ) : null}
          </Link>
          {isLoggedIn ? (
            <>
              <span className="rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-foreground">
                Xin chào, {username}
              </span>
              <button
                onClick={handleLogout}
                className="rounded-full bg-surface-strong px-4 py-2 text-sm font-semibold text-white"
              >
                Đăng xuất
              </button>
            </>
          ) : (
            <button
              onClick={handleLogin}
              className="rounded-full bg-surface-strong px-4 py-2 text-sm font-semibold text-white"
            >
              Đăng nhập
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
