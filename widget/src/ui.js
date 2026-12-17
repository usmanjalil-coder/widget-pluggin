import { storage } from "./storage.js";
import { styles } from "./styles.js";
import { streamChat } from "./chat.js";
import { applyTheme } from "./theme.js";
import { brand } from "../../src/lib/brand.js";
import { renderChatMessage } from "../../src/lib/render-chat-message.js";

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
const chatIcon = () =>
  svg(
    [
      {
        d: "M20 11.5a7.5 7.5 0 0 1-7.8 7.49 8.7 8.7 0 0 1-3.12-.58L4 20l1.5-4.2A7.25 7.25 0 0 1 4 11.5 7.5 7.5 0 0 1 11.75 4 7.5 7.5 0 0 1 20 11.5Z",
      },
      { d: "M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" },
    ],
    "cb-icon cb-icon-chat",
  );
const botIcon = () =>
  svg(
    [
      { tag: "rect", x: 3, y: 7, width: 18, height: 14, rx: 4 },
      { d: "M12 7V4M10 3h4" },
      { d: "M8 13h.01M16 13h.01M9 17h6" },
    ],
    "cb-bot-icon",
  );
const xIcon = (className = "cb-icon cb-icon-close") =>
  svg([{ d: "m7 7 10 10M17 7 7 17" }], className);
const sendIcon = () => svg([{ d: "M12 19V5M6.5 10.5 12 5l5.5 5.5" }]);
const retryIcon = () =>
  svg([
    { d: "M3 12a9 9 0 1 0 2.6-6.4L3 8" },
    { d: "M3 3v5h5" },
  ]);
const checkIcon = () =>
  svg(
    [
      { tag: "circle", cx: 12, cy: 12, r: 9 },
      { d: "m8.5 12.5 2.3 2.3 4.7-5.1" },
    ],
    "cb-success-icon",
  );
const tellviraIcon = () =>
  svg(
    [
      {
        tag: "path",
        d: "M4 5.5C4 4.67157 4.67157 4 5.5 4H18.5C19.3284 4 20 4.67157 20 5.5V15.5C20 16.3284 19.3284 17 18.5 17H9L4.8 20.3C4.42 20.6 4 20.33 4 19.85V5.5Z",
        fill: "#111317",
      },
    ],
    "cb-brand-svg",
  );
const time = () =>
  new Intl.DateTimeFormat(void 0, {
    hour: "numeric",
    minute: "2-digit",
  }).format(/* @__PURE__ */ new Date());
