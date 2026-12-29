import { launcherIcons, normalizeLauncherIcon } from "./launcher-icons.js";
import { storage } from "./storage.js";
import { styles } from "./styles.js";
import { streamChat } from "./chat.js";
import { bindTheme } from "./theme.js";
import { brand } from "../../src/lib/brand.js";
import { renderChatMessage } from "../../src/lib/render-chat-message.js";
const openedChats = new Set();
const make = (tag, className, value) => {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (value !== void 0) el.textContent = value;
  return el;
};
const svg = (paths, className = "") => {
  const el = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  el.setAttribute("viewBox", "0 0 24 24");
  el.setAttribute("aria-hidden", "true");
  if (className) el.setAttribute("class", className);
  paths.forEach((attrs) => {
    const path = document.createElementNS("http://www.w3.org/2000/svg", attrs.tag || "path");
    Object.keys(attrs).forEach((key) => {
      if (key !== "tag") path.setAttribute(key, attrs[key]);
    });
    el.append(path);
  });
  return el;
};
function presetIcon(preset, className) {
  const name = normalizeLauncherIcon(preset);
  const path = { d: launcherIcons[name] };
  if (name === "brand") Object.assign(path, { fill: "currentColor", stroke: "none", "fill-rule": "evenodd" });
  return svg([path], className);
}
function launcherIcon(config) {
  return presetIcon(config.launcher_icon, "cb-icon cb-icon-chat");
}
const botIcon = () => presetIcon("brand", "cb-bot-icon");
function avatarImage(source, className = "cb-avatar", variant = "header") {
  if (!source) {
    const avatar = make("span", `${className} cb-default-avatar`);
    avatar.append(botIcon());
    return avatar;
  }

  const image = make("img", className);
  image.src = source;
  image.alt = "";
  image.width = variant === "header" ? 36 : 24;
  image.height = image.width;
  return image;
}
const xIcon = (className = "cb-icon cb-icon-close") =>
  svg([{ d: "m7 7 10 10M17 7 7 17" }], className);
const sendIcon = () => svg([{ d: "M22 2L11 13M22 2L15 22L11 13L2 9L22 2Z" }]);
const retryIcon = () => svg([
  { d: "M3 12a9 9 0 1 0 2.6-6.4L3 8" },
  { d: "M3 3v5h5" },
]);
const time = () =>
  new Intl.DateTimeFormat(void 0, {
    hour: "numeric",
    minute: "2-digit",
  }).format(/* @__PURE__ */ new Date());
