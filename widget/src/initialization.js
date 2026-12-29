import { deepMerge, loadConfig, sanitizeConfig, scriptOverrides } from "./config.js";
import { mountWidget } from "./ui.js";

const TTL = 86400000;
const appearance = (raw) => ({
  theme: Object.fromEntries(
    ["primaryColor", "mode", "position", "offsetX", "offsetY", "borderRadius"]
      .filter((key) => raw.theme?.[key] !== undefined)
      .map((key) => [key, raw.theme[key]]),
  ),
  launcher_icon: raw.launcher_icon,
  branding: { showBadge: raw.branding?.showBadge },
  teaser: { enabled: false, messages: [] },
});

export async function initializeWidget(options, brandBadgeIconUrl, onDestroy) {
  const script = options.script;
  const botId = options.botId || script?.dataset.botId;
  const apiBase = options.apiBase || script?.dataset.apiBase || process.env.NEXT_PUBLIC_API_BASE_URL;
  const normalize = (raw) => sanitizeConfig(deepMerge(raw, scriptOverrides(script)), Boolean(options.preview));
  const cacheKey = JSON.stringify(["tellvira-launcher", String(apiBase).replace(/\/$/, ""), botId, location.origin]);
  const cacheEnabled = !options.config && !options.preview;
  let cached = null;
  if (cacheEnabled) {
    try {
      const entry = JSON.parse(localStorage.getItem(cacheKey));
      if (entry?.expires > Date.now() && entry.expires <= Date.now() + TTL)
        cached = appearance(entry.config);
      else localStorage.removeItem(cacheKey);
    } catch {}
  }
  let config;
  let mounted;
  let disposed = false;
  let ready = false;
  let terminal = false;
  let pending = null;
  let wantsOpen = Boolean(options.open ?? options.defaultOpen);
  const controller = new AbortController();
  const removeListeners = () => {
    window.removeEventListener("online", recover);
    window.removeEventListener("pageshow", recover);
  };
  const open = () => {
    if (disposed || terminal) return false;
    if (ready) return true;
    wantsOpen = true;
    mounted?.setLoading(true);
    void refresh();
    return false;
  };
  const mount = (raw) => {
    config = normalize(raw);
    mounted = mountWidget({
      ...options, botId, apiBase, config, brandBadgeIconUrl,
      defaultOpen: ready && wantsOpen,
      beforeOpen: open,
    });
  };
  const refresh = () => {
    if (pending) return pending;
    if (ready || terminal || disposed) return Promise.resolve();
    pending = loadConfig(apiBase, botId, controller.signal).then((raw) => {
      if (disposed) return;
      ready = true;
      removeListeners();
      if (cacheEnabled) {
        try {
          localStorage.setItem(cacheKey, JSON.stringify({ expires: Date.now() + TTL, config: appearance(raw) }));
        } catch {}
      }
      if (mounted) {
        config = normalize(raw);
        mounted.update(config);
      } else mount(raw);
      mounted.setLoading(false);
      if (wantsOpen) mounted.open();
    }).catch((error) => {
      if (disposed) return;
      terminal = error.status >= 400 && error.status < 500 && error.status !== 429;
      if (terminal) removeListeners();
      if ([401, 403, 404].includes(error.status)) {
        try { localStorage.removeItem(cacheKey); } catch {}
        mounted?.destroy();
        mounted = null;
      }
    }).finally(() => {
      pending = null;
      mounted?.setLoading(false);
    });
    return pending;
  };
  function recover(event) {
    if (event.type === "pageshow" && !event.persisted) return;
    void refresh();
  }
  if (options.config) {
    ready = true;
    mount(options.config);
  } else {
    window.addEventListener("online", recover);
    window.addEventListener("pageshow", recover);
    if (cached) mount(cached);
    if (cached) void refresh();
    else await refresh();
  }
  return {
    update(partial) {
      if (!ready || disposed) return;
      config = normalize(deepMerge(config, partial));
      mounted?.update(config);
    },
    open() { if (open()) mounted?.open(); },
    close() { wantsOpen = false; mounted?.close(); },
    resetChat() { if (ready) mounted?.resetChat(); },
    setPreviewDevice(device) { mounted?.setPreviewDevice(device); },
    destroy() {
      disposed = true;
      controller.abort();
      removeListeners();
      mounted?.destroy();
      onDestroy();
    },
  };
}
