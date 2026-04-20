const AUTH_STORAGE_KEY = "sdm_auth_state";
const DEFAULT_REDIRECT = "/";

export const DEMO_USERNAME = "test123";
export const DEMO_PASSWORD = "test123";

type AuthState = {
  isAuthenticated: boolean;
  username: string;
};

function getStorage(): Storage | null {
  if (typeof window === "undefined") {
    return null;
  }

  return window.localStorage;
}

export function validateCredentials(
  username: string,
  password: string,
): boolean {
  return username === DEMO_USERNAME && password === DEMO_PASSWORD;
}

export function setAuthSession(username: string): void {
  const storage = getStorage();
  if (!storage) {
    return;
  }

  const state: AuthState = {
    isAuthenticated: true,
    username,
  };

  storage.setItem(AUTH_STORAGE_KEY, JSON.stringify(state));
}

export function clearAuthSession(): void {
  const storage = getStorage();
  if (!storage) {
    return;
  }

  storage.removeItem(AUTH_STORAGE_KEY);
}

export function getAuthState(): AuthState {
  const storage = getStorage();
  if (!storage) {
    return { isAuthenticated: false, username: "" };
  }

  const rawState = storage.getItem(AUTH_STORAGE_KEY);
  if (!rawState) {
    return { isAuthenticated: false, username: "" };
  }

  try {
    const parsedState = JSON.parse(rawState) as Partial<AuthState>;
    if (!parsedState.isAuthenticated || !parsedState.username) {
      return { isAuthenticated: false, username: "" };
    }

    return {
      isAuthenticated: true,
      username: parsedState.username,
    };
  } catch {
    return { isAuthenticated: false, username: "" };
  }
}

export function isAuthenticated(): boolean {
  return getAuthState().isAuthenticated;
}

export function sanitizeRedirect(redirect: string | null | undefined): string {
  if (!redirect || !redirect.startsWith("/") || redirect.startsWith("//")) {
    return DEFAULT_REDIRECT;
  }

  return redirect;
}
