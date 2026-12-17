var ChatbotWidgetBundle=(()=>{var it=(()=>{try{return document.currentScript||Array.from(document.scripts).reverse().find(t=>{try{return new URL(t.src,document.baseURI).pathname.endsWith("/widget.js")&&t.dataset.botId}catch{return!1}})}catch{return null}})();var It={lightPrimary:"#0f766e",darkPrimary:"#2dd4bf",mintAccent:"#5eead4",lightBackground:"#ffffff",darkBackground:"#18181b"};var Fe=Object.freeze({botName:40,launcherLabel:24,greetingMessage:200,inputPlaceholder:60,offlineMessage:200,starterQuestion:60,starterQuestions:4,avatarUrl:2048}),Mt=/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;var Yt=/^\/api\/v1\/bot-logos\/[a-zA-Z0-9]{40}\.(?:jpg|jpeg|png|webp)$/,Jt=t=>t==="localhost"||t==="127.0.0.1"||t==="[::1]"||t.endsWith(".test");function nt(t,r=""){if(typeof t!="string"||!t)return"";try{let e=new URL(t);if(!["http:","https:"].includes(e.protocol)||e.username||e.password)return"";let a=Jt(e.hostname)&&Yt.test(e.pathname)&&!e.search&&!e.hash;if(a&&r){let s=new URL(r);s.protocol==="http:"&&s.host===e.host&&(e.protocol="http:")}return e.protocol==="https:"||e.protocol==="http:"&&a?e.href:""}catch{return""}}var ue={theme:{primaryColor:It.lightPrimary,mode:"light",position:"right",borderRadius:16,fontFamily:"system",windowSize:"standard"},texts:{botName:"Assistant",avatarUrl:"",greetingMessage:"Hi! How can I help?",inputPlaceholder:"Type your question...",launcherLabel:"",starterQuestions:[],offlineMessage:""},features:{allowRestartAfterLimit:!0,leadCapture:!0,dentalNotice:!1},branding:{showBadge:!0,badgeText:""},limits:{conversationPrompts:15,messageCharacters:500,testPromptsPerHour:15,conversationInactivityHours:24},contactText:"the office",dir:"",zIndex:2147483647},We={system:'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',sans:"Arial, Helvetica, sans-serif",serif:"Georgia, serif",mono:"ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"},st=(t,r,e)=>typeof t=="string"?t.slice(0,e):r;function fe(t,r){let e={...t};return Object.keys(r||{}).forEach(a=>{e[a]=r[a]&&typeof r[a]=="object"&&!Array.isArray(r[a])?fe(t[a]||{},r[a]):r[a]}),e}function Xt(t){return t==="compact"?"compact":ue.theme.windowSize}function ct(t,r=!1){let e=fe(ue,t||{});e.theme.primaryColor=Mt.test(e.theme.primaryColor)?e.theme.primaryColor:ue.theme.primaryColor,e.theme.mode=["light","dark","auto"].includes(e.theme.mode)?e.theme.mode:"light",e.theme.position=e.theme.position==="left"?"left":"right",e.theme.windowSize=Xt(e.theme.windowSize),e.theme.borderRadius=Math.max(0,Math.min(28,Number.isFinite(Number(e.theme.borderRadius))?Number(e.theme.borderRadius):ue.theme.borderRadius)),e.theme.fontFamily=We[e.theme.fontFamily]?We[e.theme.fontFamily]:Object.values(We).includes(e.theme.fontFamily)?e.theme.fontFamily:We.system,Object.keys(ue.texts).forEach(s=>{s!=="starterQuestions"&&(e.texts[s]=st(e.texts[s],ue.texts[s],Fe[s]))});let a=r&&typeof window<"u"&&e.texts.avatarUrl.startsWith(`blob:${window.location.origin}/`);return e.texts.avatarUrl=a?e.texts.avatarUrl:nt(e.texts.avatarUrl),e.texts.starterQuestions=Array.isArray(e.texts.starterQuestions)?e.texts.starterQuestions.filter(s=>typeof s=="string").slice(0,Fe.starterQuestions).map(s=>s.slice(0,Fe.starterQuestion)):[],e.features.leadCapture=!!e.features.leadCapture,e.features.dentalNotice=!!e.features.dentalNotice,e.branding.showBadge=!!e.branding.showBadge,e.branding.badgeText=st(e.branding.badgeText,"",80),e.limits.conversationPrompts=Math.max(1,Math.min(100,Number(e.limits.conversationPrompts)||15)),e.limits.messageCharacters=Math.max(1,Math.min(1e4,Number(e.limits.messageCharacters)||500)),e.limits.testPromptsPerHour=Math.max(1,Math.min(1e3,Number(e.limits.testPromptsPerHour)||15)),e.limits.conversationInactivityHours=Math.max(1,Math.min(720,Number(e.limits.conversationInactivityHours)||24)),e.contactText=st(e.contactText,"the office",120),e.dir=e.dir==="rtl"?"rtl":"",e.zIndex=Math.max(1,Math.min(2147483647,Number(e.zIndex)||2147483647)),e}function lt(t){if(!t)return{};let r={},e={};return t.dataset.primaryColor!==void 0&&(r.primaryColor=t.dataset.primaryColor),t.dataset.position!==void 0&&(r.position=t.dataset.position),t.dataset.greeting!==void 0&&(e.greetingMessage=t.dataset.greeting),t.dataset.botName!==void 0&&(e.botName=t.dataset.botName),{theme:r,texts:e}}async function St(t,r){let e=g=>({...g,texts:{...g.texts,avatarUrl:nt(g.texts?.avatarUrl,t)}}),a=`cb-config-${r}`;try{let g=JSON.parse(sessionStorage.getItem(a)||"null");if(g&&g.expires>Date.now())return e(g.config)}catch{}let s=new AbortController,v=setTimeout(()=>s.abort(),5e3),u;try{let g=await fetch(`${t.replace(/\/$/,"")}/api/v1/widget/config/${encodeURIComponent(r)}`,{headers:{Accept:"application/json"},signal:s.signal});if(!g.ok)throw new Error("Configuration unavailable");let M=await g.json();u=M.data||M}finally{clearTimeout(v)}try{sessionStorage.setItem(a,JSON.stringify({config:u,expires:Date.now()+6e4}))}catch{}return e(u)}var $e=new Map,Ee=new Set,A={getItem(t){if(Ee.has(t))return $e.get(t);try{let r=window.localStorage.getItem(t);return $e.set(t,r),r}catch{return $e.get(t)??null}},setItem(t,r){$e.set(t,String(r)),Ee.add(t);try{window.localStorage.setItem(t,String(r)),Ee.delete(t)}catch{}},removeItem(t){$e.set(t,null),Ee.add(t);try{window.localStorage.removeItem(t),Ee.delete(t)}catch{}}};var Pt=`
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
  .cb-fixed .cb-window { position: fixed; left: 8px; right: 8px; top: max(8px, env(safe-area-inset-top)); bottom: auto; width: auto; height: calc(100dvh - 16px - env(safe-area-inset-top)); max-height: 640px; border-radius: 16px; }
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
`;function Kt(t){let r=(t.match(/^event:\s*(.+)$/m)||[])[1]||"message",e=(t.match(/^data:\s*(.+)$/m)||[])[1]||"";try{return{event:r,data:JSON.parse(e)}}catch{return{event:r,data:e}}}async function Tt({apiBase:t,botId:r,conversationId:e,message:a,onToken:s,onLeadForm:v,onUsage:u,signal:g,onConversation:M,test:l=!1,history:j=[],authToken:m=null,assistantRules:$,botName:Me}){let Q=await fetch(`${t.replace(/\/$/,"")}/api/v1/${l?`bot/${encodeURIComponent(r)}/test-chat`:`chat/${encodeURIComponent(r)}`}`,{method:"POST",signal:g,headers:{"Content-Type":"application/json",Accept:"text/event-stream",...l&&m?{Authorization:`Bearer ${m}`}:{}},...l?{credentials:"include"}:{},body:JSON.stringify(l?{message:a,history:j,assistantRules:$,botName:Me}:{conversationId:e,message:a})});if(!Q.ok){let G=(await Q.json().catch(()=>null))?.message||(l&&Q.status===409?"Test session limit reached. Reset chat to start a new session.":"Chat is temporarily unavailable."),_=new Error(G);throw _.status=Q.status,_}if(!Q.body)throw new Error("Chat is temporarily unavailable.");let C=Q.body.getReader(),Se=new TextDecoder,oe="",T=null,P=null,E=!1;for(;;){let{done:q,value:G}=await C.read();if(g?.throwIfAborted(),q)break;oe+=Se.decode(G,{stream:!0});let _=oe.split(/\n\n/);oe=_.pop(),_.forEach(Y=>{let L=Kt(Y);if(L.event==="token"&&s(L.data.token||""),L.event==="lead_form"&&(P=L.data),L.event==="usage"&&u?.(L.data),L.event==="conversation"&&(T=L.data.conversationId),L.event==="done"&&(E=!0,!l&&T&&M?.(T),!l&&P&&v(P)),L.event==="error")throw new Error(L.data.message||"Chat is temporarily unavailable.")})}if(!E)throw new Error("Chat connection ended before the reply was saved.")}function He(t){let r=t.length===4?`#${t[1]}${t[1]}${t[2]}${t[2]}${t[3]}${t[3]}`:t,e=[1,3,5].map(a=>parseInt(r.slice(a,a+2),16)/255).map(a=>a<=.03928?a/12.92:((a+.055)/1.055)**2.4);return e[0]*.2126+e[1]*.7152+e[2]*.0722}function zt(t){let r=He(t);return(r+.05)/(He("#18181b")+.05)>=4.5?"#18181b":1.05/(r+.05)>=4.5?"#ffffff":"#000000"}function Ie(t,r){t.classList.toggle("cb-compact",r.theme.windowSize==="compact");let e=r.theme.mode==="dark"||r.theme.mode==="auto"&&window.matchMedia?.("(prefers-color-scheme: dark)").matches;for(let[g,M]of[["offsetX","x"],["offsetY","y"]]){let l=Number(r.theme[g]),j=Number.isInteger(l)?Math.min(64,Math.max(0,l)):0;t.style.setProperty(`--cb-offset-${M}`,`${j}px`)}t.style.setProperty("--cb-primary",r.theme.primaryColor);let a=zt(r.theme.primaryColor),s=r.theme.primaryColor,v=s.length===4?`#${s[1]}${s[1]}${s[2]}${s[2]}${s[3]}${s[3]}`:s,u=14;if(a!=="#ffffff")for(;u>0;u-=1){let g="#"+[1,3,5].map(M=>Math.floor(parseInt(v.slice(M,M+2),16)*(1-u/100)).toString(16).padStart(2,"0")).join("");if((He(g)+.05)/(He(a)+.05)>=4.5)break}t.style.setProperty("--cb-primary-shade",`color-mix(in srgb, var(--cb-primary) ${100-u}%, black)`),t.style.setProperty("--cb-primary-tint","color-mix(in srgb, var(--cb-primary) 10%, var(--cb-bg))"),t.style.setProperty("--cb-outline",e?"#343b46":"#cbd5e1"),t.style.setProperty("--cb-success-tint",e?"#0b241b":"#ecfdf5"),t.style.colorScheme=e?"dark":"light",t.style.setProperty("--cb-on-primary",zt(r.theme.primaryColor)),t.style.setProperty("--cb-bg",e?"#15181c":"#ffffff"),t.style.setProperty("--cb-surface",e?"#0e1013":"#f8fafc"),t.style.setProperty("--cb-text",e?"#f4f4f5":"#0f172a"),t.style.setProperty("--cb-muted",e?"#a1a1aa":"#475569"),t.style.setProperty("--cb-success",e?"#6ee7b7":"#047857"),t.style.setProperty("--cb-danger",e?"#fca5a5":"#dc2626"),t.style.setProperty("--cb-radius",`${r.theme.borderRadius}px`),t.style.setProperty("--cb-font",r.theme.fontFamily),t.style.setProperty("--cb-z",String(r.zIndex||2147483647))}var Nt="support@tellvira.com";var Ot={name:"Tellvira",tagline:"AI assistant for websites that answers questions and captures leads.",domain:"tellvira.com",widgetBadgeIconPath:"/brand/tellvira-widget-15.png",supportEmail:Nt,description:"Add an AI assistant to your website to answer visitor questions, capture leads, and book appointments without code."};function Rt(t,r){let e=r.split(/(\*\*[^*]+\*\*|\*[^*]+\*|https?:\/\/[^\s]+)/g);for(let a of e){if(!a)continue;let s;if(/^\*\*[^*]+\*\*$/.test(a))s=document.createElement("strong"),s.textContent=a.slice(2,-2);else if(/^\*[^*]+\*$/.test(a))s=document.createElement("em"),s.textContent=a.slice(1,-1);else if(/^https?:\/\//.test(a))s=document.createElement("a"),s.href=a,s.target="_blank",s.rel="noopener noreferrer",s.textContent=a;else{t.append(a);continue}t.append(s)}}function Qe(t,r){let e=document.createDocumentFragment(),a;for(let s of String(r??"").split(/\r?\n/)){let v=/^\s*[-*]\s+(.+)$/.exec(s);if(v){a||(a=document.createElement("ul"),e.append(a));let u=document.createElement("li");Rt(u,v[1]),a.append(u)}else{a=null;let u=document.createElement("p");Rt(u,s),e.append(u)}}t.replaceChildren(e)}var i=(t,r,e)=>{let a=document.createElement(t);return r&&(a.className=r),e!==void 0&&(a.textContent=e),a},he=(t,r="")=>{let e=document.createElementNS("http://www.w3.org/2000/svg","svg");return e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("aria-hidden","true"),r&&e.setAttribute("class",r),t.forEach(a=>{let s=document.createElementNS("http://www.w3.org/2000/svg",a.tag||"path");Object.keys(a).forEach(v=>{v!=="tag"&&s.setAttribute(v,a[v])}),e.append(s)}),e},Gt=()=>he([{d:"M20 11.5a7.5 7.5 0 0 1-7.8 7.49 8.7 8.7 0 0 1-3.12-.58L4 20l1.5-4.2A7.25 7.25 0 0 1 4 11.5 7.5 7.5 0 0 1 11.75 4 7.5 7.5 0 0 1 20 11.5Z"},{d:"M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01"}],"cb-icon cb-icon-chat"),Vt=()=>he([{tag:"rect",x:3,y:7,width:18,height:14,rx:4},{d:"M12 7V4M10 3h4"},{d:"M8 13h.01M16 13h.01M9 17h6"}],"cb-bot-icon"),Ut=(t="cb-icon cb-icon-close")=>he([{d:"m7 7 10 10M17 7 7 17"}],t),Zt=()=>he([{d:"M12 19V5M6.5 10.5 12 5l5.5 5.5"}]),er=()=>he([{d:"M3 12a9 9 0 1 0 2.6-6.4L3 8"},{d:"M3 3v5h5"}]),dt=()=>new Intl.DateTimeFormat(void 0,{hour:"numeric",minute:"2-digit"}).format(new Date);function jt({container:t,botId:r,apiBase:e,brandBadgeIconUrl:a,getAuthToken:s=()=>null,config:v,failed:u,defaultOpen:g,onOpenChange:M,preview:l=!1,previewMessages:j=[]}){let m=v,$=i("div","cb-host");t&&$.classList.add("cb-embedded-host");let Me=$.attachShadow({mode:"open"}),Q=i("style"),C=!1;Q.textContent=Pt,Me.append(Q),Ie($,m);let Se=window.matchMedia?.("(prefers-color-scheme: dark)"),oe=()=>{m.theme.mode==="auto"&&Ie($,m)};Se?.addEventListener("change",oe);let T=i("div",`cb-root ${t?"cb-embedded":"cb-fixed"}${l?" cb-preview":""} cb-${m.theme.position}`),P=i("div","cb-launch-area"),E=i("button","cb-launcher");E.type="button",E.setAttribute("aria-label",`Open ${m.texts.botName} chat`),E.setAttribute("aria-expanded","false"),E.append(Gt(),Ut()),m.texts.launcherLabel&&P.append(i("span","cb-launch-label",m.texts.launcherLabel)),P.append(E);let q=i("div","cb-teaser",m.texts.greetingMessage.slice(0,140)),G=i("button","cb-teaser-close","\xD7");G.type="button",G.setAttribute("aria-label","Dismiss greeting"),q.append(G),P.append(q),T.append(P),Me.append(T);let _=t||document.body;if(!_)throw new Error("Widget mount target is unavailable.");_!==document.body&&_.replaceChildren(),_.append($);let Y=!1,L=null,bt=`cb-teaser-${r}`,mt=null,ut=()=>(L||(L=_t(m)),L),ie=J=>{if(!C)try{J&&ut(),L?.setOpen(J)}catch{}};return A.getItem(bt)||(mt=setTimeout(()=>{!C&&!Y&&q.classList.add("cb-visible")},3e3)),G.addEventListener("click",()=>{q.classList.remove("cb-visible"),A.setItem(bt,"seen")}),E.addEventListener("click",()=>ie(!Y)),g&&ie(!0),{setPreviewDevice(J){l&&$.classList.toggle("cb-mobile-preview",J==="mobile")},open:()=>ie(!0),close:()=>ie(!1),resetChat(){C||ut().resetChat()},update(J){C||(m=J,L?L.update(J):(Ie($,m),T.classList.toggle("cb-left",m.theme.position==="left"),T.classList.toggle("cb-right",m.theme.position==="right"),E.setAttribute("aria-label",`Open ${m.texts.botName} chat`),P.querySelector(".cb-launch-label")?.remove(),m.texts.launcherLabel&&P.prepend(i("span","cb-launch-label",m.texts.launcherLabel)),q.firstChild.textContent=m.texts.greetingMessage.slice(0,140)))},destroy(){C||(C=!0,clearTimeout(mt),Se?.removeEventListener("change",oe),L?.destroy(),$.remove())}};function _t(J){let n=J,X=i("section","cb-window");X.setAttribute("role","dialog"),X.setAttribute("aria-label",`${n.texts.botName} chat`),X.setAttribute("aria-modal","false");let z=!!(u||n.status==="paused"||n.status==="offline"),ft=i("header","cb-header"),Pe=(o,c="cb-avatar",y="header")=>{if(!o){let b=i("span",`${c} cb-default-avatar`);return b.append(Vt()),b}let p=i("img",c);return p.src=o,p.alt="",p.width=y==="header"?36:28,p.height=p.width,p},Ye=Pe(n.texts.avatarUrl),Je=i("div","cb-head-copy"),ht=i("div","cb-title",n.texts.botName);Je.append(ht);let gt=i("div","cb-presence"),xt=()=>gt.replaceChildren(i("span",`cb-online${z?" cb-offline-dot":""}`),document.createTextNode(z?"Offline":"Online"));xt(),Je.append(gt);let ne=i("button","cb-close");ne.type="button",ne.setAttribute("aria-label","Close chat"),ne.append(Ut("cb-icon cb-close-icon")),ft.append(Ye,Je,ne);let k=i("div","cb-messages");k.setAttribute("aria-live","polite");let se=i("button","cb-scroll-bottom","\u2193");se.type="button",se.hidden=!0,se.setAttribute("aria-label","Scroll to latest message");let ee=i("div","cb-chips");ee.setAttribute("role","group"),ee.setAttribute("aria-label","Suggested questions");let V=i("div","cb-typing-row");V.hidden=!0;let vt=i("div","cb-typing-bubble");vt.append(i("span","cb-dot"),i("span","cb-dot"),i("span","cb-dot"));let yt=i("div","cb-message-avatar");yt.append(Pe(n.texts.avatarUrl,"","reply")),V.append(yt,vt);let ge=i("span","cb-counter");ge.hidden=!0;let Te=i("div","cb-usage");Te.hidden=l;let xe=i("form","cb-compose"),d=i("textarea","cb-input");d.rows=1,d.maxLength=n.limits.messageCharacters,d.placeholder=n.texts.inputPlaceholder,d.setAttribute("aria-label",n.texts.inputPlaceholder);let B=i("button","cb-send");B.type="submit",B.disabled=!0,B.setAttribute("aria-label","Send message"),B.append(Zt()),xe.append(d,ge,B);let ce=i("div","cb-chat-footer");ce.append(ee,Te,xe),X.append(ft,k,V,ce);let ze=i("footer","cb-footer"),ve=i("img","cb-brand-icon");ve.src=a,ve.alt="",ve.width=15,ve.height=15;let Ne=i("a","",Ot.name);Ne.href="http://localhost:3000/",Ne.target="_blank",Ne.rel="noopener noreferrer";let wt=i("span");wt.append("Powered by ",Ne),ze.append(ve,wt),ze.hidden=!n.branding.showBadge,X.append(ze),T.append(X);let D=0,le=null,Oe=Date.now(),Xe=0,de=!1,pe="",Ke="",Ge="",be=!1,F=0,W=n.limits.conversationPrompts,I=!1,Re=null,Ue=`cb-state-${r}`,ye=`cb-submitted-lead-${r}`,we=()=>A.getItem(`cb-conversation-${r}`),Ve=()=>{if(!l)try{A.setItem(Ue,JSON.stringify({updatedAt:Oe,conversationId:A.getItem(`cb-conversation-${r}`),messages:je,usage:{used:F,limit:W,reached:I}}))}catch{}},je=[],qe=[],Bt=`cb-teaser-${r}`,Ce=null,K=()=>{Ce===null&&(Ce=requestAnimationFrame(()=>{Ce=null,C||(k.scrollTop=k.scrollHeight)}))},Ct=()=>k.scrollHeight-k.scrollTop-k.clientHeight<80,kt=()=>{let o=i("div","cb-message-avatar");return o.append(Pe(n.texts.avatarUrl,"","reply")),o},te=(o,c,y=!0)=>{Xe+=1;let p=dt(),f=i("div",`cb-message-row cb-${o}-row${o===Ke&&p===Ge?" cb-grouped":""}`),me=i("div","cb-message-wrap"),N=i("div",`cb-message cb-${o}`);return o==="bot"?(N.classList.add("cb-markdown"),Qe(N,c),f.append(kt())):N.textContent=c,me.append(N,i("time","cb-timestamp",p)),f.append(me),k.append(f),c&&!l&&(je.push({kind:o,content:c,stamp:p}),y&&Ve()),Ke=o,Ge=p,K(),{row:f,bubble:N,stamp:p}},Ze=(o,c)=>{let y=i("div","cb-error-notice");if(y.setAttribute("role","alert"),y.append(i("span","cb-error-symbol","!"),i("span","cb-error-text",o)),c){let p=i("button","cb-retry");p.type="button",p.setAttribute("aria-label","Retry message"),p.title="Retry message",p.append(er()),p.addEventListener("click",()=>{y.remove(),tt(c)}),y.append(p)}k.append(y),K()},ke=()=>{Te.textContent=I?`${F} / ${W} questions \xB7 Limit reached`:`${F} / ${W} questions`,Te.classList.toggle("cb-usage-limit",I)},et=()=>{if(k.querySelector(".cb-limit-notice"))return;let o=i("div","cb-limit-notice");o.setAttribute("role","status");let c=i("span","",n.features.allowRestartAfterLimit?"This conversation has reached its limit. Start a new chat to continue.":"This conversation has reached its limit.");if(o.append(c),n.features.allowRestartAfterLimit){let y=i("button","cb-limit-action","New chat");y.type="button",y.addEventListener("click",()=>$t()),o.append(y)}k.append(o),K()},Dt=o=>{C||Y===o||(Y=o,X.classList.toggle("cb-open",o),E.classList.toggle("cb-active",o),P.classList.toggle("cb-open-state",o),E.setAttribute("aria-label",`${o?"Close":"Open"} ${n.texts.botName} chat`),E.setAttribute("aria-expanded",String(o)),o?(q.classList.remove("cb-visible"),A.setItem(Bt,"seen"),l||setTimeout(()=>{!C&&Y&&(d.disabled?ne:d).focus()},210)):E.focus(),M?.(o))},_e=()=>{ee.replaceChildren(),n.texts.starterQuestions.forEach(o=>{let c=i("button","cb-chip",o);c.type="button",c.addEventListener("click",()=>tt(o)),ee.append(c)}),ee.hidden=z||be||!n.texts.starterQuestions.length},Ft=()=>{be||(be=!0,ee.hidden=!0)},Be=()=>{d.style.height="auto",d.style.height=`${Math.min(d.scrollHeight,96)}px`;let o=d.value.length;ge.hidden=o<Math.floor(n.limits.messageCharacters*.9),ge.textContent=`${o}/${n.limits.messageCharacters}`,ge.classList.toggle("cb-counter-limit",o>=n.limits.messageCharacters)},At=o=>{if(!n.features.leadCapture||!Array.isArray(o.fields)||!o.fields.length)return;Re=o;let c=we(),y=()=>!l&&c&&A.getItem(ye)===c,p=()=>i("p","cb-form-success","Your request has already been submitted.");if(y()){k.append(p()),K();return}if(k.querySelector("form.cb-form"))return;let b=i("form","cb-form");b.noValidate=!0;let f=!z&&o.fields.some(h=>h.type==="date"||(h.name||h.id)==="preferred_time"),me=o.submitLabel||(f?"Request appointment":"Send message");b.append(i("p","cb-form-title",me)),z&&b.append(i("p","cb-form-intro","Leave your details and we will get back to you."));let N=i("p","cb-form-error");N.hidden=!0;let Z=new Map;(o.fields||[]).forEach(h=>{let w=h.name||h.id;if(!w)return;let O=i("div","cb-field"),S=i("label"),ae=i("span","cb-form-label",h.label||w);h.required!==!1&&ae.append(i("span","cb-required"," *"));let x=i(h.type==="textarea"?"textarea":"input");if(x.id=`cb-lead-${w}`,S.htmlFor=x.id,x.placeholder=h.placeholder||{name:"Enter your full name",email:"you@example.com",phone:"Enter your phone number"}[w]||h.label||w,x.name=w,x.required=h.required!==!1,x.tagName==="INPUT"&&(x.type=["email","date","tel"].includes(h.type)?h.type:"text"),x.type==="date"){let U=new Date;x.min=`${U.getFullYear()}-${String(U.getMonth()+1).padStart(2,"0")}-${String(U.getDate()).padStart(2,"0")}`}x.autocomplete=w==="phone"?"tel":w==="email"?"email":"name",x.maxLength=w==="phone"?40:255;let R=i("span","cb-field-error");R.hidden=!0,x.setAttribute("aria-describedby",`cb-${w}-error`),R.id=`cb-${w}-error`,x.addEventListener("input",()=>{x.removeAttribute("aria-invalid"),R.hidden=!0,N.hidden=!0}),S.append(ae),O.append(S,x,R),b.append(O),Z.set(w,{control:x,error:R,label:h.label||w})});let De=(h,w)=>{let O=Z.get(h);return O?(O.control.setAttribute("aria-invalid","true"),O.error.textContent=w,O.error.hidden=!1,!0):!1},Wt=()=>{let h=!0;Z.forEach(({control:S,error:ae,label:x})=>{S.removeAttribute("aria-invalid"),ae.hidden=!0;let R=S.value.trim();S.required&&!R?(De(S.name,`${x} is required.`),h=!1):R&&!S.validity.valid&&(De(S.name,S.validity.typeMismatch?`Enter a valid ${S.name==="email"?"email address":x.toLowerCase()}.`:`${x} is invalid.`),h=!1)});let w=Z.get("email")?.control.value.trim(),O=Z.get("phone")?.control.value.trim();return Z.has("email")&&Z.has("phone")&&!w&&!O&&(De("email","Enter an email address or phone number."),h=!1),h},re=i("button","cb-form-submit",me);re.type="submit",b.append(N,re),b.addEventListener("submit",async h=>{if(h.preventDefault(),N.hidden=!0,c!==we()){b.remove();return}if(y()){b.replaceWith(p());return}if(!re.disabled){if(!Wt()){b.querySelector('[aria-invalid="true"]')?.focus();return}re.disabled=!0,re.textContent="Submitting\u2026",b.setAttribute("aria-busy","true");try{let w=Object.fromEntries(new FormData(b)),O=await fetch(`${e.replace(/\/$/,"")}/api/v1/leads/${encodeURIComponent(r)}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({conversationId:c,fields:w})});if(!O.ok){let U=await O.json().catch(()=>null),rt=U?.errors&&typeof U.errors=="object"?Object.entries(U.errors):[],at=!1;if(rt.forEach(([Ht,ot])=>{let Qt=Ht.replace(/^fields\./,""),Et=Array.isArray(ot)?ot[0]:ot;typeof Et=="string"&&(at=De(Qt,Et)||at)}),at)return;throw new Error(U?.message||"We could not send your request. Please try again.")}if(!l&&c&&we()===c&&A.setItem(ye,c),C||!b.isConnected||c!==we())return;b.remove();let S=[...Z.values()].filter(({control:U})=>U.value.trim()).map(({control:U,label:rt})=>`${rt}: ${U.value.trim()}`).join(`
`),ae=i("div","cb-message-row cb-user-row"),x=i("div","cb-message-wrap");x.append(i("div","cb-message cb-user",S),i("time","cb-timestamp",dt())),ae.append(x);let R=i("div","cb-form-success");R.setAttribute("role","status"),R.append(he([{d:"M20 6 9 17l-5-5"}],"cb-success-icon"),i("p","cb-success-title","Thanks! We'll contact you soon.")),k.append(ae,R),ce.hidden=!1,K()}catch(w){N.textContent=w.message||"We could not send your request. Please try again.",N.hidden=!1}finally{b.removeAttribute("aria-busy"),re.textContent=me,re.disabled=!1}}}),k.append(b),ce.hidden=!0,b.querySelector("input, textarea")?.focus(),K()},tt=async o=>{if(!o.trim()||de||I||z)return;if(o.length>n.limits.messageCharacters){Ze(`Please keep your message within ${n.limits.messageCharacters} characters.`);return}if(l&&qe.length+2>W*2){Ze("Test session limit reached. Reset chat to start a new session.");return}let c=D,y=new AbortController;le=y,pe=o.trim(),Ft(),te("user",pe),d.value="",Be(),de=!0,d.disabled=!0,B.disabled=!0,V.hidden=!1,K();let p=null,b="";try{if(await Tt({apiBase:e,botId:r,signal:y.signal,onConversation:f=>{!l&&!C&&c===D&&(f!==we()&&(A.removeItem(ye),k.querySelector("form.cb-form")?.remove()),A.setItem(`cb-conversation-${r}`,f))},conversationId:l?null:A.getItem(`cb-conversation-${r}`),message:pe,test:l,history:l?qe:void 0,authToken:l?s():null,assistantRules:l?n.settings?.assistantRules:void 0,botName:l?n.texts.botName:void 0,onToken:f=>{C||c!==D||f&&(b+=f,b.trim()&&(V.hidden=!0,p??=te("bot",""),Qe(p.bubble,b),Ct()&&K()))},onLeadForm:f=>{!C&&c===D&&At(f)},onUsage:f=>{l||C||c!==D||(F=Number(f.used)||F,W=Number(f.limit)||W,I=!!f.reached,ke())}}),C||c!==D)return;b?l?qe.push({role:"user",text:pe},{role:"assistant",text:b.slice(0,1e5)}):(Oe=Date.now(),je.push({kind:"bot",content:b,stamp:p?.stamp||dt()}),Ve()):p?.row.remove(),!l&&I&&et()}catch(f){if(C||c!==D)return;V.hidden=!0,p?.row.remove(),!l&&f.status===409&&/message limit/i.test(f.message||"")?(F=W,I=!0,ke(),Ve(),et()):f.status===403||f.status===503?(z=!0,te("bot",n.texts.offlineMessage||"Chat is currently offline..."),Le(),Re&&At(Re)):Ze(f.message||"Unable to send message.",pe)}finally{if(C||c!==D)return;le=null,de=!1,Le(),d.disabled=I||z,!d.disabled&&!ce.hidden&&d.focus(),B.disabled=d.disabled||!d.value.trim()||d.value.length>n.limits.messageCharacters,V.hidden=!0}},Ae,H=null;if(!l)try{let o=JSON.parse(A.getItem(Ue)||"null");o&&Date.now()-o.updatedAt<n.limits.conversationInactivityHours*36e5&&Array.isArray(o.messages)&&(H=o)}catch{}H?(H.conversationId&&A.setItem(`cb-conversation-${r}`,H.conversationId),Oe=H.updatedAt,H.messages.forEach(o=>{let c=te(o.kind,o.content,!1);!Ae&&o.kind==="bot"&&(Ae=c)}),be=H.messages.some(o=>o.kind==="user"),F=Number(H.usage?.used)||H.messages.filter(o=>o.kind==="user").length,I=!!H.usage?.reached||F>=W,d.disabled=I):(l||(A.removeItem(`cb-conversation-${r}`),A.removeItem(Ue),A.removeItem(ye)),Ae=te("bot",z?n.texts.offlineMessage||"Chat is currently offline...":n.texts.greetingMessage)),j.forEach(({role:o,text:c})=>{typeof c=="string"&&c.trim()&&te(o==="user"?"user":"bot",c)}),ke(),!l&&I&&et(),_e();function Le(){xt(),d.disabled=z||I,d.setAttribute("aria-disabled",String(d.disabled)),d.placeholder=z?"Chat is currently offline...":n.texts.inputPlaceholder,xe.classList.toggle("cb-disabled",d.disabled),B.disabled=d.disabled||de||!d.value.trim(),_e()}Le(),ne.addEventListener("click",()=>ie(!1)),xe.addEventListener("submit",o=>{o.preventDefault(),tt(d.value)}),d.addEventListener("input",()=>{Be(),B.disabled=de||!d.value.trim()}),d.addEventListener("keydown",o=>{o.key==="Enter"&&!o.shiftKey&&(o.preventDefault(),xe.requestSubmit())}),k.addEventListener("scroll",()=>{se.hidden=Ct()}),se.addEventListener("click",K),X.append(se);let Lt=o=>{o.key==="Escape"&&Y&&ie(!1)};document.addEventListener("keydown",Lt);function $t(){!l&&I&&!n.features.allowRestartAfterLimit||(D+=1,le?.abort(),le=null,Oe=Date.now(),de=!1,be=!1,Ke="",Ge="",pe="",Xe=0,F=0,I=!1,Re=null,l||(A.removeItem(`cb-conversation-${r}`),A.removeItem(Ue),A.removeItem(ye)),je.length=0,qe.length=0,k.replaceChildren(),Ae=te("bot",z?n.texts.offlineMessage||"Chat is currently offline...":n.texts.greetingMessage),_e(),ke(),d.disabled=!1,ce.hidden=!1,d.value="",B.disabled=!0,V.hidden=!0,Be(),Le(),d.disabled||d.focus())}return{destroy(){D+=1,Ce!==null&&cancelAnimationFrame(Ce),le?.abort(),le=null,document.removeEventListener("keydown",Lt)},setOpen:Dt,resetChat(){$t()},update(o){if(C)return;let c=n.texts.greetingMessage,y=k.scrollTop;n=o,d.maxLength=n.limits.messageCharacters,W=n.limits.conversationPrompts,I=F>=W,ke(),Ie($,n),T.classList.toggle("cb-left",n.theme.position==="left"),T.classList.toggle("cb-right",n.theme.position==="right"),E.setAttribute("aria-label",`${Y?"Close":"Open"} ${n.texts.botName} chat`),X.setAttribute("aria-label",`${n.texts.botName} chat`),ht.textContent=n.texts.botName;let p=Pe(n.texts.avatarUrl);Ye.replaceWith(p),Ye=p,T.querySelectorAll(".cb-message-avatar").forEach(b=>{b.replaceWith(kt())}),P.querySelector(".cb-launch-label")?.remove(),n.texts.launcherLabel&&P.prepend(i("span","cb-launch-label",n.texts.launcherLabel)),q.firstChild.textContent=n.texts.greetingMessage.slice(0,140),d.placeholder=n.texts.inputPlaceholder,Be(),d.setAttribute("aria-label",n.texts.inputPlaceholder),ze.hidden=!n.branding.showBadge,Xe===1&&c!==n.texts.greetingMessage&&Qe(Ae.bubble,u&&n.texts.offlineMessage?n.texts.offlineMessage:n.texts.greetingMessage),be||_e(),Le(),k.scrollTop=y}}}}var pt="2026-12-17-variation-b-1";var qt="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA8AAAAPCAYAAAA71pVKAAAACXBIWXMAAAsSAAALEgHS3X78AAABqElEQVQokZWSv0tbURTHT9697z1rhod27upg6aSDEDRCtOFVawfRFsVBhGokUh0KEodYUkro0B9SXMQtHSqijYtjXZ39C3RwkEK1mvjuvXnvKzF5IZE0Nl84cO4593PuOZdDVCUkScMWsRobu2NEgWqmBNYLNiNnx+hwttkzJ8NsZ5PZzhrZKs1slSBbvaGoM0svnCnqqDxWbK14yO0az2XWEPhpAN+5hw0GfGZAisF9yzzMM7jTPC8n9C5/xArs7vMtHJiQe+alzHAhv3El3jElFrnCjK4waUCOGMlbcKzEVGCV5Rns6MAnXeUS3Psd19zzmFY4e8ncvyP8B4ZaEhcReljzP0DJcb5Sp4jTl8tx+ph/TYdXMcLJEKnjkIbTHh4u3vkVJv7PD/Pbya1SSs0Q/kSZkFEDKmIONISRJM1bILPoXy9TGksMatQUMtLqqVCwv2bWevKTaiXwATEdcrA1h5AFdFsD/w/Psfd41QL0WSh0tR/lH7c9us0TaffC7oSZxnAQottaxxOrrQw23kC/snz6ICZ6g5N+rKnV9Ys0DfotNpyvrBvhstB8cSmRrgAAAABJRU5ErkJggg==";async function rr(){if(!document.body&&(document.readyState==="loading"&&await new Promise(t=>document.addEventListener("DOMContentLoaded",t,{once:!0})),!document.body))throw new Error("Widget mount target is unavailable.")}function ar(){let t=Symbol.for("tellvira.widget.instances"),r=window[t]||=new Map;async function e(a={}){let s,v;try{let u=a.script,g=a.botId||u?.dataset.botId;return g?(s=a.container||"embed",r.has(s)?await r.get(s):(v=Promise.resolve().then(async()=>{let M=a.apiBase||u?.dataset.apiBase||"http://localhost:8000",l=a.config||await St(M,g),j=ct(fe(l,lt(u)),!!a.preview);await rr();let m=jt({container:a.container,botId:g,apiBase:M,brandBadgeIconUrl:qt,getAuthToken:a.getAuthToken,config:j,defaultOpen:a.open??a.defaultOpen??!1,onOpenChange:a.onOpenChange,preview:a.preview,previewMessages:a.previewMessages});return{update($){j=ct(fe(fe(j,$),lt(u)),!!a.preview),m.update(j)},open:()=>m.open(),close:()=>m.close(),resetChat:()=>m.resetChat(),setPreviewDevice:$=>m.setPreviewDevice($),destroy(){m.destroy(),r.get(s)===v&&r.delete(s)}}}),r.set(s,v),await v)):null}catch{return v&&r.get(s)===v&&r.delete(s),null}}if(window.__chatbot||={},window.ChatbotWidget||={},(!window.__chatbot.init||window.ChatbotWidget.version!==pt)&&(window.__chatbot.init=e),window.ChatbotWidget.init=window.__chatbot.init,window.ChatbotWidget.version=pt,it?.dataset.botId){let a=()=>{try{Promise.resolve(window.ChatbotWidget.init({script:it})).catch(()=>{})}catch{}};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",a,{once:!0}):a()}}try{ar()}catch{}})();
