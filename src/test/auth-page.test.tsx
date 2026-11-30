import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import AuthPage from "@/pages/AuthPage";
import { useAuth } from "@/contexts/AuthContext";
import { clearPendingAuthReturnTo } from "@/lib/authRedirect";

const mocks = vi.hoisted(() => ({
  login: vi.fn(),
  refreshProfile: vi.fn(),
  signupWithPassword: vi.fn(),
  resendSignupConfirmation: vi.fn(),
  signInWithOAuth: vi.fn(),
  upsert: vi.fn(),
}));

vi.mock("@/contexts/AuthContext", () => ({
  useAuth: vi.fn(),
}));

vi.mock("@/lib/passwordSignup", () => ({
  signupWithPassword: mocks.signupWithPassword,
  resendSignupConfirmation: mocks.resendSignupConfirmation,
}));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    auth: {
      signInWithOAuth: mocks.signInWithOAuth,
      resetPasswordForEmail: vi.fn(),
      updateUser: vi.fn(),
      signOut: vi.fn(),
    },
    from: () => ({
      upsert: mocks.upsert,
    }),
  },
}));

const mockedUseAuth = vi.mocked(useAuth);

describe("AuthPage simplified register and returnTo redirect", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    sessionStorage.clear();
    clearPendingAuthReturnTo();
    mocks.upsert.mockResolvedValue({ error: null });
    mocks.signInWithOAuth.mockResolvedValue({ error: null });
    mockedUseAuth.mockReturnValue({
      isLoggedIn: false,
      loading: false,
      user: null,
      session: null,
      login: mocks.login,
      signup: vi.fn(),
      logout: vi.fn(),
      refreshProfile: mocks.refreshProfile,
    });
  });

  afterEach(() => {
    window.history.replaceState({}, "", "/");
  });

  it("renders a simple single-step register form without old financial-program questions", () => {
    window.history.replaceState({}, "", "/auth?mode=signup&returnTo=%2Fprograma");

    render(
      <MemoryRouter initialEntries={["/auth?mode=signup&returnTo=%2Fprograma"]}>
        <Routes>
          <Route path="/auth" element={<AuthPage />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByLabelText("Nombre")).toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByLabelText("Contraseña")).toBeInTheDocument();
    expect(screen.getByLabelText("Confirmar contraseña")).toBeInTheDocument();

    expect(screen.queryByText(/Departamento/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Edad/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Institución educativa/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Aprender a invertir/i)).not.toBeInTheDocument();
  });

  it("submits simple registration and preserves returnTo in confirmation redirect", async () => {
    mocks.signupWithPassword.mockResolvedValue({ error: null, confirmationRequired: true });
    window.history.replaceState({}, "", "/auth?mode=signup&returnTo=%2Fclassroom%2Fmaths");

    render(
      <MemoryRouter initialEntries={["/auth?mode=signup&returnTo=%2Fclassroom%2Fmaths"]}>
        <Routes>
          <Route path="/auth" element={<AuthPage />} />
        </Routes>
      </MemoryRouter>,
    );

    fireEvent.change(screen.getByLabelText("Nombre"), { target: { value: "Sofía" } });
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "sofia@example.com" } });
    fireEvent.change(screen.getByLabelText("Contraseña"), { target: { value: "secret123" } });
    fireEvent.change(screen.getByLabelText("Confirmar contraseña"), { target: { value: "secret123" } });
    fireEvent.click(screen.getByRole("button", { name: "Crear cuenta" }));

    await waitFor(() => {
      expect(mocks.signupWithPassword).toHaveBeenCalledWith({
        email: "sofia@example.com",
        password: "secret123",
        metadata: {
          display_name: "Sofía",
          full_name: "Sofía",
          accepted_terms: true,
        },
        emailRedirectTo:
          "http://localhost:3000/?authRedirect=%2Fauth%3FreturnTo%3D%252Fclassroom%252Fmaths",
      });
    });
    expect(screen.getByText("Confirmá tu email")).toBeInTheDocument();
  });

  it("redirects logged-in users back to where they came from instead of landing page", () => {
    window.history.replaceState({}, "", "/auth?returnTo=%2Fmaths%2Fchapitre%2Fchapitre-10");
    mockedUseAuth.mockReturnValue({
      isLoggedIn: true,
      loading: false,
      user: {
        id: "u1",
        name: "Sofía",
        email: "sofia@example.com",
        streak: 0,
        completedClasses: 0,
        totalClasses: 5,
        publishedTheses: 0,
        onboardingCompleted: true,
        avatarUrl: null,
      },
      session: null,
      login: mocks.login,
      signup: vi.fn(),
      logout: vi.fn(),
      refreshProfile: mocks.refreshProfile,
    });

    render(
      <MemoryRouter initialEntries={["/auth?returnTo=%2Fmaths%2Fchapitre%2Fchapitre-10"]}>
        <Routes>
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/maths/chapitre/chapitre-10" element={<div>Chapter 10 Target</div>} />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByText("Chapter 10 Target")).toBeInTheDocument();
  });
});
