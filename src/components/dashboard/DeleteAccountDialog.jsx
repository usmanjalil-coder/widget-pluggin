"use client";

import styles from "@/components/dashboard/PanelStyles.module.css";
import { useState } from "react";
import { Button, Input, Label } from "@/components/ui";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import PasswordInput from "@/components/shared/PasswordInput";
import { getErrorMessage, getFieldErrors } from "@/lib/api-errors";

const NOTICE =
  "Your subscription will be cancelled immediately, you will not be refunded for the remaining period, and your data will be permanently deleted within 30 days. Invoices are retained where required by law.";

export default function DeleteAccountDialog({
  open,
  email,
  hasPassword = true,
  onOpenChange,
  onDelete,
}) {
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState(false);

  const emailMatches =
    Boolean(email) &&
    confirmation.toLowerCase() === email.toLowerCase();
  const canSubmit = (!hasPassword || Boolean(password)) && emailMatches && !deleting;

  const close = () => {
    if (deleting) return;
    setPassword("");
    setConfirmation("");
    setError("");
    onOpenChange(false);
  };

  const submit = async (event) => {
    event.preventDefault();
    if (!canSubmit) return;
    setDeleting(true);
    setError("");
    try {
      await onDelete(hasPassword ? { password } : { confirmEmail: confirmation });
    } catch (requestError) {
      const fields = getFieldErrors(requestError);
      setError(
        fields.current_password ||
          fields.confirm_email ||
          getErrorMessage(requestError, "Could not delete your account. Please try again."),
      );
      setDeleting(false);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) close();
      }}
    >
      <DialogContent className={`${styles.surface} ${styles.overviewScale}`}>
        <DialogHeader>
          <DialogTitle>Delete account?</DialogTitle>
          <DialogDescription>{NOTICE}</DialogDescription>
        </DialogHeader>
        <form className="space-y-4" onSubmit={submit}>
          {hasPassword && (
            <div className="space-y-1.5">
              <Label htmlFor="delete-account-password">Current password</Label>
              <PasswordInput
                id="delete-account-password"
                autoComplete="current-password"
                value={password}
                disabled={deleting}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "delete-account-error" : undefined}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setError("");
                }}
              />
            </div>
          )}
          <div className="space-y-1.5">
            <Label htmlFor="delete-account-confirm">
              {hasPassword ? `Type ${email} to confirm` : "Type your email to confirm"}
            </Label>
            <Input
              id="delete-account-confirm"
              type="email"
              autoComplete="off"
              inputMode="email"
              value={confirmation}
              disabled={deleting}
              placeholder={email}
              aria-describedby="delete-account-confirm-help"
              onChange={(event) => {
                setConfirmation(event.target.value);
                setError("");
              }}
            />
            <p id="delete-account-confirm-help" className="text-xs text-muted-foreground">
              This action cannot be undone.
            </p>
          </div>
          {error && (
            <p
              id="delete-account-error"
              role="alert"
              className="rounded-xl border border-destructive/20 bg-destructive-bg px-3 py-2 text-sm text-destructive"
            >
              {error}
            </p>
          )}
          <DialogFooter equalActions>
            <Button type="button" variant="secondary" disabled={deleting} onClick={close}>
              Cancel
            </Button>
            <Button
              size="md"
              loadingLabel="Deleting…"
              loading={deleting}
              type="submit"
              variant="destructive"
              disabled={!canSubmit}
            >
              Delete account
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
