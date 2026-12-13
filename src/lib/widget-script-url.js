import { WIDGET_SCRIPT_URL } from "./widget-url";

export function getWidgetSnippet(botId = "YOUR_BOT_ID", scriptUrl = WIDGET_SCRIPT_URL) {
  return `<script src="${scriptUrl}" defer data-bot-id="${botId}"></script>`;
}

export function getWidgetScriptUrl(version) {
  const url = new URL(WIDGET_SCRIPT_URL);
  if (version) url.searchParams.set("v", version);
  return url.toString();
}