function mountWidget({
  container,
  botId,
  apiBase,
  brandBadgeIconUrl,
  getAuthToken = () => null,
  config: initialConfig,
  defaultOpen,
  onOpenChange,
  beforeOpen,
  preview = false,
  previewMessages = [],
}) {
  let config = initialConfig;
  const host = make("div", "cb-host");
  if (container) host.classList.add("cb-embedded-host");
  const shadow = host.attachShadow({ mode: "open" });
  const style = make("style");
  let destroyed = false;
  style.textContent = styles;
  shadow.append(style);
  const root = make(
    "div",
    `cb-root ${container ? "cb-embedded" : "cb-fixed"}${preview ? " cb-preview" : ""} cb-${config.theme.position}`,
  );
  const launchArea = make("div", "cb-launch-area");
  const launcher = make("button", "cb-launcher");
  launcher.type = "button";
  launcher.setAttribute("aria-label", `Open ${config.texts.botName} chat`);
  launcher.setAttribute("aria-expanded", "false");
  launcher.append(launcherIcon(config), xIcon());
  launchArea.append(launcher);
  const teaser = make("div", "cb-teaser");
  teaser.hidden = true;
  const teaserOpen = make("button", "cb-teaser-open");
  teaserOpen.type = "button";
  const teaserHeader = make("span", "cb-teaser-header");
  const teaserName = make("span", "cb-teaser-name");
  const teaserPresence = make("span", "cb-online");
  teaserHeader.append(teaserName, teaserPresence);
  const teaserMessage = make("span", "cb-teaser-message");
  const teaserDots = make("span", "cb-teaser-dots");
  teaserDots.hidden = true;
  teaserDots.setAttribute("aria-hidden", "true");
  teaserDots.append(make("span", "cb-dot"), make("span", "cb-dot"), make("span", "cb-dot"));
  teaserOpen.append(teaserHeader, teaserMessage, teaserDots);
  const teaserClose = make("button", "cb-teaser-close", "\xD7");
  teaserClose.type = "button";
  teaserClose.setAttribute("aria-label", "Dismiss teaser");
  teaser.append(teaserOpen, teaserClose);
  launchArea.append(teaser);
  root.append(launchArea);
  shadow.append(root);
  const mountTarget = container || document.body;
  if (!mountTarget) throw new Error("Widget mount target is unavailable.");
  if (mountTarget !== document.body) mountTarget.replaceChildren();
  mountTarget.append(host);
  const theme = bindTheme(host, preview);
  theme.update(config);
  let open = false;
  let panel = null;
  const teaserKey = `cb-teaser-${botId}`;
  let teaserTimer = null;
  let teaserDismissed = false;
  let teaserAvatar = null;
  let previewingTeaser = false;
  let reducedMotion;
  if (!preview) {
    try { teaserDismissed = sessionStorage.getItem(teaserKey) === "dismissed"; } catch {}
  }

  function hideTeaser() {
    clearTimeout(teaserTimer);
    teaser.hidden = true;
  }

  function dismissTeaser() {
    hideTeaser();
    if (preview) return;
    teaserDismissed = true;
    try { sessionStorage.setItem(teaserKey, "dismissed"); } catch {}
  }

  function updateTeaserIdentity() {
    teaserName.textContent = config.texts.botName;
    const offline = !preview && config.is_online === false;
    teaserPresence.classList.toggle("cb-offline-dot", offline);
    teaserPresence.setAttribute("aria-label", offline ? "Offline" : "Online");
    teaserPresence.setAttribute("role", "img");
  }

  function startTeaser() {
    hideTeaser();
    const { enabled, delay, messages } = config.teaser;
    if (open || !enabled || !messages.length || teaserDismissed) return;
    if (!preview && openedChats.has(botId)) return;
    if (!teaserAvatar) {
      teaserAvatar = avatarImage(config.texts.avatarUrl, "cb-teaser-avatar", "reply");
      teaserHeader.prepend(teaserAvatar);
    }
    let index = 0;
    function showMessage() {
      teaserDots.hidden = true;
      teaserMessage.hidden = false;
      teaserMessage.textContent = messages[index];
      teaserOpen.setAttribute("aria-label", `Open ${config.texts.botName} chat. ${messages[index]}`);
      teaserMessage.classList.remove("cb-teaser-enter");
      if (++index < messages.length) teaserTimer = setTimeout(advance, 4200);
    }
    function advance() {
      if (reducedMotion.matches || teaser.contains(shadow.activeElement)) {
        showMessage();
        return;
      }
      teaserMessage.hidden = true;
      teaserDots.hidden = false;
      teaserTimer = setTimeout(showMessage, 400);
    }
    function reveal() {
      reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
      teaser.hidden = false;
      showMessage();
    }
    if (preview || delay === 0) reveal();
    else teaserTimer = setTimeout(reveal, delay * 1000);
  }

  updateTeaserIdentity();
  const ensurePanel = () => {
    if (!panel) panel = createPanel(config);
    return panel;
  };
  const setOpen = (value) => {
    if (destroyed) return;
    if (value && beforeOpen && !beforeOpen()) return;
    try {
      if (value) ensurePanel();
      panel?.setOpen(value);
    } catch {
      // An embedded widget must never interrupt the host page.
    }
  };
  teaserClose.addEventListener("click", () => {
    previewingTeaser = false;
    dismissTeaser();
    launcher.focus();
  });
  teaserOpen.addEventListener("click", () => setOpen(true));
  launcher.addEventListener("click", () => setOpen(!open));
  if (defaultOpen) setOpen(true);
  else if (!preview) startTeaser();
  return {
    setLoading(loading) {
      launcher.setAttribute("aria-busy", String(loading));
      let notice = launchArea.querySelector(".cb-config-loading");
      if (loading && !notice) {
        notice = make("span", "cb-config-loading", "Loading chat…");
        notice.setAttribute("role", "status");
        launchArea.prepend(notice);
      }
      if (!loading) notice?.remove();
    },
    setPreviewDevice(device) {
      if (preview) host.classList.toggle("cb-mobile-preview", device === "mobile");
    },
    open: () => setOpen(true),
    close: () => setOpen(false),
    replayTeaser() {
      if (!preview || destroyed) return;
      setOpen(false);
      previewingTeaser = true;
      startTeaser();
    },
    resetChat() {
      if (!destroyed) ensurePanel().resetChat();
    },
    update(nextConfig) {
      if (destroyed) return;
      if (nextConfig.launcher_icon !== config.launcher_icon) {
        launcher.firstElementChild.replaceWith(launcherIcon(nextConfig));
      }
      const before = config;
      config = nextConfig;
      theme.update(config);
      root.classList.toggle("cb-left", config.theme.position === "left");
      root.classList.toggle("cb-right", config.theme.position === "right");
      launcher.setAttribute("aria-label", `${open ? "Close" : "Open"} ${config.texts.botName} chat`);
      updateTeaserIdentity();
      if (teaserAvatar && before.texts.avatarUrl !== config.texts.avatarUrl) {
        const nextAvatar = avatarImage(config.texts.avatarUrl, "cb-teaser-avatar", "reply");
        teaserAvatar.replaceWith(nextAvatar);
        teaserAvatar = nextAvatar;
      }
      if ((!preview || previewingTeaser) && (
        before.texts.botName !== config.texts.botName ||
        before.teaser.enabled !== config.teaser.enabled ||
        before.teaser.delay !== config.teaser.delay ||
        before.teaser.messages.length !== config.teaser.messages.length ||
        before.teaser.messages.some((message, index) => message !== config.teaser.messages[index])
      )) startTeaser();
      if (panel) panel.update(nextConfig);
    },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      hideTeaser();
      theme.destroy();
      panel?.destroy();
      host.remove();
    },
  };
  function createPanel(initialPanelConfig) {
    let config = initialPanelConfig;
    const win = make("section", "cb-window");
    win.setAttribute("role", "dialog");
    win.setAttribute("aria-label", `${config.texts.botName} chat`);
    win.setAttribute("aria-modal", "false");
    const isOffline = () => !preview && config.is_online === false;
    let offline = isOffline();
    const header = make("header", "cb-header");
    let avatar = avatarImage(config.texts.avatarUrl);
    const copy = make("div", "cb-head-copy");
    const title = make("div", "cb-title", config.texts.botName);
    copy.append(title);
    const presence = make("div", "cb-presence");
    const renderPresence = () => presence.replaceChildren(
      make("span", `cb-online${offline ? " cb-offline-dot" : ""}`),
      document.createTextNode(offline ? "Offline" : "Online"),
    );
    renderPresence();
    copy.append(presence);
    const close = make("button", "cb-close");
    close.type = "button";
    close.setAttribute("aria-label", "Close chat");
    close.append(xIcon("cb-icon cb-close-icon"));
    header.append(avatar, copy, close);
    const messages = make("div", "cb-messages");
    messages.setAttribute("aria-live", "polite");
    const scrollButton = make("button", "cb-scroll-bottom", "\u2193");
    scrollButton.type = "button";
    scrollButton.hidden = true;
    scrollButton.setAttribute("aria-label", "Scroll to latest message");
    const chips = make("div", "cb-chips");
    chips.setAttribute("role", "group");
    chips.setAttribute("aria-label", "Suggested questions");
    const typing = make("div", "cb-typing-row");
    typing.hidden = true;
    const typeDots = make("div", "cb-typing-bubble");
    typeDots.append(make("span", "cb-dot"), make("span", "cb-dot"), make("span", "cb-dot"));
    const typingAvatar = make("div", "cb-message-avatar");
    typingAvatar.append(avatarImage(config.texts.avatarUrl, "", "reply"));
    typing.append(typingAvatar, typeDots);
    const counter = make("span", "cb-counter");
    counter.hidden = true;
    const usage = make("div", "cb-usage");
    usage.hidden = preview;
    const compose = make("form", "cb-compose");
    const input = make("textarea", "cb-input");
    input.rows = 1;
    input.maxLength = config.limits.messageCharacters;
    input.placeholder = config.texts.inputPlaceholder;
    input.setAttribute("aria-label", config.texts.inputPlaceholder);
    const send = make("button", "cb-send");
    send.type = "submit";
    send.disabled = true;
    send.setAttribute("aria-label", "Send message");
    send.append(sendIcon());
    compose.append(input, counter, send);
    const chatFooter = make("div", "cb-chat-footer");
    chatFooter.append(chips, compose);
    win.append(header, messages, typing, chatFooter);
    const meta = make("footer", "cb-meta");
    const footer = make("span", "cb-footer");
    const footerIcon = make("img", "cb-brand-icon");
    footerIcon.src = brandBadgeIconUrl;
    footerIcon.alt = "";
    footerIcon.width = 15;
    footerIcon.height = 15;
    const brandLink = make("a", "", brand.name);
    brandLink.href = process.env.NEXT_PUBLIC_BASE_URL;
    brandLink.target = "_blank";
    brandLink.rel = "noopener noreferrer";
    const credit = make("span");
    credit.append("Powered by ", brandLink);
    footer.append(footerIcon, credit);
    footer.hidden = !config.branding.showBadge;
    meta.append(footer, usage);
    win.append(meta);
    root.append(win);
    let generation = 0;
    let activeRequest = null;
    let lastActivityAt = Date.now();
    let messageCount = 0;
    let sending = false;
    let lastSender = "";
    let lastMinute = "";
    let chipsUsed = false;
    let promptsUsed = 0;
    let promptLimit = config.limits.conversationPrompts;
    let limitReached = false;
    let offlineLeadSubmitted = false;
    const stateKey = `cb-state-${botId}`;
    const submittedLeadKey = `cb-submitted-lead-${botId}`;
    const currentConversationId = () => storage.getItem(`cb-conversation-${botId}`);
    const persist = () => {
      if (preview) return;
      try {
        storage.setItem(
          stateKey,
          JSON.stringify({
            updatedAt: lastActivityAt,
            conversationId: storage.getItem(`cb-conversation-${botId}`),
            messages: history,
            usage: { used: promptsUsed, limit: promptLimit, reached: limitReached },
          }),
        );
      } catch {}
    };
    const history = [];
    const testHistory = [];
    let scrollFrame = null;
    const scroll = () => {
      if (scrollFrame !== null) return;
      scrollFrame = requestAnimationFrame(() => {
        scrollFrame = null;
        if (!destroyed) messages.scrollTop = messages.scrollHeight;
      });
    };
    const nearBottom = () => messages.scrollHeight - messages.scrollTop - messages.clientHeight < 80;
    const botAvatar = () => {
      const node = make("div", "cb-message-avatar");
      node.append(avatarImage(config.texts.avatarUrl, "", "reply"));
      return node;
    };
    const addMessage = (kind, content, save = true) => {
      messageCount += 1;
      const stamp = time();
      const grouped = kind === lastSender && stamp === lastMinute;
      const row = make("div", `cb-message-row cb-${kind}-row${grouped ? " cb-grouped" : ""}`);
      const wrap = make("div", "cb-message-wrap");
      const bubble = make("div", `cb-message cb-${kind}`);
      if (kind === "bot") {
        bubble.classList.add("cb-markdown");
        renderChatMessage(bubble, content);
        row.append(botAvatar());
      } else bubble.textContent = content;
      wrap.append(bubble, make("time", "cb-timestamp", stamp));
      row.append(wrap);
      messages.append(row);
      if (content && !preview) {
        history.push({ kind, content, stamp });
        if (save) persist();
      }
      lastSender = kind;
      lastMinute = stamp;
      scroll();
      return { row, bubble, stamp };
    };
    const addError = (message, retryMessage) => {
      const notice = make("div", "cb-error-notice");
      notice.setAttribute("role", "alert");
      notice.append(
        make("span", "cb-error-symbol", "!"),
        make("span", "cb-error-text", message),
      );
      if (retryMessage) {
        const retry = make("button", "cb-retry");
        retry.type = "button";
        retry.setAttribute("aria-label", "Retry message");
        retry.title = "Retry message";
        retry.append(retryIcon());
        retry.addEventListener("click", () => sendMessage(retryMessage, notice));
        notice.append(retry);
      }
      messages.append(notice);
      scroll();
    };
    const renderUsage = () => {
      usage.textContent = limitReached
        ? `${promptsUsed} / ${promptLimit} questions · Limit reached`
        : `${promptsUsed} / ${promptLimit} questions`;
      usage.classList.toggle("cb-usage-limit", limitReached);
    };
    const addLimitNotice = () => {
      if (messages.querySelector(".cb-limit-notice")) return;
      const notice = make("div", "cb-limit-notice");
      notice.setAttribute("role", "status");
      const text = make(
        "span",
        "",
        config.features.allowRestartAfterLimit
          ? "This conversation has reached its limit. Start a new chat to continue."
          : "This conversation has reached its limit.",
      );
      notice.append(text);
      if (config.features.allowRestartAfterLimit) {
        const action = make("button", "cb-limit-action", "New chat");
        action.type = "button";
        action.addEventListener("click", () => resetChat());
        notice.append(action);
      }
      messages.append(notice);
      scroll();
    };
    let stopMobileViewport = () => {};
    const startMobileViewport = () => {
      if (preview) return;
      const viewport = window.visualViewport;
      const phone = window.matchMedia("(max-width: 480px)");
      let restorePage;
      const unlock = () => {
        restorePage?.();
        restorePage = null;
        launcher.hidden = false;
        win.style.removeProperty("--cb-viewport-height");
        win.style.removeProperty("--cb-viewport-top");
      };
      const update = () => {
        if (!phone.matches) {
          unlock();
          return;
        }
        if (!restorePage) {
          const x = window.scrollX;
          const y = window.scrollY;
          const body = document.body;
          const properties = ["position", "top", "left", "width", "overflow"];
          const previous = properties.map((name) => [
            name, body.style.getPropertyValue(name), body.style.getPropertyPriority(name),
          ]);
          body.style.setProperty("position", "fixed", "important");
          body.style.setProperty("top", `-${y}px`, "important");
          body.style.setProperty("left", `-${x}px`, "important");
          body.style.setProperty("width", "100%", "important");
          body.style.setProperty("overflow", "hidden", "important");
          restorePage = () => {
            previous.forEach(([name, value, priority]) => {
              if (value) body.style.setProperty(name, value, priority);
              else body.style.removeProperty(name);
            });
            window.scrollTo({ left: x, top: y, behavior: "instant" });
          };
        }
        launcher.hidden = true;
        win.style.setProperty("--cb-viewport-height", viewport ? `${viewport.height}px` : "100dvh");
        win.style.setProperty("--cb-viewport-top", `${viewport?.offsetTop ?? 0}px`);
        scroll();
      };
      viewport?.addEventListener("resize", update);
      viewport?.addEventListener("scroll", update);
      window.addEventListener("resize", update);
      phone.addEventListener("change", update);
      stopMobileViewport = () => {
        viewport?.removeEventListener("resize", update);
        viewport?.removeEventListener("scroll", update);
        window.removeEventListener("resize", update);
        phone.removeEventListener("change", update);
        unlock();
      };
      update();
    };
    const setPanelOpen = (value) => {
      if (destroyed || open === value) return;
      open = value;
      win.classList.toggle("cb-open", value);
      launcher.classList.toggle("cb-active", value);
      launcher.setAttribute("aria-label", `${value ? "Close" : "Open"} ${config.texts.botName} chat`);
      launcher.setAttribute("aria-expanded", String(value));
      if (value) {
        startMobileViewport();
        previewingTeaser = false;
        if (!preview) openedChats.add(botId);
        hideTeaser();
        if (!preview)
          setTimeout(() => {
            if (!destroyed && open) {
              const leadField = messages.querySelector("form.cb-form .cb-field input, form.cb-form textarea");
              (leadField || (input.disabled ? close : input)).focus({ preventScroll: true });
            }
          }, 210);
      } else {
        shadow.activeElement?.blur();
        stopMobileViewport();
        launcher.focus({ preventScroll: true });
      }
      onOpenChange?.(value);
    };
    const renderChips = () => {
      chips.replaceChildren();
      config.texts.starterQuestions.forEach((question) => {
        const chip = make("button", "cb-chip", question);
        chip.type = "button";
        chip.addEventListener("click", () => sendMessage(question));
        chips.append(chip);
      });
      chips.hidden = offline || chipsUsed || !config.texts.starterQuestions.length;
    };
    const hideChips = () => {
      if (!chipsUsed) {
        chipsUsed = true;
        chips.hidden = true;
      }
    };
    const autoGrow = () => {
      input.style.height = "auto";
      input.style.height = `${Math.min(input.scrollHeight, 96)}px`;
      const length = input.value.length;
      counter.hidden = length < Math.floor(config.limits.messageCharacters * 0.9);
      counter.textContent = `${length}/${config.limits.messageCharacters}`;
      counter.classList.toggle("cb-counter-limit", length >= config.limits.messageCharacters);
    };
    const renderLeadForm = (payload, offlineSubmission = false) => {
      if (!config.features.leadCapture || !Array.isArray(payload.fields) || !payload.fields.length) return;
      const conversationId = currentConversationId();
      const sameConversation = () => offlineSubmission || conversationId === currentConversationId();
      const alreadySubmitted = () => offlineSubmission
        ? offlineLeadSubmitted
        : !preview && conversationId && storage.getItem(submittedLeadKey) === conversationId;
      const submittedNotice = () => make("p", "cb-form-success", "Your request has already been submitted.");
      if (alreadySubmitted()) {
        messages.append(submittedNotice());
        scroll();
        return;
      }
      if (messages.querySelector("form.cb-form, .cb-appointment")) return;
      const form = make("form", "cb-form");
      const offer = offlineSubmission ? null : make("button", "cb-chip cb-appointment", "Request appointment");
      if (offer) {
        offer.type = "button";
        offer.addEventListener("click", () => {
          if (alreadySubmitted()) {
            offer.replaceWith(submittedNotice());
            return;
          }
          offer.replaceWith(form);
          form.querySelector(".cb-field input, .cb-field textarea")?.focus();
          scroll();
        });
      }
      const honeypot = offlineSubmission ? make("input") : null;
      if (honeypot) {
        form.dataset.offline = "";
        honeypot.type = "text";
        honeypot.autocomplete = "off";
        honeypot.tabIndex = -1;
        honeypot.hidden = true;
        form.append(honeypot);
      }
      form.noValidate = true;
      const booking = !offline && payload.fields.some((field) => field.type === "date" || (field.name || field.id) === "preferred_time");
      const submitLabel = payload.submitLabel || (booking ? "Request appointment" : "Send message");
      const formHeader = make("div", "cb-form-header");
      const dismissForm = make("button", "cb-form-close");
      dismissForm.type = "button";
      dismissForm.setAttribute("aria-label", "Close form");
      dismissForm.append(xIcon("cb-icon cb-close-icon"));
      dismissForm.addEventListener("click", () => {
        if (offer) {
          form.replaceWith(offer);
          offer.focus({ preventScroll: true });
        } else {
          form.remove();
          close.focus({ preventScroll: true });
        }
        scroll();
      });
      formHeader.append(make("p", "cb-form-title", submitLabel), dismissForm);
      form.append(formHeader);
      if (offline) form.append(make("p", "cb-form-intro", "Leave your details and we will get back to you."));
      const error = make("p", "cb-form-error");
      error.hidden = true;
      const controls = new Map();
      (payload.fields || []).forEach((field) => {
        const name = field.name || field.id;
        if (!name) return;
        const fieldWrap = make("div", "cb-field");
        const label = make("label");
        const labelText = make("span", "cb-form-label", field.label || name);
        if (field.required !== false) {
          labelText.append(make("span", "cb-required", " *"));
        }
        const control = make(field.type === "textarea" ? "textarea" : "input");
        control.id = `cb-lead-${name}`;
        label.htmlFor = control.id;
        control.placeholder = field.placeholder || ({ name: "Enter your full name", email: "you@example.com", phone: "Enter your phone number" }[name] || field.label || name);
        control.name = name;
        control.required = field.required !== false;
        if (control.tagName === "INPUT") {
          control.type = ["email", "date", "tel"].includes(field.type) ? field.type : "text";
        }
        if (control.type === "date") {
          const today = new Date();
          control.min = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
        }
        control.autocomplete = name === "phone" ? "tel" : name === "email" ? "email" : "name";
        control.maxLength = name === "phone" ? 40 : 255;
        const fieldError = make("span", "cb-field-error");
        fieldError.hidden = true;
        control.setAttribute("aria-describedby", `cb-${name}-error`);
        fieldError.id = `cb-${name}-error`;
        control.addEventListener("input", () => {
          control.removeAttribute("aria-invalid");
          fieldError.hidden = true;
          error.hidden = true;
        });
        label.append(labelText);
        fieldWrap.append(label, control, fieldError);
        form.append(fieldWrap);
        controls.set(name, { control, error: fieldError, label: field.label || name });
      });
      const showFieldError = (name, message) => {
        const field = controls.get(name);
        if (!field) return false;
        field.control.setAttribute("aria-invalid", "true");
        field.error.textContent = message;
        field.error.hidden = false;
        return true;
      };
      const validate = () => {
        let valid = true;
        controls.forEach(({ control, error: fieldError, label }) => {
          control.removeAttribute("aria-invalid");
          fieldError.hidden = true;
          const value = control.value.trim();
          if (control.required && !value) {
            showFieldError(control.name, `${label} is required.`);
            valid = false;
          } else if (value && !control.validity.valid) {
            showFieldError(
              control.name,
              control.validity.typeMismatch
                ? `Enter a valid ${control.name === "email" ? "email address" : label.toLowerCase()}.`
                : `${label} is invalid.`,
            );
            valid = false;
          }
        });
        const email = controls.get("email")?.control.value.trim();
        const phone = controls.get("phone")?.control.value.trim();
        if (controls.has("email") && controls.has("phone") && !email && !phone) {
          showFieldError("email", "Enter an email address or phone number.");
          valid = false;
        }
        return valid;
      };
      const submit = make("button", "cb-form-submit", submitLabel);
      submit.type = "submit";
      form.append(error, submit);
      form.addEventListener("submit", async (event) => {
        event.preventDefault();
        error.hidden = true;
        if (!sameConversation()) {
          form.remove();
          return;
        }
        if (alreadySubmitted()) {
          form.replaceWith(submittedNotice());
          return;
        }
        if (submit.disabled) return;
        if (!validate()) {
          form.querySelector('[aria-invalid="true"]')?.focus();
          return;
        }
        dismissForm.disabled = true;
        submit.disabled = true;
        submit.textContent = "Submitting…";
        form.setAttribute("aria-busy", "true");
        try {
          const fields = Object.fromEntries(new FormData(form));
          const leadPath = offlineSubmission ? "leads/offline" : "leads";
          const response = await fetch(
            `${apiBase.replace(/\/$/, "")}/api/v1/${leadPath}/${encodeURIComponent(botId)}`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(offlineSubmission ? { fields, website: honeypot.value } : { conversationId, fields }),
            },
          );
          if (!response.ok) {
            const body = await response.json().catch(() => null);
            const validationErrors = body?.errors && typeof body.errors === "object"
              ? Object.entries(body.errors)
              : [];
            let displayed = false;
            validationErrors.forEach(([key, messages]) => {
              const name = key.replace(/^fields\./, "");
              const message = Array.isArray(messages) ? messages[0] : messages;
              if (typeof message === "string") displayed = showFieldError(name, message) || displayed;
            });
            if (displayed) return;
            throw new Error(body?.message || "We could not send your request. Please try again.");
          }
          if (offlineSubmission) offlineLeadSubmitted = true;
          else if (!preview && conversationId && sameConversation())
            storage.setItem(submittedLeadKey, conversationId);
          if (destroyed || !form.isConnected || !sameConversation()) return;
          form.remove();
          const summary = [...controls.values()]
            .filter(({ control }) => control.value.trim())
            .map(({ control, label }) => `${label}: ${control.value.trim()}`)
            .join("\n");
          // Keep submitted contact details out of browser storage.
          const summaryRow = make("div", "cb-message-row cb-user-row");
          const summaryWrap = make("div", "cb-message-wrap");
          summaryWrap.append(make("div", "cb-message cb-user", summary), make("time", "cb-timestamp", time()));
          summaryRow.append(summaryWrap);
          const success = make("div", "cb-form-success");
          success.setAttribute("role", "status");
          success.append(svg([{ d: "M20 6 9 17l-5-5" }], "cb-success-icon"), make("p", "cb-success-title", "Thanks! We'll contact you soon."));
          messages.append(summaryRow, success);
          chatFooter.hidden = offline;
          scroll();
        } catch (requestError) {
          error.textContent = requestError.message || "We could not send your request. Please try again.";
          error.hidden = false;
        } finally {
          form.removeAttribute("aria-busy");
          submit.textContent = submitLabel;
          dismissForm.disabled = false;
          submit.disabled = false;
        }
      });
      messages.append(offer || form);
      if (open && offlineSubmission) form.querySelector(".cb-field input, .cb-field textarea")?.focus();
      scroll();
    };
    const sendMessage = async (message, retryNotice) => {
      if (!message.trim() || sending || limitReached || offline) return;
      if (message.length > config.limits.messageCharacters) {
        addError(`Please keep your message within ${config.limits.messageCharacters} characters.`);
        return;
      }
      if (preview && testHistory.length + 2 > promptLimit * 2) {
        addError("Test session limit reached. Reset chat to start a new session.");
        return;
      }
      const requestGeneration = generation;
      const requestController = new AbortController();
      activeRequest = requestController;
      messages.querySelector("form.cb-form, .cb-appointment")?.remove();
      const lastMessage = message.trim();
      hideChips();
      if (retryNotice) retryNotice.remove();
      else {
        dismissTeaser();
        addMessage("user", lastMessage);
      }
      input.value = "";
      autoGrow();
      sending = true;
      input.disabled = true;
      send.disabled = true;
      typing.hidden = false;
      scroll();
      let reply = null;
      let answer = "";
      try {
        await streamChat({
          apiBase,
          botId,
          signal: requestController.signal,
          onConversation: (id) => {
            if (!preview && !destroyed && requestGeneration === generation) {
              if (id !== currentConversationId()) {
                storage.removeItem(submittedLeadKey);
                messages.querySelector("form.cb-form, .cb-appointment")?.remove();
              }
              storage.setItem(`cb-conversation-${botId}`, id);
            }
          },
          conversationId: preview ? null : storage.getItem(`cb-conversation-${botId}`),
          message: lastMessage,
          test: preview,
          history: preview ? testHistory : undefined,
          authToken: preview ? getAuthToken() : null,
          assistantRules: preview ? config.settings?.assistantRules : undefined,
          botName: preview ? config.texts.botName : undefined,
          onToken: (token) => {
            if (destroyed || requestGeneration !== generation) return;
            if (!token) return;
            const shouldScroll = nearBottom() || scrollFrame !== null;
            answer += token;
            if (!answer.trim()) return;
            typing.hidden = true;
            reply ??= addMessage("bot", "");
            renderChatMessage(reply.bubble, answer);
            if (shouldScroll) scroll();
          },
          onReplace: (text) => {
            if (destroyed || requestGeneration !== generation) return;
            const shouldScroll = nearBottom() || scrollFrame !== null;
            answer = text;
            typing.hidden = true;
            reply ??= addMessage("bot", "");
            renderChatMessage(reply.bubble, answer);
            if (shouldScroll) scroll();
          },
          onLeadForm: (payload) => {
            if (!destroyed && requestGeneration === generation) renderLeadForm(payload);
          },
          onUsage: (nextUsage) => {
            if (preview || destroyed || requestGeneration !== generation) return;
            promptsUsed = Number(nextUsage.used) || promptsUsed;
            promptLimit = Number(nextUsage.limit) || promptLimit;
            limitReached = Boolean(nextUsage.reached);
            renderUsage();
          },
        });
        if (destroyed || requestGeneration !== generation) return;
        if (!answer) reply?.row.remove();
        else if (preview) testHistory.push(
          { role: "user", text: lastMessage },
          { role: "assistant", text: answer.slice(0, 100000) },
        );
        else {
          lastActivityAt = Date.now();
          history.push({ kind: "bot", content: answer, stamp: reply?.stamp || time() });
          persist();
        }
        if (!preview && limitReached) addLimitNotice();
      } catch (err) {
        if (destroyed || requestGeneration !== generation) return;
        typing.hidden = true;
        reply?.row.remove();
        if (err.code === "plan_limit_reached") {
          addError("This chat is temporarily unavailable. Please contact the business directly.");
        } else if (!preview && err.status === 409 && /message limit/i.test(err.message || "")) {
          promptsUsed = promptLimit;
          limitReached = true;
          renderUsage();
          persist();
          addLimitNotice();
        } else {
          const message = !err.status || err.status >= 500
            ? "Sorry, something went wrong. Please try again."
            : err.message;
          addError(message, lastMessage);
        }
      } finally {
        if (destroyed || requestGeneration !== generation) return;
        activeRequest = null;
        sending = false;
        renderAvailability();
        input.disabled = limitReached || offline;
        if (!input.disabled && !chatFooter.hidden) input.focus();
        send.disabled = input.disabled || !input.value.trim() || input.value.length > config.limits.messageCharacters;
        typing.hidden = true;
      }
    };
    let greeting;
    let restored = null;
    if (!preview) {
      try {
        const saved = JSON.parse(storage.getItem(stateKey) || "null");
        if (saved && Date.now() - saved.updatedAt < config.limits.conversationInactivityHours * 3600000 && Array.isArray(saved.messages))
          restored = saved;
      } catch {}
    }
    if (restored) {
      if (restored.conversationId)
        storage.setItem(`cb-conversation-${botId}`, restored.conversationId);
      lastActivityAt = restored.updatedAt;
      restored.messages.forEach((item) => {
        const entry = addMessage(item.kind, item.content, false);
        if (!greeting && item.kind === "bot") greeting = entry;
      });
      chipsUsed = restored.messages.some((item) => item.kind === "user");
      promptsUsed = Number(restored.usage?.used ?? restored.messages.filter((item) => item.kind === "user").length) || 0;
      limitReached = Boolean(restored.usage?.reached) || promptsUsed >= promptLimit;
      input.disabled = limitReached;
    } else {
      if (!preview) {
        storage.removeItem(`cb-conversation-${botId}`);
        storage.removeItem(stateKey);
        storage.removeItem(submittedLeadKey);
      }
      greeting = addMessage(
        "bot",
        offline
          ? config.texts.offlineMessage || "Chat is currently offline..."
          : config.texts.greetingMessage,
      );
    }
    previewMessages.forEach(({ role, text }) => {
      if (typeof text === "string" && text.trim()) addMessage(role === "user" ? "user" : "bot", text);
    });
    renderUsage();
    if (!preview && limitReached) addLimitNotice();
    renderChips();
    function renderAvailability() {
      renderPresence();
      const form = messages.querySelector("form.cb-form");
      if (offline) {
        messages.querySelector(".cb-appointment")?.remove();
        if (form && !("offline" in form.dataset)) form.remove();
        if (!offlineLeadSubmitted) renderLeadForm({ fields: config.lead_fields }, true);
      } else if (form && "offline" in form.dataset) {
        form.remove();
      }
      chatFooter.hidden = offline;
      input.disabled = offline || limitReached;
      input.setAttribute("aria-disabled", String(input.disabled));
      input.placeholder = offline ? "Chat is currently offline..." : config.texts.inputPlaceholder;
      compose.classList.toggle("cb-disabled", input.disabled);
      send.disabled = input.disabled || sending || !input.value.trim();
      renderChips();
    }
    renderAvailability();
    close.addEventListener("click", () => setOpen(false));
    compose.addEventListener("submit", (event) => {
      event.preventDefault();
      sendMessage(input.value);
    });
    input.addEventListener("input", () => {
      autoGrow();
      send.disabled = sending || !input.value.trim();
    });
    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        compose.requestSubmit();
      }
    });
    messages.addEventListener("scroll", () => {
      scrollButton.hidden = nearBottom();
    });
    scrollButton.addEventListener("click", scroll);
    win.append(scrollButton);
    const escape = (event) => {
      if (event.key === "Escape" && open) setOpen(false);
    };
    document.addEventListener("keydown", escape);
    function resetChat() {
      if (!preview && limitReached && !config.features.allowRestartAfterLimit) return;
      generation += 1;
      activeRequest?.abort();
      activeRequest = null;
      lastActivityAt = Date.now();
      sending = false;
      chipsUsed = false;
      lastSender = "";
      lastMinute = "";
      messageCount = 0;
      promptsUsed = 0;
      limitReached = false;
      if (!preview) {
        storage.removeItem(`cb-conversation-${botId}`);
        storage.removeItem(stateKey);
        storage.removeItem(submittedLeadKey);
      }
      history.length = 0;
      testHistory.length = 0;
      messages.replaceChildren();
      greeting = addMessage(
        "bot",
        offline
          ? config.texts.offlineMessage || "Chat is currently offline..."
          : config.texts.greetingMessage,
      );
      renderChips();
      renderUsage();
      input.disabled = offline;
      chatFooter.hidden = false;
      input.value = "";
      send.disabled = true;
      typing.hidden = true;
      autoGrow();
      renderAvailability();
      if (!input.disabled) input.focus();
    }
    const widget = {
      destroy() {
        stopMobileViewport();
        generation += 1;
        if (scrollFrame !== null) cancelAnimationFrame(scrollFrame);
        activeRequest?.abort();
        activeRequest = null;
        document.removeEventListener("keydown", escape);
      },
      setOpen: setPanelOpen,
      resetChat() {
        resetChat();
      },
      update(nextConfig) {
        if (destroyed) return;
        const oldGreeting = config.texts.greetingMessage;
        const scrollTop = messages.scrollTop;
        const wasOffline = offline;
        config = nextConfig;
        offline = isOffline();
        input.maxLength = config.limits.messageCharacters;
        promptLimit = config.limits.conversationPrompts;
        limitReached = promptsUsed >= promptLimit;
        renderUsage();
        win.setAttribute("aria-label", `${config.texts.botName} chat`);
        title.textContent = config.texts.botName;
        const nextAvatar = avatarImage(config.texts.avatarUrl);
        avatar.replaceWith(nextAvatar);
        avatar = nextAvatar;
        root.querySelectorAll(".cb-message-avatar").forEach((node) => {
          node.replaceWith(botAvatar());
        });
        input.placeholder = config.texts.inputPlaceholder;
        autoGrow();
        input.setAttribute("aria-label", config.texts.inputPlaceholder);
        footer.hidden = !config.branding.showBadge;
        if (greeting && messageCount === 1 && (oldGreeting !== config.texts.greetingMessage || wasOffline !== offline))
          renderChatMessage(
            greeting.bubble,
            offline ? config.texts.offlineMessage || "Chat is currently offline..." : config.texts.greetingMessage,
          );
        if (!chipsUsed) renderChips();
        renderAvailability();
        messages.scrollTop = scrollTop;
      },
    };
    return widget;
  }
}
export { mountWidget };
