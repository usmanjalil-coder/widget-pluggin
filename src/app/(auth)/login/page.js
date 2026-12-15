"use client";

import { AUTH_TOKEN_KEY, removeAuthToken } from "@/lib/auth-storage";

import GoogleSignIn from "@/components/auth/GoogleSignIn";
import AuthLogo from "@/components/auth/AuthLogo";

import ThemeToggle from "@/components/shared/ThemeToggle";
import PasswordInput from "@/components/shared/PasswordInput";

/* eslint-disable react-hooks/set-state-in-effect -- Preserve existing client-only query/storage synchronization in this visual-only change. */

import { Button, Input, Label } from "@/components/ui";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AuthShowcase from "@/components/auth/AuthShowcase";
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
    setNotice(
      params.get("deleted") === "1" ? "Your account deletion has started" : "",
    );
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
    <main className="min-h-screen bg-muted">
      <div className="mx-auto grid min-h-screen max-w-6xl items-center gap-8 px-4 py-8 lg:grid-cols-[0.9fr_1.1fr]">
        <AuthShowcase
          title="Your website assistant, ready to help"
          description="Answer questions and capture leads with the content you already have."
          items={["Answer from your own docs", "Capture leads and requests", "Match your brand"]}
        />

        <div className="order-1 mx-auto w-full max-w-md rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
          <AuthLogo />
          <div className="mb-6 flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Welcome back</p>
              <h1 className="text-2xl font-semibold text-foreground">Log in</h1>
            </div>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Link href="/" className="text-sm font-medium text-primary">
                Back to home
              </Link>
            </div>
          </div>

          {notice && (
            <p
              role="status"
              className="mb-4 rounded-xl border border-success/20 bg-success-bg px-3 py-2 text-sm text-success-foreground"
            >
              {notice}
            </p>
          )}

          <GoogleSignIn destination={getSafeNext(next)} />
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label className="mb-1 block text-sm font-medium text-foreground">Email</Label>
              <Input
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
              <Label
                htmlFor="login-password"
                className="mb-1 block text-sm font-medium text-foreground"
              >
                Password
              </Label>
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
            <div className="-mt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setForgotOpen(true)}
                className="text-sm font-medium text-primary underline-offset-4 hover:underline"
              >
                Forgot password?
              </button>
            </div>

            {error && (
              <p
                id="login-error"
                role="alert"
                className="rounded-xl border border-destructive/20 bg-destructive-bg px-3 py-2 text-sm text-destructive"
              >
                {error}
              </p>
            )}

            <Button variant="primary" type="submit" disabled={loading} className="w-full">
              {loading ? "Signing in…" : "Log in"}
            </Button>
          </form>

          <p className="mt-5 text-center text-sm text-muted-foreground">
            No account yet?{" "}
            <Link
              href={`/signup?plan=${encodeURIComponent(plan)}${next ? "&next=" + encodeURIComponent(next) : ""}`}
              className="font-medium text-primary"
            >
              Create one
            </Link>
          </p>
        </div>
      </div>
      <ForgotPasswordDialog next={next} open={forgotOpen} onOpenChange={setForgotOpen} />
    </main>
  );
}
