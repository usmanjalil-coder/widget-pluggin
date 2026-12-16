"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Button, Card, Input, Label, Select, Switch, Textarea } from "@/components/ui";
import { RequiredIndicator } from "@/components/ui/label";
import PanelLoading from "@/components/shared/PanelLoading";
import { BOT_PURPOSES, botPurpose } from "@/components/shared/BotPurposeField";
import BotSaveBar from "./BotSaveBar";
import BookingSettingsEditor from "./BookingSettingsEditor";
import AllowedDomains from "./AllowedDomains";
import styles from "./BotSettings.module.css";

const replyLanguages = [
  ["auto", "Auto-detect (English default)"],
  ["ar", "Arabic"],
  ["bn", "Bengali"],
  ["zh", "Chinese"],
  ["nl", "Dutch"],
  ["en", "English"],
  ["fr", "French"],
  ["de", "German"],
  ["hi", "Hindi"],
  ["it", "Italian"],
  ["ja", "Japanese"],
  ["ko", "Korean"],
  ["pt", "Portuguese"],
  ["ru", "Russian"],
  ["es", "Spanish"],
  ["tr", "Turkish"],
  ["ur", "Urdu"],
];

const sections = [
  ["general", "General", "min-h-[46rem] sm:min-h-[36rem]", "Bot purpose, status, limits, and regional preferences."],
  ["rules", "Assistant rules", "min-h-60", "Instructions for tone, boundaries, and fallback answers."],
  ["domains", "Allowed domains", "min-h-64", "Websites authorized to load this bot\u2019s widget."],
  ["notifications", "Notifications", "min-h-56", "Email alerts when a visitor submits a lead or booking."],
  ["danger", "Danger zone", "min-h-44 md:min-h-28", "Deleting this bot permanently removes its knowledge sources, conversation history, and widget configuration."],
];

function toList(value) {
  if (Array.isArray(value)) return value;
  if (typeof value !== "string") return [];
  return value.split(",").map((item) => item.trim()).filter(Boolean);
}

function SectionNav() {
  const [active, setActive] = useState("general");
  const nav = useRef(null);
  useEffect(() => {
    const cards = sections.map(([id]) => document.getElementById("sec-" + id));
    function track() {
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const top = parseFloat(getComputedStyle(cards[0]).scrollMarginTop) + 2;
      const index = cards.findLastIndex((card) => card.getBoundingClientRect().top <= top);
      const focused = cards.findIndex((card) => card.contains(document.activeElement)
        && card.getBoundingClientRect().top >= top - 2);
      const current = bottom ? (focused < 0 ? cards.length - 1 : focused) : Math.max(0, index);
      setActive(sections[current][0]);
    }
    track();
    window.addEventListener("scroll", track, { passive: true });
    window.addEventListener("resize", track);
    return () => {
      window.removeEventListener("scroll", track);
      window.removeEventListener("resize", track);
    };
  }, []);
  useEffect(() => {
    const bar = nav.current;
    const current = bar.querySelector('[aria-current="location"]');
    if (bar.scrollWidth > bar.clientWidth) {
      bar.scrollLeft = current.offsetLeft - (bar.clientWidth - current.offsetWidth) / 2;
    }
  }, [active]);
  return (
    <nav aria-label="On this page" ref={nav} className={styles.nav}>
      <span className="hidden px-2 py-1 text-[11px] font-medium tracking-wide text-muted-foreground uppercase lg:block">
        On this page
      </span>
      {sections.map(([id, name]) => (
        <Button
          variant="ghost"
          key={id}
          type="button"
          aria-controls={"sec-" + id}
          aria-current={active === id ? "location" : undefined}
          onClick={() => {
            const card = document.getElementById("sec-" + id);
            card.focus({ preventScroll: true });
            card.scrollIntoView({ block: "start" });
            setActive(id);
          }}
        >
          {name}
        </Button>
      ))}
    </nav>
  );
}

function Section({ id, children, className = "" }) {
  return (
    <Card id={"sec-" + id} role="region" tabIndex={-1} aria-labelledby={id + "-title"}
      className={`${className} p-4 md:p-5 ${id === "danger" ? styles.danger : ""}`}>
      {children}
    </Card>
  );
}

function Toggle({ id, label, hint, error, ...props }) {
  return (
    <div className="flex items-center justify-between gap-3 border-t pt-3">
      <div>
        <Label htmlFor={id}>{label}</Label>
        {hint && <p id={id + "-help"} className="mt-0.5 text-[13px] text-muted-foreground">{hint}</p>}
        {error && <p className="text-xs text-destructive">{error}</p>}
      </div>
      <Switch id={id} aria-describedby={hint ? id + "-help" : undefined} {...props} />
    </div>
  );
}

