"use client";

import styles from "./AuthFrame.module.css";

import { useEffect, useRef, useState } from "react";
import { forgotPassword } from "@/lib/api/auth.api";
import { getErrorMessage, getFieldErrors } from "@/lib/api-errors";
import { Button, Input, Label } from "@/components/ui";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { getSafeNext } from "@/lib/auth-redirect";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DEFAULT_RETRY_SECONDS = 60;

function retrySecondsFrom(error) {
  const value = Number(error?.retryAfter);
  return Number.isFinite(value) && value > 0 ? Math.ceil(value) : null;
}

export default function ForgotPasswordDialog({ open, onOpenChange, next = "/dashboard" }) {
  const [email, setEmail] = useState("");
  const [success, setSuccess] = useState(false);
  const [sentEmail, setSentEmail] = useState("");
  const [countdown, setCountdown] = useState(0);
  const [throttled, setThrottled] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setTimeout(() => setCountdown((current) => Math.max(0, current - 1)), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  const matchesSent = Boolean(sentEmail) && email.trim().toLowerCase() === sentEmail.toLowerCase();
  const lockedByCountdown = countdown > 0 && matchesSent;

  const requestLink = async (targetEmail) => {
    setLoading(true);
    setError("");
    setThrottled(false);
    try {
      const result = await forgotPassword(targetEmail);
      try {
        localStorage.setItem("auth-reset-next", getSafeNext(next));
      } catch {}
      const seconds = Number(result?.data?.retry_after);
      setSentEmail(targetEmail);
      setSuccess(true);
      setCountdown(
        Number.isFinite(seconds) && seconds > 0 ? Math.ceil(seconds) : DEFAULT_RETRY_SECONDS,
      );
    } catch (err) {
      const retry = retrySecondsFrom(err);
      if (err?.status === 429 || retry) {
        setSentEmail(targetEmail);
        setCountdown(retry ?? DEFAULT_RETRY_SECONDS);
        setThrottled(true);
      } else {
        setError(
          getFieldErrors(err).email ??
            getErrorMessage(err, "We couldn’t send the reset link. Please try again."),
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const submit = async (event) => {
    event.preventDefault();
    const target = email.trim();
    if (!emailPattern.test(target)) {
      setError("Enter a valid email address.");
      return;
    }
    if (countdown > 0 && target.toLowerCase() === sentEmail.toLowerCase()) {
      return;
    }
    await requestLink(target);
  };

  const resend = () => {
    if (countdown > 0 || loading || !sentEmail) return;
    requestLink(sentEmail);
  };

  const useDifferentEmail = () => {
    setSuccess(false);
    setError("");
    setThrottled(false);
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  const close = (nextState) => {
    onOpenChange(nextState);
    if (!nextState) {
      setSuccess(false);
      setError("");
      setThrottled(false);
    }
  };

  const waitMessage = throttled
    ? `Please wait ${countdown}s before requesting another link.`
    : countdown > 0
      ? `You can request another link in ${countdown}s.`
      : "";

  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogContent
        className={`${styles.panel} ${styles.recovery} sm:max-w-md motion-reduce:animate-none`}
        onOpenAutoFocus={(event) => {
          if (inputRef.current) {
            event.preventDefault();
            inputRef.current.focus();
          }
        }}
      >
        {success ? (
          <>
            <DialogHeader className="gap-1 pr-6">
              <DialogTitle>Check your inbox</DialogTitle>
              <DialogDescription className="pt-1 text-[13px] leading-[18px]">
                If an account exists for{" "}
                <span className="font-medium text-foreground">{sentEmail}</span>, we sent a reset
                link. Check your inbox and spam folder.
              </DialogDescription>
            </DialogHeader>
            {error ? (
              <p
                role="alert"
                className="rounded-lg border border-destructive/20 bg-destructive-bg px-3 py-2 text-[13px] text-destructive"
              >
                {error}
              </p>
            ) : (
              <p aria-live="polite" className="text-[13px] text-muted-foreground empty:hidden">
                {waitMessage}
              </p>
            )}
            <DialogFooter className="flex-col-reverse sm:flex-row">
              <Button variant="link" type="button" onClick={useDifferentEmail}>
                Use a different email
              </Button>
              <Button
                loadingLabel="Sending…"
                loading={loading}
                onClick={resend}
                disabled={loading || countdown > 0}
              >
                {countdown > 0 ? `Resend in ${countdown}s` : "Resend"}
              </Button>
            </DialogFooter>
          </>
        ) : (
          <>
            <DialogHeader className="gap-1 pr-6">
              <DialogTitle>Forgot password?</DialogTitle>
              <DialogDescription className="pt-1 text-[13px] leading-[18px]">
                Enter your account email and we&apos;ll send a reset link.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={submit} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="forgot-email">Email</Label>
                <Input
                  id="forgot-email"
                  ref={inputRef}
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  aria-invalid={!!error}
                  aria-describedby={error ? "forgot-email-error" : undefined}
                  required
                />
              </div>
              {error ? (
                <p
                  id="forgot-email-error"
                  role="alert"
                  className="rounded-lg border border-destructive/20 bg-destructive-bg px-3 py-2 text-[13px] text-destructive"
                >
                  {error}
                </p>
              ) : (
                <p aria-live="polite" className="text-[13px] text-muted-foreground empty:hidden">
                  {waitMessage}
                </p>
              )}
              <Button
                loadingLabel="Sending…"
                loading={loading}
                type="submit"
                disabled={loading || lockedByCountdown}
                className="w-full"
              >
                Send reset link
              </Button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
