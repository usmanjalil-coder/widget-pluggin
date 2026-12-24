"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Moon, RotateCcw, Sun, X } from "lucide-react";
import { Button } from "@/components/ui";
import { Tooltip } from "@/components/ui/tooltip";
import { dashboardAvatarUrl } from "@/lib/avatars";
import { getToken } from "@/lib/api";
import { sanitizeConfig } from "../../../widget/src/config.js";
import { brand } from "@/lib/brand";
import PanelLoading from "@/components/shared/PanelLoading";
import panel from "./PanelStyles.module.css";
import styles from "./Appearance.module.css";
import {
  Sheet,
  SheetContent,
  SheetClose,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";

export default function AppearancePreview({
  botId,
  config,
  forceBranding = false,
  logoFile = null,
  mobileInline = false,
  compact = false,
  previewMessages = [],
  teaserPreviewRequest = 0,
  children,
}) {
  const desktopSlot = useRef(null);
  const mobileSlot = useRef(null);
  const host = useRef(null);
  const pageSlot = useRef(null);
  const exitButton = useRef(null);
  const returnFocus = useRef(null);
  const widget = useRef(null);
  const latestConfig = useRef(config);
  const initialPreviewMessages = useRef(previewMessages);
  const lastTeaserPreview = useRef(0);
  const attachMobileSlot = useCallback((node) => {
    mobileSlot.current = node;
    if (node && host.current) node.appendChild(host.current);
  }, []);
  const [onPage, setOnPage] = useState(false);
  const [saveBarHeight, setSaveBarHeight] = useState(0);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [previewMode, setPreviewMode] = useState(null);
  const [systemDark, setSystemDark] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = () => setSystemDark(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);
  const [device, setDevice] = useState("desktop");
  const [status, setStatus] = useState("loading");
  const [attempt, setAttempt] = useState(0);
  const [lastMode, setLastMode] = useState(config.theme.mode);
  if (lastMode !== config.theme.mode) {
    setLastMode(config.theme.mode);
    setPreviewMode(null);
  }
  const [logoPreview, setLogoPreview] = useState(null);
  useEffect(() => {
    if (!logoFile) return;
    const url = URL.createObjectURL(logoFile);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- Pair an external object URL with effect cleanup.
    setLogoPreview({ file: logoFile, url });
    return () => URL.revokeObjectURL(url);
  }, [logoFile]);
  useEffect(() => {
    if (!sheetOpen) return;
    const desktop = window.matchMedia("(min-width: 64rem)");
    const close = () => {
      if (desktop.matches) setSheetOpen(false);
    };
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, [sheetOpen]);

  const avatarUrl = logoFile && logoPreview?.file === logoFile
    ? logoPreview.url
    : dashboardAvatarUrl(config.texts?.avatarUrl);
  const effectiveConfig = useMemo(
    () => ({
      ...config,
      texts: { ...config.texts, avatarUrl },
      theme: { ...config.theme, mode: previewMode || config.theme.mode },
      ...(forceBranding && { branding: { ...config.branding, showBadge: true } }),
    }),
    [config, previewMode, avatarUrl, forceBranding],
  );

  useEffect(() => {
    latestConfig.current = effectiveConfig;
  }, [effectiveConfig]);

  useEffect(() => {
    widget.current?.setPreviewDevice(sheetOpen || device === "mobile" || (onPage && window.innerWidth <= 480) ? "mobile" : "desktop");
  }, [device, sheetOpen, onPage, status]);

  useEffect(() => {
    if (!host.current) {
      host.current = document.createElement("div");
      host.current.className = "relative h-full w-full";
    }
    desktopSlot.current?.appendChild(host.current);
    return () => {
      host.current?.remove();
    };
  }, []);

  useEffect(() => {
    const slot = onPage ? pageSlot.current : sheetOpen ? mobileSlot.current : desktopSlot.current;
    if (slot && host.current) slot.appendChild(host.current);
  }, [onPage, sheetOpen]);

  useEffect(() => {
    let cancelled = false;
    const timer = setTimeout(() => {
      void import("../../../widget/src/ui.js")
        .then(({ mountWidget }) => {
          if (cancelled || !host.current) return;
          const mounted = mountWidget({
            botId,
            apiBase: process.env.NEXT_PUBLIC_API_BASE_URL,
            getAuthToken: getToken,
            container: host.current,
            config: sanitizeConfig(latestConfig.current, true),
            brandBadgeIconUrl: brand.widgetBadgeIconPath,
            defaultOpen: true,
            preview: true,
            previewMessages: initialPreviewMessages.current,
          });
          const instance = {
            ...mounted,
            update: (next) => mounted.update(sanitizeConfig(next, true)),
          };
          if (cancelled) instance.destroy();
          else {
            widget.current = instance;
            instance.update(latestConfig.current);
            setStatus("ready");
          }
        })
        .catch(() => {
          if (!cancelled) setStatus("error");
        });
    }, 0);
    return () => {
      cancelled = true;
      clearTimeout(timer);
      widget.current?.destroy();
      widget.current = null;
    };
  }, [botId, attempt]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => widget.current?.update(effectiveConfig));
    return () => cancelAnimationFrame(frame);
  }, [effectiveConfig]);

  useEffect(() => {
    if (status !== "ready" || teaserPreviewRequest === lastTeaserPreview.current) return;
    const frame = requestAnimationFrame(() => {
      lastTeaserPreview.current = teaserPreviewRequest;
      if (!onPage && window.matchMedia("(max-width: 1023px)").matches) setSheetOpen(true);
      widget.current?.update(latestConfig.current);
      widget.current?.replayTeaser();
    });
    return () => cancelAnimationFrame(frame);
  }, [onPage, status, teaserPreviewRequest]);

  const exitPage = useCallback(() => {
    setOnPage(false);
    if (returnFocus.current?.isConnected) returnFocus.current.focus();
  }, []);

  useEffect(() => {
    if (!onPage) return;
    const bar = document.querySelector("[data-bot-save-bar]");
    const measure = () => {
      setSaveBarHeight(bar?.getBoundingClientRect().height ?? 0);
      widget.current?.setPreviewDevice(device === "mobile" || window.innerWidth <= 480 ? "mobile" : "desktop");
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (bar) observer.observe(bar);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [onPage, device]);

  useEffect(() => {
    if (!onPage) return;
    widget.current?.open();
    exitButton.current?.focus();
    const escape = (event) => {
      if (event.key !== "Escape" || document.querySelector('[role="dialog"][data-state="open"]')) return;
      event.preventDefault();
      event.stopPropagation();
      exitPage();
    };
    document.addEventListener("keydown", escape, true);
    return () => document.removeEventListener("keydown", escape, true);
  }, [onPage, exitPage]);

  const inlineToolbar = (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-base font-semibold text-foreground">Live preview</h3>
        <Button
          type="button"
          variant="secondary"
          className="mr-8 shrink-0 lg:mr-0"
          onClick={() => widget.current?.resetChat()}
        >
          <RotateCcw className="size-3.5" /> Reset chat
        </Button>
      </div>
      <p className="text-xs text-muted-foreground">
        {config.limits?.testPromptsPerHour
          ? `${config.limits.testPromptsPerHour} test prompts per bot/hour; excluded from monthly usage.`
          : "Test chats are rate limited and excluded from monthly usage."}
      </p>
    </div>
  );

  // The onboarding flow keeps its existing inline frame and toolbar.
  if (mobileInline || compact) {
    return (
      <aside className="block self-start">
        <div className={compact ? "space-y-0" : "space-y-4 rounded-xl border border-border bg-card p-4 shadow-sm"}>
          {!compact && inlineToolbar}
          <div className="rounded-xl border border-border bg-muted p-3">
            <div className="relative mx-auto rounded-xl border border-border bg-card transition-[max-width]">
              <div className="relative min-h-[700px]">
                <div ref={desktopSlot} className="absolute inset-0" />
              </div>
            </div>
          </div>
        </div>
      </aside>
    );
  }

  const dark = effectiveConfig.theme.mode === "dark"
    || (effectiveConfig.theme.mode === "auto" && systemDark);
  const controls = (
    <div className="flex items-center gap-2">
      <Tooltip content={dark ? "Preview light theme" : "Preview dark theme"}>
        <Button
          type="button"
          size="icon-sm"
          variant="secondary"
          aria-label="Toggle widget preview theme"
          aria-pressed={dark}
          onClick={() => setPreviewMode(dark ? "light" : "dark")}
        >
          {dark ? <Moon /> : <Sun />}
        </Button>
      </Tooltip>
      <Button
        type="button"
        variant="secondary"
        disabled={status !== "ready"}
        onClick={() => widget.current?.resetChat()}
      >
        Reset
      </Button>
    </div>
  );

  const placementControls = (
    <>
      <div role="group" aria-label="Preview device" className="inline-flex rounded-lg bg-muted ring-1 ring-inset ring-border">
        {["desktop", "mobile"].map((value) => (
          <Button
            variant="ghost"
            type="button"
            key={value}
            aria-label={value === "desktop" ? "Desktop preview" : "Mobile preview"}
            aria-pressed={device === value}
            className="capitalize"
            onClick={() => setDevice(value)}
          >
            {value}
          </Button>
        ))}
      </div>
      <div role="group" aria-label="Preview placement" className="inline-flex rounded-lg bg-muted ring-1 ring-inset ring-border">
        <Button type="button" size="sm" variant="ghost" aria-pressed={!onPage} onClick={onPage ? exitPage : undefined}>In box</Button>
        <Button type="button" size="sm" variant="ghost" aria-pressed={onPage} onClick={(event) => {
          if (onPage) return;
          returnFocus.current = sheetOpen
            ? document.querySelector('[data-bot-save-bar] [data-slot="sheet-trigger"]')
            : event.currentTarget;
          setSheetOpen(false);
          setOnPage(true);
        }}>On page</Button>
      </div>
    </>
  );

  function stage(mobile = false) {
    return (
      <div className="relative isolate min-h-0 flex-1 overflow-hidden rounded-lg border bg-muted pt-3">
        <div
          className={`relative mx-auto h-full motion-safe:transition-[max-width] ${
            mobile ? "max-w-[390px]" : device === "mobile" ? "max-w-[min(300px,92%)]" : styles.desktopFrame
          }`}
          ref={mobile ? attachMobileSlot : desktopSlot}
        />
        {onPage && (
          <p className="absolute inset-0 grid place-items-center p-4 text-center text-sm text-muted-foreground">Preview is shown on the page</p>
        )}
        {status === "loading" && !onPage && (
          <PanelLoading inline label="Updating widget preview" className="absolute inset-0 bg-muted" />
        )}
        {status === "error" && (
          <PanelLoading
            inline
            className="absolute inset-0 bg-muted"
            onRetry={() => {
              setStatus("loading");
              setAttempt((value) => value + 1);
            }}
          />
        )}
      </div>
    );
  }

  return (
    <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
      <aside aria-label="Live preview" className={`${styles.preview} rounded-xl border bg-card shadow-sm`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="min-w-32 flex-1">
            <h2 className="text-base font-semibold">Live preview</h2>
            <p className="text-xs leading-4 text-muted-foreground">
              {status === "loading" ? "Updating widget preview…" : device === "mobile"
                ? `Mobile · ${dark ? "Dark" : "Light"} widget theme`
                : config.limits?.testPromptsPerHour
                  ? `${config.limits.testPromptsPerHour} test prompts/hr · excluded from usage`
                  : "Test chats are excluded from usage."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {placementControls}
            {controls}
          </div>
        </div>
        {stage()}
      </aside>
      {children}
      {onPage && createPortal(
        <div className={styles.pagePreview} data-device={device} style={{ "--preview-save-bar": saveBarHeight + "px" }}>
          <Button ref={exitButton} type="button" size="sm" variant="secondary" className="pointer-events-auto ml-auto" onClick={exitPage}>Exit preview</Button>
          <div ref={pageSlot} className="pointer-events-auto relative min-h-0 flex-1" />
        </div>,
        document.body,
      )}
      <SheetContent
        side="bottom"
        className={`${panel.surface} h-[90dvh] gap-4 overflow-auto rounded-t-xl bg-card p-4`}
        showCloseButton={false}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <SheetHeader className="gap-0 p-0">
            <SheetTitle>Live preview</SheetTitle>
            <SheetDescription>{dark ? "Dark" : "Light"} widget theme</SheetDescription>
          </SheetHeader>
          <div className="flex flex-wrap gap-2">
            {placementControls}
            {controls}
            <SheetClose asChild>
              <Button type="button" variant="ghost" size="icon-sm" aria-label="Close preview">
                <X />
              </Button>
            </SheetClose>
          </div>
        </div>
        <div className="flex min-h-96 flex-1 flex-col">{stage(true)}</div>
      </SheetContent>
    </Sheet>
  );
}
