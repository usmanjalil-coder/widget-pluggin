var ChatbotWidgetBundle=(()=>{var pt=(()=>{try{return document.currentScript||Array.from(document.scripts).reverse().find(t=>{try{return new URL(t.src,document.baseURI).pathname.endsWith("/widget.js")&&t.dataset.botId}catch{return!1}})}catch{return null}})();var zt={lightPrimary:"#0f766e",darkPrimary:"#2dd4bf",mintAccent:"#5eead4",lightBackground:"#ffffff",darkBackground:"#18181b"};var He=Object.freeze({botName:40,launcherLabel:24,greetingMessage:200,inputPlaceholder:60,offlineMessage:200,starterQuestion:60,starterQuestions:4,avatarUrl:2048}),Nt=/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;var Zt=/^\/api\/v1\/bot-logos\/[a-zA-Z0-9]{40}\.(?:jpg|jpeg|png|webp)$/,er=t=>t==="localhost"||t==="127.0.0.1"||t==="[::1]"||t.endsWith(".test");function bt(t,r=""){if(typeof t!="string"||!t)return"";try{let e=new URL(t);if(!["http:","https:"].includes(e.protocol)||e.username||e.password)return"";let o=er(e.hostname)&&Zt.test(e.pathname)&&!e.search&&!e.hash;if(o&&r){let s=new URL(r);s.protocol==="http:"&&s.host===e.host&&(e.protocol="http:")}return e.protocol==="https:"||e.protocol==="http:"&&o?e.href:""}catch{return""}}var ge={theme:{primaryColor:zt.lightPrimary,mode:"light",position:"right",borderRadius:16,fontFamily:"system",windowSize:"standard"},texts:{botName:"Assistant",avatarUrl:"",greetingMessage:"Hi! How can I help?",inputPlaceholder:"Type your question...",launcherLabel:"",starterQuestions:[],offlineMessage:""},features:{allowRestartAfterLimit:!0,leadCapture:!0,dentalNotice:!1},branding:{showBadge:!0,badgeText:""},limits:{conversationPrompts:15,messageCharacters:500,testPromptsPerHour:15,conversationInactivityHours:24},contactText:"the office",dir:"",zIndex:2147483647},Qe={system:'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',sans:"Arial, Helvetica, sans-serif",serif:"Georgia, serif",mono:"ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"},mt=(t,r,e)=>typeof t=="string"?t.slice(0,e):r;function xe(t,r){let e={...t};return Object.keys(r||{}).forEach(o=>{e[o]=r[o]&&typeof r[o]=="object"&&!Array.isArray(r[o])?xe(t[o]||{},r[o]):r[o]}),e}function tr(t){return t==="compact"?"compact":ge.theme.windowSize}function ut(t,r=!1){let e=xe(ge,t||{});e.theme.primaryColor=Nt.test(e.theme.primaryColor)?e.theme.primaryColor:ge.theme.primaryColor,e.theme.mode=["light","dark","auto"].includes(e.theme.mode)?e.theme.mode:"light",e.theme.position=e.theme.position==="left"?"left":"right",e.theme.windowSize=tr(e.theme.windowSize),e.theme.borderRadius=Math.max(0,Math.min(28,Number.isFinite(Number(e.theme.borderRadius))?Number(e.theme.borderRadius):ge.theme.borderRadius)),e.theme.fontFamily=Qe[e.theme.fontFamily]?Qe[e.theme.fontFamily]:Object.values(Qe).includes(e.theme.fontFamily)?e.theme.fontFamily:Qe.system,Object.keys(ge.texts).forEach(s=>{s!=="starterQuestions"&&(e.texts[s]=mt(e.texts[s],ge.texts[s],He[s]))});let o=r&&typeof window<"u"&&e.texts.avatarUrl.startsWith(`blob:${window.location.origin}/`);return e.texts.avatarUrl=o?e.texts.avatarUrl:bt(e.texts.avatarUrl),e.texts.starterQuestions=Array.isArray(e.texts.starterQuestions)?e.texts.starterQuestions.filter(s=>typeof s=="string").slice(0,He.starterQuestions).map(s=>s.slice(0,He.starterQuestion)):[],e.features.leadCapture=!!e.features.leadCapture,e.features.dentalNotice=!!e.features.dentalNotice,e.branding.showBadge=!r&&typeof t?.show_branding=="boolean"?t.show_branding:!!e.branding.showBadge,e.branding.badgeText=mt(e.branding.badgeText,"",80),e.limits.conversationPrompts=Math.max(1,Math.min(100,Number(e.limits.conversationPrompts)||15)),e.limits.messageCharacters=Math.max(1,Math.min(1e4,Number(e.limits.messageCharacters)||500)),e.limits.testPromptsPerHour=Math.max(1,Math.min(1e3,Number(e.limits.testPromptsPerHour)||15)),e.limits.conversationInactivityHours=Math.max(1,Math.min(720,Number(e.limits.conversationInactivityHours)||24)),e.contactText=mt(e.contactText,"the office",120),e.dir=e.dir==="rtl"?"rtl":"",e.zIndex=Math.max(1,Math.min(2147483647,Number(e.zIndex)||2147483647)),e}function ft(t){if(!t)return{};let r={},e={};return t.dataset.primaryColor!==void 0&&(r.primaryColor=t.dataset.primaryColor),t.dataset.position!==void 0&&(r.position=t.dataset.position),t.dataset.greeting!==void 0&&(e.greetingMessage=t.dataset.greeting),t.dataset.botName!==void 0&&(e.botName=t.dataset.botName),{theme:r,texts:e}}async function Ot(t,r){let e=b=>({...b,texts:{...b.texts,avatarUrl:bt(b.texts?.avatarUrl,t)}}),o=new AbortController,s=setTimeout(()=>o.abort(),5e3),y;try{let b=await fetch(`${t.replace(/\/$/,"")}/api/v1/widget/config/${encodeURIComponent(r)}`,{cache:"no-cache",headers:{Accept:"application/json"},signal:o.signal});if(!b.ok)throw new Error("Configuration unavailable");let E=await b.json();y=E.data||E}finally{clearTimeout(s)}return e(y)}var Ee=new Map,Ie=new Set,k={getItem(t){if(Ie.has(t))return Ee.get(t);try{let r=window.localStorage.getItem(t);return Ee.set(t,r),r}catch{return Ee.get(t)??null}},setItem(t,r){Ee.set(t,String(r)),Ie.add(t);try{window.localStorage.setItem(t,String(r)),Ie.delete(t)}catch{}},removeItem(t){Ee.set(t,null),Ie.add(t);try{window.localStorage.removeItem(t),Ie.delete(t)}catch{}}};var Rt=`
:host {
  all: initial;
  --cb-window-height: 600px;
  --cb-preview-scale: 1;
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
  font-size: 15px;
  line-height: 22px;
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
  width: 60px;
  height: 60px;
  flex: none;
  border: 0;
  border-radius: var(--cb-radius);
  color: var(--cb-on-primary);
  background:
    linear-gradient(
      145deg,
      color-mix(in srgb, var(--cb-primary) 97%, white),
      var(--cb-primary) 52%,
      color-mix(in srgb, var(--cb-primary) 98%, black));
  box-shadow: 0 10px 22px color-mix(in srgb, var(--cb-primary) 27%, transparent), 0 3px 8px rgba(15, 23, 42, .16);
  transition: transform .18s ease, box-shadow .18s ease;
}
.cb-launcher:hover {
  transform: translateY(-2px) scale(1.04);
  box-shadow: 0 15px 28px color-mix(in srgb, var(--cb-primary) 35%, transparent), 0 3px 8px rgba(15, 23, 42, .14);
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
.cb-launcher:after {
  content: "";
  position: absolute;
  inset: -7px;
  border: 2px solid var(--cb-primary);
  border-radius: calc(var(--cb-radius) + 7px);
  opacity: 0;
  animation: cb-pulse 1.4s ease-out .4s 1;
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
.cb-launch-label {
  border: 1px solid var(--cb-outline);
  border-radius: 999px;
  padding: 8px 12px;
  background: var(--cb-primary-tint);
  color: var(--cb-text);
  font-size: 14px;
  line-height: 20px;
  font-weight: 500;
  white-space: nowrap;
}
.cb-teaser {
  visibility: hidden;
  position: absolute;
  bottom: 72px;
  width: max-content;
  max-width: 270px;
  padding: 11px 37px 11px 13px;
  border: 1px solid color-mix(in srgb, var(--cb-text) 8%, transparent);
  border-radius: var(--cb-radius);
  background: var(--cb-bg);
  color: var(--cb-text);
  box-shadow: 0 10px 26px rgba(15, 23, 42, .15);
  font-size: 13px;
  line-height: 1.4;
  opacity: 0;
  transform: translateY(7px);
  pointer-events: none;
  transition: opacity .2s ease, transform .2s ease;
}
.cb-right .cb-teaser {
  right: 0;
}
.cb-left .cb-teaser {
  left: 0;
}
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
  border: 1px solid color-mix(in srgb, var(--cb-text) 10%, transparent);
  border-radius: var(--cb-radius);
  box-shadow: 0 26px 65px rgba(24, 24, 27, .12), 0 5px 18px rgba(24, 24, 27, .06);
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
  height: 56px;
  padding: 0 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--cb-on-primary);
  background: linear-gradient(180deg, var(--cb-primary), var(--cb-primary-shade));
}
.cb-avatar {
  width: 36px;
  height: 36px;
  flex: none;
  border-radius: 50%;
  object-fit: cover;
  background: rgba(255, 255, 255, .22);
  border: 1px solid rgba(255, 255, 255, .26);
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
  font-size: 14px;
  font-weight: 600;
}
.cb-presence {
  display: flex;
  align-items: center;
  gap: 5px;
  margin-top: 2px;
  font-size: 12px;
  flex-wrap: wrap;
}
.cb-reply-time { margin-top: 2px; font-size: 12px; line-height: 1.5; }
.cb-online {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #62e8a1;
  box-shadow: 0 0 0 3px rgba(98, 232, 161, .18);
}
.cb-close {
  position: relative;
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  flex: none;
  border: 0;
  border-radius: var(--cb-radius);
  color: inherit;
  background: rgba(255, 255, 255, .13);
}
.cb-close-icon { position: static; width: 18px; height: 18px; }
.cb-close:hover {
  background: rgba(255, 255, 255, .24);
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
}
.cb-messages::-webkit-scrollbar {
  width: 7px;
}
.cb-messages::-webkit-scrollbar-thumb {
  border: 2px solid var(--cb-surface);
  border-radius: 8px;
  background: color-mix(in srgb, var(--cb-text) 23%, transparent);
}
.cb-message-row {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  flex: none;
  margin: 0;
  animation: cb-in .2s ease-out both;
}
.cb-message-row.cb-user-row {
  justify-content: flex-end;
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
  width: 28px;
  height: 28px;
  flex: none;
  overflow: hidden;
  border-radius: 50%;
  background: var(--cb-primary);
  color: var(--cb-on-primary);
  font-size: 12px;
  font-weight: 600;
  margin-top: 0;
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
  width: 17px;
  height: 17px;
}
.cb-message-wrap {
  max-width: 80%;
}
.cb-message {
  padding: 10px 14px;
  border: 1px solid var(--cb-outline);
  border-radius: var(--cb-radius);
  background: var(--cb-bg);
  color: var(--cb-text);
  font-size: 15px;
  line-height: 22px;
  font-weight: 400;
  overflow-wrap: anywhere;
}
.cb-user {
  border-color: transparent;
  background: var(--cb-primary);
  color: var(--cb-on-primary);
  white-space: pre-wrap;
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
  display: block; padding: 4px 2px 0; color: var(--cb-muted); font-size: 12px;
}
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
  margin: 7px 0 3px;
  padding-left: 18px;
}
.cb-typing-row {
  flex: none;
  display: flex;
  align-items: flex-end;
  gap: 7px;
  padding: 8px 20px 12px; background: var(--cb-surface);
}
.cb-typing-bubble {
  display: flex;
  gap: 4px;
  padding: 11px 13px;
  border: 1px solid color-mix(in srgb, var(--cb-text) 9%, transparent);
  border-radius: var(--cb-radius);
  background: var(--cb-bg);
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
}
.cb-chip {
  display: inline-flex;
  align-items: center;
  height: 32px;
  padding: 0 12px;
  border: 1px solid var(--cb-outline);
  border-radius: 999px;
  background: var(--cb-primary-tint);
  color: var(--cb-text);
  font-size: 13px;
  line-height: 18px;
  white-space: nowrap;
}
.cb-chip:hover {
  color: var(--cb-on-primary);
  background: var(--cb-primary);
  transform: translateY(-1px);
}
.cb-counter { flex: none; color: var(--cb-muted); font-size: 12px; padding-bottom: 7px; }
.cb-counter-limit { color: var(--cb-danger); }
.cb-usage {
  flex: none;
  padding: 8px 16px 0;
  color: var(--cb-muted);
  background: var(--cb-bg);
  text-align: right;
  font-size: 12px;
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
  align-items: flex-end;
  gap: 8px;
  min-height: 44px;
  padding: 5px 5px 5px 16px;
  border: 1px solid var(--cb-outline);
  border-radius: 8px;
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
  font-size: 16px;
  line-height: 22px;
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
  border-radius: var(--cb-radius);
  color: var(--cb-on-primary);
  background: var(--cb-primary);
  transition: transform .15s ease, background .15s ease;
}
.cb-send:hover:not(:disabled) {
  transform: scale(1.06);
}
.cb-send:disabled {
  color: var(--cb-muted);
  background: color-mix(in srgb, var(--cb-text) 10%, transparent);
  cursor: not-allowed;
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
  padding: 0 8px 10px;
  color: var(--cb-muted);
  background: var(--cb-bg);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  font-size: 12px;
}
.cb-footer a { color: inherit; text-decoration: underline; }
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
.cb-form button {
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
@keyframes cb-pulse {
  0% {
    opacity: .7;
    transform: scale(.7);
  }
  100% {
    opacity: 0;
    transform: scale(1.45);
  }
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

.cb-launch-area.cb-open-state .cb-launch-label { display: none; }
.cb-avatar { border-radius: 8px; background: color-mix(in srgb, var(--cb-on-primary) 15%, transparent); }
.cb-close { border-radius: 50%; background: color-mix(in srgb, var(--cb-on-primary) 15%, transparent); }
.cb-launcher::after { border-radius: 50%; }
.cb-presence, .cb-timestamp, .cb-footer, .cb-counter, .cb-usage { line-height: 16px; }
.cb-online.cb-offline-dot { background: var(--cb-muted); box-shadow: none; }
.cb-chat-footer {
  flex: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 8px 16px;
  border-top: 1px solid var(--cb-outline);
  background: var(--cb-bg);
}
.cb-usage { padding: 0; }
.cb-footer { padding: 0 16px 8px; }
.cb-chat-footer[hidden] + .cb-footer {
  padding-top: 8px;
  border-top: 1px solid var(--cb-outline);
}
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
  .cb-fixed .cb-launch-label { display: none; }
  .cb-fixed .cb-window { position: fixed; left: 8px; right: 8px; top: max(8px, env(safe-area-inset-top)); bottom: auto; width: auto; height: calc(100dvh - 16px - env(safe-area-inset-top)); max-height: 640px; }
  .cb-fixed .cb-close { width: 44px; height: 44px; }
  .cb-form input, .cb-form textarea { min-height: 44px; font-size: 16px; }
  .cb-form button { min-height: 44px; }
  .cb-window { padding-bottom: env(safe-area-inset-bottom); }
  .cb-chips { flex-wrap: nowrap; overflow-x: auto; }
  .cb-chip { flex: none; }
}
@container cb-mobile (max-width: 480px) {
  .cb-preview .cb-launch-label { display: none; }
  .cb-preview .cb-window { left: 8px; right: 8px; top: 8px; width: auto; height: calc(100% - 16px); max-height: 640px; }
  .cb-preview .cb-close { width: 44px; height: 44px; }
  .cb-form input, .cb-form textarea { min-height: 44px; font-size: 16px; }
  .cb-form button { min-height: 44px; }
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
`;function rr(t){let r=(t.match(/^event:\s*(.+)$/m)||[])[1]||"message",e=(t.match(/^data:\s*(.+)$/m)||[])[1]||"";try{return{event:r,data:JSON.parse(e)}}catch{return{event:r,data:e}}}async function _t({apiBase:t,botId:r,conversationId:e,message:o,onToken:s,onLeadForm:y,onUsage:b,signal:E,onConversation:O,test:l=!1,history:q=[],authToken:u=null,assistantRules:I,botName:Se}){let Y=await fetch(`${t.replace(/\/$/,"")}/api/v1/${l?`bot/${encodeURIComponent(r)}/test-chat`:`chat/${encodeURIComponent(r)}`}`,{method:"POST",signal:E,headers:{"Content-Type":"application/json",Accept:"text/event-stream",...l&&u?{Authorization:`Bearer ${u}`}:{}},...l?{credentials:"include"}:{},body:JSON.stringify(l?{message:o,history:q,assistantRules:I,botName:Se}:{conversationId:e,message:o})});if(!Y.ok){let J=(await Y.json().catch(()=>null))?.message||(l&&Y.status===409?"Test session limit reached. Reset chat to start a new session.":"Chat is temporarily unavailable."),j=new Error(J);throw j.status=Y.status,j}if(!Y.body)throw new Error("Chat is temporarily unavailable.");let C=Y.body.getReader(),Pe=new TextDecoder,ie="",N=null,T=null,M=!1;for(;;){let{done:U,value:J}=await C.read();if(E?.throwIfAborted(),U)break;ie+=Pe.decode(J,{stream:!0});let j=ie.split(/\n\n/);ie=j.pop(),j.forEach(B=>{let A=rr(B);if(A.event==="token"&&s(A.data.token||""),A.event==="lead_form"&&(T=A.data),A.event==="usage"&&b?.(A.data),A.event==="conversation"&&(N=A.data.conversationId),A.event==="done"&&(M=!0,!l&&N&&O?.(N),!l&&T&&y(T)),A.event==="error")throw new Error(A.data.message||"Chat is temporarily unavailable.")})}if(!M)throw new Error("Chat connection ended before the reply was saved.")}function Ye(t){let r=t.length===4?`#${t[1]}${t[1]}${t[2]}${t[2]}${t[3]}${t[3]}`:t,e=[1,3,5].map(o=>parseInt(r.slice(o,o+2),16)/255).map(o=>o<=.03928?o/12.92:((o+.055)/1.055)**2.4);return e[0]*.2126+e[1]*.7152+e[2]*.0722}function qt(t){let r=Ye(t);return(r+.05)/(Ye("#18181b")+.05)>=4.5?"#18181b":1.05/(r+.05)>=4.5?"#ffffff":"#000000"}function Me(t,r){t.classList.toggle("cb-compact",r.theme.windowSize==="compact");let e=r.theme.mode==="dark"||r.theme.mode==="auto"&&window.matchMedia?.("(prefers-color-scheme: dark)").matches;for(let[E,O]of[["offsetX","x"],["offsetY","y"]]){let l=Number(r.theme[E]),q=Number.isInteger(l)?Math.min(64,Math.max(0,l)):0;t.style.setProperty(`--cb-offset-${O}`,`${q}px`)}t.style.setProperty("--cb-primary",r.theme.primaryColor);let o=qt(r.theme.primaryColor),s=r.theme.primaryColor,y=s.length===4?`#${s[1]}${s[1]}${s[2]}${s[2]}${s[3]}${s[3]}`:s,b=14;if(o!=="#ffffff")for(;b>0;b-=1){let E="#"+[1,3,5].map(O=>Math.floor(parseInt(y.slice(O,O+2),16)*(1-b/100)).toString(16).padStart(2,"0")).join("");if((Ye(E)+.05)/(Ye(o)+.05)>=4.5)break}t.style.setProperty("--cb-primary-shade",`color-mix(in srgb, var(--cb-primary) ${100-b}%, black)`),t.style.setProperty("--cb-primary-tint","color-mix(in srgb, var(--cb-primary) 10%, var(--cb-bg))"),t.style.setProperty("--cb-outline",e?"#343b46":"#cbd5e1"),t.style.setProperty("--cb-success-tint",e?"#0b241b":"#ecfdf5"),t.style.colorScheme=e?"dark":"light",t.style.setProperty("--cb-on-primary",qt(r.theme.primaryColor)),t.style.setProperty("--cb-bg",e?"#15181c":"#ffffff"),t.style.setProperty("--cb-surface",e?"#0e1013":"#f8fafc"),t.style.setProperty("--cb-text",e?"#f4f4f5":"#0f172a"),t.style.setProperty("--cb-muted",e?"#a1a1aa":"#475569"),t.style.setProperty("--cb-success",e?"#6ee7b7":"#047857"),t.style.setProperty("--cb-danger",e?"#fca5a5":"#dc2626"),t.style.setProperty("--cb-radius",`${r.theme.borderRadius}px`),t.style.setProperty("--cb-font",r.theme.fontFamily),t.style.setProperty("--cb-z",String(r.zIndex||2147483647))}var Ut="support@tellvira.com";var jt={name:"Tellvira",tagline:"AI assistant for websites that answers questions and captures leads.",domain:"tellvira.com",widgetBadgeIconPath:"/brand/tellvira-widget-15.png",supportEmail:Ut,description:"Add an AI assistant to your website to answer visitor questions, capture leads, and book appointments without code."};function Bt(t,r){let e=r.split(/(\*\*[^*]+\*\*|\*[^*]+\*|https?:\/\/[^\s]+)/g);for(let o of e){if(!o)continue;let s;if(/^\*\*[^*]+\*\*$/.test(o))s=document.createElement("strong"),s.textContent=o.slice(2,-2);else if(/^\*[^*]+\*$/.test(o))s=document.createElement("em"),s.textContent=o.slice(1,-1);else if(/^https?:\/\//.test(o))s=document.createElement("a"),s.href=o,s.target="_blank",s.rel="noopener noreferrer",s.textContent=o;else{t.append(o);continue}t.append(s)}}function Xe(t,r){let e=document.createDocumentFragment(),o;for(let s of String(r??"").split(/\r?\n/)){let y=/^\s*[-*]\s+(.+)$/.exec(s);if(y){o||(o=document.createElement("ul"),e.append(o));let b=document.createElement("li");Bt(b,y[1]),o.append(b)}else{o=null;let b=document.createElement("p");Bt(b,s),e.append(b)}}t.replaceChildren(e)}var n=(t,r,e)=>{let o=document.createElement(t);return r&&(o.className=r),e!==void 0&&(o.textContent=e),o},ve=(t,r="")=>{let e=document.createElementNS("http://www.w3.org/2000/svg","svg");return e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("aria-hidden","true"),r&&e.setAttribute("class",r),t.forEach(o=>{let s=document.createElementNS("http://www.w3.org/2000/svg",o.tag||"path");Object.keys(o).forEach(y=>{y!=="tag"&&s.setAttribute(y,o[y])}),e.append(s)}),e},ar=()=>ve([{d:"M20 11.5a7.5 7.5 0 0 1-7.8 7.49 8.7 8.7 0 0 1-3.12-.58L4 20l1.5-4.2A7.25 7.25 0 0 1 4 11.5 7.5 7.5 0 0 1 11.75 4 7.5 7.5 0 0 1 20 11.5Z"},{d:"M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01"}],"cb-icon cb-icon-chat"),or=()=>ve([{tag:"rect",x:3,y:7,width:18,height:14,rx:4},{d:"M12 7V4M10 3h4"},{d:"M8 13h.01M16 13h.01M9 17h6"}],"cb-bot-icon"),Dt=(t="cb-icon cb-icon-close")=>ve([{d:"m7 7 10 10M17 7 7 17"}],t),nr=()=>ve([{d:"M12 19V5M6.5 10.5 12 5l5.5 5.5"}]),ir=()=>ve([{d:"M3 12a9 9 0 1 0 2.6-6.4L3 8"},{d:"M3 3v5h5"}]),ht=()=>new Intl.DateTimeFormat(void 0,{hour:"numeric",minute:"2-digit"}).format(new Date);function Ft({container:t,botId:r,apiBase:e,brandBadgeIconUrl:o,getAuthToken:s=()=>null,config:y,failed:b,defaultOpen:E,onOpenChange:O,preview:l=!1,previewMessages:q=[]}){let u=y,I=n("div","cb-host");t&&I.classList.add("cb-embedded-host");let Se=I.attachShadow({mode:"open"}),Y=n("style"),C=!1;Y.textContent=Rt,Se.append(Y),Me(I,u);let Pe=window.matchMedia?.("(prefers-color-scheme: dark)"),ie=()=>{u.theme.mode==="auto"&&Me(I,u)};Pe?.addEventListener("change",ie);let N=n("div",`cb-root ${t?"cb-embedded":"cb-fixed"}${l?" cb-preview":""} cb-${u.theme.position}`),T=n("div","cb-launch-area"),M=n("button","cb-launcher");M.type="button",M.setAttribute("aria-label",`Open ${u.texts.botName} chat`),M.setAttribute("aria-expanded","false"),M.append(ar(),Dt()),u.texts.launcherLabel&&T.append(n("span","cb-launch-label",u.texts.launcherLabel)),T.append(M);let U=n("div","cb-teaser",u.texts.greetingMessage.slice(0,140)),J=n("button","cb-teaser-close","\xD7");J.type="button",J.setAttribute("aria-label","Dismiss greeting"),U.append(J),T.append(U),N.append(T),Se.append(N);let j=t||document.body;if(!j)throw new Error("Widget mount target is unavailable.");j!==document.body&&j.replaceChildren(),j.append(I);let B=!1,A=null,xt=`cb-teaser-${r}`,vt=null,yt=()=>(A||(A=Ht(u)),A),se=X=>{if(!C)try{X&&yt(),A?.setOpen(X)}catch{}};return k.getItem(xt)||(vt=setTimeout(()=>{!C&&!B&&U.classList.add("cb-visible")},3e3)),J.addEventListener("click",()=>{U.classList.remove("cb-visible"),k.setItem(xt,"seen")}),M.addEventListener("click",()=>se(!B)),E&&se(!0),{setPreviewDevice(X){l&&I.classList.toggle("cb-mobile-preview",X==="mobile")},open:()=>se(!0),close:()=>se(!1),resetChat(){C||yt().resetChat()},update(X){C||(u=X,A?A.update(X):(Me(I,u),N.classList.toggle("cb-left",u.theme.position==="left"),N.classList.toggle("cb-right",u.theme.position==="right"),M.setAttribute("aria-label",`Open ${u.texts.botName} chat`),T.querySelector(".cb-launch-label")?.remove(),u.texts.launcherLabel&&T.prepend(n("span","cb-launch-label",u.texts.launcherLabel)),U.firstChild.textContent=u.texts.greetingMessage.slice(0,140)))},destroy(){C||(C=!0,clearTimeout(vt),Pe?.removeEventListener("change",ie),A?.destroy(),I.remove())}};function Ht(X){let i=X,K=n("section","cb-window");K.setAttribute("role","dialog"),K.setAttribute("aria-label",`${i.texts.botName} chat`),K.setAttribute("aria-modal","false");let Te=()=>!l&&!b&&i.is_online===!1,L=!!(Te()||b||["paused","offline"].includes(i.status)),wt=n("header","cb-header"),ze=(a,c="cb-avatar",f="header")=>{if(!a){let $=n("span",`${c} cb-default-avatar`);return $.append(or()),$}let p=n("img",c);return p.src=a,p.alt="",p.width=f==="header"?36:28,p.height=p.width,p},Ke=ze(i.texts.avatarUrl),Ge=n("div","cb-head-copy"),Ct=n("div","cb-title",i.texts.botName);Ge.append(Ct);let kt=n("div","cb-presence"),At=()=>kt.replaceChildren(n("span",`cb-online${L?" cb-offline-dot":""}`),document.createTextNode(L?"Offline":"Online"));At(),Ge.append(kt);let ce=n("button","cb-close");ce.type="button",ce.setAttribute("aria-label","Close chat"),ce.append(Dt("cb-icon cb-close-icon")),wt.append(Ke,Ge,ce);let g=n("div","cb-messages");g.setAttribute("aria-live","polite");let le=n("button","cb-scroll-bottom","\u2193");le.type="button",le.hidden=!0,le.setAttribute("aria-label","Scroll to latest message");let te=n("div","cb-chips");te.setAttribute("role","group"),te.setAttribute("aria-label","Suggested questions");let V=n("div","cb-typing-row");V.hidden=!0;let Lt=n("div","cb-typing-bubble");Lt.append(n("span","cb-dot"),n("span","cb-dot"),n("span","cb-dot"));let $t=n("div","cb-message-avatar");$t.append(ze(i.texts.avatarUrl,"","reply")),V.append($t,Lt);let ye=n("span","cb-counter");ye.hidden=!0;let Ne=n("div","cb-usage");Ne.hidden=l;let we=n("form","cb-compose"),d=n("textarea","cb-input");d.rows=1,d.maxLength=i.limits.messageCharacters,d.placeholder=i.texts.inputPlaceholder,d.setAttribute("aria-label",i.texts.inputPlaceholder);let D=n("button","cb-send");D.type="submit",D.disabled=!0,D.setAttribute("aria-label","Send message"),D.append(nr()),we.append(d,ye,D);let re=n("div","cb-chat-footer");re.append(te,Ne,we),K.append(wt,g,V,re);let Oe=n("footer","cb-footer"),Ce=n("img","cb-brand-icon");Ce.src=o,Ce.alt="",Ce.width=15,Ce.height=15;let Re=n("a","",jt.name);Re.href="http://tellvira.test/",Re.target="_blank",Re.rel="noopener noreferrer";let Et=n("span");Et.append("Powered by ",Re),Oe.append(Ce,Et),Oe.hidden=!i.branding.showBadge,K.append(Oe),N.append(K);let F=0,de=null,_e=Date.now(),Je=0,pe=!1,be="",Ve="",Ze="",me=!1,W=0,H=i.limits.conversationPrompts,S=!1,qe=null,et=!1,Ue=`cb-state-${r}`,ke=`cb-submitted-lead-${r}`,tt=()=>k.getItem(`cb-conversation-${r}`),rt=()=>{if(!l)try{k.setItem(Ue,JSON.stringify({updatedAt:_e,conversationId:k.getItem(`cb-conversation-${r}`),messages:je,usage:{used:W,limit:H,reached:S}}))}catch{}},je=[],Be=[],Qt=`cb-teaser-${r}`,Ae=null,G=()=>{Ae===null&&(Ae=requestAnimationFrame(()=>{Ae=null,C||(g.scrollTop=g.scrollHeight)}))},It=()=>g.scrollHeight-g.scrollTop-g.clientHeight<80,Mt=()=>{let a=n("div","cb-message-avatar");return a.append(ze(i.texts.avatarUrl,"","reply")),a},ae=(a,c,f=!0)=>{Je+=1;let p=ht(),m=n("div",`cb-message-row cb-${a}-row${a===Ve&&p===Ze?" cb-grouped":""}`),x=n("div","cb-message-wrap"),z=n("div",`cb-message cb-${a}`);return a==="bot"?(z.classList.add("cb-markdown"),Xe(z,c),m.append(Mt())):z.textContent=c,x.append(z,n("time","cb-timestamp",p)),m.append(x),g.append(m),c&&!l&&(je.push({kind:a,content:c,stamp:p}),f&&rt()),Ve=a,Ze=p,G(),{row:m,bubble:z,stamp:p}},at=(a,c)=>{let f=n("div","cb-error-notice");if(f.setAttribute("role","alert"),f.append(n("span","cb-error-symbol","!"),n("span","cb-error-text",a)),c){let p=n("button","cb-retry");p.type="button",p.setAttribute("aria-label","Retry message"),p.title="Retry message",p.append(ir()),p.addEventListener("click",()=>{f.remove(),it(c)}),f.append(p)}g.append(f),G()},Le=()=>{Ne.textContent=S?`${W} / ${H} questions \xB7 Limit reached`:`${W} / ${H} questions`,Ne.classList.toggle("cb-usage-limit",S)},ot=()=>{if(g.querySelector(".cb-limit-notice"))return;let a=n("div","cb-limit-notice");a.setAttribute("role","status");let c=n("span","",i.features.allowRestartAfterLimit?"This conversation has reached its limit. Start a new chat to continue.":"This conversation has reached its limit.");if(a.append(c),i.features.allowRestartAfterLimit){let f=n("button","cb-limit-action","New chat");f.type="button",f.addEventListener("click",()=>Pt()),a.append(f)}g.append(a),G()},Yt=a=>{C||B===a||(B=a,K.classList.toggle("cb-open",a),M.classList.toggle("cb-active",a),T.classList.toggle("cb-open-state",a),M.setAttribute("aria-label",`${a?"Close":"Open"} ${i.texts.botName} chat`),M.setAttribute("aria-expanded",String(a)),a?(U.classList.remove("cb-visible"),k.setItem(Qt,"seen"),l||setTimeout(()=>{!C&&B&&(g.querySelector("form.cb-form .cb-field input, form.cb-form textarea")||(d.disabled?ce:d)).focus()},210)):M.focus(),O?.(a))},De=()=>{te.replaceChildren(),i.texts.starterQuestions.forEach(a=>{let c=n("button","cb-chip",a);c.type="button",c.addEventListener("click",()=>it(a)),te.append(c)}),te.hidden=L||me||!i.texts.starterQuestions.length},Xt=()=>{me||(me=!0,te.hidden=!0)},Fe=()=>{d.style.height="auto",d.style.height=`${Math.min(d.scrollHeight,96)}px`;let a=d.value.length;ye.hidden=a<Math.floor(i.limits.messageCharacters*.9),ye.textContent=`${a}/${i.limits.messageCharacters}`,ye.classList.toggle("cb-counter-limit",a>=i.limits.messageCharacters)},nt=(a,c=!1)=>{if(!i.features.leadCapture||!Array.isArray(a.fields)||!a.fields.length)return;c||(qe=a);let f=tt(),p=()=>c||f===tt(),$=()=>c?et:!l&&f&&k.getItem(ke)===f,m=()=>n("p","cb-form-success","Your request has already been submitted.");if($()){g.append(m()),G();return}if(g.querySelector("form.cb-form"))return;let x=n("form","cb-form"),z=c?n("input"):null;z&&(x.dataset.offline="",z.type="text",z.autocomplete="off",z.tabIndex=-1,z.hidden=!0,x.append(z)),x.noValidate=!0;let Kt=!L&&a.fields.some(h=>h.type==="date"||(h.name||h.id)==="preferred_time"),st=a.submitLabel||(Kt?"Request appointment":"Send message");x.append(n("p","cb-form-title",st)),L&&x.append(n("p","cb-form-intro","Leave your details and we will get back to you."));let fe=n("p","cb-form-error");fe.hidden=!0;let Z=new Map;(a.fields||[]).forEach(h=>{let w=h.name||h.id;if(!w)return;let R=n("div","cb-field"),P=n("label"),he=n("span","cb-form-label",h.label||w);h.required!==!1&&he.append(n("span","cb-required"," *"));let v=n(h.type==="textarea"?"textarea":"input");if(v.id=`cb-lead-${w}`,P.htmlFor=v.id,v.placeholder=h.placeholder||{name:"Enter your full name",email:"you@example.com",phone:"Enter your phone number"}[w]||h.label||w,v.name=w,v.required=h.required!==!1,v.tagName==="INPUT"&&(v.type=["email","date","tel"].includes(h.type)?h.type:"text"),v.type==="date"){let ne=new Date;v.min=`${ne.getFullYear()}-${String(ne.getMonth()+1).padStart(2,"0")}-${String(ne.getDate()).padStart(2,"0")}`}v.autocomplete=w==="phone"?"tel":w==="email"?"email":"name",v.maxLength=w==="phone"?40:255;let _=n("span","cb-field-error");_.hidden=!0,v.setAttribute("aria-describedby",`cb-${w}-error`),_.id=`cb-${w}-error`,v.addEventListener("input",()=>{v.removeAttribute("aria-invalid"),_.hidden=!0,fe.hidden=!0}),P.append(he),R.append(P,v,_),x.append(R),Z.set(w,{control:v,error:_,label:h.label||w})});let We=(h,w)=>{let R=Z.get(h);return R?(R.control.setAttribute("aria-invalid","true"),R.error.textContent=w,R.error.hidden=!1,!0):!1},Gt=()=>{let h=!0;Z.forEach(({control:P,error:he,label:v})=>{P.removeAttribute("aria-invalid"),he.hidden=!0;let _=P.value.trim();P.required&&!_?(We(P.name,`${v} is required.`),h=!1):_&&!P.validity.valid&&(We(P.name,P.validity.typeMismatch?`Enter a valid ${P.name==="email"?"email address":v.toLowerCase()}.`:`${v} is invalid.`),h=!1)});let w=Z.get("email")?.control.value.trim(),R=Z.get("phone")?.control.value.trim();return Z.has("email")&&Z.has("phone")&&!w&&!R&&(We("email","Enter an email address or phone number."),h=!1),h},oe=n("button","cb-form-submit",st);oe.type="submit",x.append(fe,oe),x.addEventListener("submit",async h=>{if(h.preventDefault(),fe.hidden=!0,!p()){x.remove();return}if($()){x.replaceWith(m());return}if(!oe.disabled){if(!Gt()){x.querySelector('[aria-invalid="true"]')?.focus();return}oe.disabled=!0,oe.textContent="Submitting\u2026",x.setAttribute("aria-busy","true");try{let w=Object.fromEntries(new FormData(x)),R=c?"leads/offline":"leads",P=await fetch(`${e.replace(/\/$/,"")}/api/v1/${R}/${encodeURIComponent(r)}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(c?{fields:w,website:z.value}:{conversationId:f,fields:w})});if(!P.ok){let ee=await P.json().catch(()=>null),ct=ee?.errors&&typeof ee.errors=="object"?Object.entries(ee.errors):[],lt=!1;if(ct.forEach(([Jt,dt])=>{let Vt=Jt.replace(/^fields\./,""),Tt=Array.isArray(dt)?dt[0]:dt;typeof Tt=="string"&&(lt=We(Vt,Tt)||lt)}),lt)return;throw new Error(ee?.message||"We could not send your request. Please try again.")}if(c?et=!0:!l&&f&&p()&&k.setItem(ke,f),C||!x.isConnected||!p())return;x.remove();let he=[...Z.values()].filter(({control:ee})=>ee.value.trim()).map(({control:ee,label:ct})=>`${ct}: ${ee.value.trim()}`).join(`
`),v=n("div","cb-message-row cb-user-row"),_=n("div","cb-message-wrap");_.append(n("div","cb-message cb-user",he),n("time","cb-timestamp",ht())),v.append(_);let ne=n("div","cb-form-success");ne.setAttribute("role","status"),ne.append(ve([{d:"M20 6 9 17l-5-5"}],"cb-success-icon"),n("p","cb-success-title","Thanks! We'll contact you soon.")),g.append(v,ne),re.hidden=L,G()}catch(w){fe.textContent=w.message||"We could not send your request. Please try again.",fe.hidden=!1}finally{x.removeAttribute("aria-busy"),oe.textContent=st,oe.disabled=!1}}}),g.append(x),re.hidden=!0,B&&x.querySelector(".cb-field input, .cb-field textarea")?.focus(),G()},it=async a=>{if(!a.trim()||pe||S||L)return;if(a.length>i.limits.messageCharacters){at(`Please keep your message within ${i.limits.messageCharacters} characters.`);return}if(l&&Be.length+2>H*2){at("Test session limit reached. Reset chat to start a new session.");return}let c=F,f=new AbortController;de=f,be=a.trim(),Xt(),ae("user",be),d.value="",Fe(),pe=!0,d.disabled=!0,D.disabled=!0,V.hidden=!1,G();let p=null,$="";try{if(await _t({apiBase:e,botId:r,signal:f.signal,onConversation:m=>{!l&&!C&&c===F&&(m!==tt()&&(k.removeItem(ke),g.querySelector("form.cb-form")?.remove()),k.setItem(`cb-conversation-${r}`,m))},conversationId:l?null:k.getItem(`cb-conversation-${r}`),message:be,test:l,history:l?Be:void 0,authToken:l?s():null,assistantRules:l?i.settings?.assistantRules:void 0,botName:l?i.texts.botName:void 0,onToken:m=>{C||c!==F||m&&($+=m,$.trim()&&(V.hidden=!0,p??=ae("bot",""),Xe(p.bubble,$),It()&&G()))},onLeadForm:m=>{!C&&c===F&&nt(m)},onUsage:m=>{l||C||c!==F||(W=Number(m.used)||W,H=Number(m.limit)||H,S=!!m.reached,Le())}}),C||c!==F)return;$?l?Be.push({role:"user",text:be},{role:"assistant",text:$.slice(0,1e5)}):(_e=Date.now(),je.push({kind:"bot",content:$,stamp:p?.stamp||ht()}),rt()):p?.row.remove(),!l&&S&&ot()}catch(m){if(C||c!==F)return;V.hidden=!0,p?.row.remove(),!l&&m.status===409&&/message limit/i.test(m.message||"")?(W=H,S=!0,Le(),rt(),ot()):m.status===403||m.status===503?(L=!0,ae("bot",i.texts.offlineMessage||"Chat is currently offline..."),$e(),qe&&nt(qe)):at(m.message||"Unable to send message.",be)}finally{if(C||c!==F)return;de=null,pe=!1,$e(),d.disabled=S||L,!d.disabled&&!re.hidden&&d.focus(),D.disabled=d.disabled||!d.value.trim()||d.value.length>i.limits.messageCharacters,V.hidden=!0}},ue,Q=null;if(!l)try{let a=JSON.parse(k.getItem(Ue)||"null");a&&Date.now()-a.updatedAt<i.limits.conversationInactivityHours*36e5&&Array.isArray(a.messages)&&(Q=a)}catch{}Q?(Q.conversationId&&k.setItem(`cb-conversation-${r}`,Q.conversationId),_e=Q.updatedAt,Q.messages.forEach(a=>{let c=ae(a.kind,a.content,!1);!ue&&a.kind==="bot"&&(ue=c)}),me=Q.messages.some(a=>a.kind==="user"),W=Number(Q.usage?.used)||Q.messages.filter(a=>a.kind==="user").length,S=!!Q.usage?.reached||W>=H,d.disabled=S):(l||(k.removeItem(`cb-conversation-${r}`),k.removeItem(Ue),k.removeItem(ke)),ue=ae("bot",L?i.texts.offlineMessage||"Chat is currently offline...":i.texts.greetingMessage)),q.forEach(({role:a,text:c})=>{typeof c=="string"&&c.trim()&&ae(a==="user"?"user":"bot",c)}),Le(),!l&&S&&ot(),De();function $e(){At();let a=g.querySelector("form.cb-form");L&&Te()?(a&&!("offline"in a.dataset)&&a.remove(),et||nt({fields:i.lead_fields},!0)):a&&"offline"in a.dataset&&a.remove(),re.hidden=L||!!g.querySelector("form.cb-form"),d.disabled=L||S,d.setAttribute("aria-disabled",String(d.disabled)),d.placeholder=L?"Chat is currently offline...":i.texts.inputPlaceholder,we.classList.toggle("cb-disabled",d.disabled),D.disabled=d.disabled||pe||!d.value.trim(),De()}$e(),ce.addEventListener("click",()=>se(!1)),we.addEventListener("submit",a=>{a.preventDefault(),it(d.value)}),d.addEventListener("input",()=>{Fe(),D.disabled=pe||!d.value.trim()}),d.addEventListener("keydown",a=>{a.key==="Enter"&&!a.shiftKey&&(a.preventDefault(),we.requestSubmit())}),g.addEventListener("scroll",()=>{le.hidden=It()}),le.addEventListener("click",G),K.append(le);let St=a=>{a.key==="Escape"&&B&&se(!1)};document.addEventListener("keydown",St);function Pt(){!l&&S&&!i.features.allowRestartAfterLimit||(F+=1,de?.abort(),de=null,_e=Date.now(),pe=!1,me=!1,Ve="",Ze="",be="",Je=0,W=0,S=!1,qe=null,l||(k.removeItem(`cb-conversation-${r}`),k.removeItem(Ue),k.removeItem(ke)),je.length=0,Be.length=0,g.replaceChildren(),ue=ae("bot",L?i.texts.offlineMessage||"Chat is currently offline...":i.texts.greetingMessage),De(),Le(),d.disabled=L,re.hidden=!1,d.value="",D.disabled=!0,V.hidden=!0,Fe(),$e(),d.disabled||d.focus())}return{destroy(){F+=1,Ae!==null&&cancelAnimationFrame(Ae),de?.abort(),de=null,document.removeEventListener("keydown",St)},setOpen:Yt,resetChat(){Pt()},update(a){if(C)return;let c=i.texts.greetingMessage,f=g.scrollTop,p=Te();i=a;let $=Te();p!==$&&(L=$||!!(b||["paused","offline"].includes(i.status))),d.maxLength=i.limits.messageCharacters,H=i.limits.conversationPrompts,S=W>=H,Le(),Me(I,i),N.classList.toggle("cb-left",i.theme.position==="left"),N.classList.toggle("cb-right",i.theme.position==="right"),M.setAttribute("aria-label",`${B?"Close":"Open"} ${i.texts.botName} chat`),K.setAttribute("aria-label",`${i.texts.botName} chat`),Ct.textContent=i.texts.botName;let m=ze(i.texts.avatarUrl);Ke.replaceWith(m),Ke=m,N.querySelectorAll(".cb-message-avatar").forEach(x=>{x.replaceWith(Mt())}),T.querySelector(".cb-launch-label")?.remove(),i.texts.launcherLabel&&T.prepend(n("span","cb-launch-label",i.texts.launcherLabel)),U.firstChild.textContent=i.texts.greetingMessage.slice(0,140),d.placeholder=i.texts.inputPlaceholder,Fe(),d.setAttribute("aria-label",i.texts.inputPlaceholder),Oe.hidden=!i.branding.showBadge,ue&&Je===1&&(c!==i.texts.greetingMessage||p!==$)&&Xe(ue.bubble,L?i.texts.offlineMessage||"Chat is currently offline...":i.texts.greetingMessage),me||De(),$e(),g.scrollTop=f}}}}var gt="2026-12-17-variation-b-1";var Wt="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA8AAAAPCAYAAAA71pVKAAAACXBIWXMAAAsSAAALEgHS3X78AAABqElEQVQokZWSv0tbURTHT9697z1rhod27upg6aSDEDRCtOFVawfRFsVBhGokUh0KEodYUkro0B9SXMQtHSqijYtjXZ39C3RwkEK1mvjuvXnvKzF5IZE0Nl84cO4593PuOZdDVCUkScMWsRobu2NEgWqmBNYLNiNnx+hwttkzJ8NsZ5PZzhrZKs1slSBbvaGoM0svnCnqqDxWbK14yO0az2XWEPhpAN+5hw0GfGZAisF9yzzMM7jTPC8n9C5/xArs7vMtHJiQe+alzHAhv3El3jElFrnCjK4waUCOGMlbcKzEVGCV5Rns6MAnXeUS3Psd19zzmFY4e8ncvyP8B4ZaEhcReljzP0DJcb5Sp4jTl8tx+ph/TYdXMcLJEKnjkIbTHh4u3vkVJv7PD/Pbya1SSs0Q/kSZkFEDKmIONISRJM1bILPoXy9TGksMatQUMtLqqVCwv2bWevKTaiXwATEdcrA1h5AFdFsD/w/Psfd41QL0WSh0tR/lH7c9us0TaffC7oSZxnAQottaxxOrrQw23kC/snz6ICZ6g5N+rKnV9Ys0DfotNpyvrBvhstB8cSmRrgAAAABJRU5ErkJggg==";async function cr(){if(!document.body&&(document.readyState==="loading"&&await new Promise(t=>document.addEventListener("DOMContentLoaded",t,{once:!0})),!document.body))throw new Error("Widget mount target is unavailable.")}function lr(){let t=Symbol.for("tellvira.widget.instances"),r=window[t]||=new Map;async function e(o={}){let s,y;try{let b=o.script,E=o.botId||b?.dataset.botId;return E?(s=o.container||"embed",r.has(s)?await r.get(s):(y=Promise.resolve().then(async()=>{let O=o.apiBase||b?.dataset.apiBase||"http://tellvira.test",l=o.config||await Ot(O,E),q=ut(xe(l,ft(b)),!!o.preview);await cr();let u=Ft({container:o.container,botId:E,apiBase:O,brandBadgeIconUrl:Wt,getAuthToken:o.getAuthToken,config:q,defaultOpen:o.open??o.defaultOpen??!1,onOpenChange:o.onOpenChange,preview:o.preview,previewMessages:o.previewMessages});return{update(I){q=ut(xe(xe(q,I),ft(b)),!!o.preview),u.update(q)},open:()=>u.open(),close:()=>u.close(),resetChat:()=>u.resetChat(),setPreviewDevice:I=>u.setPreviewDevice(I),destroy(){u.destroy(),r.get(s)===y&&r.delete(s)}}}),r.set(s,y),await y)):null}catch{return y&&r.get(s)===y&&r.delete(s),null}}if(window.__chatbot||={},window.ChatbotWidget||={},(!window.__chatbot.init||window.ChatbotWidget.version!==gt)&&(window.__chatbot.init=e),window.ChatbotWidget.init=window.__chatbot.init,window.ChatbotWidget.version=gt,pt?.dataset.botId){let o=()=>{try{Promise.resolve(window.ChatbotWidget.init({script:pt})).catch(()=>{})}catch{}};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",o,{once:!0}):o()}}try{lr()}catch{}})();
