"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { botQueryKey } from "@/lib/query-client";
import { toast as notify } from "sonner";
import { getBot, updateBot } from "@/lib/api/bots.api";
import { getErrorMessage, getFieldErrors } from "@/lib/api-errors";
import { useDashboard } from "./dashboard-context";
import { HEX_COLOR } from "@/lib/limits";
import { normalizeWindowSize } from "../../../widget/src/config.js";

const notifyAppearance = (message) => notify(message, { position: "top-right" });
const textValue = (value) => (typeof value === "string" ? value : "");
const teaserPayload = ({ teaser }) => ({
  enabled: teaser?.enabled ?? null,
  messages: teaser?.messages?.map((message) => message.trim()).filter(Boolean) ?? null,
  delay: teaser?.delay ?? null,
});

function withWindowSize(bot) {
  if (!bot?.theme) return bot;
  const windowSize = normalizeWindowSize(bot.theme.windowSize);
  if (bot.theme.windowSize === windowSize) return bot;
  return { ...bot, theme: { ...bot.theme, windowSize } };
}

function appearancePayload(draft, canRemoveBranding) {
  const texts = draft.texts || {};
  const theme = draft.theme || {};

  return {
    launcher_icon: draft.launcher_icon ?? "brand",
    font_size: draft.font_size ?? "md",
    teaser: teaserPayload(draft),
    theme: {
      primaryColor: textValue(theme.primaryColor),
      mode: textValue(theme.mode) || "light",
      position: textValue(theme.position) || "right",
      offsetX: theme.offsetX ?? 0,
      offsetY: theme.offsetY ?? 0,
      borderRadius: Number.isInteger(theme.borderRadius) ? theme.borderRadius : 16,
      fontFamily: textValue(theme.fontFamily) || "system",
      windowSize: normalizeWindowSize(theme.windowSize),
    },
    texts: {
      botName: textValue(texts.botName),
      avatarUrl: textValue(texts.avatarUrl),
      greetingMessage: textValue(texts.greetingMessage),
      inputPlaceholder: textValue(texts.inputPlaceholder),
      launcherLabel: textValue(texts.launcherLabel),
      starterQuestions: Array.isArray(texts.starterQuestions)
        ? texts.starterQuestions
            .map(textValue)
            .map((question) => question.trim())
            .filter(Boolean)
        : [],
      offlineMessage: textValue(texts.offlineMessage),
    },
    ...(canRemoveBranding && { branding: { showBadge: Boolean(draft.branding?.showBadge) } }),
  };
}

function withSettingsDefaults(bot) {
  if (!bot) return bot;
  const settings = bot.settings ?? {};
  if (settings.language != null && settings.leadNotificationsEnabled != null) return bot;
  return {
    ...bot,
    settings: {
      ...settings,
      language: settings.language ?? "auto",
      leadNotificationsEnabled: settings.leadNotificationsEnabled ?? true,
    },
  };
}

function settingsPayload(draft) {
  return {
    settings: draft.settings,
    features: {
      leadCapture: Boolean(draft.features?.leadCapture),
      allowRestartAfterLimit: draft.features?.allowRestartAfterLimit !== false,
    },
  };
}

function requiredAppearanceErrors(payload) {
  const errors = {};
  if (!payload.texts.botName.trim()) errors["texts.botName"] = "Bot name is required.";
  if (!payload.texts.greetingMessage.trim()) {
    errors["texts.greetingMessage"] = "Greeting message is required.";
  }
  if (!payload.texts.inputPlaceholder.trim()) {
    errors["texts.inputPlaceholder"] = "Input placeholder is required.";
  }
  if (!HEX_COLOR.test(payload.theme.primaryColor)) {
    errors["theme.primaryColor"] = "Enter a valid #RGB or #RRGGBB color.";
  }

  return errors;
}

