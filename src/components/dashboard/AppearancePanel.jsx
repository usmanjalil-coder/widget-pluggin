"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, ArrowUp, Check, ChevronDown, Eye, Plus, X } from "lucide-react";
import { Button, Card, Input, Label, Select, Switch } from "@/components/ui";
import { RequiredIndicator } from "@/components/ui/label";
import { SheetTrigger } from "@/components/ui/sheet";
import { Tooltip } from "@/components/ui/tooltip";
import CharLimitInput from "@/components/shared/CharLimitInput";
import PanelLoading from "@/components/shared/PanelLoading";
import AppearancePreview from "./AppearancePreview";
import LogoPicker from "./LogoPicker";
import BotSaveBar from "./BotSaveBar";
import { PlanUpgradeHint } from "./PlanGate";
import { HEX_COLOR, TEXT_LIMITS } from "@/lib/limits";
import {
  DEFAULT_CONFIG,
  MAX_TEASER_LENGTH,
  MAX_TEASER_MESSAGES,
  TEASER_DELAYS,
  teaserMessages,
} from "../../../widget/src/config.js";
import { launcherIcons, normalizeLauncherIcon } from "../../../widget/src/launcher-icons.js";
import { onPrimary } from "../../../widget/src/theme.js";
import styles from "./Appearance.module.css";

const presetColors = [
  ["Blue", "#2563eb"],
  ["Charcoal", "#1e293b"],
  ["Emerald", "#10b981"],
  ["Orange", "#f97316"],
  ["Indigo", "#6366f1"],
  ["Pink", "#ec4899"],
  ["Teal", "#0f766e"],
];

