"use client";

import { AUTH_TOKEN_KEY, removeAuthToken } from "@/lib/auth-storage";

import GoogleSignIn from "@/components/auth/GoogleSignIn";
import AuthFrame, { AuthHeading } from "@/components/auth/AuthFrame";
import PasswordInput from "@/components/shared/PasswordInput";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Check, LoaderCircle } from "lucide-react";
import { Button, Input, Label } from "@/components/ui";
import {
  register,
  verifyRegistration,
  resendRegistrationCode,
  establishAuthSession,
  getCurrentUser,
} from "@/lib/api/auth.api";
import { getErrorMessage, getFieldErrors } from "@/lib/api-errors";

import { getSafeNext, onboardingUrl } from "@/lib/auth-redirect";

const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRules = [
  ["8 characters", (value) => value.length >= 8],
  ["one uppercase letter", (value) => /[A-Z]/.test(value)],
  ["one lowercase letter", (value) => /[a-z]/.test(value)],
  ["one number", (value) => /\d/.test(value)],
];

function validationMessages(error) {
  const fields = getFieldErrors(error);
  return Object.fromEntries(Object.entries(fields).map(([field, message]) => [field, [message]]));
}

export default function SignupPage() {
  const [next, setNext] = useState(null);
  const inputRefs = useRef([]);
  const [plan, setPlan] = useState("free");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [step, setStep] = useState(1);
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [resendIn, setResendIn] = useState(0);

  /* eslint-disable react-hooks/set-state-in-effect -- Sync the selected plan from the browser URL after hydration. */
  useEffect(() => {
    const selectedPlan = new URLSearchParams(window.location.search).get("plan") || "free";
    setPlan(selectedPlan);
    const rawNext = new URLSearchParams(window.location.search).get("next");
    const destination = rawNext === null ? null : getSafeNext(rawNext);
    setNext(destination);

    if (!window.localStorage.getItem(AUTH_TOKEN_KEY)) return undefined;

    let active = true;
    getCurrentUser()
      .then(() => {
        if (!active) return;
        window.location.replace(
          destination ||
            (selectedPlan === "free"
              ? "/dashboard"
              : "/dashboard/billing?plan=" + encodeURIComponent(selectedPlan)),
        );
      })
      .catch(() => removeAuthToken());

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (step === 2) inputRefs.current[0]?.focus();
  }, [step]);

  useEffect(() => {
    if (!resendIn) return;
    const timer = setTimeout(() => setResendIn((current) => Math.max(0, current - 1)), 1000);
    return () => clearTimeout(timer);
  }, [resendIn]);

  const enterOtpStep = (seconds = 60) => {
    setStep(2);
    setOtp("");
    setError("");
    setResendIn(seconds);
  };
  const createAccount = async (event) => {
    event.preventDefault();
    setError("");
    setFieldErrors({});
    if (!validEmail.test(email.trim())) {
      setFieldErrors({ email: ["Enter a valid email address."] });
      return;
    }
    const missingRules = passwordRules
      .filter(([, check]) => !check(password))
      .map(([label]) => label);
    if (missingRules.length) {
      setFieldErrors({ password: [`Password must include ${missingRules.join(", ")}.`] });
      return;
    }
    if (password !== confirmPassword) {
      setFieldErrors({ password_confirmation: ["Passwords do not match."] });
      return;
    }
    setLoading(true);
    try {
      const result = await register({
        name,
        email: email.trim(),
        password,
        password_confirmation: confirmPassword,
        plan,
      });
      enterOtpStep(result.resend_available_in ?? 60);
    } catch (err) {
      const nextFieldErrors = validationMessages(err);
      setFieldErrors(nextFieldErrors);
      if (!Object.keys(nextFieldErrors).length) {
        setError(getErrorMessage(err, "Unable to create your account."));
      }
    } finally {
      setLoading(false);
    }
  };

  const finishVerify = async (code) => {
    if (loading || code.length !== 6) return;
    setLoading(true);
    setError("");
    let result;
    try {
      result = await verifyRegistration({ email: email.trim(), otp: code });
    } catch (err) {
      const detail = String(
        getFieldErrors(err).otp ||
          getErrorMessage(err, "That code doesn’t match. Please try again."),
      );
      const lowerDetail = detail.toLowerCase();
      if (lowerDetail.includes("expired"))
        setError("This code has expired. Request a new code to continue.");
      else if (lowerDetail.includes("locked"))
        setError("Too many incorrect attempts. Your code is locked; request a new one.");
      else setError(detail);
      setOtp("");
      inputRefs.current[0]?.focus();
      setLoading(false);
      return;
    }

    try {
      establishAuthSession(result);
      window.location.replace(
        onboardingUrl({ next, selectedPlanKey: result.data?.selectedPlanKey }),
      );
    } catch (err) {
      setError(
        getErrorMessage(
          err,
          "Your email was verified, but the session could not start. Please sign in.",
        ),
      );
      setLoading(false);
    }
  };

  const changeDigit = (index, raw) => {
    const digits = raw.replace(/\D/g, "");
    if (digits.length > 1) {
      const next = digits.slice(0, 6);
      setOtp(next);
      inputRefs.current[Math.min(next.length, 5)]?.focus();
      if (next.length === 6) finishVerify(next);
      return;
    }
    const next = `${otp.slice(0, index)}${digits}${otp.slice(index + 1)}`.slice(0, 6);
    setOtp(next);
    setError("");
    if (digits && index < 5) inputRefs.current[index + 1]?.focus();
    if (next.length === 6) finishVerify(next);
  };

  const resend = async () => {
    setLoading(true);
    setError("");
    try {
      const result = await resendRegistrationCode({ email: email.trim() });
      setResendIn(result.resend_available_in ?? 60);
      setOtp("");
      inputRefs.current[0]?.focus();
    } catch (err) {
      if (err.status === 429) {
        const retry = Number(err.retryAfter) || 60;
        setResendIn(retry);
        setError(getErrorMessage(err));
      } else setError(getErrorMessage(err, "Unable to resend the code."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthFrame signup compact={step === 1}>
      <div className="space-y-3">
        <AuthHeading
          eyebrow="Get started"
          title={step === 1 ? "Create account" : "Verify your email"}
        >
          {step === 2 && (
            <p className="pt-1 text-muted-foreground">
              Enter the 6-digit code sent to{" "}
              <span className="font-medium text-foreground">{email}</span>.
            </p>
          )}
        </AuthHeading>
        <ol aria-label="Sign up progress" className="flex items-center gap-3 type-meta font-medium">
          <li
            aria-current={step === 1 ? "step" : undefined}
            className="flex flex-1 items-center gap-1.5"
          >
            <span className="grid size-5 place-items-center rounded-full bg-primary type-meta text-primary-foreground">
              {step === 2 ? <Check aria-label="Completed" className="size-3.5" /> : 1}
            </span>
            Account
            <span className={step === 2 ? "h-px flex-1 bg-primary" : "h-px flex-1 bg-border"} />
          </li>
          <li
            aria-current={step === 2 ? "step" : undefined}
            className={
              "flex items-center gap-1.5 " +
              (step === 2 ? "text-foreground" : "text-muted-foreground")
            }
          >
            <span
              className={
                "grid size-5 place-items-center rounded-full type-meta " +
                (step === 2 ? "bg-primary text-primary-foreground" : "border bg-muted")
              }
            >
              2
            </span>
            Verify email
          </li>
        </ol>
      </div>
      {step === 1 && (
        <>
          <div className="rounded-md border border-primary/25 bg-accent px-3 py-2 type-meta font-medium text-accent-foreground">
            Selected plan: <span className="capitalize">{plan}</span>
          </div>
          <GoogleSignIn destination={getSafeNext(next)} />
        </>
      )}
      {step === 1 ? (
        <form onSubmit={createAccount} className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1">
              <Label htmlFor="register-name">Name</Label>
              <Input
                id="register-name"
                autoComplete="name"
                value={name}
                onChange={(event) => {
                  setName(event.target.value);
                  setFieldErrors((current) => ({ ...current, name: undefined }));
                }}
                placeholder="Your name"
                aria-invalid={!!fieldErrors.name?.length}
                aria-describedby={fieldErrors.name?.length ? "register-name-error" : undefined}
                required
              />
              {fieldErrors.name?.length > 0 && (
                <p id="register-name-error" role="alert" className="type-meta text-destructive">
                  {fieldErrors.name.join(" ")}
                </p>
              )}
            </div>
            <div className="space-y-1">
              <Label htmlFor="register-email">Work email</Label>
              <Input
                id="register-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setFieldErrors((current) => ({ ...current, email: undefined }));
                }}
                placeholder="hello@company.com"
                aria-invalid={!!fieldErrors.email?.length}
                aria-describedby={fieldErrors.email?.length ? "register-email-error" : undefined}
                required
              />
              {fieldErrors.email?.length > 0 && (
                <p id="register-email-error" role="alert" className="type-meta text-destructive">
                  {fieldErrors.email.join(" ")}
                </p>
              )}
            </div>
          </div>
          <div className="space-y-1">
            <Label htmlFor="register-password">Password</Label>
            <PasswordInput
              id="register-password"
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                setFieldErrors((current) => ({ ...current, password: undefined }));
              }}
              placeholder="Create a password"
              aria-invalid={!!fieldErrors.password?.length}
              aria-describedby={
                fieldErrors.password?.length ? "register-password-error" : undefined
              }
              required
            />
            <ul className="grid grid-cols-2 gap-x-3 gap-y-0.5 pt-1 type-meta text-muted-foreground">
              {passwordRules.map(([label, check]) => (
                <li key={label} className={check(password) ? "text-success-foreground" : ""}>
                  {check(password) ? "✓" : "•"} {label}
                </li>
              ))}
            </ul>
            {fieldErrors.password?.length > 0 && (
              <p id="register-password-error" role="alert" className="type-meta text-destructive">
                {fieldErrors.password.join(" ")}
              </p>
            )}
          </div>
          <div className="space-y-1">
            <Label htmlFor="register-confirm">Confirm password</Label>
            <PasswordInput
              id="register-confirm"
              type="password"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(event) => {
                setConfirmPassword(event.target.value);
                setFieldErrors((current) => ({
                  ...current,
                  password_confirmation: undefined,
                  password: undefined,
                }));
              }}
              placeholder="Re-enter your password"
              aria-invalid={!!fieldErrors.password_confirmation?.length}
              aria-describedby={
                fieldErrors.password_confirmation?.length ? "register-confirm-error" : undefined
              }
              required
            />
            {fieldErrors.password_confirmation?.length > 0 && (
              <p id="register-confirm-error" role="alert" className="type-meta text-destructive">
                {fieldErrors.password_confirmation.join(" ")}
              </p>
            )}
          </div>
          {Object.entries(fieldErrors)
            .filter(
              ([field, messages]) =>
                !["name", "email", "password", "password_confirmation"].includes(field) &&
                messages?.length,
            )
            .map(([field, messages]) => (
              <p key={field} role="alert" className="type-meta text-destructive">
                {messages.join(" ")}
              </p>
            ))}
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
            loadingLabel="Creating…"
            loading={loading}
            type="submit"
            disabled={loading}
            className="w-full"
          >
            Create account
          </Button>
        </form>
      ) : (
        <form
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            finishVerify(otp);
          }}
        >
          <fieldset className="mx-auto w-full min-w-0 max-w-[20.5rem]">
            <legend className="mx-auto mb-2 type-body-sm font-medium">Verification code</legend>
            <div className="grid grid-cols-6 gap-2">
              {Array.from({ length: 6 }, (_, index) => (
                <Input
                  key={index}
                  ref={(node) => {
                    inputRefs.current[index] = node;
                  }}
                  aria-label={`Verification code digit ${index + 1}`}
                  autoComplete={index === 0 ? "one-time-code" : "off"}
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={1}
                  value={otp[index] || ""}
                  onChange={(event) => changeDigit(index, event.target.value)}
                  onPaste={(event) => {
                    event.preventDefault();
                    changeDigit(index, event.clipboardData.getData("text"));
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "Backspace" && !otp[index] && index > 0)
                      inputRefs.current[index - 1]?.focus();
                  }}
                  placeholder="•"
                  aria-invalid={Boolean(error)}
                  className="type-card-title px-0 text-center font-semibold"
                />
              ))}
            </div>
          </fieldset>
          {loading && (
            <p className="flex items-center gap-2 text-muted-foreground" role="status">
              <LoaderCircle className="size-4 animate-spin" /> Verifying code…
            </p>
          )}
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
            loading={loading}
            type="submit"
            disabled={loading || otp.length !== 6}
            className="w-full"
          >
            Verify and continue
          </Button>
          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-0">
            <span className="text-muted-foreground">Didn&apos;t receive a code?</span>
            <Button
              variant="link"
              type="button"
              onClick={resend}
              disabled={loading || resendIn > 0}
            >
              {resendIn ? `Resend code in ${resendIn}s` : "Resend code"}
            </Button>
          </div>
        </form>
      )}
      <footer className="text-muted-foreground">
        {step === 2 ? (
          <>
            Wrong email?{" "}
            <Button
              variant="link"
              type="button"
              disabled={loading}
              onClick={() => {
                setStep(1);
                setPassword("");
                setConfirmPassword("");
                setOtp("");
                setError("");
              }}
            >
              Go back
            </Button>
          </>
        ) : (
          <>
            Already have an account?{" "}
            <Button asChild variant="link">
              <Link
                href={`/login?plan=${encodeURIComponent(plan)}${next ? "&next=" + encodeURIComponent(next) : ""}`}
              >
                Log in
              </Link>
            </Button>
          </>
        )}
      </footer>
    </AuthFrame>
  );
}
