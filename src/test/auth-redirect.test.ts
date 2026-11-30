import { afterEach, describe, expect, it } from "vitest";
import {
  buildAuthPath,
  clearPendingAuthReturnTo,
  getSignupConfirmationRedirectUrl,
  normalizeAuthCallbackUrl,
  peekPendingAuthReturnTo,
  rememberPendingAuthReturnTo,
  sanitizeAuthReturnTo,
} from "@/lib/authRedirect";

describe("auth callback redirects", () => {
  afterEach(() => {
    window.history.replaceState({}, "", "/");
    clearPendingAuthReturnTo();
  });

  it("moves the callback onto auth while preserving the event and PKCE code", () => {
    const destination = "/auth?returnTo=%2Fregistro%3Fclass%3Djuly-22";
    window.history.replaceState(
      {},
      "",
      `/?authRedirect=${encodeURIComponent(destination)}&code=confirmation-code`,
    );

    normalizeAuthCallbackUrl();

    expect(`${window.location.pathname}${window.location.search}`).toBe(
      "/auth?returnTo=%2Fregistro%3Fclass%3Djuly-22&code=confirmation-code",
    );
  });

  it("sends event-popup confirmations directly back to the registration form", () => {
    window.history.replaceState({}, "", "/auth");

    expect(getSignupConfirmationRedirectUrl("/registro?class=july-22")).toBe(
      "http://localhost:3000/?authRedirect=%2Fregistro%3Fclass%3Djuly-22",
    );
  });

  it("keeps regular signup confirmations on the auth flow", () => {
    window.history.replaceState({}, "", "/auth");

    expect(getSignupConfirmationRedirectUrl("/dashboard")).toBe(
      "http://localhost:3000/?authRedirect=%2Fauth%3FreturnTo%3D%252Fdashboard",
    );
  });

  it("moves a confirmed event signup onto the form while preserving its PKCE code", () => {
    window.history.replaceState(
      {},
      "",
      "/?authRedirect=%2Fregistro%3Fclass%3Djuly-22&code=confirmation-code",
    );

    normalizeAuthCallbackUrl();

    expect(`${window.location.pathname}${window.location.search}`).toBe(
      "/registro?class=july-22&code=confirmation-code",
    );
  });

  it("rejects external, backslash, and self-auth return destinations", () => {
    expect(sanitizeAuthReturnTo("https://example.com")).toBe("/dashboard");
    expect(sanitizeAuthReturnTo("//example.com")).toBe("/dashboard");
    expect(sanitizeAuthReturnTo("/\\example.com")).toBe("/dashboard");
    expect(sanitizeAuthReturnTo("/auth?mode=signup")).toBe("/dashboard");
    expect(sanitizeAuthReturnTo(null, "classroom.foroagora.org")).toBe("/");
  });

  it("builds auth paths with returnTo while avoiding /auth loops", () => {
    expect(buildAuthPath({ returnTo: "/programa" })).toBe("/auth?returnTo=%2Fprograma");
    expect(buildAuthPath({ mode: "signup", returnTo: "/maths/chapitre/chapitre-10" })).toBe(
      "/auth?mode=signup&returnTo=%2Fmaths%2Fchapitre%2Fchapitre-10",
    );
    expect(buildAuthPath({ mode: "login", returnTo: "/auth" })).toBe("/auth");
  });

  it("recovers the saved returnTo when OAuth falls back to / with a code", () => {
    rememberPendingAuthReturnTo("/maths/chapitre/chapitre-10");
    expect(peekPendingAuthReturnTo()).toBe("/maths/chapitre/chapitre-10");

    window.history.replaceState({}, "", "/?code=oauth-code");
    normalizeAuthCallbackUrl();

    expect(`${window.location.pathname}${window.location.search}`).toBe(
      "/maths/chapitre/chapitre-10?code=oauth-code",
    );
    expect(peekPendingAuthReturnTo()).toBeNull();
  });
});
