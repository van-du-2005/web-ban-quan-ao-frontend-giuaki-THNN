"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  getAuthState,
  sanitizeRedirect,
  setAuthSession,
  validateCredentials,
} from "@/lib/auth/mock-auth";

export default function LoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const isSubmitDisabled = !username.trim() || !password.trim();

  useEffect(() => {
    const search = new URLSearchParams(window.location.search);
    const safeRedirect = sanitizeRedirect(search.get("redirect"));

    if (getAuthState().isAuthenticated) {
      router.replace(safeRedirect);
    }
  }, [router]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!username || !password) {
      setErrorMessage("Vui lòng nhập đầy đủ username và password.");
      return;
    }

    if (!validateCredentials(username, password)) {
      setErrorMessage("Sai tài khoản hoặc mật khẩu. Vui lòng thử lại.");
      return;
    }

    const search = new URLSearchParams(window.location.search);
    const safeRedirect = sanitizeRedirect(search.get("redirect"));

    setAuthSession(username);
    setErrorMessage("");
    router.replace(safeRedirect);
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-4 py-8 sm:px-6">
      <section className="w-full max-w-md rounded-3xl border border-border bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.08)] sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
          Đăng nhập
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground">
          Chào mừng trở lại
        </h1>
        <p className="mt-2 text-sm leading-6 text-muted">
          Dùng tài khoản demo để đăng nhập nhanh: test123 / test123.
        </p>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor="username"
              className="mb-2 block text-sm font-medium text-foreground"
            >
              Username
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              className="h-12 w-full rounded-2xl border border-border bg-white px-4 text-sm text-foreground outline-none transition focus:border-accent"
              placeholder="Nhập username"
              autoComplete="username"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium text-foreground"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="h-12 w-full rounded-2xl border border-border bg-white px-4 text-sm text-foreground outline-none transition focus:border-accent"
              placeholder="Nhập password"
              autoComplete="current-password"
            />
          </div>

          {errorMessage ? (
            <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {errorMessage}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={isSubmitDisabled}
            className="flex h-12 w-full items-center justify-center rounded-full bg-surface-strong text-sm font-semibold text-white transition-colors transition-shadow duration-200 cursor-pointer enabled:hover:bg-accent enabled:hover:shadow-[0_10px_24px_rgba(11,77,187,0.3)] disabled:cursor-not-allowed disabled:opacity-60 disabled:bg-slate-400"
          >
            Đăng nhập
          </button>
        </form>
      </section>
    </main>
  );
}