function luminance(hex) {
  const [red, green, blue] = [1, 3, 5].map((index) => {
    const value = parseInt(hex.slice(index, index + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function FieldError({ message, id }) {
  return message ? <p id={id} className="text-xs text-destructive">{message}</p> : null;
}

function TeaserSettings({ draft, update, errors, onPreview }) {
  const messages = teaserMessages(draft);
  const enabled = draft.teaser?.enabled !== false;
  const delay = draft.teaser?.delay ?? 3;

  return (
    <Card>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 id="teaser-heading" className="text-base font-semibold">Teaser messages</h3>
          <p className="mt-1 text-[13px] text-muted-foreground">
            Show rotating messages above the launcher before a visitor opens chat.
          </p>
        </div>
        <Switch
          aria-labelledby="teaser-heading"
          checked={enabled}
          onChange={(value) => update("teaser", "enabled", value)}
        />
      </div>
      <FieldError message={errors["teaser.enabled"]} />
      <fieldset disabled={!enabled} className="mt-4 min-w-0 space-y-4 border-t pt-4 disabled:opacity-60">
        <div className="space-y-2">
          <p className="text-sm font-medium">Messages ({messages.length} / {MAX_TEASER_MESSAGES})</p>
          <FieldError message={errors["teaser.messages"]} />
          {messages.map((message, index) => (
            <div key={index} className="flex items-start gap-2">
              <CharLimitInput
                id={`teaser-message-${index}`}
                aria-label={`Teaser message ${index + 1}`}
                placeholder="Enter teaser message"
                maxLength={MAX_TEASER_LENGTH}
                value={message}
                error={errors[`teaser.messages.${index}`]}
                reserveCounterSpace={false}
                className="min-w-0 flex-1"
                onChange={(event) => update("teaser", "messages",
                  messages.map((item, i) => i === index ? event.target.value : item))}
              />
              <Button
                type="button"
                size="icon-sm"
                variant="secondary"
                aria-label={`Remove teaser message ${index + 1}`}
                onClick={() => update("teaser", "messages", messages.filter((_, i) => i !== index))}
              >
                <X aria-hidden="true" />
              </Button>
            </div>
          ))}
          <Button
            type="button"
            variant="secondary"
            className="border-dashed"
            disabled={messages.length >= MAX_TEASER_MESSAGES}
            onClick={() => update("teaser", "messages", [...messages, ""])}
          >
            <Plus aria-hidden="true" /> Add message
          </Button>
        </div>
        <div className="space-y-2" role="group" aria-labelledby="teaser-delay-label">
          <p id="teaser-delay-label" className="text-sm font-medium">Delay before showing</p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {TEASER_DELAYS.map((seconds) => (
              <Button
                key={seconds}
                type="button"
                size="sm"
                variant={delay === seconds ? "primary" : "secondary"}
                aria-pressed={delay === seconds}
                onClick={() => update("teaser", "delay", seconds)}
              >
                {seconds === 0 ? "Immediate" : `${seconds} sec`}
              </Button>
            ))}
          </div>
          <FieldError message={errors["teaser.delay"]} />
        </div>
        <Button
          type="button"
          variant="secondary"
          disabled={!messages.some((message) => message.trim())}
          onClick={onPreview}
        >
          <Eye aria-hidden="true" /> Preview teaser
        </Button>
      </fieldset>
    </Card>
  );
}

function Colors({ theme, errors, update }) {
  const valid = HEX_COLOR.test(theme.primaryColor || "");
  const color = pickerColor(theme.primaryColor).toLowerCase();
  const text = onPrimary(color);
  const background = luminance(color) + 0.05;
  const foreground = luminance(text) + 0.05;
  const contrast = Math.max(background, foreground) / Math.min(background, foreground);
  const choices = !valid || presetColors.some(([, value]) => value === color)
    ? presetColors
    : [...presetColors, ["Custom", color]];
  const error = valid ? errors["theme.primaryColor"] : "Use #RGB or #RRGGBB.";

  return (
    <Card title="Colors" subtitle="Review text contrast before saving.">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Preset colors">
        {choices.map(([name, value]) => {
          const selected = valid && color === value;
          return (
            <Tooltip key={value} content={name + " · " + value}>
              <Button
                size="icon-sm"
                variant="ghost"
                type="button"
                aria-label={name + " " + value}
                aria-pressed={selected}
                onClick={() => update("theme", "primaryColor", value)}
                className="aria-pressed:ring-2 aria-pressed:ring-primary aria-pressed:ring-offset-2 ring-offset-card"
                style={{ backgroundColor: value, color: onPrimary(value) }}
              >
                {selected && <Check className="size-4" aria-hidden="true" />}
              </Button>
            </Tooltip>
          );
        })}
      </div>
      <div className="mt-3 grid gap-4 sm:grid-cols-[minmax(0,1.6fr)_minmax(9rem,1fr)]">
        <div className="space-y-1.5">
          <Label htmlFor="primary-color">Primary color<RequiredIndicator /></Label>
          <div className={`${styles.colorField} flex items-center rounded-lg bg-card px-2`}>
            <input
              type="color" aria-label="Pick primary color" value={color}
              className="size-8 shrink-0 cursor-pointer"
              onChange={(event) => update("theme", "primaryColor", event.target.value)}
            />
            <Input
              id="primary-color"
              required
              value={theme.primaryColor ?? ""}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "color-error" : "contrast"}
              className="border-0 tabular-nums shadow-none"
              onChange={(event) => update("theme", "primaryColor", event.target.value)}
            />
          </div>
          <FieldError id="color-error" message={error} />
        </div>
        <div className="space-y-1.5">
          <span id="theme-mode" className="block text-sm font-medium leading-[18px]">Light / dark mode</span>
          <div role="group" aria-labelledby="theme-mode" aria-describedby="theme-mode-help" className="grid grid-cols-3 rounded-lg bg-muted ring-1 ring-inset ring-border">
            {["light", "dark", "auto"].map((mode) => (
              <Button
                variant="ghost"
                type="button"
                key={mode}
                aria-pressed={(theme.mode || "light") === mode}
                onClick={() => update("theme", "mode", mode)}
                className="capitalize"
              >
                {{ light: "Light", dark: "Dark", auto: "Auto" }[mode]}
              </Button>
            ))}
          </div>
          <p id="theme-mode-help" className="text-xs text-muted-foreground">
            Auto follows your website&apos;s theme, or the visitor&apos;s device setting.
          </p>
          <FieldError message={errors["theme.mode"]} />
        </div>
      </div>
      {valid && (
        <p id="contrast" className="mt-3 text-xs text-muted-foreground">
          Text on this color will be {foreground > background ? "light" : "dark"} ({contrast.toFixed(1)}:1 contrast).
          {contrast < 4.5 && " Choose a lighter or darker color for better readability."}
        </p>
      )}
    </Card>
  );
}

function AdvancedLayout({ theme, launcherIcon, fontSize, choose, update, reset, errors }) {
  const [expanded, setExpanded] = useState(false);
  const invalid = Object.keys(errors).some((key) =>
    ["launcher_icon", "font_size"].includes(key) || /^theme\.(position|fontFamily|offsetX|offsetY|borderRadius|windowSize)$/.test(key),
  );
  const [dismissedErrors, setDismissedErrors] = useState(null);
  const open = expanded || (invalid && dismissedErrors !== errors);
  return (
    <Card className="min-w-0">
      <Button
        variant="ghost"
        type="button"
        className="w-full justify-between text-left px-0!"
        aria-expanded={open}
        aria-controls="advanced-layout"
        onClick={() => {
          setExpanded(!open);
          if (open) setDismissedErrors(errors);
        }}
      >
        Advanced layout
        <ChevronDown aria-hidden="true" className={open ? "size-4 rotate-180" : "size-4"} />
      </Button>
      <p className="text-xs text-muted-foreground">
        Position, offsets, border radius, font family, and window size.
      </p>
      <div hidden={!open} id="advanced-layout" className="mt-4 border-t pt-4">
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            ["position", "Position", [["right", "Bottom right"], ["left", "Bottom left"]]],
            ["fontFamily", "Font family", [["system", "System"], ["sans", "Arial"], ["serif", "Georgia"], ["mono", "Monospace"]]],
          ].map(([field, label, options]) => (
            <div key={field} className="space-y-1.5">
              <Label htmlFor={field}>{label}<RequiredIndicator /></Label>
              <Select
                id={field}
                required
                value={theme[field] || options[0][0]}
                onChange={(event) => update("theme", field, event.target.value)}
              >
                {options.map(([value, name]) => <option key={value} value={value}>{name}</option>)}
              </Select>
              <FieldError message={errors["theme." + field]} />
            </div>
          ))}
          {[
            ["offsetX", "Horizontal offset", 64],
            ["offsetY", "Bottom offset", 64],
            ["borderRadius", "Border radius", 28],
          ].map(([field, label, max]) => {
            const value = theme[field] ?? DEFAULT_CONFIG.theme[field] ?? 0;
            return (
              <div key={field} className="space-y-1.5">
                <Label htmlFor={field} className="flex justify-between gap-2">
                  <span>{label}{field === "borderRadius" && <RequiredIndicator />}</span>
                  <span className="tabular-nums text-muted-foreground">{value}px</span>
                </Label>
                <Input
                  id={field} type="range" min={0} max={max} value={value}
                  aria-valuetext={value + " pixels"}
                  onChange={(event) => update("theme", field, Number(event.target.value))}
                />
                <FieldError message={errors["theme." + field]} />
              </div>
            );
          })}
          <div className="space-y-1.5">
            <Label htmlFor="window-size">Window size<RequiredIndicator /></Label>
            <Select
              id="window-size"
              required
              value={theme.windowSize}
              aria-invalid={Boolean(errors["theme.windowSize"])}
              aria-describedby={errors["theme.windowSize"] ? "window-size-error" : undefined}
              onChange={(event) => update("theme", "windowSize", event.target.value)}
            >
              <option value="standard">Standard</option>
              <option value="compact">Compact</option>
            </Select>
            <FieldError id="window-size-error" message={errors["theme.windowSize"]} />
          </div>
        </div>
        <fieldset className="mt-4 space-y-2">
          <legend className="text-sm font-medium">Launcher icon</legend>
          <div className="grid grid-cols-5 gap-1.5">
            {Object.entries(launcherIcons).map(([name, path]) => (
              <Button
                key={name}
                type="button"
                variant={normalizeLauncherIcon(launcherIcon) === name ? "primary" : "secondary"}
                aria-pressed={normalizeLauncherIcon(launcherIcon) === name}
                aria-label={name + " launcher icon"}
                title={name}
                onClick={() => choose("launcher_icon", name)}
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" fill={name === "brand" ? "currentColor" : "none"}
                  stroke={name === "brand" ? "none" : "currentColor"} strokeWidth="2"
                  strokeLinecap="round" strokeLinejoin="round">
                  <path d={path} fillRule="evenodd" />
                </svg>
              </Button>
            ))}
          </div>
          <FieldError message={errors.launcher_icon} />
        </fieldset>
        <fieldset className="mt-4 space-y-2">
          <legend className="text-sm font-medium">Message font size</legend>
          <div className="grid grid-cols-3 rounded-lg border bg-muted p-0.5">
            {[["sm", "Small"], ["md", "Medium"], ["lg", "Large"]].map(([size, label]) => (
              <Button key={size} type="button" variant={fontSize === size ? "primary" : "ghost"}
                aria-pressed={fontSize === size} onClick={() => choose("font_size", size)}>
                {label}
              </Button>
            ))}
          </div>
          <FieldError message={errors.font_size} />
        </fieldset>
        <Button type="button" variant="secondary" className="mt-3" onClick={reset}>
          Reset to defaults
        </Button>
      </div>
    </Card>
  );
}

const pickerColor = (hex) =>
  HEX_COLOR.test(hex || "")
    ? hex.length === 4
      ? `#${[1, 2, 3].map((i) => hex[i] + hex[i]).join("")}`
      : hex
    : DEFAULT_CONFIG.theme.primaryColor;

let starterIdCounter = 0;
const createStarterId = () =>
  globalThis.crypto?.randomUUID?.() ?? `starter-${++starterIdCounter}`;

export default function AppearancePanel({
  detailError,
  draft,
  loading,
  onRetry,
  updateDraftField,
  setDraft,
  selectedBotId,
  dirty,
  savingAppearance,
  resetAppearance,
  saveAppearance,
  logoFile,
  setLogoFile,
  canRemoveBranding,
  brandingHint,
  appearanceErrors = {},
}) {
  const errorSummaryRef = useRef(null);
  const [teaserPreviewRequest, setTeaserPreviewRequest] = useState(0);
  const brandingLocked = !canRemoveBranding;

  const starterQuestions = draft?.texts?.starterQuestions ?? [];
  const [starterIds, setStarterIds] = useState(() =>
    starterQuestions.map(() => createStarterId()),
  );

  // The draft can be replaced outside the item handlers (bot load, discard,
  // refetch after save). When the count changes, rebuild the keys so each row
  // keeps a stable identity for focus and input state.
  const starterIdsOutOfSync = starterIds.length !== starterQuestions.length;
  const questionIds = starterIdsOutOfSync
    ? starterQuestions.map(() => createStarterId())
    : starterIds;
  if (starterIdsOutOfSync) {
    setStarterIds(questionIds);
  }

  const moveStarterQuestion = (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= starterQuestions.length) return;
    const questions = [...starterQuestions];
    [questions[index], questions[target]] = [questions[target], questions[index]];
    const ids = [...questionIds];
    [ids[index], ids[target]] = [ids[target], ids[index]];
    setStarterIds(ids);
    updateDraftField("texts", "starterQuestions", questions);
  };

  const removeStarterQuestion = (index) => {
    setStarterIds(questionIds.filter((_, i) => i !== index));
    updateDraftField(
      "texts",
      "starterQuestions",
      starterQuestions.filter((_, i) => i !== index),
    );
  };

  const addStarterQuestion = () => {
    setStarterIds([...questionIds, createStarterId()]);
    updateDraftField("texts", "starterQuestions", [...starterQuestions, ""]);
  };

  useEffect(() => {
    if (Object.keys(appearanceErrors).length === 0) return;
    errorSummaryRef.current?.focus({ preventScroll: true });
    errorSummaryRef.current?.scrollIntoView({ block: "start" });
  }, [appearanceErrors]);

  const settingsLink = (
        <Button asChild variant="link">
          <Link href={`/dashboard/bots/${encodeURIComponent(selectedBotId)}?tab=settings`}>
            Manage lead capture in Bot Settings
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </Button>
  );

  if (!draft) {
    const retry = detailError && !loading ? onRetry : undefined;
    return (
      <div className={styles.layout}>
        <div className="space-y-4">
          <PanelLoading title="Branding" subtitle="Your public widget identity." onRetry={retry} className="min-h-80" />
          <PanelLoading title="Colors" subtitle="Review text contrast before saving." onRetry={retry} className="min-h-60" />
          <PanelLoading title="Messages" subtitle="Text the bot sends to visitors." onRetry={retry} className="min-h-96" />
          <Card title="Advanced layout" subtitle="Position, offsets, border radius, font family, and window size." />
          {settingsLink}
        </div>
        <PanelLoading title="Live preview" onRetry={retry} className="hidden min-h-0 lg:flex lg:h-[var(--preview-height)]" />
      </div>
    );
  }

  function textField(key, id, label, required = false, multiline = false) {
    return (
      <CharLimitInput
        id={"appearance-" + id}
        label={label}
        required={required}
        maxLength={TEXT_LIMITS[key]}
        multiline={multiline}
        rows={2}
        value={draft.texts[key] || ""}
        error={appearanceErrors["texts." + key]}
        onChange={(event) => updateDraftField("texts", key, event.target.value)}
      />
    );
  }

  const badgeSwitch = (
    <Switch
      id="show-badge"
      checked={brandingLocked || Boolean(draft.branding?.showBadge)}
      disabled={brandingLocked}
      aria-describedby={brandingLocked ? "show-badge-plan-hint" : "show-badge-description"}
      onChange={brandingLocked ? undefined : (value) => updateDraftField("branding", "showBadge", value)}
    />
  );

  return (
    <div className={styles.layout}>
      <fieldset disabled={savingAppearance} className="min-w-0 space-y-4">
        {Object.keys(appearanceErrors).length > 0 && (
          <div
            ref={errorSummaryRef}
            role="alert"
            tabIndex={-1}
            aria-labelledby="appearance-errors-title"
            className="scroll-mt-24 space-y-2 rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive focus-visible:outline-2 focus-visible:outline-destructive"
          >
            <p id="appearance-errors-title" className="font-medium">
              Please correct the following errors and save again.
            </p>
            <ul className="list-disc space-y-1 pl-5">
              {Object.entries(appearanceErrors)
                .filter(([, messages]) => Boolean(messages))
                .map(([field, messages]) => (
                  <li key={field}>{Array.isArray(messages) ? messages.join(" ") : messages}</li>
                ))}
            </ul>
          </div>
        )}
        <Card title="Branding" subtitle="Your public widget identity.">
          {textField("botName", "bot-name", "Bot name", true)}
          <div className="my-4 flex items-center justify-between gap-3 rounded-lg border bg-muted/60 p-3">
            <div>
              <Label id="show-badge-label" htmlFor="show-badge">Show powered by badge</Label>
              <p id="show-badge-description" className="mt-1 text-xs text-muted-foreground">
                Displays “Powered by Tellvira” in the widget footer.
              </p>
              {brandingLocked && (
                <div className="mt-1">
                  <PlanUpgradeHint id="show-badge-plan-hint" message={brandingHint} />
                </div>
              )}
              <FieldError message={appearanceErrors["branding.showBadge"]} />
            </div>
            {brandingLocked ? (
              <Tooltip
                content={brandingHint}
                disabled
                labelledBy="show-badge-label"
                describedBy="show-badge-plan-hint"
              >
                {badgeSwitch}
              </Tooltip>
            ) : badgeSwitch}
          </div>
          <LogoPicker
            key={selectedBotId}
            value={draft.texts.avatarUrl || ""}
            file={logoFile}
            fieldError={appearanceErrors.logo || appearanceErrors["texts.avatarUrl"]}
            onFileChange={setLogoFile}
            onUrlChange={(value) => updateDraftField("texts", "avatarUrl", value)}
          />
        </Card>

        <Colors theme={draft.theme} update={updateDraftField} errors={appearanceErrors} />

        <TeaserSettings
          draft={draft}
          errors={appearanceErrors}
          update={updateDraftField}
          onPreview={() => setTeaserPreviewRequest((request) => request + 1)}
        />

        <Card title="Messages" subtitle="Text the bot sends to visitors.">
          <div className="space-y-4">
            {textField("greetingMessage", "greeting", "Greeting message", true, true)}
            <div className="grid gap-4 sm:grid-cols-2">
              {textField("inputPlaceholder", "placeholder", "Input placeholder", true)}
              {textField("offlineMessage", "offline", "Offline message")}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-1 border-t pt-2">
              <h3 className="text-sm font-medium">
                Starter questions ({starterQuestions.length} / {TEXT_LIMITS.starterQuestions})
              </h3>
              {starterQuestions.length < TEXT_LIMITS.starterQuestions && (
                <Button type="button" variant="link" onClick={addStarterQuestion}>
                  <Plus aria-hidden="true" /> Add question
                </Button>
              )}
            </div>
            <FieldError message={appearanceErrors["texts.starterQuestions"]} />
            {starterQuestions.map((question, index) => (
              <div key={questionIds[index]} className="flex flex-wrap items-start justify-end gap-2">
                <CharLimitInput
                  id={"starter-" + questionIds[index]}
                  aria-label={"Question " + (index + 1)}
                  maxLength={TEXT_LIMITS.starterQuestion}
                  value={question}
                  error={appearanceErrors["texts.starterQuestions." + index]}
                  className="min-w-0 basis-full sm:flex-1"
                  onChange={(event) => updateDraftField(
                    "texts", "starterQuestions",
                    starterQuestions.map((item, i) => i === index ? event.target.value : item),
                  )}
                />
                {[-1, 1].map((direction) => (
                  <Button
                    key={direction}
                    type="button"
                    variant="secondary"
                    size="icon-sm"
                    aria-label={"Move question " + (index + 1) + (direction < 0 ? " up" : " down")}
                    disabled={index + direction < 0 || index + direction >= starterQuestions.length}
                    onClick={() => moveStarterQuestion(index, direction)}
                  >
                    {direction < 0 ? <ArrowUp /> : <ArrowDown />}
                  </Button>
                ))}
                <Button
                  type="button"
                  variant="secondary"
                  aria-label={"Remove question " + (index + 1)}
                  onClick={() => removeStarterQuestion(index)}
                >
                  Remove
                </Button>
              </div>
            ))}
          </div>
        </Card>

        <AdvancedLayout
          theme={draft.theme}
          launcherIcon={draft.launcher_icon}
          fontSize={draft.font_size ?? "md"}
          choose={(field, value) => setDraft((current) => ({ ...current, [field]: value }))}
          update={updateDraftField}
          errors={appearanceErrors}
          reset={() => {
            setLogoFile(null);
            setDraft((current) => ({
              ...current,
              launcher_icon: DEFAULT_CONFIG.launcher_icon,
              font_size: DEFAULT_CONFIG.font_size,
              teaser: { enabled: null, messages: null, delay: null },
              theme: { ...current.theme, ...DEFAULT_CONFIG.theme, offsetX: 0, offsetY: 0 },
              texts: { ...current.texts, ...DEFAULT_CONFIG.texts },
            }));
          }}
        />
        {settingsLink}
      </fieldset>

      <AppearancePreview
        botId={selectedBotId}
        config={draft}
        forceBranding={brandingLocked}
        logoFile={logoFile}
        teaserPreviewRequest={teaserPreviewRequest}
      >
        <BotSaveBar
          dirty={dirty}
          saving={savingAppearance}
          onDiscard={resetAppearance}
          onSave={saveAppearance}
          invalid={!HEX_COLOR.test(draft.theme.primaryColor || "")}
          mobileAction={
            <SheetTrigger asChild>
              <Button
                type="button"
                variant="secondary"
                className={
                  process.env.NODE_ENV === "development" ? "max-md:ml-11 lg:hidden" : "lg:hidden"
                }
              >
                <Eye aria-hidden="true" /> Preview
              </Button>
            </SheetTrigger>
          }
        />
      </AppearancePreview>
    </div>
  );
}
