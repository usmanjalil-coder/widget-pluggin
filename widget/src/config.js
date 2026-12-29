import { brandColors } from "../../src/config/brand.js";
import { normalizeLauncherIcon } from "./launcher-icons.js";
const DEFAULT_CONFIG = {
  launcher_icon: "brand",
  font_size: "md",
  theme: {
    primaryColor: brandColors.lightPrimary,
    mode: "light",
    position: "right",
    borderRadius: 16,
    fontFamily: "system",
    windowSize: "standard",
  },
  texts: {
    botName: "Assistant",
    avatarUrl: "",
    greetingMessage: "Hi! How can I help?",
    inputPlaceholder: "Type your question...",
    launcherLabel: "",
    starterQuestions: [],
    offlineMessage: "",
  },
  features: { allowRestartAfterLimit: true, leadCapture: true, dentalNotice: false },
  branding: { showBadge: true, badgeText: "" },
  limits: { conversationPrompts: 15, messageCharacters: 500, testPromptsPerHour: 15, conversationInactivityHours: 24 },
  contactText: "the office",
  dir: "",
  zIndex: 2147483647,
};
import { HEX_COLOR, TEXT_LIMITS } from "../../src/lib/limits.js";
import { getAvatarUrl } from "../../src/lib/avatars.js";
const FONTS = {
  system:
    'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  sans: "Arial, Helvetica, sans-serif",
  serif: "Georgia, serif",
  mono: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
};
const text = (value, fallback, max) => (typeof value === "string" ? value.slice(0, max) : fallback);
export const TEASER_DELAYS = [0, 3, 5, 10];
export const MAX_TEASER_MESSAGES = 3;
export const MAX_TEASER_LENGTH = 60;

