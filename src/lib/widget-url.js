const configuredUrl = (process.env.NEXT_PUBLIC_WIDGET_SCRIPT_URL || "").trim();

export const WIDGET_SCRIPT_URL =
  configuredUrl ||
  (process.env.NODE_ENV === "production"
    ? "https://cdn.tellvira.com/widget.js"
    : "http://127.0.0.1:3000/widget.js");