export default function useBotEditor({
  selectedBotId,
  setBots,
  appearance = false,
  canRemoveBranding = false,
}) {
  const { registerNavigationGuard } = useDashboard();
  const {
    data: bot = null,
    isPending,
    error,
    refetch: reload,
  } = useQuery({
    queryKey: botQueryKey(selectedBotId),
    queryFn: () => getBot(selectedBotId),
    select: appearance ? withWindowSize : withSettingsDefaults,
    enabled: Boolean(selectedBotId),
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    retry: false,
  });
  // Draft edits stay local; both tabs share only the saved server response.
  const [draftState, setDraftState] = useState(null);
  const draft = draftState?.id === selectedBotId ? draftState.value : bot;
  const setDraft = useCallback(
    (update) => {
      setDraftState((current) => {
        const value = current?.id === selectedBotId ? current.value : bot;
        return {
          id: selectedBotId,
          value: typeof update === "function" ? update(value) : update,
        };
      });
    },
    [selectedBotId, bot],
  );
  const loading = Boolean(selectedBotId) && isPending;
  const detailError = error ? getErrorMessage(error, "Could not load this bot.") : "";
  const [savingAppearance, setSavingAppearance] = useState(false);
  const [savingSettings, setSavingSettings] = useState(false);
  const [settingsErrors, setSettingsErrors] = useState({});
  const [appearanceErrors, setAppearanceErrors] = useState({});
  const [logoState, setLogoState] = useState(null);
  const logoFile = logoState?.id === selectedBotId ? logoState.file : null;
  const setLogoFile = useCallback(
    (file) => {
      setLogoState({ id: selectedBotId, file });
      setAppearanceErrors({});
    },
    [selectedBotId],
  );
  const compareBranding = !appearance || canRemoveBranding;
  const dirty = useMemo(
    () =>
      Boolean(
        bot &&
        draft &&
        (logoFile ||
          JSON.stringify({
            launcher_icon: draft.launcher_icon ?? "brand",
            font_size: draft.font_size ?? "md",
            teaser: teaserPayload(draft),
            theme: draft.theme,
            texts: draft.texts,
            branding: compareBranding ? draft.branding : undefined,
          }) !==
            JSON.stringify({
              launcher_icon: bot.launcher_icon ?? "brand",
              font_size: bot.font_size ?? "md",
              teaser: teaserPayload(bot),
              theme: bot.theme,
              texts: bot.texts,
              branding: compareBranding ? bot.branding : undefined,
            })),
      ),
    [bot, draft, logoFile, compareBranding],
  );

  const unsavedChanges = dirty || Boolean(bot && draft && (
    JSON.stringify(draft.settings) !== JSON.stringify(bot.settings)
    || JSON.stringify(draft.features) !== JSON.stringify(bot.features)
  ));

  useEffect(() => {
    return registerNavigationGuard(() => !unsavedChanges || window.confirm("Discard unsaved bot changes?"));
  }, [unsavedChanges, registerNavigationGuard]);

  useEffect(() => {
    if (!unsavedChanges) return;
    const beforeUnload = (event) => {
      event.preventDefault();
      event.returnValue = "";
    };
    const onClick = (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const anchor = event.target.closest?.("a[href]");
      if (
        !anchor ||
        anchor.origin !== window.location.origin ||
        anchor.href === window.location.href
      )
        return;
      if (!window.confirm("Discard unsaved bot changes?")) {
        event.preventDefault();
        event.stopPropagation();
      } else setDraft(bot);
    };
    const currentUrl = window.location.href;
    // Some routers synchronously unmount the editor during popstate. Check
    // same-document Back/Forward before that happens where supported.
    let confirmedTraversal = false;
    const onNavigate = (event) => {
      if (
        event.navigationType !== "traverse" ||
        !event.destination.sameDocument ||
        !event.cancelable ||
        event.destination.url === currentUrl
      ) return;
      confirmedTraversal = window.confirm("Discard unsaved bot changes?");
      if (!confirmedTraversal) event.preventDefault();
    };
    const onPopState = (event) => {
      if (confirmedTraversal) {
        confirmedTraversal = false;
        return;
      }
      if (!window.confirm("Discard unsaved bot changes?")) {
        event.stopImmediatePropagation();
        window.history.pushState(null, "", currentUrl);
      } else {
        setDraft(bot);
      }
    };
    window.addEventListener("beforeunload", beforeUnload);
    document.addEventListener("click", onClick, true);
    window.navigation?.addEventListener("navigate", onNavigate);
    window.addEventListener("popstate", onPopState, true);
    return () => {
      window.removeEventListener("beforeunload", beforeUnload);
      document.removeEventListener("click", onClick, true);
      window.navigation?.removeEventListener("navigate", onNavigate);
      window.removeEventListener("popstate", onPopState, true);
    };
  }, [unsavedChanges, bot, setDraft]);

  const updateDraftField = useCallback(
    (group, key, value) => {
      setDraft((current) => {
        if (!current || Object.is(current[group]?.[key], value)) return current;
        return {
          ...current,
          [group]: {
            ...current[group],
            [key]: value,
          },
        };
      });
    },
    [setDraft],
  );

  const saveAppearance = useCallback(async () => {
    if (!selectedBotId || !draft) return;
    const payload = appearancePayload(draft, canRemoveBranding);
    const validationErrors = requiredAppearanceErrors(payload);
    if (Object.keys(validationErrors).length > 0) {
      setAppearanceErrors(validationErrors);
      notifyAppearance("Please correct the highlighted appearance fields.");
      return;
    }
    setSavingAppearance(true);
    setAppearanceErrors({});
    try {
      if (logoFile) delete payload.texts.avatarUrl;
      const saved = await updateBot(selectedBotId, payload, logoFile);
      setDraft(saved);
      setLogoFile(null);
      setBots((current) =>
        current.map((item) =>
          String(item.public_id ?? item.id) === String(selectedBotId)
            ? {
                ...item,
                id: saved.public_id ?? saved.id ?? item.id,
                name: saved.texts?.botName || saved.name || item.name,
                status: saved.status ?? item.status,
              }
            : item,
        ),
      );
      notifyAppearance("Appearance saved. The public widget is updated.");
    } catch (error) {
      setAppearanceErrors(getFieldErrors(error));
      notifyAppearance(getErrorMessage(error, "Unable to save this appearance yet."));
    } finally {
      setSavingAppearance(false);
    }
  }, [selectedBotId, draft, canRemoveBranding, logoFile, setLogoFile, setBots, setDraft]);

  const resetAppearance = useCallback(() => {
    setDraft(bot);
    setLogoFile(null);
    setAppearanceErrors({});
  }, [bot, setDraft, setLogoFile]);
  const saveSettings = useCallback(async () => {
    if (!draft || !selectedBotId) return;
    setSettingsErrors({});
    setSavingSettings(true);
    try {
      const saved = await updateBot(selectedBotId, settingsPayload(draft));
      setDraft(withSettingsDefaults(saved));
      notify("Settings saved.", { position: "top-right" });
      return saved;
    } catch (error) {
      setSettingsErrors(getFieldErrors(error));
      notify(getErrorMessage(error, "Unable to save settings."), { position: "top-right" });
    } finally {
      setSavingSettings(false);
    }
  }, [draft, selectedBotId, setDraft]);

  return {
    bot,
    draft,
    setDraft,
    loading,
    detailError,
    reload,
    dirty,
    updateDraftField,
    saveAppearance,
    resetAppearance,
    saveSettings,
    resetSettings: () => {
      setDraft(bot);
      setSettingsErrors({});
    },
    settingsDirty: unsavedChanges,
    savingAppearance,
    savingSettings,
    settingsErrors,
    appearanceErrors,
    logoFile,
    setLogoFile,
  };
}