export function teaserMessages(config) {
  return Array.isArray(config.teaser?.messages)
    ? config.teaser.messages
    : [config.texts?.launcherLabel].filter((label) => typeof label === "string" && label.trim());
}
function deepMerge(base, value) {
  const result = { ...base };
  Object.keys(value || {}).forEach((key) => {
    result[key] =
      value[key] && typeof value[key] === "object" && !Array.isArray(value[key])
        ? deepMerge(base[key] || {}, value[key])
        : value[key];
  });
  return result;
}
export function normalizeWindowSize(value) {
  return value === "compact" ? "compact" : DEFAULT_CONFIG.theme.windowSize;
}
function sanitizeConfig(raw, preview = false) {
  const config = deepMerge(DEFAULT_CONFIG, raw || {});
  config.teaser = {
    enabled: config.teaser?.enabled !== false,
    delay: TEASER_DELAYS.includes(config.teaser?.delay) ? config.teaser.delay : 3,
    messages: teaserMessages(config)
      .slice(0, MAX_TEASER_MESSAGES)
      .filter((message) => typeof message === "string")
      .map((message) => Array.from(message.trim()).slice(0, MAX_TEASER_LENGTH).join(""))
      .filter(Boolean),
  };
  config.launcher_icon = normalizeLauncherIcon(config.launcher_icon);
  if (!["sm", "lg"].includes(config.font_size)) config.font_size = "md";
  config.theme.primaryColor = HEX_COLOR.test(config.theme.primaryColor)
    ? config.theme.primaryColor
    : DEFAULT_CONFIG.theme.primaryColor;
  config.theme.mode = ["light", "dark", "auto"].includes(config.theme.mode)
    ? config.theme.mode
    : "light";
  config.theme.position = config.theme.position === "left" ? "left" : "right";
  config.theme.windowSize = normalizeWindowSize(config.theme.windowSize);
  config.theme.borderRadius = Math.max(
    0,
    Math.min(
      28,
      Number.isFinite(Number(config.theme.borderRadius))
        ? Number(config.theme.borderRadius)
        : DEFAULT_CONFIG.theme.borderRadius,
    ),
  );
  config.theme.fontFamily = FONTS[config.theme.fontFamily]
    ? FONTS[config.theme.fontFamily]
    : Object.values(FONTS).includes(config.theme.fontFamily)
      ? config.theme.fontFamily
      : FONTS.system;
  Object.keys(DEFAULT_CONFIG.texts).forEach((key) => {
    if (key !== "starterQuestions")
      config.texts[key] = text(config.texts[key], DEFAULT_CONFIG.texts[key], TEXT_LIMITS[key]);
  });
  const localPreview = preview && typeof window !== "undefined"
    && config.texts.avatarUrl.startsWith(`blob:${window.location.origin}/`);
  config.texts.avatarUrl = localPreview ? config.texts.avatarUrl : getAvatarUrl(config.texts.avatarUrl);
  config.texts.starterQuestions = Array.isArray(config.texts.starterQuestions)
    ? config.texts.starterQuestions
        .filter((item) => typeof item === "string")
        .slice(0, TEXT_LIMITS.starterQuestions)
        .map((item) => item.slice(0, TEXT_LIMITS.starterQuestion))
    : [];
  config.features.leadCapture = Boolean(config.features.leadCapture);
  config.features.dentalNotice = Boolean(config.features.dentalNotice);
  config.branding.showBadge = !preview && typeof raw?.show_branding === "boolean"
    ? raw.show_branding
    : Boolean(config.branding.showBadge);
  config.branding.badgeText = text(config.branding.badgeText, "", 80);
  config.limits.conversationPrompts = Math.max(
    1,
    Math.min(100, Number(config.limits.conversationPrompts) || 15),
  );
  config.limits.messageCharacters = Math.max(1, Math.min(10000, Number(config.limits.messageCharacters) || 500));
  config.limits.testPromptsPerHour = Math.max(1, Math.min(1000, Number(config.limits.testPromptsPerHour) || 15));
  config.limits.conversationInactivityHours = Math.max(1, Math.min(720, Number(config.limits.conversationInactivityHours) || 24));
  config.contactText = text(config.contactText, "the office", 120);
  config.dir = config.dir === "rtl" ? "rtl" : "";
  config.zIndex = Math.max(1, Math.min(2147483647, Number(config.zIndex) || 2147483647));
  return config;
}
function scriptOverrides(script) {
  if (!script) return {};
  const theme = {};
  const texts = {};
  if (script.dataset.primaryColor !== void 0) theme.primaryColor = script.dataset.primaryColor;
  if (script.dataset.position !== void 0) theme.position = script.dataset.position;
  if (script.dataset.greeting !== void 0) texts.greetingMessage = script.dataset.greeting;
  if (script.dataset.botName !== void 0) texts.botName = script.dataset.botName;
  return { theme, texts };
}
async function fetchConfig(apiBase, botId, signal) {
  const resolveLogo = (config) => ({
    ...config,
    texts: { ...config.texts, avatarUrl: getAvatarUrl(config.texts?.avatarUrl, apiBase) },
  });
  const controller = new AbortController();
  signal?.throwIfAborted();
  const abort = () => controller.abort();
  signal?.addEventListener("abort", abort, { once: true });
  const timeout = setTimeout(abort, 5000);
  let config;
  try {
    const response = await fetch(
      `${apiBase.replace(/\/$/, "")}/api/v1/widget/config/${encodeURIComponent(botId)}`,
      { cache: "no-cache", headers: { Accept: "application/json" }, signal: controller.signal },
    );
    if (!response.ok) {
      const error = new Error("Configuration unavailable");
      error.status = response.status;
      const header = response.headers.get("Retry-After");
      if (header !== null) {
        const seconds = Number(header);
        const delay = Number.isFinite(seconds) ? seconds * 1000 : Date.parse(header) - Date.now();
        if (Number.isFinite(delay)) error.retryAfter = Math.max(0, delay);
      }
      throw error;
    }
    const payload = await response.json();
    config = payload.data || payload;
  } finally {
    clearTimeout(timeout);
    signal?.removeEventListener("abort", abort);
  }
  return resolveLogo(config);
}
async function loadConfig(apiBase, botId, signal) {
  const delays = [1000, 3000, 8000];
  for (let attempt = 0; ; attempt += 1) {
    signal?.throwIfAborted();
    try {
      return await fetchConfig(apiBase, botId, signal);
    } catch (error) {
      signal?.throwIfAborted();
      const transient = error instanceof TypeError || error.name === "AbortError"
        || error.status === 429 || error.status >= 500;
      if (!transient || attempt === delays.length) throw error;
      await new Promise((resolve, reject) => {
        const abort = () => {
          clearTimeout(timer);
          reject(signal.reason);
        };
        const timer = setTimeout(() => {
          signal?.removeEventListener("abort", abort);
          resolve();
        }, Math.min(error.retryAfter ?? delays[attempt], 2147483647));
        signal?.addEventListener("abort", abort, { once: true });
      });
    }
  }
}
export { DEFAULT_CONFIG, deepMerge, loadConfig, sanitizeConfig, scriptOverrides };
