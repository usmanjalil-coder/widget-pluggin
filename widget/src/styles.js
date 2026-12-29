export const styles = `
:host {
  all: initial;
  --cb-window-height: 590px;
  --cb-preview-scale: 1;
  --cb-tint-border: color-mix(in srgb, var(--cb-primary) 18%, var(--cb-bg));
  font-family: var(--cb-font);
  color: var(--cb-text);
}
:host(.cb-compact) {
  --cb-window-height: 540px;
  --cb-preview-scale: .9;
}
[hidden] { display: none !important; }
button:focus-visible { outline: 3px solid color-mix(in srgb, var(--cb-primary) 40%, var(--cb-text)); outline-offset: 2px; }
*,
*:before,
*:after {
  box-sizing: border-box;
}
button,
input,
textarea {
  font: inherit;
}
button {
  cursor: pointer;
}
.cb-root {
  font-family: var(--cb-font);
  color: var(--cb-text);
  font-size: 14px;
  line-height: 20px;
  font-weight: 400;
  letter-spacing: normal;
  text-align: left;
}
:host(.cb-embedded-host) { position: absolute; inset: 0; display: block; container-type: size; }
.cb-embedded { position: absolute; bottom: calc(16px + var(--cb-offset-y, 0px)); right: calc(16px + var(--cb-offset-x, 0px)); }
.cb-embedded:not(.cb-preview).cb-left { left: calc(16px + var(--cb-offset-x, 0px)); right: auto; }
.cb-root.cb-preview { position: absolute; inset: 0; }
.cb-preview .cb-launch-area { position: absolute; right: calc(16px + var(--cb-offset-x, 0px)); bottom: calc(16px + var(--cb-offset-y, 0px)); }
.cb-preview.cb-left .cb-launch-area { right: auto; left: calc(16px + var(--cb-offset-x, 0px)); }
.cb-preview .cb-window {
  top: 0;
  bottom: auto;
  width: min(380px, 100% - 32px);
  height: min(var(--cb-window-height), (100% - 92px) * var(--cb-preview-scale));
  max-height: none;
}
.cb-preview.cb-left .cb-window { left: 16px; right: auto; }
.cb-preview.cb-right .cb-window { right: 16px; left: auto; }
.cb-fixed {
  position: fixed;
  bottom: max(calc(24px + var(--cb-offset-y, 0px)), env(safe-area-inset-bottom));
  z-index: var(--cb-z, 2147483647);
}
.cb-fixed.cb-left {
  left: max(calc(24px + var(--cb-offset-x, 0px)), env(safe-area-inset-left));
}
.cb-fixed.cb-right {
  right: max(calc(24px + var(--cb-offset-x, 0px)), env(safe-area-inset-right));
}
.cb-launch-area {
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
}
.cb-right .cb-launch-area {
  justify-content: flex-end;
}
.cb-launcher {
  position: relative;
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  flex: none;
  border: 0;
  border-radius: 50%;
  color: var(--cb-on-primary);
  background: var(--cb-primary);
  box-shadow: 0 4px 12px rgb(15 23 42 / 10%), 0 10px 24px -4px color-mix(in srgb, var(--cb-primary) 30%, transparent);
  transition: transform .18s ease, box-shadow .18s ease;
}
.cb-launcher:hover {
  transform: translateY(-2px) scale(1.04);
  box-shadow: 0 8px 18px rgb(15 23 42 / 14%), 0 14px 28px -4px color-mix(in srgb, var(--cb-primary) 30%, transparent);
}
.cb-launcher:active {
  transform: scale(.94);
}
.cb-launcher:focus-visible,
.cb-close:focus-visible,
.cb-send:focus-visible,
.cb-chip:focus-visible,
.cb-scroll-bottom:focus-visible {
  outline: 3px solid color-mix(in srgb, var(--cb-primary) 38%, white);
  outline-offset: 3px;
}
.cb-icon {
  width: 25px;
  height: 25px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.15;
  stroke-linecap: round;
  stroke-linejoin: round;
  position: absolute;
  transition: opacity .16s ease, transform .16s ease;
}
.cb-icon-close {
  opacity: 0;
  transform: rotate(-55deg) scale(.7);
}
.cb-launcher.cb-active .cb-icon-chat {
  opacity: 0;
  transform: rotate(55deg) scale(.7);
}
.cb-launcher.cb-active .cb-icon-close {
  opacity: 1;
  transform: none;
}
.cb-teaser {
  position: absolute;
  bottom: 68px;
  width: min(var(--cb-teaser-width, 252px), 100vw - 36px - var(--cb-offset-x, 0px));
  border: 1px solid var(--cb-outline);
  border-radius: 20px 20px 6px 20px;
  background: var(--cb-bg);
  color: var(--cb-text);
  box-shadow: 0 4px 14px rgb(0 0 0 / 10%), 0 16px 36px -8px rgb(0 0 0 / 18%);
  animation: cb-in .2s ease both;
}
.cb-embedded .cb-teaser {
  max-width: calc(100cqw - 28px - var(--cb-offset-x, 0px));
}
.cb-right .cb-teaser {
  right: 0;
}
.cb-left .cb-teaser {
  left: 0;
  border-radius: 20px 20px 20px 6px;
}
.cb-teaser-open {
  width: 100%;
  padding: 13px;
  border: 0;
  border-radius: inherit;
  background: transparent;
  color: inherit;
  text-align: start;
}
.cb-teaser-header {
  display: flex;
  align-items: center;
  gap: 6px;
  padding-right: 26px;
  font-size: 12.5px;
  font-weight: 600;
}
.cb-teaser-avatar {
  width: 24px;
  height: 24px;
  flex: none;
  border-radius: 50%;
  object-fit: cover;
}
.cb-teaser-avatar .cb-bot-icon { width: 14px; height: 14px; }
.cb-teaser-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cb-teaser .cb-online { width: 6px; height: 6px; flex: none; }
.cb-teaser-message, .cb-teaser-dots {
  margin-top: 6px;
  min-height: 38px;
  font-size: 13.5px;
  line-height: 19px;
}
.cb-teaser-message {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  overflow-wrap: anywhere;
  animation: cb-in .18s ease both;
}
.cb-teaser-dots {
  display: flex;
  gap: 4px;
  align-items: flex-start;
  padding-top: 7px;
  color: var(--cb-muted);
}
.cb-teaser-close {
  position: absolute;
  top: 9px;
  right: 8px;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 0;
  background: transparent;
  color: var(--cb-muted);
  font-size: 20px;
  line-height: 1;
}
.cb-teaser-close:hover { background: var(--cb-primary-tint); }
.cb-window {
  visibility: hidden;
  position: absolute;
  bottom: 64px;
  width: min(380px, calc(100vw - 32px));
  height: min(var(--cb-window-height), 100dvh - 120px);
  max-height: calc(100dvh - 100px - var(--cb-offset-y, 0px));
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--cb-bg);
  border: 1px solid var(--cb-outline);
  border-radius: calc(var(--cb-radius) + 8px);
  box-shadow: 0 4px 12px rgb(24 35 45 / 5%), 0 18px 40px -8px color-mix(in srgb, var(--cb-primary) 12%, transparent);
  transform: translateY(18px) scale(.94);
  transform-origin: bottom right;
  opacity: 0;
  pointer-events: none;
  transition: opacity .2s ease-out, transform .2s cubic-bezier(.2, .8, .2, 1);
}
.cb-left .cb-window {
  left: 0;
  transform-origin: bottom left;
}
.cb-right .cb-window {
  right: 0;
}
.cb-window.cb-open {
  visibility: visible;
  opacity: 1;
  transform: none;
  pointer-events: auto;
}
.cb-header {
  flex: none;
  height: 70px;
  padding: 0 20px;
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--cb-text);
  background: var(--cb-primary-tint);
  border-bottom: 1px solid var(--cb-tint-border);
}
.cb-avatar {
  width: 36px;
  height: 36px;
  flex: none;
  border-radius: 50%;
  object-fit: cover;
  background: var(--cb-primary);
  border: 0;
}
.cb-default-avatar {
  display: grid;
  place-items: center;
  background: var(--cb-primary);
  color: var(--cb-on-primary);
}
.cb-bot-icon {
  width: 20px;
  height: 20px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cb-avatar-initials {
  display: grid;
  place-items: center;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: .02em;
}
.cb-head-copy {
  flex: 1;
  min-width: 0;
}
.cb-title {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 15px;
  font-weight: 600;
  line-height: 20px;
}
.cb-presence {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 2px;
  font-size: 12px;
  flex-wrap: wrap;
  font-weight: 500;
  color: var(--cb-accent-ink);
  line-height: 14px;
}
.cb-reply-time { margin-top: 2px; font-size: 12px; line-height: 1.5; }
.cb-online {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #10b981;
}
.cb-close {
  position: relative;
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  flex: none;
  border: 1px solid var(--cb-tint-border);
  border-radius: 50%;
  color: var(--cb-muted);
  background: var(--cb-bg);
}
.cb-close-icon {
  position: static;
  width: 16px;
  height: 16px;
}
.cb-close:hover {
  background: var(--cb-surface);
  color: var(--cb-text);
}
.cb-messages {
  position: relative;
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  padding: 16px 16px 10px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  background: var(--cb-bg);
  scrollbar-width: thin;
}
.cb-messages > :first-child { margin-top: auto; }
.cb-messages::-webkit-scrollbar {
  width: 4px;
}
.cb-messages::-webkit-scrollbar-thumb {
  border: 2px solid var(--cb-surface);
  border-radius: 8px;
  background: color-mix(in srgb, var(--cb-text) 23%, transparent);
}
.cb-message-row {
  display: flex;
  align-items: flex-end;
  gap: 8px;
  flex: none;
  margin: 0;
  animation: cb-in .2s ease-out both;
  max-width: 85%;
}
.cb-message-row.cb-user-row {
  justify-content: flex-end;
  align-self: flex-end;
  max-width: 82%;
}
.cb-message-row.cb-grouped {
  margin-top: -7px;
}
.cb-message-row.cb-grouped .cb-message-avatar {
  visibility: hidden;
}
.cb-message-avatar {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  flex: none;
  overflow: hidden;
  border-radius: 50%;
  background: var(--cb-primary-tint);
  color: var(--cb-accent-ink);
  font-size: 12px;
  font-weight: 600;
  margin-top: 0;
  border: 1px solid var(--cb-tint-border);
}
.cb-message-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.cb-message-avatar .cb-default-avatar {
  width: 100%;
  height: 100%;
  background: transparent;
  color: inherit;
}
.cb-message-avatar .cb-bot-icon {
  width: 13px;
  height: 13px;
}
.cb-message-wrap {
  max-width: 100%;
  min-width: 0;
}
.cb-message {
  padding: 10px 14px;
  border: 0;
  border-radius: 18px 18px 18px 5px;
  background: var(--cb-bubble);
  color: var(--cb-text);
  font-size: var(--cb-message-size, 14px);
  line-height: 20px;
  font-weight: 400;
  overflow-wrap: anywhere;
}
.cb-user {
  background: var(--cb-primary);
  color: var(--cb-on-primary);
  white-space: pre-wrap;
  border-radius: 18px 18px 5px 18px;
}
.cb-error-notice {
  display: flex;
  align-items: center;
  gap: 8px;
  width: fit-content;
  max-width: 100%;
  margin: 12px auto;
  padding: 8px 9px;
  border: 1px solid color-mix(in srgb, var(--cb-danger) 25%, transparent);
  border-radius: 10px;
  background: color-mix(in srgb, var(--cb-danger) 6%, var(--cb-surface));
  color: var(--cb-muted);
  font-size: 12px;
  line-height: 1.4;
}
.cb-error-symbol {
  display: grid;
  place-items: center;
  width: 16px;
  height: 16px;
  flex: none;
  border-radius: 50%;
  background: var(--cb-danger);
  color: white;
  font-size: 12px;
  line-height: 1;
  font-weight: 700;
}
.cb-error-text { overflow-wrap: anywhere; }
.cb-timestamp {
  display: block;
  padding: 4px 4px 0;
  color: var(--cb-muted);
  font-size: 11px;
  line-height: 14px;
  font-variant-numeric: tabular-nums;
}
.cb-message-row .cb-message-avatar { margin-bottom: 20px; }
.cb-user-row .cb-timestamp {
  text-align: right;
}
.cb-markdown p {
  margin: 0 0 8px;
}
.cb-markdown p:last-child {
  margin-bottom: 0;
}
.cb-markdown strong {
  font-weight: 600;
}
.cb-markdown em {
  font-style: italic;
}
.cb-markdown a {
  color: inherit;
  text-decoration: underline;
  font-weight: 500;
}
.cb-markdown ul {
  margin: 6px 0 0;
  padding-left: 16px;
}
.cb-markdown p:has(+ ul) { margin-bottom: 0; }
.cb-markdown li + li { margin-top: 2px; }
.cb-markdown li::marker { color: var(--cb-accent-ink); }
.cb-typing-row {
  flex: none;
  display: flex;
  align-items: flex-end;
  gap: 8px;
  padding: 8px 16px 10px;
  background: var(--cb-bg);
}
.cb-typing-bubble {
  display: flex;
  gap: 4px;
  padding: 11px 13px;
  border: 0;
  border-radius: 18px 18px 18px 5px;
  background: var(--cb-bubble);
}
.cb-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--cb-muted);
  animation: cb-bounce 1s infinite;
}
.cb-dot:nth-child(2) {
  animation-delay: .14s;
}
.cb-dot:nth-child(3) {
  animation-delay: .28s;
}
.cb-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding-left: 32px;
}
.cb-chip {
  display: inline-flex;
  align-items: center;
  height: 32px;
  padding: 0 14px;
  border: 1px solid var(--cb-tint-border);
  border-radius: 999px;
  background: var(--cb-primary-tint);
  color: var(--cb-accent-ink);
  font-size: 12.5px;
  line-height: 18px;
  white-space: nowrap;
  font-weight: 500;
  max-width: 100%;
  overflow: hidden;
}
.cb-chip:hover {
  color: var(--cb-accent-ink);
  background: var(--cb-tint-border);
}
.cb-counter { flex: none; color: var(--cb-muted); font-size: 11px; padding-bottom: 7px; }
.cb-counter-limit { color: var(--cb-danger); }
.cb-usage {
  margin-left: auto;
  flex: none;
  color: var(--cb-muted);
  font-size: 11px;
  font-variant-numeric: tabular-nums;
}
.cb-usage-limit { color: var(--cb-danger); font-weight: 600; }
.cb-limit-notice {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin: 12px 0;
  padding: 10px 12px;
  border: 1px solid color-mix(in srgb, var(--cb-primary) 22%, transparent);
  border-radius: 10px;
  background: color-mix(in srgb, var(--cb-primary) 6%, var(--cb-surface));
  color: var(--cb-text);
  font-size: 12px;
  line-height: 1.4;
}
.cb-limit-action {
  flex: none;
  border: 0;
  border-radius: 7px;
  padding: 6px 9px;
  color: var(--cb-on-primary);
  background: var(--cb-primary);
  font-size: 12px;
  font-weight: 600;
}
.cb-compose {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 46px;
  padding: 5px 6px 5px 16px;
  border: 1px solid var(--cb-outline);
  border-radius: 24px;
  background: var(--cb-surface);
}
.cb-compose:focus-within {
  border-color: var(--cb-primary);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--cb-primary) 17%, transparent);
}
.cb-input {
  width: 100%;
  min-height: 32px;
  max-height: 96px;
  padding: 5px 0;
  resize: none;
  border: 0;
  color: var(--cb-text);
  background: transparent;
  font-size: var(--cb-message-size, 14px);
  line-height: 22px;
  min-width: 0;
}
.cb-input::placeholder {
  color: var(--cb-muted);
}
.cb-input:focus {
  outline: none;
}
.cb-send {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  flex: none;
  border: 0;
  border-radius: 50%;
  color: var(--cb-on-primary);
  background: var(--cb-primary);
  transition: transform .15s ease, background .15s ease;
}
.cb-send:hover:not(:disabled) {
  transform: scale(1.06);
}
.cb-send:disabled {
  color: var(--cb-on-primary);
  background: var(--cb-primary);
  cursor: not-allowed;
  opacity: .75;
}
.cb-send svg {
  width: 17px;
  height: 17px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.3;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cb-footer {
  flex: none;
  color: var(--cb-muted);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  font-size: 11px;
  margin-right: auto;
}
.cb-footer a { color: var(--cb-accent-ink); text-decoration: none; font-weight: 600; }
.cb-form button:disabled { cursor: wait; }
.cb-brand-icon {
  width: 15px;
  height: 15px;
  border-radius: 4px;
  background: #fff;
  object-fit: contain;
}
.cb-scroll-bottom {
  position: absolute;
  right: 17px;
  bottom: 110px;
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border: 1px solid color-mix(in srgb, var(--cb-text) 12%, transparent);
  border-radius: var(--cb-radius);
  color: var(--cb-text);
  background: var(--cb-bg);
  box-shadow: 0 4px 14px rgba(15, 23, 42, .14);
}
.cb-appointment { align-self: flex-start; flex: none; }
.cb-form {
  display: flex;
  flex: none;
  flex-direction: column;
  gap: 12px;
  padding: 16px;
  border: 1px solid var(--cb-outline);
  border-radius: 12px;
  background: var(--cb-bg);
}
.cb-form-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.cb-form-close {
  display: grid;
  place-items: center;
  flex: 0 0 36px;
  height: 36px;
  border: 1px solid var(--cb-outline);
  border-radius: 50%;
  background: var(--cb-surface);
  color: var(--cb-text);
}
.cb-form-title {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
}
.cb-form label {
  display: grid;
  gap: 5px;
  color: var(--cb-text);
  font-size: 12px;
  font-weight: 500;
}
.cb-required,
.cb-field-error {
  color: var(--cb-danger);
}
.cb-field-error {
  font-size: 12px;
  font-weight: 400;
}
.cb-form input,
.cb-form textarea {
  width: 100%;
  height: 40px;
  padding: 8px 12px;
  border: 1px solid var(--cb-outline);
  border-radius: 8px;
  color: var(--cb-text);
  background: var(--cb-surface);
  font-size: 14px;
  line-height: 20px;
}
.cb-form input[aria-invalid="true"] {
  border-color: var(--cb-danger);
}
.cb-form input:focus {
  border-color: var(--cb-primary);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--cb-primary) 16%, transparent);
}
.cb-form-submit {
  width: 100%;
  min-height: 40px;
  padding: 8px 12px;
  border: 0;
  border-radius: 8px;
  color: var(--cb-on-primary);
  background: var(--cb-primary);
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
}
.cb-config-loading {
  padding: 6px 10px;
  border-radius: 12px;
  background: var(--cb-bg);
  color: var(--cb-text);
  font-size: 12px;
}
.cb-retry {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  flex: none;
  padding: 3px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--cb-muted);
}
.cb-retry:hover { background: color-mix(in srgb, var(--cb-danger) 10%, transparent); color: var(--cb-danger); }
.cb-retry svg { width: 15px; height: 15px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.cb-form-error {
  margin: 0;
  color: var(--cb-danger);
  font-size: 12px;
}
.cb-form-success {
  display: flex;
  flex: none;
  align-items: flex-start;
  gap: 12px;
  margin: 0;
  padding: 16px;
  border: 1px solid var(--cb-success);
  border-radius: 12px;
  color: var(--cb-success);
  background: var(--cb-success-tint);
}
@keyframes cb-in {
  from {
    opacity: 0;
    transform: translateY(5px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes cb-bounce {
  0%, 65%, 100% {
    transform: translateY(0);
    opacity: .55;
  }
  32% {
    transform: translateY(-4px);
    opacity: 1;
  }
}

.cb-meta, .cb-counter { line-height: 14px; }
.cb-online.cb-offline-dot { background: var(--cb-muted); box-shadow: none; }
.cb-chat-footer {
  flex: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 8px 16px 0;
  background: var(--cb-bg);
}
.cb-meta { display: flex; align-items: center; gap: 6px; padding: 10px 24px 14px; }
.cb-chat-footer[hidden] + .cb-meta .cb-usage { display: none; }
.cb-chat-footer[hidden] + .cb-meta:has(.cb-footer[hidden]),
.cb-meta:has(.cb-usage[hidden]):has(.cb-footer[hidden]) { display: none; }
.cb-chat-footer:has(+ .cb-meta .cb-usage[hidden]):has(+ .cb-meta .cb-footer[hidden]) { padding-bottom: 14px; }
.cb-field { display: flex; flex-direction: column; gap: 4px; }
.cb-form textarea { height: auto; min-height: 64px; resize: vertical; }
.cb-field-error, .cb-form-error, .cb-error-notice, .cb-form-intro { font-size: 13px; line-height: 18px; }
.cb-form-intro, .cb-success-title { margin: 0; }
.cb-success-title { font-size: 14px; line-height: 20px; font-weight: 600; }
.cb-success-icon { width: 20px; height: 20px; flex: none; fill: none; stroke: currentColor; stroke-width: 2; }
.cb-compose.cb-disabled { opacity: .7; }
.cb-input:disabled { cursor: not-allowed; }
input:focus-visible, textarea:not(.cb-input):focus-visible, a:focus-visible { outline: 2px solid var(--cb-primary); outline-offset: 2px; }
:host(.cb-mobile-preview) { container-name: cb-mobile; }
@media (pointer: coarse) {
  .cb-close, .cb-send { position: relative; }
  .cb-close::after, .cb-send::after { content: ""; position: absolute; inset: -6px; }
}
@media (max-width: 480px) {
  .cb-fixed .cb-teaser { --cb-teaser-width: 236px; }
  .cb-fixed .cb-window { position: fixed; left: 0; right: 0; top: var(--cb-viewport-top, 0px); bottom: auto; width: 100%; height: var(--cb-viewport-height, 100dvh); max-height: none; border: 0; border-radius: 0; padding: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left); box-sizing: border-box; transform: none; }
  .cb-fixed .cb-input { font-size: 16px; }
  .cb-fixed .cb-messages { overscroll-behavior: contain; }
  .cb-fixed .cb-launcher[hidden] { display: none; }
  .cb-form input, .cb-form textarea { min-height: 44px; font-size: 16px; }
  .cb-form-submit { min-height: 44px; }
  .cb-window { padding-bottom: env(safe-area-inset-bottom); }
  .cb-chips { flex-wrap: nowrap; overflow-x: auto; }
  .cb-chip { flex: none; }
}
@container cb-mobile (max-width: 480px) {
  .cb-preview .cb-teaser { --cb-teaser-width: 236px; }
  .cb-preview:is(.cb-left, .cb-right) .cb-window { left: 8px; right: 8px; top: 8px; width: auto; height: calc(100% - 16px); max-height: 640px; }
  .cb-form input, .cb-form textarea { min-height: 44px; font-size: 16px; }
  .cb-form-submit { min-height: 44px; }
  .cb-chips { flex-wrap: nowrap; overflow-x: auto; }
  .cb-chip { flex: none; }
}
@media (prefers-reduced-motion: reduce) {
  *,
  *:before,
  *:after {
    scroll-behavior: auto !important;
    animation: none !important;
    transition: none !important;
  }
}
`;
