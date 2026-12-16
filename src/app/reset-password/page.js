"use client";

import AuthFrame, { AuthHeading } from "@/components/auth/AuthFrame";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import PasswordInput from "@/components/shared/PasswordInput";
import { toast } from "sonner";
import { Button, Label } from "@/components/ui";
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
        setInvalidLinkError(fields.token || "This password reset link is invalid or has expired.");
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
    <AuthFrame>
      <AuthHeading eyebrow="Account security" title="Reset password">
        {ready && !invalidLinkError && (
          <p className="pt-1 text-muted-foreground">
            Choose a new password for <span className="font-medium text-foreground">{email}</span>.
          </p>
        )}
      </AuthHeading>
      {!ready ? (
        <div className="space-y-4">
          <p className="rounded-xl border border-warning/20 bg-warning-bg p-3 type-body-sm text-warning-foreground">
            This reset link is incomplete or invalid. Request a new link to continue.
          </p>
          <Button asChild className="w-full">
            <Link href={loginUrl(next)}>Back to login</Link>
          </Button>
          <Button
            variant="link"
            type="button"
            onClick={() => setForgotOpen(true)}
            className="w-full"
          >
            Request a new link
          </Button>
        </div>
      ) : invalidLinkError ? (
        <div className="space-y-4">
          <p
            role="alert"
            className="rounded-xl border border-destructive/20 bg-destructive-bg p-3 type-meta text-destructive"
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
          <div className="space-y-1.5">
            <Label htmlFor="reset-password">New password</Label>
            <PasswordInput
              id="reset-password"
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
            />
            <ul
              id="reset-password-rules"
              className="space-y-0.5 type-meta text-muted-foreground"
            >
              {["8 characters", "one uppercase letter", "one number"].map((label, index) => (
                <li key={label} className={rules[index](password) ? "text-success-foreground" : ""}>
                  {rules[index](password) ? "✓" : "•"} {label}
                </li>
              ))}
            </ul>
            {fieldErrors.password && (
              <p id="reset-password-error" role="alert" className="type-meta text-destructive">
                {fieldErrors.password}
              </p>
            )}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="reset-confirm">Confirm new password</Label>
            <PasswordInput
              id="reset-confirm"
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
            />
            {fieldErrors.password_confirmation && (
              <p id="reset-confirm-error" role="alert" className="type-meta text-destructive">
                {fieldErrors.password_confirmation}
              </p>
            )}
          </div>
          {error && (
            <p
              role="alert"
              aria-live="polite"
              className="rounded-xl border border-destructive/20 bg-destructive-bg px-3 py-2 type-meta text-destructive"
            >
              {error}
            </p>
          )}
          <Button
            loadingLabel="Updating…"
            loading={loading}
            type="submit"
            disabled={loading}
            className="w-full"
          >
            Update password
          </Button>
        </form>
      )}
      <footer className="text-muted-foreground">
        Remember your password?{" "}
        <Button asChild variant="link">
          <Link href={loginUrl(next)}>Log in</Link>
        </Button>
      </footer>
      <ForgotPasswordDialog next={next} open={forgotOpen} onOpenChange={setForgotOpen} />
    </AuthFrame>
  );
}