function NotificationEmails({ emails, update, error }) {
  const [text, setText] = useState(null);
  return (
    <div className="space-y-1.5">
      <Label htmlFor="notification-emails">Notification emails</Label>
      <Input
        id="notification-emails"
        value={text ?? emails.join(", ")}
        inputMode="email"
        autoCapitalize="none"
        placeholder="name@example.com"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? "notification-emails-error" : "notification-emails-help"}
        onChange={(event) => {
          setText(event.target.value);
          update("settings", "notificationEmails", toList(event.target.value));
        }}
        onBlur={() => setText(null)}
      />
      <p id="notification-emails-help" className="text-xs text-muted-foreground">Separate multiple addresses with commas.</p>
      {error && <p id="notification-emails-error" className="text-xs text-destructive">{error}</p>}
    </div>
  );
}

export default function BotSettingsPanel({
  accountAlertsOff, detailError, reload,
  bot, draft, resetSettings, settingsDirty, onDelete, changeStatus, changingStatus,
  updateDraftField: update, savingSettings, saveSettings, settingsErrors: errors = {},
}) {
  const [resetKey, setResetKey] = useState(0);
  const form = useRef(null);
  useEffect(() => {
    if (!Object.keys(errors).length) return;
    const target = form.current?.querySelector('[aria-invalid="true"], [role="alert"]');
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: "center" });
  }, [errors]);

  if (!draft) {
    return (
      <div className={styles.layout}>
        <SectionNav />
        <div className="min-w-0 space-y-4">
          {sections.map(([id, title, height, subtitle]) => (
            <Section key={id} id={id} className={height + " flex flex-col"}>
              <header>
                <h2 id={id + "-title"}>{id === "notifications" ? "Lead notifications" : title}</h2>
                <p>{subtitle}</p>
              </header>
              <PanelLoading inline label={"Loading " + title} className="flex-1"
                onRetry={detailError ? reload : undefined} />
            </Section>
          ))}
        </div>
      </div>
    );
  }

  const settings = draft.settings ?? {};
  const instructions = settings.assistantRules || "";
  const paused = bot.status === "paused";
  const capture = Boolean(draft.features?.leadCapture);
  const languageError = errors["settings.language"];
  const alertsError = errors["settings.leadNotificationsEnabled"];
  const fieldError = (path) => Object.entries(errors)
    .filter(([key]) => key === path || key.startsWith(path + "."))
    .map(([, value]) => value).join(" ");

  return (
    <form ref={form} className={styles.layout} onSubmit={(event) => {
      event.preventDefault();
      if (settingsDirty && !savingSettings && !changingStatus) saveSettings();
    }}>
      <SectionNav />
      <fieldset disabled={savingSettings} className="min-w-0 space-y-4">
        <Section id="general">
          <header>
            <h2 id="general-title">General</h2>
            <p>Bot purpose, status, limits, and regional preferences.</p>
          </header>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="min-w-0 space-y-1.5">
              <Label htmlFor="bot-purpose">Bot purpose<RequiredIndicator /></Label>
              <Select id="bot-purpose" required value={botPurpose(draft)}
                aria-invalid={Boolean(errors["settings.purpose"])}
                onChange={(event) => {
                  const purpose = event.target.value;
                  update("settings", "purpose", purpose);
                  update("features", "leadCapture", purpose !== "support");
                }}>
                {BOT_PURPOSES.map(([key, label]) => <option key={key} value={key}>{label}</option>)}
              </Select>
              {errors["settings.purpose"] && <p className="text-xs text-destructive">{errors["settings.purpose"]}</p>}
            </div>
            <div className="min-w-0 space-y-1.5">
              <Label htmlFor="bot-language">Language</Label>
              <Select
                id="bot-language"
                value={settings.language}
                aria-invalid={Boolean(languageError)}
                aria-describedby={languageError ? "bot-language-error" : undefined}
                onChange={(event) => update("settings", "language", event.target.value)}
              >
                {replyLanguages.map(([code, label]) => (
                  <option key={code} value={code}>{label}</option>
                ))}
              </Select>
              {languageError && (
                <p id="bot-language-error" className="text-xs text-destructive">{languageError}</p>
              )}
            </div>
          </div>
          {(paused || bot.status === "active") && (
            <Toggle id="bot-active" label={paused ? "Bot status (Paused)" : "Bot status (Active)"}
              hint={paused ? "Visitor chats are paused. Resuming takes effect immediately."
                : "Pause replies immediately without removing the widget from your site."}
              aria-label="Bot active" checked={!paused} disabled={changingStatus || savingSettings}
              onChange={changeStatus} />
          )}
          <Toggle id="lead-capture" label="Enable lead capture"
            hint="Shows contact and booking forms. Existing leads stay in Leads."
            checked={capture} error={errors["features.leadCapture"]}
            onChange={(enabled) => {
              update("features", "leadCapture", enabled);
              update("settings", "purpose", enabled ? (settings.purpose === "leads" ? "leads" : "both") : "support");
            }} />
          <Toggle id="restart-chat" label="Allow new chat after message limit"
            hint="Lets visitors start a fresh chat when a conversation reaches its limit."
            checked={draft.features?.allowRestartAfterLimit !== false}
            error={errors["features.allowRestartAfterLimit"]}
            onChange={(value) => update("features", "allowRestartAfterLimit", value)} />
          <BookingSettingsEditor settings={settings} updateDraftField={update} errors={errors} capture={capture} />
        </Section>

        <Section id="rules">
          <header>
            <h2 id="rules-title">Assistant rules</h2>
            <p>Instructions for tone, boundaries, and fallback answers.</p>
          </header>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <Label htmlFor="assistant-rules">Assistant instructions</Label>
              <span id="rules-count" className="text-xs text-muted-foreground tabular-nums">
                {instructions.length.toLocaleString("en-US")} / 2,000
              </span>
            </div>
            <Textarea id="assistant-rules" value={instructions} rows={4} maxLength={2000}
              className="field-sizing-fixed resize-y"
              placeholder="Describe how your assistant should respond and any business rules to follow."
              aria-invalid={Boolean(errors["settings.assistantRules"])}
              aria-describedby={errors["settings.assistantRules"] ? "rules-error rules-count" : "rules-count"}
              onChange={(event) => update("settings", "assistantRules", event.target.value)} />
            {errors["settings.assistantRules"] && (
              <p id="rules-error" className="text-xs text-destructive">{errors["settings.assistantRules"]}</p>
            )}
          </div>
        </Section>

        <Section id="domains">
          <AllowedDomains key={resetKey} domains={toList(settings.allowedDomains)}
            savedCount={toList(bot.settings?.allowedDomains).length}
            onChange={(domains) => update("settings", "allowedDomains", domains)}
            error={fieldError("settings.allowedDomains")} />
        </Section>

        <Section id="notifications">
          <header className="flex items-center justify-between gap-4">
            <div>
              <h2 id="notifications-title">Lead notifications</h2>
              <p id="lead-alerts-help">Email alerts when a visitor submits a lead or booking.</p>
            </div>
            <Switch
              id="lead-notifications"
              aria-labelledby="notifications-title"
              aria-describedby={alertsError ? "lead-alerts-help lead-alerts-error" : "lead-alerts-help"}
              aria-invalid={Boolean(alertsError)}
              checked={settings.leadNotificationsEnabled}
              onChange={(enabled) => update("settings", "leadNotificationsEnabled", enabled)}
            />
          </header>
          {alertsError && (
            <p id="lead-alerts-error" className="text-xs text-destructive">{alertsError}</p>
          )}
          {accountAlertsOff && settings.leadNotificationsEnabled && (
            <p className="text-[13px] text-muted-foreground">
              To receive alerts, turn on “New lead captured” in{" "}
              <Link href="/dashboard/account#notifications" className="inline-flex items-center text-primary underline">
                account settings
              </Link>.
            </p>
          )}
          <NotificationEmails emails={toList(settings.notificationEmails)} update={update}
            error={fieldError("settings.notificationEmails")} />
          <Toggle id="visitor-confirmation" label="Send confirmation email to visitors"
            checked={Boolean(settings.sendConfirmationEmail)} error={errors["settings.sendConfirmationEmail"]}
            onChange={(value) => update("settings", "sendConfirmationEmail", value)} />
        </Section>

        {Object.keys(errors).length > 0 && (
          <div role="alert" tabIndex={-1} className="rounded-lg border border-destructive/30 p-4 text-sm text-destructive">
            {Object.entries(errors).map(([field, message]) => <p key={field}>{message}</p>)}
          </div>
        )}
        <Section id="danger">
          <header className="max-w-lg">
            <h2 id="danger-title">Danger zone</h2>
            <p>Deleting this bot permanently removes its knowledge sources, conversation history, and widget configuration.</p>
          </header>
          <Button type="button" variant="destructive" disabled={changingStatus} onClick={onDelete}>
            Delete bot
          </Button>
        </Section>
      </fieldset>
      <BotSaveBar showStatus dirty={settingsDirty} saving={savingSettings} invalid={changingStatus}
        onDiscard={() => {
          setResetKey((key) => key + 1);
          resetSettings();
        }} />
    </form>
  );
}
