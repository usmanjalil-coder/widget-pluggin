"use client";

import { AUTH_TOKEN_KEY, removeAuthToken } from "@/lib/auth-storage";

import GoogleSignIn from "@/components/auth/GoogleSignIn";
import AuthFrame, { AuthHeading } from "@/components/auth/AuthFrame";
import PasswordInput from "@/components/shared/PasswordInput";

/* eslint-disable react-hooks/set-state-in-effect -- Preserve existing client-only query/storage synchronization in this visual-only change. */

import { Button, Input, Label } from "@/components/ui";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ForgotPasswordDialog from "@/components/auth/ForgotPasswordDialog";
import FullPageLoader from "@/components/shared/FullPageLoader";
import { completeLogin, getCurrentUser, login } from "@/lib/api/auth.api";
import { getErrorMessage } from "@/lib/api-errors";

import { getSafeNext } from "@/lib/auth-redirect";

export default function LoginPage() {
  const router = useRouter();
  const [next, setNext] = useState(null);
  const [plan, setPlan] = useState("free");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [forgotOpen, setForgotOpen] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const nextPlan = params.get("plan") || "free";
    setPlan(nextPlan);
    setNotice(params.get("deleted") === "1" ? "Your account deletion has started" : "");
    const rawNext = params.get("next");
    const destination = rawNext === null ? null : getSafeNext(rawNext);
    setNext(destination);

    if (!window.localStorage.getItem(AUTH_TOKEN_KEY)) {
      setCheckingSession(false);
      return;
    }

    let active = true;

    getCurrentUser()
      .then(() => {
        if (active) router.replace(getSafeNext(destination));
      })
      .catch(() => {
        removeAuthToken();
        if (active) setCheckingSession(false);
      });

    return () => {
      active = false;
    };
  }, [router]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const authResult = await login({ email, password });
      await completeLogin(authResult, router, getSafeNext(next));
    } catch (loginError) {
      setError(getErrorMessage(loginError, "Unable to sign in right now."));
    } finally {
      setLoading(false);
    }
  };

  if (checkingSession) return <FullPageLoader />;

  return (
    <AuthFrame>
      <AuthHeading eyebrow="Welcome back" title="Log in" />
      {notice && (
        <p
          role="status"
          className="rounded-lg border border-success/20 bg-success-bg px-3 py-2 type-body-sm text-success-foreground"
        >
          {notice}
        </p>
      )}

      <GoogleSignIn destination={getSafeNext(next)} />
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="login-email" className="mb-1.5 block">
            Email
          </Label>
          <Input
            id="login-email"
            autoComplete="email"
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="w-full"
            placeholder="you@company.com"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "login-error" : undefined}
          />
        </div>
        <div>
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <Label htmlFor="login-password">Password</Label>
            <Button variant="link" type="button" onClick={() => setForgotOpen(true)}>
              Forgot password?
            </Button>
          </div>
          <PasswordInput
            id="login-password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="w-full"
            placeholder="••••••••"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "login-error" : undefined}
          />
        </div>

        {error && (
          <p
            id="login-error"
            role="alert"
            className="rounded-xl border border-destructive/20 bg-destructive-bg px-3 py-2 type-meta text-destructive"
          >
            {error}
          </p>
        )}

        <Button
          loadingLabel="Signing in…"
          loading={loading}
          variant="primary"
          type="submit"
          disabled={loading}
          className="w-full"
        >
          Log in
        </Button>
      </form>

      <footer className="text-muted-foreground">
        No account yet?{" "}
        <Button asChild variant="link">
          <Link
            href={`/signup?plan=${encodeURIComponent(plan)}${next ? "&next=" + encodeURIComponent(next) : ""}`}
          >
            Create one
          </Link>
        </Button>
      </footer>
      <ForgotPasswordDialog next={next} open={forgotOpen} onOpenChange={setForgotOpen} />
    </AuthFrame>
  );
}