const todayIso = () => {
  const now = /* @__PURE__ */ new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
};
const formatDate = (value) => {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value || ""));
  if (!match) return value;
  const date = /* @__PURE__ */ new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat(void 0, {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
};
const DEFAULT_LEAD_FIELDS = [
  { name: "name", label: "Full name", type: "text", required: true },
  { name: "phone", label: "Phone", type: "tel", required: true },
  { name: "preferred_time", label: "Preferred date", type: "date", required: false },
];
const normalizeLeadFields = (fields) =>
  (Array.isArray(fields) ? fields : [])
    .map((field) => {
      if (!field || typeof field !== "object") return null;
      const name = field.name || field.id;
      if (typeof name !== "string" || !name) return null;
      const rawType = field.type === "phone" ? "tel" : field.type;
      const type = ["email", "tel", "date"].includes(rawType) ? rawType : "text";
      const label = typeof field.label === "string" && field.label ? field.label : name;
      return {
        name,
        label,
        type,
        required: field.required !== false,
        multiline: type === "text" && /message|notes?|comments?|question/i.test(`${name} ${label}`),
      };
    })
    .filter(Boolean);
const configuredLeadFields = (config) =>
  normalizeLeadFields(config.settings?.bookingFields).length
    ? normalizeLeadFields(config.settings?.bookingFields)
    : DEFAULT_LEAD_FIELDS;
const placeholderFor = (field) => {
  const key = `${field.name} ${field.label}`.toLowerCase();
  if (field.type === "email" || key.includes("email")) return "you@example.com";
  if (field.type === "tel" || key.includes("phone") || key.includes("mobile")) {
    return "Enter your phone number";
  }
  if (field.type === "date") return "";
  if (field.multiline) return "How can we help?";
  if (field.name === "name" || key.includes("name")) return "Enter your full name";
  return `Enter your ${field.label.toLowerCase()}`;
};
const isAppointmentForm = (fields, payload, config) => {
  if (payload?.kind === "appointment" || payload?.purpose === "appointment") return true;
  return fields.some((field) => field.name === "preferred_time" || field.type === "date");
};
const submitLabelFor = (fields, payload, config) => {
  if (typeof payload?.submitLabel === "string" && payload.submitLabel) {
    return payload.submitLabel;
  }
  return isAppointmentForm(fields, payload, config)
    ? "Request appointment"
    : "Send message";
};
const launcherLabelFor = (config) => config.texts.launcherLabel || "Chat with us";

function mountWidget({
  container,
  botId,
  apiBase,
  brandBadgeIconUrl,
  getAuthToken = () => null,
  config: initialConfig,
  failed,
  defaultOpen,
  onOpenChange,
  preview = false,
  previewMessages = [],
  mobilePreview = false,
}) {
  let config = initialConfig;
  let offline = Boolean(failed);
  const host = make("div", "cb-host");
  if (container) host.classList.add("cb-embedded-host");
  if (mobilePreview) host.classList.add("cb-mobile-preview");
  const shadow = host.attachShadow({ mode: "open" });
  const style = make("style");
  let destroyed = false;
  style.textContent = styles;
  shadow.append(style);
  applyTheme(host, config);
  const root = make(
    "div",
    `cb-root ${container ? "cb-embedded" : "cb-fixed"}${preview ? " cb-preview" : ""} cb-${config.theme.position}`,
  );
  const launchArea = make("div", "cb-launch-area");
  const launcherLabel = make("span", "cb-launch-label", launcherLabelFor(config));
  const colorScheme = window.matchMedia?.("(prefers-color-scheme: dark)");
  const syncColorScheme = () => {
    if (!destroyed && config.theme.mode === "auto") applyTheme(host, config);
  };
  colorScheme?.addEventListener?.("change", syncColorScheme);
  const launcher = make("button", "cb-launcher");
  launcher.type = "button";
  launcher.setAttribute("aria-label", `Open ${config.texts.botName} chat`);
  launcher.setAttribute("aria-expanded", "false");
  launcher.append(chatIcon(), xIcon());
  launchArea.append(launcherLabel, launcher);
  const teaser = make("div", "cb-teaser", config.texts.greetingMessage.slice(0, 140));
  const teaserClose = make("button", "cb-teaser-close", "\xD7");
  teaserClose.type = "button";
  teaserClose.setAttribute("aria-label", "Dismiss greeting");
  teaser.append(teaserClose);
  launchArea.append(teaser);
  root.append(launchArea);
  shadow.append(root);
  const mountTarget = container || document.body;
  if (!mountTarget) throw new Error("Widget mount target is unavailable.");
  if (mountTarget !== document.body) mountTarget.replaceChildren();
  mountTarget.append(host);
  let open = false;
  let panel = null;
  const teaserKey = `cb-teaser-${botId}`;
  let teaserTimer = null;
  const ensurePanel = () => {
    if (!panel) panel = createPanel(config);
    return panel;
  };
  const setOpen = (value) => {
    if (destroyed) return;
    try {
      if (value) ensurePanel();
      panel?.setOpen(value);
    } catch {
      // An embedded widget must never interrupt the host page.
    }
  };
  if (!storage.getItem(teaserKey))
    teaserTimer = setTimeout(() => {
      if (!destroyed && !open) teaser.classList.add("cb-visible");
    }, 3000);
  teaserClose.addEventListener("click", () => {
    teaser.classList.remove("cb-visible");
    storage.setItem(teaserKey, "seen");
  });
  launcher.addEventListener("click", () => setOpen(!open));
  // The launcher shows a chat icon while closed and a close icon (no label) while open.
  const syncLauncherState = (value) => {
    launcher.classList.toggle("cb-active", value);
    launchArea.classList.toggle("cb-open-state", value);
    launcher.setAttribute("aria-expanded", String(value));
    launcher.setAttribute("aria-label", value
      ? `Close ${config.texts.botName} chat`
      : `Open ${config.texts.botName} chat`);
    launcher.title = value ? "Close chat" : "";
  };
  if (defaultOpen) setOpen(true);
  return {
    open: () => setOpen(true),
    close: () => setOpen(false),
    resetChat() {
      if (!destroyed) ensurePanel().resetChat();
    },
    setMobilePreview(value) {
      if (destroyed) return;
      host.classList.toggle("cb-mobile-preview", Boolean(value));
    },
    update(nextConfig) {
      if (destroyed) return;
      config = nextConfig;
      if (panel) panel.update(nextConfig);
      else {
        applyTheme(host, config);
        root.classList.toggle("cb-left", config.theme.position === "left");
        root.classList.toggle("cb-right", config.theme.position === "right");
        launcherLabel.textContent = launcherLabelFor(config);
        teaser.firstChild.textContent = config.texts.greetingMessage.slice(0, 140);
      }
    },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      colorScheme?.removeEventListener?.("change", syncColorScheme);
      clearTimeout(teaserTimer);
      panel?.destroy();
      host.remove();
    },
  };
  function createPanel(initialPanelConfig) {
    let config = initialPanelConfig;
    const win = make("section", "cb-window");
    win.setAttribute("role", "dialog");
    win.setAttribute("aria-label", config.texts.botName);
    win.setAttribute("aria-modal", "true");
    const header = make("header", "cb-header");
    const avatarImage = (source, className = "cb-avatar", variant = "header") => {
      if (!source) {
        const avatar = make("span", `${className} cb-default-avatar`);
        avatar.append(botIcon());
        return avatar;
      }
      const image = make("img", className);
      image.src = source;
      image.alt = "";
      image.width = variant === "header" ? 36 : 28;
      image.height = image.width;
      return image;
    };
    let avatar = avatarImage(config.texts.avatarUrl);
    const copy = make("div", "cb-head-copy");
    const title = make("div", "cb-title", config.texts.botName);
    const presence = make("div", "cb-presence");
    const presenceDot = make("span", "cb-online");
    const presenceText = document.createTextNode("Online");
    presence.append(presenceDot, presenceText);
    copy.append(title, presence);
    const close = make("button", "cb-close");
    close.type = "button";
    close.setAttribute("aria-label", "Close chat");
    close.append(xIcon("cb-icon cb-close-icon"));
    header.append(avatar, copy, close);
    const messages = make("div", "cb-messages");
    messages.setAttribute("aria-live", "polite");
    const scrollButton = make("button", "cb-scroll-bottom", "↓");
    scrollButton.type = "button";
    scrollButton.hidden = true;
    scrollButton.setAttribute("aria-label", "Scroll to latest message");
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
    const chips = make("div", "cb-chips");
    chips.setAttribute("role", "group");
    chips.setAttribute("aria-label", "Suggested questions");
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
    chatFooter.append(chips, usage, compose);
    win.append(header, messages, typing, chatFooter);
    const footer = make("footer", "cb-footer");
    const footerIcon = make("span", "cb-brand-icon");
    const badgeImage = make("img");
    badgeImage.src = brandBadgeIconUrl;
    badgeImage.alt = "";
    badgeImage.width = 16;
    badgeImage.height = 16;
    badgeImage.addEventListener("error", () => badgeImage.replaceWith(tellviraIcon()), {
      once: true,
    });
    footerIcon.append(badgeImage);
    const brandLink = make("a", "", brand.name);
    brandLink.href = process.env.NEXT_PUBLIC_BASE_URL;
    brandLink.target = "_blank";
    brandLink.rel = "noopener noreferrer";
    const credit = make("span");
    credit.append("Powered by ", brandLink);
    footer.append(footerIcon, credit);
    footer.hidden = !config.branding.showBadge;
    win.append(footer);
    root.append(win);
    let generation = 0;
    let activeRequest = null;
    let lastActivityAt = Date.now();
    let messageCount = 0;
    let sending = false;
    let lastMessage = "";
    let lastSender = "";
    let lastMinute = "";
    let chipsUsed = false;
    let promptsUsed = 0;
    let promptLimit = config.limits.conversationPrompts;
    let limitReached = false;
    let leadFieldCounter = 0;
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
      } else {
        bubble.textContent = content;
      }
      wrap.append(bubble, make("time", "cb-timestamp", stamp));
      row.append(wrap);
      messages.append(row);
      if (content && !preview && save) {
        history.push({ kind, content, stamp });
        persist();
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
        retry.addEventListener("click", () => {
          notice.remove();
          sendMessage(retryMessage);
        });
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
    const setPresence = () => {
      presenceDot.classList.toggle("cb-offline-dot", offline);
      presenceText.textContent = offline ? "Offline" : "Online";
    };
    const setPanelOpen = (value) => {
      if (destroyed || open === value) return;
      open = value;
      win.classList.toggle("cb-open", value);
      syncLauncherState(value);
      if (value) {
        teaser.classList.remove("cb-visible");
        storage.setItem(teaserKey, "seen");
        if (!preview)
          setTimeout(() => {
            if (!destroyed && open && !offline && !limitReached) input.focus();
          }, 210);
      } else if (!preview) {
        launcher.focus();
      }
      onOpenChange?.(value);
    };
    const renderChips = () => {
      chips.replaceChildren();
      if (offline) {
        chips.hidden = true;
        return;
      }
      config.texts.starterQuestions.forEach((question) => {
        const chip = make("button", "cb-chip", question);
        chip.type = "button";
        chip.addEventListener("click", () => sendMessage(question));
        chips.append(chip);
      });
      if (!config.texts.starterQuestions.length) chips.hidden = true;
      else chips.hidden = chipsUsed;
    };
    const hideChips = () => {
      if (!chipsUsed) {
        chipsUsed = true;
        chips.hidden = true;
      }
    };
    const applyChipsVisibility = () => {
      if (offline) {
        chips.hidden = true;
        return;
      }
      chips.hidden = chipsUsed || !config.texts.starterQuestions.length;
    };
    const showChatFooter = () => {
      chatFooter.hidden = false;
      applyChipsVisibility();
    };
    const autoGrow = () => {
      input.style.height = "auto";
      input.style.height = `${Math.min(input.scrollHeight, 96)}px`;
      const length = input.value.length;
      counter.hidden = length < Math.floor(config.limits.messageCharacters * 0.9);
      counter.textContent = `${length}/${config.limits.messageCharacters}`;
      counter.classList.toggle("cb-counter-limit", length >= config.limits.messageCharacters);
    };
    const buildSuccessCard = (text = "Your request has been sent to our front desk team.") => {
      const card = make("div", "cb-form-success");
      card.setAttribute("role", "status");
      card.append(checkIcon());
      const copyNode = make("div", "cb-success-copy");
      copyNode.append(
        make("p", "cb-success-title", "Thanks, we will confirm shortly"),
        make("p", "cb-success-text", text),
      );
      card.append(copyNode);
      return card;
    };
    const summaryFromFields = (fields, values) => {
      const parts = [];
      const date = fields.find((field) => field.type === "date");
      if (date && values[date.name]) parts.push(formatDate(values[date.name]));
      const nameField = fields.find((field) => field.name === "name");
      const name = nameField ? values[nameField.name] : "";
      if (name) parts.push(name);
      if (!parts.length) {
        const contact = fields.find((field) => field.type === "email" || field.type === "tel");
        if (contact && values[contact.name]) parts.push(values[contact.name]);
      }
      return parts.join(" — ") || "Details submitted";
    };
    const renderLeadForm = (payload = {}, options = {}) => {
      const offlineForm = Boolean(options.offline);
      const conversationId = currentConversationId();
      const alreadySubmitted = () =>
        !preview && conversationId && storage.getItem(submittedLeadKey) === conversationId;
      if (alreadySubmitted()) {
        chatFooter.hidden = true;
        messages.append(buildSuccessCard("Your request has already been submitted."));
        scroll();
        return;
      }
      if (messages.querySelector("form.cb-form")) return;
      chatFooter.hidden = true;
      const fields = normalizeLeadFields(payload.fields).length
        ? normalizeLeadFields(payload.fields)
        : configuredLeadFields(config);
      const form = make("form", "cb-form");
      form.noValidate = true;
      if (offlineForm) {
        form.append(make(
          "p",
          "cb-form-intro",
          "Leave your details and we will get back to you.",
        ));
      }
      const formId = `cb-lead-${botId}-${++leadFieldCounter}`;
      const error = make("p", "cb-form-error");
      error.hidden = true;
      error.setAttribute("role", "alert");
      const controls = new Map();
      fields.forEach((field, index) => {
        const name = field.name;
        const fieldId = `${formId}-${index}`;
        const errorId = `${fieldId}-error`;
        const fieldWrap = make("div", "cb-field");
        const label = make("label");
        label.htmlFor = fieldId;
        label.append(document.createTextNode(field.label));
        if (field.required) label.append(make("span", "cb-required", " *"));
        const control = make(field.multiline ? "textarea" : "input");
        control.id = fieldId;
        control.name = name;
        control.required = field.required;
        if (field.multiline) {
          control.rows = 3;
        } else {
          control.type = field.type;
        }
        if (field.type === "date") control.min = todayIso();
        control.autocomplete =
          field.name === "phone" ? "tel" : field.name === "email" ? "email" : "name";
        control.maxLength = field.name === "phone" ? 40 : 255;
        const placeholder = placeholderFor(field);
        if (placeholder) control.placeholder = placeholder;
        const fieldError = make("span", "cb-field-error");
        fieldError.id = errorId;
        fieldError.hidden = true;
        control.setAttribute("aria-describedby", errorId);
        control.addEventListener("input", () => {
          control.removeAttribute("aria-invalid");
          fieldError.hidden = true;
          error.hidden = true;
        });
        fieldWrap.append(label, control, fieldError);
        form.append(fieldWrap);
        controls.set(name, {
          control,
          error: fieldError,
          label: field.label,
          field,
        });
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
      const submitLabel = submitLabelFor(fields, payload, config);
      const submit = make("button", "cb-form-submit", submitLabel);
      submit.type = "submit";
      form.append(error, submit);
      const completeSuccess = (values) => {
        if (!preview && conversationId && currentConversationId() === conversationId) {
          storage.setItem(submittedLeadKey, conversationId);
        }
        const summary = summaryFromFields(fields, values);
        form.remove();
        const stamp = time();
        const row = make("div", "cb-message-row cb-user-row");
        const messageWrap = make("div", "cb-message-wrap");
        messageWrap.append(
          make("div", "cb-message cb-user", summary),
          make("time", "cb-timestamp", stamp),
        );
        row.append(messageWrap);
        showChatFooter();
        messages.append(row, buildSuccessCard());
        scroll();
      };
      form.addEventListener("submit", async (event) => {
        event.preventDefault();
        error.hidden = true;
        if (!preview && conversationId !== currentConversationId()) {
          form.remove();
          return;
        }
        if (alreadySubmitted()) {
          showChatFooter();
          form.replaceWith(buildSuccessCard("Your request has already been submitted."));
          return;
        }
        if (submit.disabled || !validate()) return;
        const fields = Object.fromEntries(new FormData(form));
        if (preview) {
          completeSuccess(fields);
          return;
        }
        submit.disabled = true;
        submit.textContent = "Submitting…";
        form.setAttribute("aria-busy", "true");
        try {
          if (!conversationId) {
            throw new Error("We could not send your request. Please try again.");
          }
          const response = await fetch(
            `${apiBase.replace(/\/$/, "")}/api/v1/leads/${encodeURIComponent(botId)}`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                conversationId,
                fields,
              }),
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
              if (typeof message === "string") {
                displayed = showFieldError(name, message) || displayed;
              }
            });
            if (displayed) return;
            throw new Error(body?.message || "We could not send your request. Please try again.");
          }
          completeSuccess(fields);
          return;
        } catch (requestError) {
          error.textContent =
            requestError.message || "We could not send your request. Please try again.";
          error.hidden = false;
        } finally {
          form.removeAttribute("aria-busy");
          if (submit.isConnected) {
            submit.textContent = submitLabel;
            submit.disabled = false;
          }
        }
      });
      messages.append(form);
      scroll();
    };
    let offlineFormRendered = false;
    let offlineMessageRendered = false;
    const appendOfflineMessage = () => {
      if (offlineMessageRendered) return;
      offlineMessageRendered = true;
      const offlineMessage = config.texts.offlineMessage
        || "We are offline right now.";
      const row = make("div", "cb-message-row cb-bot-row");
      const wrap = make("div", "cb-message-wrap");
      const bubble = make("div", "cb-message cb-bot cb-markdown");
      renderChatMessage(bubble, offlineMessage);
      wrap.append(bubble, make("time", "cb-timestamp", time()));
      row.append(botAvatar(), wrap);
      messages.append(row);
    };
    const applyOffline = () => {
      if (!offline) return;
      setPresence();
      typing.hidden = true;
      chips.hidden = true;
      usage.hidden = true;
      compose.classList.add("cb-disabled");
      send.disabled = true;
      appendOfflineMessage();
      if (config.features.leadCapture) {
        compose.hidden = true;
        if (!offlineFormRendered) {
          offlineFormRendered = true;
          renderLeadForm({ fields: configuredLeadFields(config) }, { offline: true });
        }
      } else {
        compose.hidden = false;
        input.placeholder = "Chat is currently offline...";
        input.disabled = true;
        input.setAttribute("aria-disabled", "true");
        counter.hidden = true;
      }
      scroll();
    };
    const goOffline = () => {
      if (offline) return;
      offline = true;
      setPresence();
      messages.replaceChildren();
      offlineFormRendered = false;
      offlineMessageRendered = false;
      applyOffline();
    };
    const sendMessage = async (message) => {
      if (offline) return;
      if (!message.trim() || sending || limitReached) return;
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
      lastMessage = message.trim();
      hideChips();
      addMessage("user", lastMessage);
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
                messages.querySelector("form.cb-form")?.remove();
                showChatFooter();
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
            answer += token;
            if (!answer.trim()) return;
            typing.hidden = true;
            reply ??= addMessage("bot", "");
            renderChatMessage(reply.bubble, answer);
            if (nearBottom()) scroll();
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
        if (err.code === "bot_inactive" || (err.status === 403 && /unavailable/i.test(err.message || ""))) {
          goOffline();
          return;
        }
        if (!preview && err.status === 409 && /message limit/i.test(err.message || "")) {
          promptsUsed = promptLimit;
          limitReached = true;
          renderUsage();
          persist();
          addLimitNotice();
        } else addError(err.message || "Unable to send message.", lastMessage);
      } finally {
        if (destroyed || requestGeneration !== generation) return;
        activeRequest = null;
        sending = false;
        if (!offline) {
          input.disabled = limitReached;
          if (!limitReached) input.focus();
          send.disabled = limitReached || !input.value.trim() || input.value.length > config.limits.messageCharacters;
          autoGrow();
        }
        typing.hidden = true;
      }
    };
    let greeting;
    let restored = null;
    if (!preview && !offline) {
      try {
        const saved = JSON.parse(storage.getItem(stateKey) || "null");
        if (saved && Date.now() - saved.updatedAt < config.limits.conversationInactivityHours * 3600000 && Array.isArray(saved.messages))
          restored = saved;
      } catch {}
    }
    if (offline) {
      setPresence();
      applyOffline();
    } else if (restored) {
      if (restored.conversationId)
        storage.setItem(`cb-conversation-${botId}`, restored.conversationId);
      lastActivityAt = restored.updatedAt;
      restored.messages.forEach((item) => {
        const entry = addMessage(item.kind, item.content, false);
        if (!greeting && item.kind === "bot") greeting = entry;
      });
      chipsUsed = restored.messages.some((item) => item.kind === "user");
      promptsUsed = Number(restored.usage?.used)
        || restored.messages.filter((item) => item.kind === "user").length;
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
        failed && config.texts.offlineMessage
          ? config.texts.offlineMessage
          : config.texts.greetingMessage,
      );
    }
    previewMessages.forEach(({ role, text }) => {
      if (typeof text === "string" && text.trim()) addMessage(role === "user" ? "user" : "bot", text);
    });
    renderUsage();
    if (!preview && limitReached) addLimitNotice();
    renderChips();
    close.addEventListener("click", () => setOpen(false));
    compose.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!offline) sendMessage(input.value);
    });
    input.addEventListener("input", () => {
      autoGrow();
      send.disabled = sending || offline || !input.value.trim();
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
      lastMessage = "";
      messageCount = 0;
      promptsUsed = 0;
      limitReached = false;
      offlineFormRendered = false;
      offlineMessageRendered = false;
      if (!preview) {
        storage.removeItem(`cb-conversation-${botId}`);
        storage.removeItem(stateKey);
        storage.removeItem(submittedLeadKey);
      }
      history.length = 0;
      testHistory.length = 0;
      messages.replaceChildren();
      showChatFooter();
      if (offline) {
        applyOffline();
      } else {
        greeting = addMessage(
          "bot",
          failed && config.texts.offlineMessage
            ? config.texts.offlineMessage
            : config.texts.greetingMessage,
        );
        renderChips();
        renderUsage();
        input.disabled = false;
        input.value = "";
        send.disabled = true;
        typing.hidden = true;
        autoGrow();
        input.focus();
      }
    }
    const widget = {
      destroy() {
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
        const oldOffline = config.texts.offlineMessage;
        const scrollTop = messages.scrollTop;
        config = nextConfig;
        input.maxLength = config.limits.messageCharacters;
        promptLimit = config.limits.conversationPrompts;
        limitReached = promptsUsed >= promptLimit;
        renderUsage();
        applyTheme(host, config);
        root.classList.toggle("cb-left", config.theme.position === "left");
        root.classList.toggle("cb-right", config.theme.position === "right");
        launcherLabel.textContent = launcherLabelFor(config);
        win.setAttribute("aria-label", config.texts.botName);
        title.textContent = config.texts.botName;
        const nextAvatar = avatarImage(config.texts.avatarUrl);
        avatar.replaceWith(nextAvatar);
        avatar = nextAvatar;
        root.querySelectorAll(".cb-message-avatar").forEach((node) => {
          if (node.parentElement === typing) return;
          node.replaceWith(botAvatar());
        });
        root.querySelectorAll(".cb-typing-row .cb-message-avatar").forEach((node) => {
          node.replaceWith(botAvatar());
        });
        teaser.firstChild.textContent = config.texts.greetingMessage.slice(0, 140);
        input.placeholder = offline && !config.features.leadCapture
          ? "Chat is currently offline..."
          : config.texts.inputPlaceholder;
        autoGrow();
        input.setAttribute("aria-label", config.texts.inputPlaceholder);
        footer.hidden = !config.branding.showBadge;
        if (!offline && greeting && messageCount === 1
          && oldGreeting !== config.texts.greetingMessage) {
          renderChatMessage(
            greeting.bubble,
            failed && config.texts.offlineMessage
              ? config.texts.offlineMessage
              : config.texts.greetingMessage,
          );
        }
        if (offline && oldOffline !== config.texts.offlineMessage) {
          const firstBubble = messages.querySelector(".cb-bot-row .cb-message");
          if (firstBubble) renderChatMessage(firstBubble, config.texts.offlineMessage);
        }
        if (offline) {
          const hadForm = Boolean(messages.querySelector("form.cb-form"));
          const needsForm = config.features.leadCapture && !hadForm;
          const needsInput = !config.features.leadCapture && hadForm;
          if (needsForm || needsInput) {
            messages.replaceChildren();
            offlineFormRendered = false;
            offlineMessageRendered = false;
            showChatFooter();
          }
          applyOffline();
        } else if (!config.features.leadCapture && messages.querySelector("form.cb-form")) {
          messages.querySelector("form.cb-form")?.remove();
          showChatFooter();
        }
        if (!chipsUsed) renderChips();
        messages.scrollTop = scrollTop;
      },
    };
    return widget;
  }
}
export { mountWidget };
