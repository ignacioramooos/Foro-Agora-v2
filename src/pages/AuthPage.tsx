import { useEffect, useMemo, useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { ArrowLeft, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { readClassroomLocale, type SubjectLocale } from "@/content/subjects/locale";
import { supabase } from "@/integrations/supabase/client";
import {
  clearPendingAuthReturnTo,
  getAuthRedirectUrl,
  getDefaultAuthReturnTo,
  getSignupConfirmationRedirectUrl,
  peekPendingAuthReturnTo,
  rememberPendingAuthReturnTo,
  sanitizeAuthReturnTo,
} from "@/lib/authRedirect";
import { isClassroomHost } from "@/lib/classroomHost";
import { resendSignupConfirmation, signupWithPassword } from "@/lib/passwordSignup";

const PENDING_SIGNUP_KEY = "fa_pending_simple_signup";
const PENDING_RETURN_TO_KEY = "pending_auth_return_to";

type FlowStep =
  | "event-choice"
  | "login"
  | "signup"
  | "forgot-password"
  | "reset-password"
  | "reset-sent"
  | "confirmation-sent"
  | "password-updated";

interface AuthCopy {
  back: string;
  loginTitle: string;
  loginSubtitle: string;
  signupTitle: string;
  signupSubtitle: string;
  forgotTitle: string;
  forgotSubtitle: string;
  resetTitle: string;
  resetSubtitle: string;
  google: string;
  orEmail: string;
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  passwordLabel: string;
  confirmPasswordLabel: string;
  loginBtn: string;
  signupBtn: string;
  sendResetBtn: string;
  updatePasswordBtn: string;
  forgotLink: string;
  noAccount: string;
  registerLink: string;
  hasAccount: string;
  loginLink: string;
  termsPrefix: string;
  termsLink: string;
  termsAnd: string;
  privacyLink: string;
  errName: string;
  errEmail: string;
  errPasswordLength: string;
  errPasswordMismatch: string;
  errGoogle: string;
  resetSentTitle: string;
  resetSentBody: (email: string) => string;
  backToLogin: string;
  confirmSentTitle: string;
  confirmSentBody: (email: string, isEvent: boolean) => string;
  spamNote: string;
  resendBtn: string;
  resentNotice: string;
  passwordUpdatedTitle: string;
  passwordUpdatedBody: string;
}

const COPY: Record<SubjectLocale, AuthCopy> = {
  es: {
    back: "Volver",
    loginTitle: "Iniciar sesión",
    loginSubtitle: "Ingresá a tu cuenta de Foro Agora.",
    signupTitle: "Creá tu cuenta",
    signupSubtitle: "Rápido, gratis y sin vueltas.",
    forgotTitle: "Recuperar contraseña",
    forgotSubtitle: "Te enviaremos un link de verificación para cambiarla.",
    resetTitle: "Nueva contraseña",
    resetSubtitle: "Ingresá una contraseña nueva para tu cuenta.",
    google: "Continuar con Google",
    orEmail: "o con email",
    nameLabel: "Nombre",
    namePlaceholder: "Tu nombre",
    emailLabel: "Email",
    emailPlaceholder: "tu@email.com",
    passwordLabel: "Contraseña",
    confirmPasswordLabel: "Confirmar contraseña",
    loginBtn: "Entrar",
    signupBtn: "Crear cuenta",
    sendResetBtn: "Enviar link",
    updatePasswordBtn: "Actualizar contraseña",
    forgotLink: "Olvidé mi contraseña",
    noAccount: "¿No tenés cuenta?",
    registerLink: "Registrate",
    hasAccount: "¿Ya tenés una cuenta?",
    loginLink: "Iniciá sesión",
    termsPrefix: "Al continuar aceptás los",
    termsLink: "términos",
    termsAnd: "y la",
    privacyLink: "política de privacidad",
    errName: "Ingresá tu nombre",
    errEmail: "Ingresá tu email",
    errPasswordLength: "La contraseña debe tener al menos 6 caracteres",
    errPasswordMismatch: "Las contraseñas no coinciden",
    errGoogle: "Error al iniciar sesión con Google",
    resetSentTitle: "Revisá tu email",
    resetSentBody: (mail) =>
      `Si existe una cuenta con ${mail}, te enviamos un link para crear una nueva contraseña.`,
    backToLogin: "Volver a iniciar sesión",
    confirmSentTitle: "Confirmá tu email",
    confirmSentBody: (mail, isEvent) =>
      `Te enviamos un link a ${mail}. Abrilo para activar tu cuenta y volver ${isEvent ? "a la inscripción al encuentro" : "a donde estabas"}.`,
    spamNote: "Si no lo ves en unos minutos, revisá la carpeta de spam.",
    resendBtn: "Reenviar email",
    resentNotice: "Te enviamos un nuevo link de confirmación.",
    passwordUpdatedTitle: "Contraseña actualizada",
    passwordUpdatedBody: "Ya podés iniciar sesión con tu nueva contraseña.",
  },
  fr: {
    back: "Retour",
    loginTitle: "Se connecter",
    loginSubtitle: "Accède à ton compte Foro Agora.",
    signupTitle: "Créer un compte",
    signupSubtitle: "Rapide, gratuit et sans détour.",
    forgotTitle: "Mot de passe oublié",
    forgotSubtitle: "Nous t'enverrons un lien pour le réinitialiser.",
    resetTitle: "Nouveau mot de passe",
    resetSubtitle: "Choisis un nouveau mot de passe pour ton compte.",
    google: "Continuer avec Google",
    orEmail: "ou par email",
    nameLabel: "Prénom / Nom",
    namePlaceholder: "Ton nom",
    emailLabel: "Email",
    emailPlaceholder: "ton@email.com",
    passwordLabel: "Mot de passe",
    confirmPasswordLabel: "Confirmer le mot de passe",
    loginBtn: "Se connecter",
    signupBtn: "Créer un compte",
    sendResetBtn: "Envoyer le lien",
    updatePasswordBtn: "Mettre à jour",
    forgotLink: "Mot de passe oublié",
    noAccount: "Pas encore de compte ?",
    registerLink: "S'inscrire",
    hasAccount: "Déjà un compte ?",
    loginLink: "Se connecter",
    termsPrefix: "En continuant, tu acceptes les",
    termsLink: "conditions",
    termsAnd: "et la",
    privacyLink: "politique de confidentialité",
    errName: "Entre ton nom",
    errEmail: "Entre ton email",
    errPasswordLength: "Le mot de passe doit contenir au moins 6 caractères",
    errPasswordMismatch: "Les mots de passe ne correspondent pas",
    errGoogle: "Impossible de se connecter avec Google",
    resetSentTitle: "Vérifie tes emails",
    resetSentBody: (mail) =>
      `Si un compte existe pour ${mail}, nous avons envoyé un lien pour créer un nouveau mot de passe.`,
    backToLogin: "Retour à la connexion",
    confirmSentTitle: "Confirme ton email",
    confirmSentBody: (mail) =>
      `Nous avons envoyé un lien à ${mail}. Ouvre-le pour activer ton compte et revenir là où tu étais.`,
    spamNote: "Si tu ne le vois pas, vérifie tes spams.",
    resendBtn: "Renvoyer l'email",
    resentNotice: "Nouveau lien de confirmation envoyé.",
    passwordUpdatedTitle: "Mot de passe mis à jour",
    passwordUpdatedBody: "Tu peux maintenant te connecter avec ton nouveau mot de passe.",
  },
  en: {
    back: "Back",
    loginTitle: "Sign in",
    loginSubtitle: "Sign in to your Foro Agora account.",
    signupTitle: "Create your account",
    signupSubtitle: "Quick, free, and straight to the point.",
    forgotTitle: "Reset password",
    forgotSubtitle: "We'll send you a verification link to change it.",
    resetTitle: "New password",
    resetSubtitle: "Enter a new password for your account.",
    google: "Continue with Google",
    orEmail: "or with email",
    nameLabel: "Name",
    namePlaceholder: "Your name",
    emailLabel: "Email",
    emailPlaceholder: "you@email.com",
    passwordLabel: "Password",
    confirmPasswordLabel: "Confirm password",
    loginBtn: "Sign in",
    signupBtn: "Create account",
    sendResetBtn: "Send link",
    updatePasswordBtn: "Update password",
    forgotLink: "Forgot password",
    noAccount: "Don't have an account?",
    registerLink: "Sign up",
    hasAccount: "Already have an account?",
    loginLink: "Sign in",
    termsPrefix: "By continuing you agree to the",
    termsLink: "terms",
    termsAnd: "and",
    privacyLink: "privacy policy",
    errName: "Enter your name",
    errEmail: "Enter your email",
    errPasswordLength: "Password must be at least 6 characters",
    errPasswordMismatch: "Passwords do not match",
    errGoogle: "Could not sign in with Google",
    resetSentTitle: "Check your email",
    resetSentBody: (mail) =>
      `If an account exists for ${mail}, we sent a link to create a new password.`,
    backToLogin: "Back to sign in",
    confirmSentTitle: "Confirm your email",
    confirmSentBody: (mail) =>
      `We sent a link to ${mail}. Open it to activate your account and return right where you left off.`,
    spamNote: "If you don't see it in a few minutes, check your spam folder.",
    resendBtn: "Resend email",
    resentNotice: "A new confirmation link has been sent.",
    passwordUpdatedTitle: "Password updated",
    passwordUpdatedBody: "You can now sign in with your new password.",
  },
  pt: {
    back: "Voltar",
    loginTitle: "Entrar",
    loginSubtitle: "Acesse sua conta do Foro Agora.",
    signupTitle: "Crie sua conta",
    signupSubtitle: "Rápido, gratuito e sem complicação.",
    forgotTitle: "Recuperar senha",
    forgotSubtitle: "Enviaremos um link de verificação para alterá-la.",
    resetTitle: "Nova senha",
    resetSubtitle: "Digite uma nova senha para sua conta.",
    google: "Continuar com Google",
    orEmail: "ou com email",
    nameLabel: "Nome",
    namePlaceholder: "Seu nome",
    emailLabel: "Email",
    emailPlaceholder: "voce@email.com",
    passwordLabel: "Senha",
    confirmPasswordLabel: "Confirmar senha",
    loginBtn: "Entrar",
    signupBtn: "Criar conta",
    sendResetBtn: "Enviar link",
    updatePasswordBtn: "Atualizar senha",
    forgotLink: "Esqueci minha senha",
    noAccount: "Não tem conta?",
    registerLink: "Cadastre-se",
    hasAccount: "Já tem uma conta?",
    loginLink: "Entrar",
    termsPrefix: "Ao continuar você aceita os",
    termsLink: "termos",
    termsAnd: "e a",
    privacyLink: "política de privacidade",
    errName: "Digite seu nome",
    errEmail: "Digite seu email",
    errPasswordLength: "A senha deve ter pelo menos 6 caracteres",
    errPasswordMismatch: "As senhas não coincidem",
    errGoogle: "Erro ao entrar com Google",
    resetSentTitle: "Confira seu email",
    resetSentBody: (mail) =>
      `Se existir uma conta com ${mail}, enviamos um link para criar uma nova senha.`,
    backToLogin: "Voltar para entrar",
    confirmSentTitle: "Confirme seu email",
    confirmSentBody: (mail) =>
      `Enviamos um link para ${mail}. Abra para ativar sua conta e voltar de onde parou.`,
    spamNote: "Se não encontrar, verifique a pasta de spam.",
    resendBtn: "Reenviar email",
    resentNotice: "Enviamos um novo link de confirmação.",
    passwordUpdatedTitle: "Senha atualizada",
    passwordUpdatedBody: "Você já pode entrar com sua nova senha.",
  },
};

const getSameOriginReferrerPath = (): string | null => {
  if (typeof window === "undefined" || !document.referrer) return null;
  try {
    const refUrl = new URL(document.referrer);
    if (refUrl.origin !== window.location.origin) return null;
    const candidate = `${refUrl.pathname}${refUrl.search}`;
    if (candidate === "/" || candidate === "/auth" || candidate.startsWith("/auth?")) return null;
    return candidate;
  } catch {
    return null;
  }
};

const getAuthUrlParams = () => {
  const params = new URLSearchParams(window.location.search);
  const hashQueryStart = window.location.hash.indexOf("?");

  if (hashQueryStart >= 0) {
    const hashQuery = window.location.hash.slice(hashQueryStart + 1).split("#")[0];
    new URLSearchParams(hashQuery).forEach((value, key) => {
      if (!params.has(key)) params.set(key, value);
    });
  }

  return params;
};

const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 01-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4" />
    <path d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z" fill="#34A853" />
    <path d="M3.964 10.706A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.706V4.962H.957A8.996 8.996 0 000 9c0 1.452.348 2.827.957 4.038l3.007-2.332z" fill="#FBBC05" />
    <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.962L3.964 7.294C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335" />
  </svg>
);

const AuthPage = () => {
  const { isLoggedIn, user, login, refreshProfile, loading } = useAuth();
  const location = useLocation();
  const classroomHost = isClassroomHost();
  const locale: SubjectLocale = classroomHost ? readClassroomLocale() : "es";
  const c = COPY[locale];

  const [fallbackReferrer] = useState<string | null>(() => getSameOriginReferrerPath());

  const returnTo = useMemo(() => {
    const params = getAuthUrlParams();
    const raw =
      params.get("returnTo") ||
      sessionStorage.getItem(PENDING_RETURN_TO_KEY) ||
      peekPendingAuthReturnTo() ||
      fallbackReferrer;
    return sanitizeAuthReturnTo(raw);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.search, location.hash, fallbackReferrer]);

  const isEventRegistrationFlow = returnTo.startsWith("/registro?class=");
  const backPath =
    returnTo !== getDefaultAuthReturnTo() && !returnTo.startsWith("/auth") ? returnTo : "/";

  const [step, setStep] = useState<FlowStep>(() => {
    const params = getAuthUrlParams();
    if (params.get("reset-password") === "true" || window.location.hash.includes("type=recovery")) {
      return "reset-password";
    }
    if (params.get("mode") === "signup") {
      return "signup";
    }
    if (params.get("mode") === "event") {
      return "event-choice";
    }
    return "login";
  });

  const [name, setName] = useState("");
  const [email, setEmail] = useState(() => getAuthUrlParams().get("email") || "");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [resendingConfirmation, setResendingConfirmation] = useState(false);
  const [modeManuallyChosen, setModeManuallyChosen] = useState(false);

  useEffect(() => {
    const requestedReturnTo = getAuthUrlParams().get("returnTo");
    if (requestedReturnTo) {
      const safe = sanitizeAuthReturnTo(requestedReturnTo);
      sessionStorage.setItem(PENDING_RETURN_TO_KEY, safe);
      rememberPendingAuthReturnTo(safe);
    } else if (fallbackReferrer) {
      sessionStorage.setItem(PENDING_RETURN_TO_KEY, sanitizeAuthReturnTo(fallbackReferrer));
    }
  }, [location.search, location.hash, fallbackReferrer]);

  useEffect(() => {
    const params = getAuthUrlParams();
    if (params.get("mode") === "signup" && !isLoggedIn && step === "login" && !modeManuallyChosen) {
      setError("");
      setStep("signup");
    }
  }, [isLoggedIn, location.search, location.hash, modeManuallyChosen, step]);

  // Complete lightweight profile metadata after signup/OAuth without blocking the user.
  useEffect(() => {
    if (loading || !isLoggedIn || !user) return;
    const pendingName = sessionStorage.getItem(PENDING_SIGNUP_KEY);
    if (!pendingName && user.onboardingCompleted) return;

    const resolvedName = pendingName?.trim() || user.name || user.email.split("@")[0];
    sessionStorage.removeItem(PENDING_SIGNUP_KEY);

    supabase
      .from("profiles")
      .upsert(
        {
          user_id: user.id,
          email: user.email,
          full_name: resolvedName,
          display_name: resolvedName,
          accepted_terms: true,
          onboarding_completed: true,
        },
        { onConflict: "user_id" },
      )
      .then(() => {
        refreshProfile();
      });
  }, [loading, isLoggedIn, user, refreshProfile]);

  const shouldRedirectAfterAuth = Boolean(
    isLoggedIn && user && step !== "reset-password" && step !== "password-updated",
  );

  useEffect(() => {
    if (shouldRedirectAfterAuth) {
      sessionStorage.removeItem(PENDING_RETURN_TO_KEY);
      clearPendingAuthReturnTo();
    }
  }, [shouldRedirectAfterAuth]);

  if (loading) return null;

  if (shouldRedirectAfterAuth) {
    return <Navigate to={returnTo} replace />;
  }

  const handleGoogleAuth = async (isSignup: boolean) => {
    setError("");
    if (isSignup && name.trim()) {
      sessionStorage.setItem(PENDING_SIGNUP_KEY, name.trim());
    }
    sessionStorage.setItem(PENDING_RETURN_TO_KEY, returnTo);
    rememberPendingAuthReturnTo(returnTo);

    const { error: oauthError } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: getAuthRedirectUrl(returnTo) },
    });
    if (oauthError) {
      sessionStorage.removeItem(PENDING_SIGNUP_KEY);
      setError(c.errGoogle);
    }
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    const result = await login(email.trim(), password);
    setSubmitting(false);
    if (result.error) {
      setError(result.error);
      return;
    }
    sessionStorage.removeItem(PENDING_RETURN_TO_KEY);
    clearPendingAuthReturnTo();
  };

  const handleSignupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const trimmedName = name.trim();
    if (!trimmedName) {
      setError(c.errName);
      return;
    }
    if (!email.trim()) {
      setError(c.errEmail);
      return;
    }
    if (password.length < 6) {
      setError(c.errPasswordLength);
      return;
    }
    if (password !== confirmPassword) {
      setError(c.errPasswordMismatch);
      return;
    }

    setSubmitting(true);
    sessionStorage.setItem(PENDING_SIGNUP_KEY, trimmedName);
    sessionStorage.setItem(PENDING_RETURN_TO_KEY, returnTo);
    rememberPendingAuthReturnTo(returnTo);

    const { error: signupError, confirmationRequired } = await signupWithPassword({
      email,
      password,
      metadata: {
        display_name: trimmedName,
        full_name: trimmedName,
        accepted_terms: true,
      },
      emailRedirectTo: getSignupConfirmationRedirectUrl(returnTo),
    });
    setSubmitting(false);

    if (signupError) {
      sessionStorage.removeItem(PENDING_SIGNUP_KEY);
      setError(signupError);
      return;
    }
    if (confirmationRequired) {
      setStep("confirmation-sent");
    } else {
      sessionStorage.removeItem(PENDING_RETURN_TO_KEY);
      clearPendingAuthReturnTo();
    }
  };

  const handleForgotPasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email.trim()) {
      setError(c.errEmail);
      return;
    }
    setSubmitting(true);
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: getAuthRedirectUrl(`/auth?reset-password=true&returnTo=${encodeURIComponent(returnTo)}`),
    });
    setSubmitting(false);
    if (resetError) {
      setError(resetError.message);
      return;
    }
    setStep("reset-sent");
  };

  const handleUpdatePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (password.length < 6) {
      setError(c.errPasswordLength);
      return;
    }
    if (password !== confirmPassword) {
      setError(c.errPasswordMismatch);
      return;
    }
    setSubmitting(true);
    const { error: updateError } = await supabase.auth.updateUser({ password });
    if (updateError) {
      setError(updateError.message);
      setSubmitting(false);
      return;
    }
    await supabase.auth.signOut();
    setPassword("");
    setConfirmPassword("");
    setSubmitting(false);
    setStep("password-updated");
  };

  const handleResendConfirmation = async () => {
    setError("");
    setResendingConfirmation(true);
    rememberPendingAuthReturnTo(returnTo);
    const { error: resendError } = await resendSignupConfirmation(
      email,
      getSignupConfirmationRedirectUrl(returnTo),
    );
    setResendingConfirmation(false);
    if (resendError) {
      setError(resendError);
      return;
    }
    setError(c.resentNotice);
  };

  const inputClass =
    "w-full h-12 px-4 rounded-md border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring/50 transition-shadow font-heading";

  if (step === "event-choice") {
    return (
      <div className="min-h-screen bg-background px-6 py-12 pt-28">
        <div className="mx-auto max-w-md rounded-2xl border-2 border-foreground bg-card p-7 shadow-[10px_10px_0_#ffc800] md:p-9">
          <p className="text-xs font-black uppercase tracking-[0.16em] text-blue-pop">Inscripción al encuentro</p>
          <h1 className="mt-3 text-3xl font-black leading-tight text-foreground">Reservá tu lugar para el 22 de julio</h1>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Para confirmar tu inscripción necesitás una cuenta. Elegí una opción y después vas directo al formulario del evento.
          </p>
          <div className="mt-7 grid gap-3">
            <Button variant="cta" size="cta" onClick={() => { setModeManuallyChosen(true); setError(""); setStep("signup"); }}>
              Crear una cuenta
            </Button>
            <Button variant="cta-outline" size="cta" onClick={() => { setModeManuallyChosen(true); setError(""); setStep("login"); }}>
              Ya tengo cuenta
            </Button>
          </div>
          <p className="mt-5 text-center text-xs text-muted-foreground">Miércoles 22 de julio · 18:00 a 20:00 · Casa INJU</p>
          <Link to="/" className="mt-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft size={14} /> Volver al inicio
          </Link>
        </div>
      </div>
    );
  }

  if (step === "reset-sent") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-6">
        <div className="max-w-sm w-full text-center">
          <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={40} className="text-foreground" />
          </div>
          <h1 className="text-2xl font-heading font-semibold text-foreground mb-3">{c.resetSentTitle}</h1>
          <p className="text-sm text-muted-foreground mb-8">{c.resetSentBody(email)}</p>
          <Button variant="cta-outline" size="cta" onClick={() => { setStep("login"); setError(""); }}>
            {c.backToLogin}
          </Button>
        </div>
      </div>
    );
  }

  if (step === "confirmation-sent") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-6">
        <div className="max-w-sm w-full text-center">
          <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={40} className="text-foreground" />
          </div>
          <h1 className="text-2xl font-heading font-semibold text-foreground mb-3">{c.confirmSentTitle}</h1>
          <p className="text-sm text-muted-foreground mb-3">{c.confirmSentBody(email, isEventRegistrationFlow)}</p>
          <p className="text-xs text-muted-foreground mb-8">{c.spamNote}</p>
          {error && (
            <p className={error === c.resentNotice ? "mb-4 text-sm text-foreground" : "mb-4 text-sm text-destructive"}>
              {error}
            </p>
          )}
          <div className="grid gap-3">
            <Button variant="cta" size="cta" onClick={handleResendConfirmation} disabled={resendingConfirmation}>
              {resendingConfirmation && <Loader2 size={16} className="animate-spin" />}
              {c.resendBtn}
            </Button>
            <Button variant="cta-outline" size="cta" onClick={() => { setStep("login"); setError(""); }}>
              {c.backToLogin}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (step === "password-updated") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-6">
        <div className="max-w-sm w-full text-center">
          <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={40} className="text-foreground" />
          </div>
          <h1 className="text-2xl font-heading font-semibold text-foreground mb-3">{c.passwordUpdatedTitle}</h1>
          <p className="text-sm text-muted-foreground mb-8">{c.passwordUpdatedBody}</p>
          <Button variant="cta" size="cta" onClick={() => { setStep("login"); setError(""); }}>
            {c.loginBtn}
          </Button>
        </div>
      </div>
    );
  }

  const title =
    step === "login"
      ? c.loginTitle
      : step === "signup"
        ? c.signupTitle
        : step === "forgot-password"
          ? c.forgotTitle
          : c.resetTitle;

  const subtitle =
    step === "login"
      ? c.loginSubtitle
      : step === "signup"
        ? c.signupSubtitle
        : step === "forgot-password"
          ? c.forgotSubtitle
          : c.resetSubtitle;

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-6 py-12">
      <div className="max-w-sm w-full">
        <Link to={backPath} className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-8">
          <ArrowLeft size={14} /> {c.back}
        </Link>

        <h1 className="text-2xl font-heading font-semibold text-foreground mb-1">{title}</h1>
        <p className="text-muted-foreground text-sm mb-8">{subtitle}</p>

        {(step === "login" || step === "signup") && (
          <>
            <button
              type="button"
              onClick={() => handleGoogleAuth(step === "signup")}
              disabled={submitting}
              className="w-full h-12 rounded-md border border-border bg-background text-foreground text-sm font-heading font-medium flex items-center justify-center gap-3 hover:bg-secondary transition-colors mb-6 disabled:opacity-50"
            >
              <GoogleIcon />
              {c.google}
            </button>

            <div className="flex items-center gap-3 mb-6">
              <div className="flex-1 h-px bg-border" />
              <span className="text-xs text-muted-foreground font-heading">{c.orEmail}</span>
              <div className="flex-1 h-px bg-border" />
            </div>
          </>
        )}

        <form
          onSubmit={
            step === "login"
              ? handleLoginSubmit
              : step === "signup"
                ? handleSignupSubmit
                : step === "forgot-password"
                  ? handleForgotPasswordSubmit
                  : handleUpdatePasswordSubmit
          }
          className="space-y-4"
        >
          {step === "signup" && (
            <div>
              <label htmlFor="auth-name" className="block text-sm font-heading font-medium text-foreground mb-1.5">
                {c.nameLabel}
              </label>
              <input
                id="auth-name"
                type="text"
                className={inputClass}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={c.namePlaceholder}
                autoComplete="name"
                required
              />
            </div>
          )}

          {step !== "reset-password" && (
            <div>
              <label htmlFor="auth-email" className="block text-sm font-heading font-medium text-foreground mb-1.5">
                {c.emailLabel}
              </label>
              <input
                id="auth-email"
                type="email"
                className={inputClass}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={c.emailPlaceholder}
                autoComplete="email"
                required
              />
            </div>
          )}

          {(step === "login" || step === "signup" || step === "reset-password") && (
            <div>
              <label htmlFor="auth-password" className="block text-sm font-heading font-medium text-foreground mb-1.5">
                {step === "reset-password" ? c.resetTitle : c.passwordLabel}
              </label>
              <input
                id="auth-password"
                type="password"
                className={inputClass}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete={step === "login" ? "current-password" : "new-password"}
                required
                minLength={step === "login" ? undefined : 6}
              />
            </div>
          )}

          {(step === "signup" || step === "reset-password") && (
            <div>
              <label htmlFor="auth-confirm-password" className="block text-sm font-heading font-medium text-foreground mb-1.5">
                {c.confirmPasswordLabel}
              </label>
              <input
                id="auth-confirm-password"
                type="password"
                className={inputClass}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete="new-password"
                required
                minLength={6}
              />
            </div>
          )}

          {error && <p className="text-destructive text-sm">{error}</p>}

          <Button type="submit" variant="cta" size="cta" className="w-full" disabled={submitting}>
            {submitting && <Loader2 size={16} className="animate-spin" />}
            {step === "login"
              ? c.loginBtn
              : step === "signup"
                ? c.signupBtn
                : step === "forgot-password"
                  ? c.sendResetBtn
                  : c.updatePasswordBtn}
          </Button>

          {step === "signup" && !classroomHost && (
            <p className="text-center text-xs leading-relaxed text-muted-foreground">
              {c.termsPrefix}{" "}
              <Link to="/terminos" className="underline underline-offset-4 hover:text-foreground">
                {c.termsLink}
              </Link>{" "}
              {c.termsAnd}{" "}
              <Link to="/privacidad" className="underline underline-offset-4 hover:text-foreground">
                {c.privacyLink}
              </Link>
              .
            </p>
          )}
        </form>

        <p className="text-sm text-muted-foreground text-center mt-6">
          {step === "login" ? (
            <>
              <button
                type="button"
                onClick={() => { setStep("forgot-password"); setError(""); }}
                className="text-foreground font-medium hover:underline"
              >
                {c.forgotLink}
              </button>
              <span className="mx-2">·</span>
              {c.noAccount}{" "}
              <button
                type="button"
                onClick={() => { setModeManuallyChosen(true); setStep("signup"); setError(""); }}
                className="text-foreground font-medium hover:underline"
              >
                {c.registerLink}
              </button>
            </>
          ) : (
            <>
              {c.hasAccount}{" "}
              <button
                type="button"
                onClick={() => { setModeManuallyChosen(true); setStep("login"); setError(""); }}
                className="text-foreground font-medium hover:underline"
              >
                {c.loginLink}
              </button>
            </>
          )}
        </p>
      </div>
    </div>
  );
};

export default AuthPage;
