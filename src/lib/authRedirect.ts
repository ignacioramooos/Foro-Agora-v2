import { isEventRegistrationPath } from "@/lib/classEvent";
import { getClassroomHubPath, isClassroomHost } from "@/lib/classroomHost";

const PENDING_RETURN_TO_STORAGE_KEY = "fa_pending_auth_return_to";
const PENDING_RETURN_TO_TTL_MS = 30 * 60 * 1000;

/**
 * Returns the production-correct origin to use in Supabase Auth email redirects.
 * Falls back to window.location.origin in the browser. Never returns localhost
 * unless the app is actually being run on localhost.
 */
export const getAuthRedirectOrigin = (): string => {
  if (typeof window !== "undefined" && window.location?.origin) {
    return window.location.origin;
  }
  return "https://foroagora.org";
};

export const getDefaultAuthReturnTo = (hostname?: string): string =>
  isClassroomHost(hostname) ? getClassroomHubPath(hostname) : "/dashboard";

export const sanitizeAuthReturnTo = (value: string | null | undefined, hostname?: string): string => {
  const fallback = getDefaultAuthReturnTo(hostname);
  if (!value || !value.startsWith("/") || value.startsWith("//") || value.includes("\\")) {
    return fallback;
  }
  if (value === "/auth" || value.startsWith("/auth?") || value.startsWith("/auth/")) {
    return fallback;
  }
  return value;
};

export const buildAuthPath = ({
  mode,
  returnTo,
}: {
  mode?: "login" | "signup" | "event";
  returnTo?: string | null;
} = {}): string => {
  const params = new URLSearchParams();
  if (mode && mode !== "login") {
    params.set("mode", mode);
  }
  if (
    returnTo &&
    returnTo.startsWith("/") &&
    !returnTo.startsWith("//") &&
    !returnTo.includes("\\") &&
    returnTo !== "/auth" &&
    !returnTo.startsWith("/auth?")
  ) {
    params.set("returnTo", returnTo);
  }
  const query = params.toString();
  return query ? `/auth?${query}` : "/auth";
};

const readPendingStorage = (): string | null => {
  if (typeof window === "undefined") return null;
  for (const storage of [window.localStorage, window.sessionStorage]) {
    try {
      if (storage && typeof storage.getItem === "function") {
        const value = storage.getItem(PENDING_RETURN_TO_STORAGE_KEY);
        if (value) return value;
      }
    } catch {
      // Storage blocked; try next.
    }
  }
  return null;
};

export const rememberPendingAuthReturnTo = (value: string | null | undefined): void => {
  if (typeof window === "undefined") return;
  const safe = sanitizeAuthReturnTo(value);
  const payload = JSON.stringify({ path: safe, ts: Date.now() });
  for (const storage of [window.localStorage, window.sessionStorage]) {
    try {
      if (storage && typeof storage.setItem === "function") {
        storage.setItem(PENDING_RETURN_TO_STORAGE_KEY, payload);
      }
    } catch {
      // Storage unavailable (private mode / quota); URL params remain the primary transport.
    }
  }
};

export const peekPendingAuthReturnTo = (): string | null => {
  if (typeof window === "undefined") return null;
  try {
    const raw = readPendingStorage();
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { path?: unknown; ts?: unknown };
    if (typeof parsed.path !== "string" || typeof parsed.ts !== "number") return null;
    if (Date.now() - parsed.ts > PENDING_RETURN_TO_TTL_MS) {
      clearPendingAuthReturnTo();
      return null;
    }
    return sanitizeAuthReturnTo(parsed.path);
  } catch {
    return null;
  }
};

export const clearPendingAuthReturnTo = (): void => {
  if (typeof window === "undefined") return;
  for (const storage of [window.localStorage, window.sessionStorage]) {
    try {
      if (storage && typeof storage.removeItem === "function") {
        storage.removeItem(PENDING_RETURN_TO_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors.
    }
  }
};

export const getAuthRedirectUrl = (path: string = "/auth"): string => {
  const origin = getAuthRedirectOrigin();
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${origin}/?authRedirect=${encodeURIComponent(normalized)}`;
};

/**
 * Event signups return directly to the registration form after confirmation.
 * Other signups still pass through AuthPage so they return cleanly to `returnTo`.
 */
export const getSignupConfirmationRedirectUrl = (returnTo: string): string => {
  const safeReturnTo = sanitizeAuthReturnTo(returnTo);
  const destination = new URL(safeReturnTo, getAuthRedirectOrigin());
  const callbackPath = isEventRegistrationPath(destination.pathname, destination.search)
    ? `${destination.pathname}${destination.search}`
    : `/auth?returnTo=${encodeURIComponent(safeReturnTo)}`;

  return getAuthRedirectUrl(callbackPath);
};

const hasSupabaseCallbackTokens = (url: URL): boolean => {
  if (url.searchParams.has("code") || url.searchParams.has("token_hash")) return true;
  const hash = url.hash;
  return (
    hash.includes("access_token=") ||
    hash.includes("refresh_token=") ||
    hash.includes("type=signup") ||
    hash.includes("type=magiclink") ||
    hash.includes("type=recovery")
  );
};

/**
 * Moves the callback route embedded in `authRedirect` into the actual URL before
 * Supabase initializes. Also restores a pending `returnTo` if an OAuth/email
 * provider fell back to `/` without preserving `?authRedirect=`.
 */
export const normalizeAuthCallbackUrl = (): void => {
  if (typeof window === "undefined") return;

  const currentUrl = new URL(window.location.href);
  const requestedPath = currentUrl.searchParams.get("authRedirect");

  if (requestedPath) {
    const safeTarget = requestedPath.startsWith("/") && !requestedPath.startsWith("//") && !requestedPath.includes("\\")
      ? requestedPath
      : sanitizeAuthReturnTo(requestedPath);
    const destination = new URL(safeTarget, currentUrl.origin);
    currentUrl.searchParams.delete("authRedirect");
    currentUrl.searchParams.forEach((value, key) => destination.searchParams.set(key, value));
    destination.hash = currentUrl.hash;

    if (!destination.pathname.startsWith("/auth")) {
      clearPendingAuthReturnTo();
    }

    window.history.replaceState(
      window.history.state,
      "",
      `${destination.pathname}${destination.search}${destination.hash}`,
    );
    return;
  }

  if (currentUrl.pathname === "/" && hasSupabaseCallbackTokens(currentUrl)) {
    const pendingReturnTo = peekPendingAuthReturnTo();
    if (pendingReturnTo && pendingReturnTo !== "/") {
      const destination = new URL(pendingReturnTo, currentUrl.origin);
      currentUrl.searchParams.forEach((value, key) => {
        if (!destination.searchParams.has(key)) destination.searchParams.set(key, value);
      });
      if (!destination.hash && currentUrl.hash) {
        destination.hash = currentUrl.hash;
      }
      clearPendingAuthReturnTo();
      window.history.replaceState(
        window.history.state,
        "",
        `${destination.pathname}${destination.search}${destination.hash}`,
      );
    }
  }
};
