function luminance(hex) {
  const value = hex.length === 4 ? `#${hex[1]}${hex[1]}${hex[2]}${hex[2]}${hex[3]}${hex[3]}` : hex;
  const rgb = [1, 3, 5]
    .map((start) => parseInt(value.slice(start, start + 2), 16) / 255)
    .map((channel) => (channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4));
  return rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722;
}
function onPrimary(hex) {
  const value = luminance(hex);
  if ((value + 0.05) / (luminance("#18181b") + 0.05) >= 4.5) return "#18181b";
  return 1.05 / (value + 0.05) >= 4.5 ? "#ffffff" : "#000000";
}
function applyTheme(host, config) {
  host.classList.toggle("cb-compact", config.theme.windowSize === "compact");
  const dark =
    config.theme.mode === "dark" ||
    (config.theme.mode === "auto" && window.matchMedia?.("(prefers-color-scheme: dark)").matches);
  for (const [field, axis] of [["offsetX", "x"], ["offsetY", "y"]]) {
    const value = Number(config.theme[field]);
    const offset = Number.isInteger(value) ? Math.min(64, Math.max(0, value)) : 0;
    host.style.setProperty(`--cb-offset-${axis}`, `${offset}px`);
  }
  const messageSize = config.font_size === "sm" ? 13 : config.font_size === "lg" ? 16 : 14;
  host.style.setProperty("--cb-message-size", messageSize + "px");
  host.style.setProperty("--cb-primary", config.theme.primaryColor);
  host.style.setProperty("--cb-primary-tint", dark
    ? "color-mix(in srgb, var(--cb-primary) 14%, var(--cb-bg))"
    : "hsl(from var(--cb-primary) calc(h - 6) s 96.7%)");
  host.style.setProperty("--cb-bubble", dark
    ? "color-mix(in srgb, var(--cb-primary) 12%, var(--cb-surface))"
    : "var(--cb-primary-tint)");
  host.style.setProperty("--cb-accent-ink", dark
    ? "color-mix(in srgb, var(--cb-primary) 42%, white)"
    : luminance(config.theme.primaryColor) <= 0.16
      ? "var(--cb-primary)"
      : "color-mix(in srgb, var(--cb-primary) 46%, black)");
  host.style.setProperty("--cb-outline", dark ? "#24323f" : "#e8ecef");
  host.style.setProperty("--cb-success-tint", dark ? "#0b241b" : "#ecfdf5");
  host.style.colorScheme = dark ? "dark" : "light";
  host.style.setProperty("--cb-on-primary", onPrimary(config.theme.primaryColor));
  host.style.setProperty("--cb-bg", dark ? "#121a21" : "#ffffff");
  host.style.setProperty("--cb-surface", dark ? "#18222b" : "#f8fafc");
  host.style.setProperty("--cb-text", dark ? "#f1f5f9" : "#18232d");
  host.style.setProperty("--cb-muted", dark ? "#94a3b8" : "#64748b");
  host.style.setProperty("--cb-success", dark ? "#6ee7b7" : "#047857");
  host.style.setProperty("--cb-danger", dark ? "#fca5a5" : "#dc2626");
  host.style.setProperty("--cb-radius", `${config.theme.borderRadius}px`);
  host.style.setProperty("--cb-font", config.theme.fontFamily);
  host.style.setProperty("--cb-z", String(config.zIndex || 2147483647));
}
export { applyTheme, onPrimary };
