var ChatbotWidgetBundle=(()=>{var mt=(()=>{try{return document.currentScript||Array.from(document.scripts).reverse().find(e=>{try{return new URL(e.src,document.baseURI).pathname.endsWith("/widget.js")&&e.dataset.botId}catch{return!1}})}catch{return null}})();var Bt={lightPrimary:"#0f766e",darkPrimary:"#2dd4bf",mintAccent:"#5eead4",lightBackground:"#ffffff",darkBackground:"#18181b"};var Ke=Object.freeze({botName:40,launcherLabel:24,greetingMessage:200,inputPlaceholder:60,offlineMessage:200,starterQuestion:60,starterQuestions:4,avatarUrl:2048}),Dt=/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;var pr=/^\/api\/v1\/bot-logos\/[a-zA-Z0-9]{40}\.(?:jpg|jpeg|png|webp)$/,br=e=>e==="localhost"||e==="127.0.0.1"||e==="[::1]"||e.endsWith(".test");function ut(e,t=""){if(typeof e!="string"||!e)return"";try{let r=new URL(e);if(!["http:","https:"].includes(r.protocol)||r.username||r.password)return"";let a=br(r.hostname)&&pr.test(r.pathname)&&!r.search&&!r.hash;if(a&&t){let s=new URL(t);s.protocol==="http:"&&s.host===r.host&&(r.protocol="http:")}return r.protocol==="https:"||r.protocol==="http:"&&a?r.href:""}catch{return""}}var ye={theme:{primaryColor:Bt.lightPrimary,mode:"light",position:"right",borderRadius:16,fontFamily:"system",windowSize:"standard"},texts:{botName:"Assistant",avatarUrl:"",greetingMessage:"Hi! How can I help?",inputPlaceholder:"Type your question...",launcherLabel:"",starterQuestions:[],offlineMessage:"We are offline right now."},features:{allowRestartAfterLimit:!0,leadCapture:!0,dentalNotice:!1},branding:{showBadge:!0,badgeText:""},limits:{conversationPrompts:15,messageCharacters:500,testPromptsPerHour:15,conversationInactivityHours:24},contactText:"the office",dir:"",zIndex:2147483647},Ge={system:'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',sans:"Arial, Helvetica, sans-serif",serif:"Georgia, serif",mono:"ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"},ft=(e,t,r)=>typeof e=="string"?e.slice(0,r):t;function we(e,t){let r={...e};return Object.keys(t||{}).forEach(a=>{r[a]=t[a]&&typeof t[a]=="object"&&!Array.isArray(t[a])?we(e[a]||{},t[a]):t[a]}),r}function mr(e){return e==="compact"?"compact":ye.theme.windowSize}function ht(e,t=!1){let r=we(ye,e||{});r.theme.primaryColor=Dt.test(r.theme.primaryColor)?r.theme.primaryColor:ye.theme.primaryColor,r.theme.mode=["light","dark","auto"].includes(r.theme.mode)?r.theme.mode:"light",r.theme.position=r.theme.position==="left"?"left":"right",r.theme.windowSize=mr(r.theme.windowSize),r.theme.borderRadius=Math.max(0,Math.min(28,Number.isFinite(Number(r.theme.borderRadius))?Number(r.theme.borderRadius):ye.theme.borderRadius)),r.theme.fontFamily=Ge[r.theme.fontFamily]?Ge[r.theme.fontFamily]:Object.values(Ge).includes(r.theme.fontFamily)?r.theme.fontFamily:Ge.system,Object.keys(ye.texts).forEach(s=>{s!=="starterQuestions"&&(r.texts[s]=ft(r.texts[s],ye.texts[s],Ke[s]))});let a=t&&typeof window<"u"&&r.texts.avatarUrl.startsWith(`blob:${window.location.origin}/`);return r.texts.avatarUrl=a?r.texts.avatarUrl:ut(r.texts.avatarUrl),r.texts.starterQuestions=Array.isArray(r.texts.starterQuestions)?r.texts.starterQuestions.filter(s=>typeof s=="string").slice(0,Ke.starterQuestions).map(s=>s.slice(0,Ke.starterQuestion)):[],r.features.leadCapture=!!r.features.leadCapture,r.features.dentalNotice=!!r.features.dentalNotice,r.branding.showBadge=!!r.branding.showBadge,r.branding.badgeText=ft(r.branding.badgeText,"",80),r.limits.conversationPrompts=Math.max(1,Math.min(100,Number(r.limits.conversationPrompts)||15)),r.limits.messageCharacters=Math.max(1,Math.min(1e4,Number(r.limits.messageCharacters)||500)),r.limits.testPromptsPerHour=Math.max(1,Math.min(1e3,Number(r.limits.testPromptsPerHour)||15)),r.limits.conversationInactivityHours=Math.max(1,Math.min(720,Number(r.limits.conversationInactivityHours)||24)),r.contactText=ft(r.contactText,"the office",120),r.dir=r.dir==="rtl"?"rtl":"",r.zIndex=Math.max(1,Math.min(2147483647,Number(r.zIndex)||2147483647)),r}function gt(e){if(!e)return{};let t={},r={};return e.dataset.primaryColor!==void 0&&(t.primaryColor=e.dataset.primaryColor),e.dataset.position!==void 0&&(t.position=e.dataset.position),e.dataset.greeting!==void 0&&(r.greetingMessage=e.dataset.greeting),e.dataset.botName!==void 0&&(r.botName=e.dataset.botName),{theme:t,texts:r}}async function _t(e,t){let r=w=>({...w,texts:{...w.texts,avatarUrl:ut(w.texts?.avatarUrl,e)}}),a=`cb-config-${t}`;try{let w=JSON.parse(sessionStorage.getItem(a)||"null");if(w&&w.expires>Date.now())return r(w.config)}catch{}let s=new AbortController,u=setTimeout(()=>s.abort(),5e3),h;try{let w=await fetch(`${e.replace(/\/$/,"")}/api/v1/widget/config/${encodeURIComponent(t)}`,{headers:{Accept:"application/json"},signal:s.signal});if(!w.ok)throw new Error("Configuration unavailable");let N=await w.json();h=N.data||N}finally{clearTimeout(u)}try{sessionStorage.setItem(a,JSON.stringify({config:h,expires:Date.now()+6e4}))}catch{}return r(h)}var ze=new Map,Ne=new Set,L={getItem(e){if(Ne.has(e))return ze.get(e);try{let t=window.localStorage.getItem(e);return ze.set(e,t),t}catch{return ze.get(e)??null}},setItem(e,t){ze.set(e,String(t)),Ne.add(e);try{window.localStorage.setItem(e,String(t)),Ne.delete(e)}catch{}},removeItem(e){ze.set(e,null),Ne.add(e);try{window.localStorage.removeItem(e),Ne.delete(e)}catch{}}};var jt=`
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
`;function ur(e){let t=(e.match(/^event:\s*(.+)$/m)||[])[1]||"message",r=(e.match(/^data:\s*(.+)$/m)||[])[1]||"";try{return{event:t,data:JSON.parse(r)}}catch{return{event:t,data:r}}}async function Ut({apiBase:e,botId:t,conversationId:r,message:a,onToken:s,onLeadForm:u,onUsage:h,signal:w,onConversation:N,test:p=!1,history:K=[],authToken:Q=null,assistantRules:g,botName:x}){let I=await fetch(`${e.replace(/\/$/,"")}/api/v1/${p?`bot/${encodeURIComponent(t)}/test-chat`:`chat/${encodeURIComponent(t)}`}`,{method:"POST",signal:w,headers:{"Content-Type":"application/json",Accept:"text/event-stream",...p&&Q?{Authorization:`Bearer ${Q}`}:{}},...p?{credentials:"include"}:{},body:JSON.stringify(p?{message:a,history:K,assistantRules:g,botName:x}:{conversationId:r,message:a})});if(!I.ok){let Z=await I.json().catch(()=>null),de=Z?.message||(p&&I.status===409?"Test session limit reached. Reset chat to start a new session.":"Chat is temporarily unavailable."),M=new Error(de);throw M.status=I.status,M.code=Z?.code||Z?.errors?.code||null,M}if(!I.body)throw new Error("Chat is temporarily unavailable.");let Fe=I.body.getReader(),Re=new TextDecoder,C="",z=null,G=null,le=!1;for(;;){let{done:Z,value:de}=await Fe.read();if(w?.throwIfAborted(),Z)break;C+=Re.decode(de,{stream:!0});let M=C.split(/\n\n/);C=M.pop(),M.forEach(Y=>{let $=ur(Y);if($.event==="token"&&s($.data.token||""),$.event==="lead_form"&&(G=$.data),$.event==="usage"&&h?.($.data),$.event==="conversation"&&(z=$.data.conversationId),$.event==="done"&&(le=!0,!p&&z&&N?.(z),!p&&G&&u(G)),$.event==="error")throw new Error($.data.message||"Chat is temporarily unavailable.")})}if(!le)throw new Error("Chat connection ended before the reply was saved.")}function Yt(e){let t=String(e||"").trim();return/^#[0-9a-f]{3}$/i.test(t)?`#${t[1]}${t[1]}${t[2]}${t[2]}${t[3]}${t[3]}`.toLowerCase():/^#[0-9a-f]{6}$/i.test(t)?t.toLowerCase():"#0f766e"}function xt(e){let t=Yt(e);return[1,3,5].map(r=>parseInt(t.slice(r,r+2),16))}function fr(e){return`#${e.map(t=>Math.round(t).toString(16).padStart(2,"0")).join("")}`}function Wt(e,t,r){let a=xt(e),s=xt(t),u=Math.min(1,Math.max(0,r));return fr(a.map((h,w)=>h*u+s[w]*(1-u)))}function hr(e){return xt(e).map(t=>t/255).map(t=>t<=.03928?t/12.92:((t+.055)/1.055)**2.4).reduce((t,r,a)=>t+r*[.2126,.7152,.0722][a],0)}function Ht(e){return hr(e)>.179?"#18181b":"#ffffff"}function gr(e){return e==="dark"||e==="auto"&&!!window.matchMedia?.("(prefers-color-scheme: dark)").matches}var Qt={light:{bg:"#ffffff",surface:"#f8fafc",surfaceContainer:"#f1f5f9",outline:"#e2e8f0",outlineStrong:"#cbd5e1",text:"#0f172a",muted:"#475569",success:"#10b981",successTint:"#ecfdf5",onSuccessTint:"#065f46",danger:"#dc2626",dangerTint:"#fef2f2",shadow:"0 14px 36px -12px rgba(15, 23, 42, 0.16), 0 4px 12px rgba(15, 23, 42, 0.06)"},dark:{bg:"#15181c",surface:"#0e1013",surfaceContainer:"#1b1f24",outline:"#262b33",outlineStrong:"#343b46",text:"#f4f4f5",muted:"#a1a1aa",success:"#34d399",successTint:"#0b241b",onSuccessTint:"#6ee7b7",danger:"#fca5a5",dangerTint:"#2a1215",shadow:"0 14px 36px -12px rgba(0, 0, 0, 0.55)"}};function Oe(e,t){e.classList.toggle("cb-compact",t.theme.windowSize==="compact");let r=gr(t.theme.mode),a=r?Qt.dark:Qt.light,s=Yt(t.theme.primaryColor),u=Wt(s,a.surfaceContainer,r?.24:.12);for(let[h,w]of[["offsetX","x"],["offsetY","y"]]){let N=Number(t.theme[h]),p=Number.isInteger(N)?Math.min(64,Math.max(0,N)):0;e.style.setProperty(`--cb-offset-${w}`,`${p}px`)}e.style.setProperty("--cb-primary",s),e.style.setProperty("--cb-on-primary",Ht(s)),e.style.setProperty("--cb-primary-shade",Wt(s,"#000000",.86)),e.style.setProperty("--cb-primary-tint",u),e.style.setProperty("--cb-on-primary-tint",Ht(u)),e.style.setProperty("--cb-bg",a.bg),e.style.setProperty("--cb-surface",a.surface),e.style.setProperty("--cb-surface-container",a.surfaceContainer),e.style.setProperty("--cb-outline",a.outline),e.style.setProperty("--cb-outline-strong",a.outlineStrong),e.style.setProperty("--cb-text",a.text),e.style.setProperty("--cb-muted",a.muted),e.style.setProperty("--cb-success",a.success),e.style.setProperty("--cb-success-tint",a.successTint),e.style.setProperty("--cb-on-success-tint",a.onSuccessTint),e.style.setProperty("--cb-danger",a.danger),e.style.setProperty("--cb-danger-tint",a.dangerTint),e.style.setProperty("--cb-shadow",a.shadow),e.style.setProperty("--cb-radius",`${t.theme.borderRadius}px`),e.style.setProperty("--cb-font",t.theme.fontFamily),e.style.setProperty("--cb-z",String(t.zIndex||2147483647))}var Jt="support@tellvira.com";var Vt={name:"Tellvira",tagline:"AI assistant for websites that answers questions and captures leads.",domain:"tellvira.com",widgetBadgeIconPath:"/brand/tellvira-widget-15.png",supportEmail:Jt,description:"Add an AI assistant to your website to answer visitor questions, capture leads, and book appointments without code."};function Xt(e,t){let r=t.split(/(\*\*[^*]+\*\*|\*[^*]+\*|https?:\/\/[^\s]+)/g);for(let a of r){if(!a)continue;let s;if(/^\*\*[^*]+\*\*$/.test(a))s=document.createElement("strong"),s.textContent=a.slice(2,-2);else if(/^\*[^*]+\*$/.test(a))s=document.createElement("em"),s.textContent=a.slice(1,-1);else if(/^https?:\/\//.test(a))s=document.createElement("a"),s.href=a,s.target="_blank",s.rel="noopener noreferrer",s.textContent=a;else{e.append(a);continue}e.append(s)}}function Ce(e,t){let r=document.createDocumentFragment(),a;for(let s of String(t??"").split(/\r?\n/)){let u=/^\s*[-*]\s+(.+)$/.exec(s);if(u){a||(a=document.createElement("ul"),r.append(a));let h=document.createElement("li");Xt(h,u[1]),a.append(h)}else{a=null;let h=document.createElement("p");Xt(h,s),r.append(h)}}e.replaceChildren(r)}var n=(e,t,r)=>{let a=document.createElement(e);return t&&(a.className=t),r!==void 0&&(a.textContent=r),a},ce=(e,t="")=>{let r=document.createElementNS("http://www.w3.org/2000/svg","svg");return r.setAttribute("viewBox","0 0 24 24"),r.setAttribute("aria-hidden","true"),t&&r.setAttribute("class",t),e.forEach(a=>{let s=document.createElementNS("http://www.w3.org/2000/svg",a.tag||"path");Object.keys(a).forEach(u=>{u!=="tag"&&s.setAttribute(u,a[u])}),r.append(s)}),r},xr=()=>ce([{d:"M20 11.5a7.5 7.5 0 0 1-7.8 7.49 8.7 8.7 0 0 1-3.12-.58L4 20l1.5-4.2A7.25 7.25 0 0 1 4 11.5 7.5 7.5 0 0 1 11.75 4 7.5 7.5 0 0 1 20 11.5Z"},{d:"M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01"}],"cb-icon cb-icon-chat"),vr=()=>ce([{tag:"rect",x:3,y:7,width:18,height:14,rx:4},{d:"M12 7V4M10 3h4"},{d:"M8 13h.01M16 13h.01M9 17h6"}],"cb-bot-icon"),Kt=(e="cb-icon cb-icon-close")=>ce([{d:"m7 7 10 10M17 7 7 17"}],e),yr=()=>ce([{d:"M12 19V5M6.5 10.5 12 5l5.5 5.5"}]),wr=()=>ce([{d:"M3 12a9 9 0 1 0 2.6-6.4L3 8"},{d:"M3 3v5h5"}]),Cr=()=>ce([{tag:"circle",cx:12,cy:12,r:9},{d:"m8.5 12.5 2.3 2.3 4.7-5.1"}],"cb-success-icon"),kr=()=>ce([{tag:"path",d:"M4 5.5C4 4.67157 4.67157 4 5.5 4H18.5C19.3284 4 20 4.67157 20 5.5V15.5C20 16.3284 19.3284 17 18.5 17H9L4.8 20.3C4.42 20.6 4 20.33 4 19.85V5.5Z",fill:"#111317"}],"cb-brand-svg"),Ze=()=>new Intl.DateTimeFormat(void 0,{hour:"numeric",minute:"2-digit"}).format(new Date),Lr=()=>{let e=new Date,t=String(e.getMonth()+1).padStart(2,"0"),r=String(e.getDate()).padStart(2,"0");return`${e.getFullYear()}-${t}-${r}`},Ar=e=>{let t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(e||""));if(!t)return e;let r=new Date(Number(t[1]),Number(t[2])-1,Number(t[3]));return Number.isNaN(r.getTime())?e:new Intl.DateTimeFormat(void 0,{month:"short",day:"numeric",year:"numeric"}).format(r)},Mr=[{name:"name",label:"Full name",type:"text",required:!0},{name:"phone",label:"Phone",type:"tel",required:!0},{name:"preferred_time",label:"Preferred date",type:"date",required:!1}],et=e=>(Array.isArray(e)?e:[]).map(t=>{if(!t||typeof t!="object")return null;let r=t.name||t.id;if(typeof r!="string"||!r)return null;let a=t.type==="phone"?"tel":t.type,s=["email","tel","date"].includes(a)?a:"text",u=typeof t.label=="string"&&t.label?t.label:r;return{name:r,label:u,type:s,required:t.required!==!1,multiline:s==="text"&&/message|notes?|comments?|question/i.test(`${r} ${u}`)}}).filter(Boolean),Gt=e=>et(e.settings?.bookingFields).length?et(e.settings?.bookingFields):Mr,Er=e=>{let t=`${e.name} ${e.label}`.toLowerCase();return e.type==="email"||t.includes("email")?"you@example.com":e.type==="tel"||t.includes("phone")||t.includes("mobile")?"Enter your phone number":e.type==="date"?"":e.multiline?"How can we help?":e.name==="name"||t.includes("name")?"Enter your full name":`Enter your ${e.label.toLowerCase()}`},Ir=(e,t,r)=>t?.kind==="appointment"||t?.purpose==="appointment"?!0:e.some(a=>a.name==="preferred_time"||a.type==="date"),Sr=(e,t,r)=>typeof t?.submitLabel=="string"&&t.submitLabel?t.submitLabel:Ir(e,t,r)?"Request appointment":"Send message",vt=e=>e.texts.launcherLabel||"Chat with us";function Zt({container:e,botId:t,apiBase:r,brandBadgeIconUrl:a,getAuthToken:s=()=>null,config:u,failed:h,defaultOpen:w,onOpenChange:N,preview:p=!1,previewMessages:K=[],mobilePreview:Q=!1}){let g=u,x=!!h,I=n("div","cb-host");e&&I.classList.add("cb-embedded-host"),Q&&I.classList.add("cb-mobile-preview");let Fe=I.attachShadow({mode:"open"}),Re=n("style"),C=!1;Re.textContent=jt,Fe.append(Re),Oe(I,g);let z=n("div",`cb-root ${e?"cb-embedded":"cb-fixed"}${p?" cb-preview":""} cb-${g.theme.position}`),G=n("div","cb-launch-area"),le=n("span","cb-launch-label",vt(g)),Z=window.matchMedia?.("(prefers-color-scheme: dark)"),de=()=>{!C&&g.theme.mode==="auto"&&Oe(I,g)};Z?.addEventListener?.("change",de);let M=n("button","cb-launcher");M.type="button",M.setAttribute("aria-label",`Open ${g.texts.botName} chat`),M.setAttribute("aria-expanded","false"),M.append(xr(),Kt()),G.append(le,M);let Y=n("div","cb-teaser",g.texts.greetingMessage.slice(0,140)),$=n("button","cb-teaser-close","\xD7");$.type="button",$.setAttribute("aria-label","Dismiss greeting"),Y.append($),G.append(Y),z.append(G),Fe.append(z);let qe=e||document.body;if(!qe)throw new Error("Widget mount target is unavailable.");qe!==document.body&&qe.replaceChildren(),qe.append(I);let pe=!1,re=null,tt=`cb-teaser-${t}`,wt=null,Ct=()=>(re||(re=rr(g)),re),be=P=>{if(!C)try{P&&Ct(),re?.setOpen(P)}catch{}};L.getItem(tt)||(wt=setTimeout(()=>{!C&&!pe&&Y.classList.add("cb-visible")},3e3)),$.addEventListener("click",()=>{Y.classList.remove("cb-visible"),L.setItem(tt,"seen")}),M.addEventListener("click",()=>be(!pe));let tr=P=>{M.classList.toggle("cb-active",P),G.classList.toggle("cb-open-state",P),M.setAttribute("aria-expanded",String(P)),M.setAttribute("aria-label",P?`Close ${g.texts.botName} chat`:`Open ${g.texts.botName} chat`),M.title=P?"Close chat":""};return w&&be(!0),{open:()=>be(!0),close:()=>be(!1),resetChat(){C||Ct().resetChat()},setMobilePreview(P){C||I.classList.toggle("cb-mobile-preview",!!P)},update(P){C||(g=P,re?re.update(P):(Oe(I,g),z.classList.toggle("cb-left",g.theme.position==="left"),z.classList.toggle("cb-right",g.theme.position==="right"),le.textContent=vt(g),Y.firstChild.textContent=g.texts.greetingMessage.slice(0,140)))},destroy(){C||(C=!0,Z?.removeEventListener?.("change",de),clearTimeout(wt),re?.destroy(),I.remove())}};function rr(P){let i=P,J=n("section","cb-window");J.setAttribute("role","dialog"),J.setAttribute("aria-label",i.texts.botName),J.setAttribute("aria-modal","true");let kt=n("header","cb-header"),Be=(o,c="cb-avatar",b="header")=>{if(!o){let A=n("span",`${c} cb-default-avatar`);return A.append(vr()),A}let l=n("img",c);return l.src=o,l.alt="",l.width=b==="header"?36:28,l.height=l.width,l},rt=Be(i.texts.avatarUrl),Lt=n("div","cb-head-copy"),At=n("div","cb-title",i.texts.botName),Mt=n("div","cb-presence"),Et=n("span","cb-online"),It=document.createTextNode("Online");Mt.append(Et,It),Lt.append(At,Mt);let ke=n("button","cb-close");ke.type="button",ke.setAttribute("aria-label","Close chat"),ke.append(Kt("cb-icon cb-close-icon")),kt.append(rt,Lt,ke);let f=n("div","cb-messages");f.setAttribute("aria-live","polite");let me=n("button","cb-scroll-bottom","\u2193");me.type="button",me.hidden=!0,me.setAttribute("aria-label","Scroll to latest message");let q=n("div","cb-typing-row");q.hidden=!0;let St=n("div","cb-typing-bubble");St.append(n("span","cb-dot"),n("span","cb-dot"),n("span","cb-dot"));let $t=n("div","cb-message-avatar");$t.append(Be(i.texts.avatarUrl,"","reply")),q.append($t,St);let ue=n("span","cb-counter");ue.hidden=!0;let Le=n("div","cb-usage");Le.hidden=p;let O=n("div","cb-chips");O.setAttribute("role","group"),O.setAttribute("aria-label","Suggested questions");let ae=n("form","cb-compose"),m=n("textarea","cb-input");m.rows=1,m.maxLength=i.limits.messageCharacters,m.placeholder=i.texts.inputPlaceholder,m.setAttribute("aria-label",i.texts.inputPlaceholder);let B=n("button","cb-send");B.type="submit",B.disabled=!0,B.setAttribute("aria-label","Send message"),B.append(yr()),ae.append(m,ue,B);let Ae=n("div","cb-chat-footer");Ae.append(O,Le,ae),J.append(kt,f,q,Ae);let De=n("footer","cb-footer"),Tt=n("span","cb-brand-icon"),oe=n("img");oe.src=a,oe.alt="",oe.width=16,oe.height=16,oe.addEventListener("error",()=>oe.replaceWith(kr()),{once:!0}),Tt.append(oe);let _e=n("a","",Vt.name);_e.href="http://localhost:3000/",_e.target="_blank",_e.rel="noopener noreferrer";let Pt=n("span");Pt.append("Powered by ",_e),De.append(Tt,Pt),De.hidden=!i.branding.showBadge,J.append(De),z.append(J);let D=0,fe=null,je=Date.now(),at=0,Me=!1,he="",ot="",nt="",ne=!1,_=0,j=i.limits.conversationPrompts,S=!1,ar=0,Ue=`cb-state-${t}`,Ee=`cb-submitted-lead-${t}`,We=()=>L.getItem(`cb-conversation-${t}`),it=()=>{if(!p)try{L.setItem(Ue,JSON.stringify({updatedAt:je,conversationId:L.getItem(`cb-conversation-${t}`),messages:He,usage:{used:_,limit:j,reached:S}}))}catch{}},He=[],Qe=[],Ie=null,U=()=>{Ie===null&&(Ie=requestAnimationFrame(()=>{Ie=null,C||(f.scrollTop=f.scrollHeight)}))},zt=()=>f.scrollHeight-f.scrollTop-f.clientHeight<80,Ye=()=>{let o=n("div","cb-message-avatar");return o.append(Be(i.texts.avatarUrl,"","reply")),o},ge=(o,c,b=!0)=>{at+=1;let l=Ze(),d=n("div",`cb-message-row cb-${o}-row${o===ot&&l===nt?" cb-grouped":""}`),v=n("div","cb-message-wrap"),F=n("div",`cb-message cb-${o}`);return o==="bot"?(F.classList.add("cb-markdown"),Ce(F,c),d.append(Ye())):F.textContent=c,v.append(F,n("time","cb-timestamp",l)),d.append(v),f.append(d),c&&!p&&b&&(He.push({kind:o,content:c,stamp:l}),it()),ot=o,nt=l,U(),{row:d,bubble:F,stamp:l}},st=(o,c)=>{let b=n("div","cb-error-notice");if(b.setAttribute("role","alert"),b.append(n("span","cb-error-symbol","!"),n("span","cb-error-text",o)),c){let l=n("button","cb-retry");l.type="button",l.setAttribute("aria-label","Retry message"),l.title="Retry message",l.append(wr()),l.addEventListener("click",()=>{b.remove(),bt(c)}),b.append(l)}f.append(b),U()},Se=()=>{Le.textContent=S?`${_} / ${j} questions \xB7 Limit reached`:`${_} / ${j} questions`,Le.classList.toggle("cb-usage-limit",S)},ct=()=>{if(f.querySelector(".cb-limit-notice"))return;let o=n("div","cb-limit-notice");o.setAttribute("role","status");let c=n("span","",i.features.allowRestartAfterLimit?"This conversation has reached its limit. Start a new chat to continue.":"This conversation has reached its limit.");if(o.append(c),i.features.allowRestartAfterLimit){let b=n("button","cb-limit-action","New chat");b.type="button",b.addEventListener("click",()=>Ft()),o.append(b)}f.append(o),U()},lt=()=>{Et.classList.toggle("cb-offline-dot",x),It.textContent=x?"Offline":"Online"},or=o=>{C||pe===o||(pe=o,J.classList.toggle("cb-open",o),tr(o),o?(Y.classList.remove("cb-visible"),L.setItem(tt,"seen"),p||setTimeout(()=>{!C&&pe&&!x&&!S&&m.focus()},210)):p||M.focus(),N?.(o))},dt=()=>{if(O.replaceChildren(),x){O.hidden=!0;return}i.texts.starterQuestions.forEach(o=>{let c=n("button","cb-chip",o);c.type="button",c.addEventListener("click",()=>bt(o)),O.append(c)}),i.texts.starterQuestions.length?O.hidden=ne:O.hidden=!0},nr=()=>{ne||(ne=!0,O.hidden=!0)},ir=()=>{if(x){O.hidden=!0;return}O.hidden=ne||!i.texts.starterQuestions.length},xe=()=>{Ae.hidden=!1,ir()},$e=()=>{m.style.height="auto",m.style.height=`${Math.min(m.scrollHeight,96)}px`;let o=m.value.length;ue.hidden=o<Math.floor(i.limits.messageCharacters*.9),ue.textContent=`${o}/${i.limits.messageCharacters}`,ue.classList.toggle("cb-counter-limit",o>=i.limits.messageCharacters)},pt=(o="Your request has been sent to our front desk team.")=>{let c=n("div","cb-form-success");c.setAttribute("role","status"),c.append(Cr());let b=n("div","cb-success-copy");return b.append(n("p","cb-success-title","Thanks, we will confirm shortly"),n("p","cb-success-text",o)),c.append(b),c},sr=(o,c)=>{let b=[],l=o.find(v=>v.type==="date");l&&c[l.name]&&b.push(Ar(c[l.name]));let A=o.find(v=>v.name==="name"),d=A?c[A.name]:"";if(d&&b.push(d),!b.length){let v=o.find(F=>F.type==="email"||F.type==="tel");v&&c[v.name]&&b.push(c[v.name])}return b.join(" \u2014 ")||"Details submitted"},Nt=(o={},c={})=>{let b=!!c.offline,l=We(),A=()=>!p&&l&&L.getItem(Ee)===l;if(A()){Ae.hidden=!0,f.append(pt("Your request has already been submitted.")),U();return}if(f.querySelector("form.cb-form"))return;Ae.hidden=!0;let d=et(o.fields).length?et(o.fields):Gt(i),v=n("form","cb-form");v.noValidate=!0,b&&v.append(n("p","cb-form-intro","Leave your details and we will get back to you."));let F=`cb-lead-${t}-${++ar}`,ie=n("p","cb-form-error");ie.hidden=!0,ie.setAttribute("role","alert");let se=new Map;d.forEach((y,R)=>{let T=y.name,k=`${F}-${R}`,V=`${k}-error`,H=n("div","cb-field"),X=n("label");X.htmlFor=k,X.append(document.createTextNode(y.label)),y.required&&X.append(n("span","cb-required"," *"));let E=n(y.multiline?"textarea":"input");E.id=k,E.name=T,E.required=y.required,y.multiline?E.rows=3:E.type=y.type,y.type==="date"&&(E.min=Lr()),E.autocomplete=y.name==="phone"?"tel":y.name==="email"?"email":"name",E.maxLength=y.name==="phone"?40:255;let Xe=Er(y);Xe&&(E.placeholder=Xe);let te=n("span","cb-field-error");te.id=V,te.hidden=!0,E.setAttribute("aria-describedby",V),E.addEventListener("input",()=>{E.removeAttribute("aria-invalid"),te.hidden=!0,ie.hidden=!0}),H.append(X,E,te),v.append(H),se.set(T,{control:E,error:te,label:y.label,field:y})});let Ve=(y,R)=>{let T=se.get(y);return T?(T.control.setAttribute("aria-invalid","true"),T.error.textContent=R,T.error.hidden=!1,!0):!1},dr=()=>{let y=!0;se.forEach(({control:k,error:V,label:H})=>{k.removeAttribute("aria-invalid"),V.hidden=!0;let X=k.value.trim();k.required&&!X?(Ve(k.name,`${H} is required.`),y=!1):X&&!k.validity.valid&&(Ve(k.name,k.validity.typeMismatch?`Enter a valid ${k.name==="email"?"email address":H.toLowerCase()}.`:`${H} is invalid.`),y=!1)});let R=se.get("email")?.control.value.trim(),T=se.get("phone")?.control.value.trim();return se.has("email")&&se.has("phone")&&!R&&!T&&(Ve("email","Enter an email address or phone number."),y=!1),y},Rt=Sr(d,o,i),ee=n("button","cb-form-submit",Rt);ee.type="submit",v.append(ie,ee);let qt=y=>{!p&&l&&We()===l&&L.setItem(Ee,l);let R=sr(d,y);v.remove();let T=Ze(),k=n("div","cb-message-row cb-user-row"),V=n("div","cb-message-wrap");V.append(n("div","cb-message cb-user",R),n("time","cb-timestamp",T)),k.append(V),xe(),f.append(k,pt()),U()};v.addEventListener("submit",async y=>{if(y.preventDefault(),ie.hidden=!0,!p&&l!==We()){v.remove();return}if(A()){xe(),v.replaceWith(pt("Your request has already been submitted."));return}if(ee.disabled||!dr())return;let R=Object.fromEntries(new FormData(v));if(p){qt(R);return}ee.disabled=!0,ee.textContent="Submitting\u2026",v.setAttribute("aria-busy","true");try{if(!l)throw new Error("We could not send your request. Please try again.");let T=await fetch(`${r.replace(/\/$/,"")}/api/v1/leads/${encodeURIComponent(t)}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({conversationId:l,fields:R})});if(!T.ok){let k=await T.json().catch(()=>null),V=k?.errors&&typeof k.errors=="object"?Object.entries(k.errors):[],H=!1;if(V.forEach(([X,E])=>{let Xe=X.replace(/^fields\./,""),te=Array.isArray(E)?E[0]:E;typeof te=="string"&&(H=Ve(Xe,te)||H)}),H)return;throw new Error(k?.message||"We could not send your request. Please try again.")}qt(R);return}catch(T){ie.textContent=T.message||"We could not send your request. Please try again.",ie.hidden=!1}finally{v.removeAttribute("aria-busy"),ee.isConnected&&(ee.textContent=Rt,ee.disabled=!1)}}),f.append(v),U()},Te=!1,Pe=!1,cr=()=>{if(Pe)return;Pe=!0;let o=i.texts.offlineMessage||"We are offline right now.",c=n("div","cb-message-row cb-bot-row"),b=n("div","cb-message-wrap"),l=n("div","cb-message cb-bot cb-markdown");Ce(l,o),b.append(l,n("time","cb-timestamp",Ze())),c.append(Ye(),b),f.append(c)},Je=()=>{x&&(lt(),q.hidden=!0,O.hidden=!0,Le.hidden=!0,ae.classList.add("cb-disabled"),B.disabled=!0,cr(),i.features.leadCapture?(ae.hidden=!0,Te||(Te=!0,Nt({fields:Gt(i)},{offline:!0}))):(ae.hidden=!1,m.placeholder="Chat is currently offline...",m.disabled=!0,m.setAttribute("aria-disabled","true"),ue.hidden=!0),U())},lr=()=>{x||(x=!0,lt(),f.replaceChildren(),Te=!1,Pe=!1,Je())},bt=async o=>{if(x||!o.trim()||Me||S)return;if(o.length>i.limits.messageCharacters){st(`Please keep your message within ${i.limits.messageCharacters} characters.`);return}if(p&&Qe.length+2>j*2){st("Test session limit reached. Reset chat to start a new session.");return}let c=D,b=new AbortController;fe=b,he=o.trim(),nr(),ge("user",he),m.value="",$e(),Me=!0,m.disabled=!0,B.disabled=!0,q.hidden=!1,U();let l=null,A="";try{if(await Ut({apiBase:r,botId:t,signal:b.signal,onConversation:d=>{!p&&!C&&c===D&&(d!==We()&&(L.removeItem(Ee),f.querySelector("form.cb-form")?.remove(),xe()),L.setItem(`cb-conversation-${t}`,d))},conversationId:p?null:L.getItem(`cb-conversation-${t}`),message:he,test:p,history:p?Qe:void 0,authToken:p?s():null,assistantRules:p?i.settings?.assistantRules:void 0,botName:p?i.texts.botName:void 0,onToken:d=>{C||c!==D||d&&(A+=d,A.trim()&&(q.hidden=!0,l??=ge("bot",""),Ce(l.bubble,A),zt()&&U()))},onLeadForm:d=>{!C&&c===D&&Nt(d)},onUsage:d=>{p||C||c!==D||(_=Number(d.used)||_,j=Number(d.limit)||j,S=!!d.reached,Se())}}),C||c!==D)return;A?p?Qe.push({role:"user",text:he},{role:"assistant",text:A.slice(0,1e5)}):(je=Date.now(),He.push({kind:"bot",content:A,stamp:l?.stamp||Ze()}),it()):l?.row.remove(),!p&&S&&ct()}catch(d){if(C||c!==D)return;if(q.hidden=!0,l?.row.remove(),d.code==="bot_inactive"||d.status===403&&/unavailable/i.test(d.message||"")){lr();return}!p&&d.status===409&&/message limit/i.test(d.message||"")?(_=j,S=!0,Se(),it(),ct()):st(d.message||"Unable to send message.",he)}finally{if(C||c!==D)return;fe=null,Me=!1,x||(m.disabled=S,S||m.focus(),B.disabled=S||!m.value.trim()||m.value.length>i.limits.messageCharacters,$e()),q.hidden=!0}},ve,W=null;if(!p&&!x)try{let o=JSON.parse(L.getItem(Ue)||"null");o&&Date.now()-o.updatedAt<i.limits.conversationInactivityHours*36e5&&Array.isArray(o.messages)&&(W=o)}catch{}x?(lt(),Je()):W?(W.conversationId&&L.setItem(`cb-conversation-${t}`,W.conversationId),je=W.updatedAt,W.messages.forEach(o=>{let c=ge(o.kind,o.content,!1);!ve&&o.kind==="bot"&&(ve=c)}),ne=W.messages.some(o=>o.kind==="user"),_=Number(W.usage?.used)||W.messages.filter(o=>o.kind==="user").length,S=!!W.usage?.reached||_>=j,m.disabled=S):(p||(L.removeItem(`cb-conversation-${t}`),L.removeItem(Ue),L.removeItem(Ee)),ve=ge("bot",h&&i.texts.offlineMessage?i.texts.offlineMessage:i.texts.greetingMessage)),K.forEach(({role:o,text:c})=>{typeof c=="string"&&c.trim()&&ge(o==="user"?"user":"bot",c)}),Se(),!p&&S&&ct(),dt(),ke.addEventListener("click",()=>be(!1)),ae.addEventListener("submit",o=>{o.preventDefault(),x||bt(m.value)}),m.addEventListener("input",()=>{$e(),B.disabled=Me||x||!m.value.trim()}),m.addEventListener("keydown",o=>{o.key==="Enter"&&!o.shiftKey&&(o.preventDefault(),ae.requestSubmit())}),f.addEventListener("scroll",()=>{me.hidden=zt()}),me.addEventListener("click",U),J.append(me);let Ot=o=>{o.key==="Escape"&&pe&&be(!1)};document.addEventListener("keydown",Ot);function Ft(){!p&&S&&!i.features.allowRestartAfterLimit||(D+=1,fe?.abort(),fe=null,je=Date.now(),Me=!1,ne=!1,ot="",nt="",he="",at=0,_=0,S=!1,Te=!1,Pe=!1,p||(L.removeItem(`cb-conversation-${t}`),L.removeItem(Ue),L.removeItem(Ee)),He.length=0,Qe.length=0,f.replaceChildren(),xe(),x?Je():(ve=ge("bot",h&&i.texts.offlineMessage?i.texts.offlineMessage:i.texts.greetingMessage),dt(),Se(),m.disabled=!1,m.value="",B.disabled=!0,q.hidden=!0,$e(),m.focus()))}return{destroy(){D+=1,Ie!==null&&cancelAnimationFrame(Ie),fe?.abort(),fe=null,document.removeEventListener("keydown",Ot)},setOpen:or,resetChat(){Ft()},update(o){if(C)return;let c=i.texts.greetingMessage,b=i.texts.offlineMessage,l=f.scrollTop;i=o,m.maxLength=i.limits.messageCharacters,j=i.limits.conversationPrompts,S=_>=j,Se(),Oe(I,i),z.classList.toggle("cb-left",i.theme.position==="left"),z.classList.toggle("cb-right",i.theme.position==="right"),le.textContent=vt(i),J.setAttribute("aria-label",i.texts.botName),At.textContent=i.texts.botName;let A=Be(i.texts.avatarUrl);if(rt.replaceWith(A),rt=A,z.querySelectorAll(".cb-message-avatar").forEach(d=>{d.parentElement!==q&&d.replaceWith(Ye())}),z.querySelectorAll(".cb-typing-row .cb-message-avatar").forEach(d=>{d.replaceWith(Ye())}),Y.firstChild.textContent=i.texts.greetingMessage.slice(0,140),m.placeholder=x&&!i.features.leadCapture?"Chat is currently offline...":i.texts.inputPlaceholder,$e(),m.setAttribute("aria-label",i.texts.inputPlaceholder),De.hidden=!i.branding.showBadge,!x&&ve&&at===1&&c!==i.texts.greetingMessage&&Ce(ve.bubble,h&&i.texts.offlineMessage?i.texts.offlineMessage:i.texts.greetingMessage),x&&b!==i.texts.offlineMessage){let d=f.querySelector(".cb-bot-row .cb-message");d&&Ce(d,i.texts.offlineMessage)}if(x){let d=!!f.querySelector("form.cb-form"),v=i.features.leadCapture&&!d,F=!i.features.leadCapture&&d;(v||F)&&(f.replaceChildren(),Te=!1,Pe=!1,xe()),Je()}else!i.features.leadCapture&&f.querySelector("form.cb-form")&&(f.querySelector("form.cb-form")?.remove(),xe());ne||dt(),f.scrollTop=l}}}}var yt="2026-12-16-window-size-1";var er="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA8AAAAPCAYAAAA71pVKAAAACXBIWXMAAAsSAAALEgHS3X78AAABqElEQVQokZWSv0tbURTHT9697z1rhod27upg6aSDEDRCtOFVawfRFsVBhGokUh0KEodYUkro0B9SXMQtHSqijYtjXZ39C3RwkEK1mvjuvXnvKzF5IZE0Nl84cO4593PuOZdDVCUkScMWsRobu2NEgWqmBNYLNiNnx+hwttkzJ8NsZ5PZzhrZKs1slSBbvaGoM0svnCnqqDxWbK14yO0az2XWEPhpAN+5hw0GfGZAisF9yzzMM7jTPC8n9C5/xArs7vMtHJiQe+alzHAhv3El3jElFrnCjK4waUCOGMlbcKzEVGCV5Rns6MAnXeUS3Psd19zzmFY4e8ncvyP8B4ZaEhcReljzP0DJcb5Sp4jTl8tx+ph/TYdXMcLJEKnjkIbTHh4u3vkVJv7PD/Pbya1SSs0Q/kSZkFEDKmIONISRJM1bILPoXy9TGksMatQUMtLqqVCwv2bWevKTaiXwATEdcrA1h5AFdFsD/w/Psfd41QL0WSh0tR/lH7c9us0TaffC7oSZxnAQottaxxOrrQw23kC/snz6ICZ6g5N+rKnV9Ys0DfotNpyvrBvhstB8cSmRrgAAAABJRU5ErkJggg==";async function Tr(){if(!document.body&&(document.readyState==="loading"&&await new Promise(e=>document.addEventListener("DOMContentLoaded",e,{once:!0})),!document.body))throw new Error("Widget mount target is unavailable.")}function Pr(){let e=Symbol.for("tellvira.widget.instances"),t=window[e]||=new Map;async function r(a={}){let s,u;try{let h=a.script,w=a.botId||h?.dataset.botId;return w?(s=a.container||"embed",t.has(s)?await t.get(s):(u=Promise.resolve().then(async()=>{let N=a.apiBase||h?.dataset.apiBase||"http://localhost:8000",p=!1,K;if(a.config)K=a.config;else try{K=await _t(N,w)}catch{p=!0,K={}}let Q=ht(we(K,gt(h)),!!a.preview);await Tr();let g=Zt({container:a.container,botId:w,apiBase:N,brandBadgeIconUrl:er,getAuthToken:a.getAuthToken,config:Q,failed:p,defaultOpen:a.open??a.defaultOpen??!1,onOpenChange:a.onOpenChange,preview:a.preview,previewMessages:a.previewMessages,mobilePreview:a.mobilePreview});return{update(x){Q=ht(we(we(Q,x),gt(h)),!!a.preview),g.update(Q)},setMobilePreview(x){g.setMobilePreview(x)},open:()=>g.open(),close:()=>g.close(),resetChat:()=>g.resetChat(),destroy(){g.destroy(),t.get(s)===u&&t.delete(s)}}}),t.set(s,u),await u)):null}catch{return u&&t.get(s)===u&&t.delete(s),null}}if(window.__chatbot||={},window.ChatbotWidget||={},(!window.__chatbot.init||window.ChatbotWidget.version!==yt)&&(window.__chatbot.init=r),window.ChatbotWidget.init=window.__chatbot.init,window.ChatbotWidget.version=yt,mt?.dataset.botId){let a=()=>{try{Promise.resolve(window.ChatbotWidget.init({script:mt})).catch(()=>{})}catch{}};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",a,{once:!0}):a()}}try{Pr()}catch{}})();
