export const styles = `
:host {
  all: initial;
  --cb-window-height: 560px;
  --cb-preview-scale: 1;
  font-family: var(--cb-font);
  color: var(--cb-text);
}
:host(.cb-compact) {
  --cb-window-height: 500px;
}
[hidden] { display: none !important; }
*,
*:before,
*:after {
  box-sizing: border-box;
}
button,
input,
textarea,
select {
  font: inherit;
  font-family: inherit;
}
button {
  cursor: pointer;
}
button:focus-visible,
a:focus-visible,
input:focus-visible,
textarea:focus-visible,
[tabindex]:focus-visible {
  outline: 3px solid color-mix(in srgb, var(--cb-primary) 55%, var(--cb-text));
  outline-offset: 2px;
}
.cb-root {
  font-family: var(--cb-font);
  color: var(--cb-text);
  font-size: 15px;
  line-height: 22px;
  text-align: left;
  letter-spacing: normal;
}
:host(.cb-embedded-host) {
  position: absolute;
  inset: 0;
  display: block;
  container-type: size;
  container-name: cb-shell;
}
:host(.cb-embedded-host.cb-mobile-preview) { container-type: inline-size; }
.cb-embedded {
  position: absolute;
  bottom: calc(16px + var(--cb-offset-y, 0px));
  right: calc(16px + var(--cb-offset-x, 0px));
}
.cb-embedded:not(.cb-preview).cb-left {
  left: calc(16px + var(--cb-offset-x, 0px));
  right: auto;
}
.cb-root.cb-preview { position: absolute; inset: 0; }
.cb-preview .cb-launch-area {
  position: absolute;
  right: calc(16px + var(--cb-offset-x, 0px));
  bottom: calc(16px + var(--cb-offset-y, 0px));
}
.cb-preview.cb-left .cb-launch-area {
  right: auto;
  left: calc(16px + var(--cb-offset-x, 0px));
}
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
  gap: 8px;
}
.cb-right .cb-launch-area { justify-content: flex-end; }
.cb-launcher {
  position: relative;
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  flex: none;
  border: 0;
  border-radius: 50%;
  color: var(--cb-on-primary);
  background: var(--cb-primary);
  box-shadow: 0 10px 22px color-mix(in srgb, var(--cb-primary) 27%, transparent), 0 3px 8px rgba(15, 23, 42, .16);
  transition: transform .18s ease, box-shadow .18s ease;
}
.cb-launcher:hover {
  transform: translateY(-2px) scale(1.04);
  box-shadow: 0 15px 28px color-mix(in srgb, var(--cb-primary) 35%, transparent), 0 3px 8px rgba(15, 23, 42, .14);
}
.cb-launcher:active { transform: scale(.94); }
.cb-launcher:after {
  content: "";
  position: absolute;
  inset: -7px;
  border: 2px solid var(--cb-primary);
  border-radius: 50%;
  opacity: 0;
  animation: cb-pulse 1.4s ease-out .4s 1;
}
.cb-icon {
  width: 22px;
  height: 22px;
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
.cb-launch-label {
  border: 1px solid color-mix(in srgb, var(--cb-primary) 25%, transparent);
  border-radius: 999px;
  height: 36px;
  display: inline-flex;
  align-items: center;
  padding: 0 14px;
  background: var(--cb-primary-tint);
  color: var(--cb-on-primary-tint);
  box-shadow: 0 5px 18px rgba(15, 23, 42, .10);
  font-size: 14px;
  line-height: 20px;
  font-weight: 500;
  white-space: nowrap;
}
.cb-launch-area.cb-open-state .cb-launch-label { display: none; }
.cb-teaser {
  visibility: hidden;
  position: absolute;
  bottom: 64px;
  width: max-content;
  max-width: 270px;
  padding: 10px 36px 10px 12px;
  border: 1px solid var(--cb-outline);
  border-radius: 12px;
  background: var(--cb-bg);
  color: var(--cb-text);
  box-shadow: var(--cb-shadow);
  font-size: 13px;
  line-height: 18px;
  opacity: 0;
  transform: translateY(7px);
  pointer-events: none;
  transition: opacity .2s ease, transform .2s ease;
}
.cb-right .cb-teaser { right: 0; }
.cb-left .cb-teaser { left: 0; }
.cb-teaser.cb-visible {
  visibility: visible;
  opacity: 1;
  transform: none;
  pointer-events: auto;
}
.cb-teaser-close {
  position: absolute;
  top: 5px;
  right: 6px;
  border: 0;
  background: transparent;
  color: var(--cb-muted);
  font-size: 20px;
  line-height: 1;
}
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
  border-radius: 16px;
  box-shadow: var(--cb-shadow);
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
.cb-right .cb-window { right: 0; }
.cb-window.cb-open {
  visibility: visible;
  opacity: 1;
  transform: none;
  pointer-events: auto;
}
.cb-header {
  flex: none;
  height: 56px;
  padding: 0 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--cb-on-primary);
  background: linear-gradient(180deg, var(--cb-primary) 0%, var(--cb-primary-shade) 100%);
}
.cb-avatar {
  width: 36px;
  height: 36px;
  flex: none;
  border-radius: 12px;
  object-fit: cover;
  background: color-mix(in srgb, var(--cb-on-primary) 15%, transparent);
  border: 1px solid color-mix(in srgb, var(--cb-on-primary) 15%, transparent);
}
.cb-default-avatar {
  display: grid;
  place-items: center;
  color: var(--cb-on-primary);
  background: color-mix(in srgb, var(--cb-on-primary) 15%, transparent);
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
  line-height: 20px;
  font-weight: 600;
}
.cb-presence {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 0;
  font-size: 12px;
  line-height: 16px;
  font-weight: 500;
  color: color-mix(in srgb, var(--cb-on-primary) 90%, transparent);
  flex-wrap: wrap;
}
.cb-reply-time { margin-top: 2px; font-size: 12px; line-height: 16px; }
.cb-online {
  width: 8px;
  height: 8px;
  flex: none;
  border-radius: 50%;
  background: #10b981;
}
.cb-online.cb-offline-dot { background: color-mix(in srgb, var(--cb-on-primary) 45%, transparent); }
.cb-close {
  position: relative;
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  flex: none;
  border: 0;
  border-radius: 50%;
  color: inherit;
  background: color-mix(in srgb, var(--cb-on-primary) 15%, transparent);
}
.cb-close-icon { position: static; width: 18px; height: 18px; }
.cb-close:hover {
  background: color-mix(in srgb, var(--cb-on-primary) 25%, transparent);
}
.cb-messages {
  position: relative;
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  background: var(--cb-surface);
  scrollbar-width: thin;
  scrollbar-color: color-mix(in srgb, var(--cb-text) 23%, transparent) transparent;
}
.cb-messages::-webkit-scrollbar { width: 7px; }
.cb-messages::-webkit-scrollbar-thumb {
  border: 2px solid var(--cb-surface);
  border-radius: 8px;
  background: color-mix(in srgb, var(--cb-text) 23%, transparent);
}
.cb-message-row {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  animation: cb-in .2s ease-out both;
}
.cb-message-row.cb-user-row { justify-content: flex-end; }
.cb-message-row.cb-grouped { margin-top: -8px; }
.cb-message-row.cb-grouped .cb-message-avatar { visibility: hidden; }
.cb-message-avatar {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  flex: none;
  overflow: hidden;
  border-radius: 50%;
  background: var(--cb-primary);
  color: var(--cb-on-primary);
  font-size: 12px;
  font-weight: 600;
}
.cb-message-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.cb-message-avatar .cb-default-avatar {
  width: 100%;
  height: 100%;
}
.cb-message-avatar .cb-bot-icon {
  width: 15px;
  height: 15px;
}
.cb-message-wrap {
  display: flex;
  flex-direction: column;
  gap: 4px;
  max-width: 82%;
}
.cb-user-row .cb-message-wrap {
  align-items: flex-end;
  max-width: 80%;
}
.cb-message {
  padding: 10px 14px;
  border: 1px solid var(--cb-outline);
  border-radius: 12px;
  background: var(--cb-bg);
  color: var(--cb-text);
  font-size: 15px;
  line-height: 22px;
  overflow-wrap: anywhere;
}
.cb-user {
  border-color: transparent;
  background: var(--cb-primary);
  color: var(--cb-on-primary);
}
.cb-error-notice {
  display: flex;
  align-items: center;
  gap: 8px;
  width: fit-content;
  max-width: 100%;
  margin: 0 auto;
  padding: 8px 10px;
  border: 1px solid color-mix(in srgb, var(--cb-danger) 25%, transparent);
  border-radius: 10px;
  background: var(--cb-danger-tint);
  color: var(--cb-text);
  font-size: 12px;
  line-height: 16px;
}
.cb-error-symbol {
  display: grid;
  place-items: center;
  width: 16px;
  height: 16px;
  flex: none;
  border-radius: 50%;
  background: var(--cb-danger);
  color: #ffffff;
  font-size: 12px;
  line-height: 1;
  font-weight: 700;
}
.cb-error-text { overflow-wrap: anywhere; }
.cb-timestamp {
  display: block;
  padding: 0 2px;
  color: var(--cb-muted);
  font-size: 12px;
  line-height: 16px;
}
.cb-user-row .cb-timestamp { text-align: right; }
.cb-markdown p { margin: 0 0 8px; }
.cb-markdown p:last-child { margin-bottom: 0; }
.cb-markdown strong { font-weight: 600; }
.cb-markdown em { font-style: italic; }
.cb-markdown a {
  color: inherit;
  text-decoration: underline;
  font-weight: 500;
}
.cb-markdown ul {
  margin: 7px 0 3px;
  padding-left: 18px;
}
.cb-typing-row {
  flex: none;
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 0 16px 12px;
  background: var(--cb-surface);
}
.cb-typing-bubble {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 12px 14px;
  border: 1px solid var(--cb-outline);
  border-radius: 12px;
  background: var(--cb-bg);
}
.cb-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--cb-text);
  animation: cb-bounce 1s infinite;
}
.cb-dot:nth-child(2) { animation-delay: .14s; opacity: .6; }
.cb-dot:nth-child(3) { animation-delay: .28s; opacity: .3; }
.cb-chat-footer {
  flex: none;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px;
  background: var(--cb-bg);
  border-top: 1px solid var(--cb-outline);
}
.cb-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.cb-chip {
  display: inline-flex;
  align-items: center;
  height: 32px;
  border: 1px solid color-mix(in srgb, var(--cb-primary) 25%, transparent);
  border-radius: 999px;
  padding: 0 12px;
  color: var(--cb-on-primary-tint);
  background: var(--cb-primary-tint);
  font-size: 13px;
  line-height: 18px;
  font-weight: 400;
  white-space: nowrap;
  transition: background .15s, color .15s;
}
.cb-chip:hover {
  color: var(--cb-on-primary);
  background: var(--cb-primary);
  border-color: var(--cb-primary);
}
.cb-counter { flex: none; color: var(--cb-muted); font-size: 12px; line-height: 16px; padding-bottom: 10px; }
.cb-counter-limit { color: var(--cb-danger); }
.cb-usage {
  flex: none;
  padding: 0;
  color: var(--cb-muted);
  background: var(--cb-bg);
  text-align: right;
  font-size: 12px;
  line-height: 16px;
}
.cb-usage-limit { color: var(--cb-danger); font-weight: 600; }
.cb-limit-notice {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 12px;
  border: 1px solid color-mix(in srgb, var(--cb-primary) 22%, transparent);
  border-radius: 12px;
  background: var(--cb-primary-tint);
  color: var(--cb-on-primary-tint);
  font-size: 13px;
  line-height: 18px;
}
.cb-limit-action {
  flex: none;
  border: 0;
  border-radius: 8px;
  padding: 6px 10px;
  color: var(--cb-on-primary);
  background: var(--cb-primary);
  font-size: 12px;
  font-weight: 600;
}
.cb-compose {
  display: flex;
  align-items: flex-end;
  gap: 8px;
  min-height: 44px;
  padding: 6px 6px 6px 16px;
  border: 1px solid var(--cb-outline-strong);
  border-radius: 12px;
  background: var(--cb-surface);
}
.cb-compose:focus-within {
  border-color: var(--cb-primary);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--cb-primary) 17%, transparent);
}
.cb-compose.cb-disabled {
  background: var(--cb-surface-container);
}
.cb-input {
  width: 100%;
  min-height: 30px;
  max-height: 96px;
  padding: 4px 0;
  resize: none;
  border: 0;
  outline: 0;
  color: var(--cb-text);
  background: transparent;
  font-size: 16px;
  line-height: 22px;
}
.cb-input::placeholder { color: var(--cb-muted); }
.cb-input:disabled { cursor: not-allowed; }
.cb-send {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  flex: none;
  border: 0;
  border-radius: 8px;
  color: var(--cb-on-primary);
  background: var(--cb-primary);
  transition: transform .15s ease, background .15s ease;
}
.cb-send:hover:not(:disabled) { transform: scale(1.06); }
.cb-send:disabled {
  color: var(--cb-muted);
  background: color-mix(in srgb, var(--cb-text) 10%, transparent);
  cursor: not-allowed;
}
.cb-send svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.3;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cb-footer {
  flex: none;
  padding: 10px 16px 12px;
  color: var(--cb-muted);
  background: var(--cb-bg);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: 12px;
  line-height: 16px;
  font-weight: 500;
}
.cb-footer a { color: inherit; text-decoration: none; }
.cb-footer a:hover { text-decoration: underline; }
.cb-chat-footer[hidden] + .cb-footer {
  border-top: 1px solid var(--cb-outline);
}
.cb-brand-icon {
  display: grid;
  place-items: center;
  width: 16px;
  height: 16px;
  flex: none;
  border-radius: 4px;
  background: #f97316;
  color: #111317;
}
.cb-brand-icon svg { width: 10px; height: 10px; }
.cb-brand-svg { width: 10px; height: 10px; }
.cb-brand-icon img { width: 16px; height: 16px; object-fit: contain; border-radius: 4px; }
.cb-scroll-bottom {
  position: absolute;
  right: 16px;
  bottom: 124px;
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border: 1px solid var(--cb-outline);
  border-radius: 50%;
  color: var(--cb-text);
  background: var(--cb-bg);
  box-shadow: 0 4px 14px rgba(15, 23, 42, .14);
}
.cb-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px;
  border: 1px solid color-mix(in srgb, var(--cb-primary) 25%, transparent);
  border-radius: 12px;
  background: var(--cb-bg);
}
.cb-form-title {
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
}
.cb-form-intro {
  margin: 0;
  color: var(--cb-text);
  font-size: 14px;
  line-height: 20px;
  font-weight: 500;
}
.cb-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.cb-field label {
  color: var(--cb-text);
  font-size: 12px;
  line-height: 16px;
  font-weight: 500;
}
.cb-required { color: var(--cb-danger); }
.cb-field input,
.cb-field textarea {
  width: 100%;
  min-height: 40px;
  padding: 8px 12px;
  border: 1px solid var(--cb-outline-strong);
  border-radius: 8px;
  outline: 0;
  color: var(--cb-text);
  background: var(--cb-surface);
  font-size: 14px;
  line-height: 20px;
}
.cb-field textarea {
  min-height: 64px;
  resize: vertical;
}
.cb-field input::placeholder,
.cb-field textarea::placeholder { color: var(--cb-muted); }
.cb-field input[aria-invalid="true"],
.cb-field textarea[aria-invalid="true"] { border-color: var(--cb-danger); }
.cb-field input:focus,
.cb-field textarea:focus {
  border-color: var(--cb-primary);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--cb-primary) 16%, transparent);
}
.cb-field-error {
  color: var(--cb-danger);
  font-size: 13px;
  line-height: 18px;
}
.cb-form-submit {
  width: 100%;
  min-height: 40px;
  border: 0;
  border-radius: 8px;
  padding: 8px 14px;
  color: var(--cb-on-primary);
  background: var(--cb-primary);
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
}
.cb-form-submit:hover:not(:disabled) {
  background: var(--cb-primary-shade);
}
.cb-form-submit:disabled { cursor: wait; opacity: .8; }
.cb-form-error {
  margin: 0;
  color: var(--cb-danger);
  font-size: 13px;
  line-height: 18px;
}
.cb-form-success {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 16px;
  border: 1px solid color-mix(in srgb, var(--cb-success) 35%, transparent);
  border-radius: 12px;
  background: var(--cb-success-tint);
  color: var(--cb-on-success-tint);
}
.cb-success-icon {
  width: 20px;
  height: 20px;
  flex: none;
  margin-top: 1px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cb-success-copy {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.cb-success-title {
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
}
.cb-success-text {
  margin: 0;
  font-size: 13px;
  line-height: 18px;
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
.cb-retry:hover {
  background: color-mix(in srgb, var(--cb-danger) 10%, transparent);
  color: var(--cb-danger);
}
.cb-retry svg {
  width: 15px;
  height: 15px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}
@keyframes cb-pulse {
  0% { opacity: .7; transform: scale(.7); }
  100% { opacity: 0; transform: scale(1.45); }
}
@keyframes cb-in {
  from { opacity: 0; transform: translateY(5px); }
  to { opacity: 1; transform: none; }
}
@keyframes cb-bounce {
  0%, 65%, 100% { transform: translateY(0); opacity: .5; }
  32% { transform: translateY(-4px); opacity: 1; }
}

/* Narrow layouts: real widget on small viewports and the dashboard mobile preview. */
@media (max-width: 480px) {
  .cb-fixed {
    right: max(8px, env(safe-area-inset-right));
    bottom: max(8px, env(safe-area-inset-bottom));
    left: auto;
  }
  .cb-fixed.cb-left {
    left: max(8px, env(safe-area-inset-left));
    right: auto;
  }
  .cb-fixed .cb-launch-label { display: none; }
  .cb-fixed .cb-window {
    position: fixed;
    left: max(8px, env(safe-area-inset-left));
    right: max(8px, env(safe-area-inset-right));
    top: max(8px, env(safe-area-inset-top));
    bottom: auto;
    width: auto;
    height: calc(100dvh - 16px - env(safe-area-inset-top) - env(safe-area-inset-bottom));
    max-height: 640px;
    max-width: none;
    border-radius: 16px;
  }
  .cb-fixed .cb-close {
    width: 44px;
    height: 44px;
    margin-right: -6px;
  }
  .cb-field input,
  .cb-field textarea {
    min-height: 44px;
    font-size: 16px;
    line-height: 22px;
  }
  .cb-form-submit { min-height: 44px; }
  .cb-chat-footer {
    padding: 12px 16px calc(12px + env(safe-area-inset-bottom));
  }
  .cb-footer {
    padding-bottom: calc(10px + env(safe-area-inset-bottom));
  }
  .cb-chips {
    flex-wrap: nowrap;
    overflow-x: auto;
    scrollbar-width: none;
    padding-bottom: 2px;
  }
  .cb-chips::-webkit-scrollbar { display: none; }
  .cb-chip { flex: none; }
  .cb-scroll-bottom { bottom: 136px; }
}
@container cb-shell (max-width: 480px) {
  .cb-preview .cb-launch-label { display: none; }
  .cb-preview .cb-window {
    left: 8px;
    right: 8px;
    width: auto;
    max-width: none;
    height: calc(100% - 16px);
    max-height: 640px;
    top: 8px;
  }
  .cb-preview .cb-launch-area {
    right: 8px;
    bottom: 8px;
  }
  .cb-preview.cb-left .cb-launch-area {
    left: 8px;
    right: auto;
  }
  .cb-preview .cb-close {
    width: 44px;
    height: 44px;
    margin-right: -6px;
  }
  .cb-preview .cb-field input,
  .cb-preview .cb-field textarea {
    min-height: 44px;
    font-size: 16px;
    line-height: 22px;
  }
  .cb-preview .cb-form-submit { min-height: 44px; }
  .cb-preview .cb-chips {
    flex-wrap: nowrap;
    overflow-x: auto;
    scrollbar-width: none;
    padding-bottom: 2px;
  }
  .cb-preview .cb-chips::-webkit-scrollbar { display: none; }
  .cb-preview .cb-chip { flex: none; }
  .cb-preview .cb-chat-footer { padding: 12px 16px 12px; }
  .cb-preview .cb-scroll-bottom { bottom: 136px; }
}
@media (prefers-reduced-motion: reduce) {
  *,
  *:before,
  *:after {
    scroll-behavior: auto !important;
    animation: none !important;
    transition: none !important;
  }
  .cb-dot { opacity: 1; }
}
`;
