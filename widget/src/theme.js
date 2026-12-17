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
  host.style.setProperty("--cb-primary", config.theme.primaryColor);
  // Black text needs a gentler gradient near the contrast threshold.
  const foreground = onPrimary(config.theme.primaryColor);
  const hex = config.theme.primaryColor;
  const fullHex = hex.length === 4 ? `#${hex[1]}${hex[1]}${hex[2]}${hex[2]}${hex[3]}${hex[3]}` : hex;
  let shade = 14;
  if (foreground !== "#ffffff") {
    for (; shade > 0; shade -= 1) {
      const darker = "#" + [1, 3, 5].map((start) =>
        Math.floor(parseInt(fullHex.slice(start, start + 2), 16) * (1 - shade / 100)).toString(16).padStart(2, "0"),
      ).join("");
      if ((luminance(darker) + 0.05) / (luminance(foreground) + 0.05) >= 4.5) break;
    }
  }
  host.style.setProperty("--cb-primary-shade", `color-mix(in srgb, var(--cb-primary) ${100 - shade}%, black)`);
  host.style.setProperty("--cb-primary-tint", "color-mix(in srgb, var(--cb-primary) 10%, var(--cb-bg))");
  host.style.setProperty("--cb-outline", dark ? "#343b46" : "#cbd5e1");
  host.style.setProperty("--cb-success-tint", dark ? "#0b241b" : "#ecfdf5");
  host.style.colorScheme = dark ? "dark" : "light";
  host.style.setProperty("--cb-on-primary", onPrimary(config.theme.primaryColor));
  host.style.setProperty("--cb-bg", dark ? "#15181c" : "#ffffff");
  host.style.setProperty("--cb-surface", dark ? "#0e1013" : "#f8fafc");
  host.style.setProperty("--cb-text", dark ? "#f4f4f5" : "#0f172a");
  host.style.setProperty("--cb-muted", dark ? "#a1a1aa" : "#475569");
  host.style.setProperty("--cb-success", dark ? "#6ee7b7" : "#047857");
  host.style.setProperty("--cb-danger", dark ? "#fca5a5" : "#dc2626");
  host.style.setProperty("--cb-radius", `${config.theme.borderRadius}px`);
  host.style.setProperty("--cb-font", config.theme.fontFamily);
  host.style.setProperty("--cb-z", String(config.zIndex || 2147483647));
}
export { applyTheme, onPrimary };
