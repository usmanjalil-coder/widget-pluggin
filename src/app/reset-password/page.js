"use client";

import AuthLogo from "@/components/auth/AuthLogo";

import ThemeToggle from "@/components/shared/ThemeToggle";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { Button, Input, Label } from "@/components/ui";
import ForgotPasswordDialog from "@/components/auth/ForgotPasswordDialog";
import { resetPassword } from "@/lib/api/auth.api";
import { getErrorMessage, getFieldErrors } from "@/lib/api-errors";

import { getSafeNext, loginUrl } from "@/lib/auth-redirect";

const rules = [
  (value) => value.length >= 8,
  (value) => /[A-Z]/.test(value),
  (value) => /\d/.test(value),
];

export default function ResetPasswordPage() {
  const router = useRouter();
  const [next, setNext] = useState("/dashboard");
  const [token, setToken] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [invalidLinkError, setInvalidLinkError] = useState("");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [forgotOpen, setForgotOpen] = useState(false);

  /* eslint-disable react-hooks/set-state-in-effect -- Read reset credentials from the browser URL after hydration. */
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    let storedNext = null;
    try {
      storedNext = localStorage.getItem("auth-reset-next");
    } catch {}
    setNext(getSafeNext(query.get("next") ?? storedNext));
    setToken(query.get("token") || "");
    setEmail(query.get("email") || "");
  }, []);
  const ready = !!token && !!email;
  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setFieldErrors({});
    if (!rules.every((rule) => rule(password))) {
      setFieldErrors({
        password: "Use at least 8 characters, including an uppercase letter and a number.",
      });
      return;
    }
    if (password !== confirm) {
      setFieldErrors({ password_confirmation: "Passwords do not match." });
      return;
    }
    setLoading(true);
    try {
      await resetPassword({ token, email, password, password_confirmation: confirm });
      try {
        localStorage.removeItem("auth-reset-next");
      } catch {}
      toast.success("Password updated successfully.");
      router.replace(loginUrl(next));
    } catch (err) {
      const code = err.code?.toLowerCase() ?? "";
      const fields = getFieldErrors(err);
      if (fields.token || code.includes("invalid_reset_token") || code.includes("expired")) {
        setInvalidLinkError(
          fields.token || "This password reset link is invalid or has expired.",
        );
      } else if (fields.email) {
        // The email comes from the URL and cannot be edited here.
        setInvalidLinkError(fields.email);
      } else if (fields.password || fields.password_confirmation) {
        setFieldErrors({
          password: fields.password,
          password_confirmation: fields.password_confirmation,
        });
      } else {
        setError(getErrorMessage(err, "Unable to reset your password. Please try again."));
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-muted px-4 py-8">
      <section
        className="w-full max-w-md rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8"
        aria-labelledby="reset-title"
      >
        <AuthLogo />
        <header className="mb-6 flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Account security</p>
            <h1 id="reset-title" className="mt-1 text-2xl font-semibold">
              Reset password
            </h1>
          </div>
          <ThemeToggle />
        </header>
        {!ready ? (
          <div className="space-y-4">
            <p className="rounded-xl border border-warning/20 bg-warning-bg p-3 text-sm text-warning-foreground">
              This reset link is incomplete or invalid. Request a new link to continue.
            </p>
            <Button asChild className="w-full">
              <Link href={loginUrl(next)}>Back to login</Link>
            </Button>
            <button
              type="button"
              onClick={() => setForgotOpen(true)}
              className="w-full text-sm font-medium text-primary"
            >
              Request a new link
            </button>
          </div>
        ) : invalidLinkError ? (
          <div className="space-y-4">
            <p
              role="alert"
              className="rounded-xl border border-destructive/20 bg-destructive-bg p-3 text-sm text-destructive"
            >
              {invalidLinkError}
            </p>
            <Button onClick={() => setForgotOpen(true)} className="w-full">
              Request a new link
            </Button>
            <Button variant="secondary" asChild className="w-full">
              <Link href={loginUrl(next)}>Back to login</Link>
            </Button>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Choose a new password for <span className="font-medium text-foreground">{email}</span>
              .
            </p>
            <div className="space-y-2">
              <Label htmlFor="reset-password">New password</Label>
              <div className="relative">
                <Input
                  id="reset-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    setFieldErrors((current) => ({ ...current, password: undefined }));
                  }}
                  required
                  aria-invalid={Boolean(fieldErrors.password)}
                  aria-describedby={
                    fieldErrors.password ? "reset-password-error" : "reset-password-rules"
                  }
                  className="pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  className="absolute inset-y-0 right-3 text-muted-foreground"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
              <ul id="reset-password-rules" className="space-y-1 text-xs text-muted-foreground">
                {["8 characters", "one uppercase letter", "one number"].map((label, index) => (
                  <li key={label} className={rules[index](password) ? "text-success" : ""}>
                    {rules[index](password) ? "✓" : "•"} {label}
                  </li>
                ))}
              </ul>
              {fieldErrors.password && (
                <p id="reset-password-error" role="alert" className="text-sm text-destructive">
                  {fieldErrors.password}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="reset-confirm">Confirm new password</Label>
              <div className="relative">
                <Input
                  id="reset-confirm"
                  type={showConfirm ? "text" : "password"}
                  autoComplete="new-password"
                  value={confirm}
                  onChange={(event) => {
                    setConfirm(event.target.value);
                    setFieldErrors((current) => ({ ...current, password_confirmation: undefined }));
                  }}
                  required
                  aria-invalid={Boolean(fieldErrors.password_confirmation)}
                  aria-describedby={
                    fieldErrors.password_confirmation ? "reset-confirm-error" : undefined
                  }
                  className="pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm((value) => !value)}
                  className="absolute inset-y-0 right-3 text-muted-foreground"
                  aria-label={showConfirm ? "Hide password" : "Show password"}
                >
                  {showConfirm ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
              {fieldErrors.password_confirmation && (
                <p id="reset-confirm-error" role="alert" className="text-sm text-destructive">
                  {fieldErrors.password_confirmation}
                </p>
              )}
            </div>
            {error && (
              <p
                role="alert"
                aria-live="polite"
                className="rounded-xl border border-destructive/20 bg-destructive-bg px-3 py-2 text-sm text-destructive"
              >
                {error}
              </p>
            )}
            <Button type="submit" disabled={loading} className="w-full">
              {loading ? "Updating…" : "Update password"}
            </Button>
          </form>
        )}
        <p className="mt-5 text-center text-sm text-muted-foreground">
          Remember your password?{" "}
          <Link href={loginUrl(next)} className="font-medium text-primary">
            Log in
          </Link>
        </p>
      </section>
      <ForgotPasswordDialog next={next} open={forgotOpen} onOpenChange={setForgotOpen} />
    </main>
  );
}
