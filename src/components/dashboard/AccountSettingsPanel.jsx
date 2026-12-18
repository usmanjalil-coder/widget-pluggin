"use client";

import styles from "@/components/dashboard/PanelStyles.module.css";
import PanelLoading from "@/components/shared/PanelLoading";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Bell, KeyRound, Shield, Trash2, UserRound } from "lucide-react";
import { toast } from "sonner";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button, Card, EmptyState, Input, Label, Switch } from "@/components/ui";
import { forgotPassword } from "@/lib/api/auth.api";
import { getErrorMessage, getFieldErrors } from "@/lib/api-errors";
import PasswordInput from "@/components/shared/PasswordInput";
import PageHeader from "@/components/shared/PageHeader";
import ApiKeysSection from "./ApiKeysSection";
import BotSaveBar from "./BotSaveBar";
import DeleteAccountDialog from "./DeleteAccountDialog";
import { CONTACT_EMAIL } from "@/config/constants";

const sections = [
  { key: "profile", label: "Profile", icon: UserRound },
  { key: "security", label: "Security", icon: Shield },
  { key: "notifications", label: "Notifications", icon: Bell },
  { key: "api-keys", label: "API keys", icon: KeyRound },
  { key: "danger", label: "Danger zone", icon: Trash2 },
];

function SettingsNav({ active, onChange }) {
  return (
    <nav
      aria-label="Settings sections"
      className="flex min-w-0 gap-1 overflow-x-auto lg:col-span-3 lg:flex-col lg:overflow-visible"
    >
      {sections.map(({ key, label, icon: Icon }) => (
        <a
          key={key}
          href={`#${key}`}
          aria-current={active === key ? "page" : undefined}
          onClick={(event) => {
            event.preventDefault();
            window.history.pushState(null, "", `#${key}`);
            onChange(key);
          }}
          className={`${styles.accountLink} flex min-h-11 shrink-0 items-center gap-2.5 rounded-md border border-transparent px-3 text-[13px] leading-[18px] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring motion-safe:transition-colors lg:min-h-9`}
        >
          <Icon className="size-[18px] shrink-0" aria-hidden="true" />
          {label}
        </a>
      ))}
    </nav>
  );
}
const preferences = [
  {
    key: "newLead",
    label: "New lead captured",
    description: "Email me when your bot captures a lead.",
  },
  { key: "usageWarning", label: "Plan limit", description: "Email me when usage reaches 80%." },
  {
    key: "weeklySummary",
    label: "Weekly summary",
    description: "A short recap of conversations and leads.",
  },
];
const emptyPasswords = { currentPassword: "", newPassword: "", confirmPassword: "" };
const initials = (name) =>
  (name || "")
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
const editable = (data) => ({
  name: data?.name || "",
  notifications: data?.notifications || {},
});

function passwordStrength(value) {
  const variety = [/[a-z]/, /[A-Z]/, /\d/, /[^a-zA-Z0-9]/].filter((pattern) =>
    pattern.test(value),
  ).length;
  if (value.length >= 12 && variety >= 3) return { label: "Strong", bars: 3, color: "bg-success" };
  if (value.length >= 8 && variety >= 3) return { label: "OK", bars: 2, color: "bg-primary" };
  return { label: "Weak", bars: 1, color: "bg-warning" };
}

export default function AccountSettingsPanel({
  account,
  planName,
  planKey,
  planLoading,
  onPlanRetry,
  loading,
  error,
  onRetry,
  onSave,
  onPassword,
  onDeleteAccount,
}) {
  const [active, setActive] = useState("profile");
  const [draft, setDraft] = useState(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [passwords, setPasswords] = useState(emptyPasswords);
  const [passwordErrors, setPasswordErrors] = useState({});
  const [passwordSuccess, setPasswordSuccess] = useState("");
  const [needsSetup, setNeedsSetup] = useState(false);
  const [passwordSaving, setPasswordSaving] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [saveFieldErrors, setSaveFieldErrors] = useState({});

  useEffect(() => {
    const syncHash = () => {
      const key = window.location.hash.slice(1);
      setActive(sections.some((section) => section.key === key) ? key : "profile");
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    window.addEventListener("popstate", syncHash);
    return () => {
      window.removeEventListener("hashchange", syncHash);
      window.removeEventListener("popstate", syncHash);
    };
  }, []);

  const data = draft || account;
  const waiting = !data && (loading || Boolean(error));
  const feedback = (height) => (
    <PanelLoading inline className={height} onRetry={error ? onRetry : undefined} />
  );
  const dirty = Boolean(
    draft && JSON.stringify(editable(draft)) !== JSON.stringify(editable(account)),
  );
  const editableSection = active === "profile" || active === "notifications";
  const passwordValid = Boolean(
    passwords.currentPassword &&
    passwords.newPassword.length >= 8 &&
    passwords.newPassword.length <= 255 &&
    /[a-z]/.test(passwords.newPassword) &&
    /[A-Z]/.test(passwords.newPassword) &&
    /\d/.test(passwords.newPassword) &&
    passwords.newPassword !== passwords.currentPassword &&
    passwords.newPassword === passwords.confirmPassword,
  );
  const strength = passwordStrength(passwords.newPassword);
  const profileValid = Boolean(data?.name?.trim() && data.name.length <= 80);
  const joined = account?.createdAt || account?.created_at;
  const memberSince =
    joined && !Number.isNaN(new Date(joined).getTime())
      ? new Date(joined).toLocaleDateString(undefined, { month: "long", year: "numeric" })
      : null;

  const update = (patch) => {
    setDraft((current) => ({ ...(current || account), ...patch }));
    setSaveError("");
    setSaveFieldErrors({});
  };
  const save = async () => {
    if (!dirty || !profileValid || saving) return;
    setSaving(true);
    setSaveError("");
    setSaveFieldErrors({});
    try {
      const saved = await onSave(editable(data));
      setDraft(saved);
      toast.success("Settings saved.");
    } catch (requestError) {
      const fields = getFieldErrors(requestError);
      setSaveFieldErrors(fields);
      // Only "name" is shown inline; anything else gets a form-level message.
      const leftover = Object.entries(fields).filter(([field]) => field !== "name");
      setSaveError(
        leftover.length
          ? leftover[0][1]
          : Object.keys(fields).length
            ? ""
            : getErrorMessage(requestError, "Could not save your settings."),
      );
    } finally {
      setSaving(false);
    }
  };
  const submitPassword = async (event) => {
    event.preventDefault();
    if (!passwordValid || passwordSaving) return;
    setPasswordErrors({});
    setPasswordSuccess("");
    setPasswordSaving(true);
    try {
      await onPassword(passwords);
      setPasswords(emptyPasswords);
      setPasswordSuccess("Password updated successfully.");
    } catch (requestError) {
      if (requestError.code === "password_not_set") {
        setNeedsSetup(true);
        setPasswords(emptyPasswords);
        return;
      }
      const fields = getFieldErrors(requestError);
      setPasswordErrors({
        currentPassword: fields.current_password,
        newPassword: fields.password,
        confirmPassword: fields.password_confirmation,
        form: Object.keys(fields).length
          ? ""
          : getErrorMessage(requestError, "Could not update password."),
      });
    } finally {
      setPasswordSaving(false);
    }
  };

  return (
    <div className={`${styles.surface} ${styles.account} mx-auto -mt-3 max-w-[1000px] space-y-5 ${editableSection ? "pb-24" : ""}`}>
      <PageHeader
        title="Settings"
        description="Manage your account and notification preferences."
      />
      {!data && !loading && !error ? (
        <EmptyState className={styles.empty} title="Account unavailable" body="Please retry loading your account." />
      ) : (
        <div className="grid min-w-0 items-start gap-4 lg:grid-cols-12 lg:gap-5">
          <SettingsNav active={active} onChange={setActive} />
          <div className="min-w-0 lg:col-span-9">
            {active === "profile" && (
              <section aria-label="Profile" className="space-y-4">
                <Card titleAs="h2" title="Profile" subtitle="Your personal details and account email.">
                  <div className="space-y-5">
                    {waiting ? feedback("min-h-11") : (
                    <div className="flex items-center gap-3">
                      <Avatar className="size-11">
                        <AvatarFallback className="bg-sidebar-accent text-[15px] font-semibold text-sidebar-accent-foreground">
                          {initials(data.name)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0">
                        <p className="break-words text-sm font-semibold">{data.name}</p>
                        {memberSince && (
                          <p className="text-xs text-muted-foreground">
                            Member since {memberSince}
                          </p>
                        )}
                      </div>
                    </div>
                    )}
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <Label htmlFor="account-name">Name</Label>
                        <Input
                          id="account-name"
                          autoComplete="name"
                          maxLength={80}
                          value={data?.name ?? ""}
                          disabled={waiting || saving}
                          aria-invalid={Boolean(saveFieldErrors.name)}
                          aria-describedby={saveFieldErrors.name ? "account-name-error" : undefined}
                          onChange={(event) => update({ name: event.target.value })}
                        />
                        {saveFieldErrors.name && (
                          <p id="account-name-error" role="alert" className="text-sm text-destructive">
                            {saveFieldErrors.name}
                          </p>
                        )}
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="account-email">Email</Label>
                        <Input
                          id="account-email"
                          type="email"
                          autoComplete="email"
                          maxLength={254}
                          value={data?.email ?? ""}
                          disabled={waiting}
                          readOnly
                          aria-readonly="true"
                          aria-describedby="email-help"
                          className="cursor-not-allowed text-muted-foreground"
                        />
                        <p
                          id="email-help"
                          className="text-xs text-muted-foreground"
                        >
                          To change your email, contact{" "}
                          <a
                            href={`mailto:${CONTACT_EMAIL}`}
                            className="font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            {CONTACT_EMAIL}
                          </a>
                          .
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-4 border-t pt-4">
                      {planLoading || onPlanRetry ? (
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          Plan: <PanelLoading inline onRetry={onPlanRetry} label="Plan" className="min-w-10" />
                        </div>
                      ) : (
                        <p className="text-[13px] text-muted-foreground">
                          {planName ? (
                            <>
                              Plan: <span className="ml-1 text-sm font-semibold text-foreground">{planName}</span>
                            </>
                          ) : (
                            "Plan details unavailable"
                          )}
                        </p>
                      )}
                      <Button asChild variant="link">
                        <Link href="/dashboard/billing">Manage plan</Link>
                      </Button>
                    </div>
                  </div>
                </Card>
              </section>
            )}
            {active === "security" && (
              <section aria-label="Security">
                <Card titleAs="h2" title="Password" subtitle="Keep your account secure with a unique password.">
                  {waiting ? feedback("min-h-80") : account.has_password === false || needsSetup ? (
                    <div className="space-y-3">
                      <p>You signed in with Google, so you don&apos;t have a password yet. Use Forgot password to set one.</p>
                      <Button
                        loading={passwordSaving}
                        disabled={passwordSaving}
                        onClick={async () => {
                          setPasswordSaving(true);
                          setPasswordSuccess("");
                          setPasswordErrors({});
                          try {
                            await forgotPassword(account.email);
                            setPasswordSuccess("Check your email for a password reset link.");
                          } catch (sendError) {
                            setPasswordErrors({
                              form: getErrorMessage(
                                sendError,
                                "Could not send the email. Please try again.",
                              ),
                            });
                          } finally {
                            setPasswordSaving(false);
                          }
                        }}
                      >
                        Send password setup email
                      </Button>
                      <p role="status">{passwordSuccess || passwordErrors.form}</p>
                    </div>
                  ) : <form className="max-w-[440px] space-y-4" onSubmit={submitPassword}>
                    {["currentPassword", "newPassword", "confirmPassword"].map((key) => (
                      <div key={key} className="space-y-1.5">
                        <Label htmlFor={key}>
                          {key === "currentPassword"
                            ? "Current password"
                            : key === "newPassword"
                              ? "New password"
                              : "Confirm new password"}
                        </Label>
                        <PasswordInput
                          id={key}
                          autoComplete={
                            key === "currentPassword" ? "current-password" : "new-password"
                          }
                          value={passwords[key]}
                          disabled={passwordSaving}
                          maxLength={key === "currentPassword" ? undefined : 255}
                          aria-invalid={Boolean(passwordErrors[key])}
                          aria-describedby={
                            passwordErrors[key]
                              ? `${key}-error`
                              : key === "newPassword"
                                ? "password-hint"
                                : undefined
                          }
                          onChange={(event) => {
                            setPasswords((current) => ({ ...current, [key]: event.target.value }));
                            setPasswordErrors({});
                            setPasswordSuccess("");
                          }}
                        />
                        {passwordErrors[key] && (
                          <p id={`${key}-error`} className="text-sm text-destructive" role="alert">
                            {passwordErrors[key]}
                          </p>
                        )}
                        {key === "newPassword" && (
                          <>
                            <p id="password-hint" className="text-xs text-pretty text-muted-foreground">
                              At least 8 characters, with uppercase and lowercase letters and a
                              number. Use a different password from your current one.
                            </p>
                            <div className="empty:hidden" aria-live="polite">
                              {passwords.newPassword && (
                                <div className="flex items-center gap-3">
                                  <div className="flex w-24 gap-1" aria-hidden="true">
                                    {[1, 2, 3].map((bar) => (
                                      <span
                                        key={bar}
                                        className={`h-1 flex-1 rounded-full ${bar <= strength.bars ? strength.color : "bg-muted"}`}
                                      />
                                    ))}
                                  </div>
                                  <span className="text-[13px] text-muted-foreground">
                                    {strength.label}
                                  </span>
                                </div>
                              )}
                            </div>
                          </>
                        )}
                        {key === "confirmPassword" &&
                          passwords.confirmPassword &&
                          passwords.newPassword !== passwords.confirmPassword && (
                            <p className="text-[13px] text-destructive">New passwords do not match.</p>
                          )}
                      </div>
                    ))}
                    {passwordErrors.form && (
                      <p role="alert" className="text-sm text-destructive">
                        {passwordErrors.form}
                      </p>
                    )}
                    {passwordSuccess && (
                      <p role="status" className="text-sm text-success-foreground">
                        {passwordSuccess}
                      </p>
                    )}
                    <Button
                      loadingLabel="Updating…"
                      loading={passwordSaving}
                      className="mt-1"
                      type="submit"
                      disabled={!passwordValid || passwordSaving}
                    >
                      Update password
                    </Button>
                  </form>}
                </Card>
              </section>
            )}
            {active === "notifications" && (
              <section aria-label="Notifications">
                <Card titleAs="h2" title="Email notifications" subtitle="Choose which updates you receive.">
                  {waiting && error && feedback("min-h-10")}
                  <div className="divide-y divide-border">
                    {preferences.map(({ key, label, description }) => (
                      <div
                        key={key}
                        className="flex items-center justify-between gap-5 py-4 first:pt-0"
                      >
                        <div className="min-w-0">
                          <Label className="cursor-pointer font-medium" htmlFor={`notification-${key}`}>
                            {label}
                          </Label>
                          <p
                            id={`notification-${key}-help`}
                            className="mt-0.5 text-[13px] leading-[18px] text-muted-foreground"
                          >
                            {description}
                          </p>
                        </div>
                        {waiting ? (loading && <PanelLoading inline className="min-h-6 min-w-10" label={label} />) : <Switch
                          className={styles.preferenceSwitch}
                          id={`notification-${key}`}
                          aria-label={label}
                          aria-describedby={`notification-${key}-help`}
                          checked={Boolean(data.notifications?.[key])}
                          disabled={saving}
                          onChange={(value) =>
                            update({ notifications: { ...data.notifications, [key]: value } })
                          }
                        />}
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-col items-start gap-1 border-t pt-4 text-[13px] leading-[18px] sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                    <p className="text-muted-foreground">
                      Per-bot recipients are set in each bot&apos;s Settings.
                    </p>
                    <Button asChild variant="link">
                      <Link href="/dashboard/bots">Open Bots</Link>
                    </Button>
                  </div>
                </Card>
              </section>
            )}
            {active === "api-keys" && (
              waiting || onPlanRetry ? (
                <PanelLoading title="API keys" subtitle="Manage server-to-server keys for the direct chat API."
                  className="min-h-72" onRetry={waiting ? (error ? onRetry : undefined) : onPlanRetry} />
              ) : <ApiKeysSection planKey={planKey} planLoading={planLoading} />
            )}
            {active === "danger" && (
              <section aria-label="Danger zone">
                <Card className="space-y-4 border-destructive/40">
                  <div className="space-y-1">
                    <h2 className="text-base leading-6 font-semibold tracking-[-0.01em] text-destructive">
                      Delete account
                    </h2>
                    <p className="text-[13px] leading-[18px] text-pretty text-muted-foreground">
                      Deleting your account cancels your subscription and permanently removes your
                      bots, knowledge sources, conversations and leads. This cannot be undone.
                    </p>
                  </div>
                  {waiting && feedback("min-h-12")}
                  <Button disabled={waiting} variant="destructive" onClick={() => setDeleteOpen(true)}>
                    Delete account
                  </Button>
                  <DeleteAccountDialog
                    open={deleteOpen}
                    email={account?.email || ""}
                    hasPassword={account?.has_password !== false}
                    onOpenChange={setDeleteOpen}
                    onDelete={onDeleteAccount}
                  />
                </Card>
              </section>
            )}
            {saveError && editableSection && (
              <p role="alert" className="mt-4 text-sm text-destructive">
                {saveError}
              </p>
            )}
          </div>
        </div>
      )}
      {editableSection && (!error || data) && (
        <BotSaveBar
          dirty={dirty}
          saving={saving}
          loading={loading || !data}
          invalid={!profileValid}
          onDiscard={() => {
            setDraft(null);
            setSaveError("");
            setSaveFieldErrors({});
          }}
          onSave={save}
        />
      )}
    </div>
  );
}
