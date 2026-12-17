function normalizeHex(hex) {
  const value = String(hex || "").trim();
  if (/^#[0-9a-f]{3}$/i.test(value)) {
    return `#${value[1]}${value[1]}${value[2]}${value[2]}${value[3]}${value[3]}`.toLowerCase();
  }
  return /^#[0-9a-f]{6}$/i.test(value) ? value.toLowerCase() : "#0f766e";
}
function hexToRgb(hex) {
  const value = normalizeHex(hex);
  return [1, 3, 5].map((start) => parseInt(value.slice(start, start + 2), 16));
}
function rgbToHex(rgb) {
  return `#${rgb.map((channel) => Math.round(channel).toString(16).padStart(2, "0")).join("")}`;
}
function mixHex(first, second, weight) {
  const a = hexToRgb(first);
  const b = hexToRgb(second);
  const ratio = Math.min(1, Math.max(0, weight));
  return rgbToHex(a.map((channel, index) => channel * ratio + b[index] * (1 - ratio)));
}
function relativeLuminance(hex) {
  return hexToRgb(hex)
    .map((channel) => channel / 255)
    .map((channel) => (channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4))
    .reduce((sum, channel, index) => sum + channel * [0.2126, 0.7152, 0.0722][index], 0);
}
function onPrimary(hex) {
  return relativeLuminance(hex) > 0.179 ? "#18181b" : "#ffffff";
}
function isDarkMode(mode) {
  return mode === "dark" || (mode === "auto"
    && Boolean(window.matchMedia?.("(prefers-color-scheme: dark)").matches));
}
const TOKENS = {
  light: {
    bg: "#ffffff",
    surface: "#f8fafc",
    surfaceContainer: "#f1f5f9",
    outline: "#e2e8f0",
    outlineStrong: "#cbd5e1",
    text: "#0f172a",
    muted: "#475569",
    success: "#10b981",
    successTint: "#ecfdf5",
    onSuccessTint: "#065f46",
    danger: "#dc2626",
    dangerTint: "#fef2f2",
    shadow: "0 14px 36px -12px rgba(15, 23, 42, 0.16), 0 4px 12px rgba(15, 23, 42, 0.06)",
  },
  dark: {
    bg: "#15181c",
    surface: "#0e1013",
    surfaceContainer: "#1b1f24",
    outline: "#262b33",
    outlineStrong: "#343b46",
    text: "#f4f4f5",
    muted: "#a1a1aa",
    success: "#34d399",
    successTint: "#0b241b",
    onSuccessTint: "#6ee7b7",
    danger: "#fca5a5",
    dangerTint: "#2a1215",
    shadow: "0 14px 36px -12px rgba(0, 0, 0, 0.55)",
  },
};
function applyTheme(host, config) {
  host.classList.toggle("cb-compact", config.theme.windowSize === "compact");
  const dark = isDarkMode(config.theme.mode);
  const tokens = dark ? TOKENS.dark : TOKENS.light;
  const primary = normalizeHex(config.theme.primaryColor);
  const tint = mixHex(primary, tokens.surfaceContainer, dark ? 0.24 : 0.12);
  for (const [field, axis] of [["offsetX", "x"], ["offsetY", "y"]]) {
    const value = Number(config.theme[field]);
    const offset = Number.isInteger(value) ? Math.min(64, Math.max(0, value)) : 0;
    host.style.setProperty(`--cb-offset-${axis}`, `${offset}px`);
  }
  host.style.setProperty("--cb-primary", primary);
  host.style.setProperty("--cb-on-primary", onPrimary(primary));
  host.style.setProperty("--cb-primary-shade", mixHex(primary, "#000000", 0.86));
  host.style.setProperty("--cb-primary-tint", tint);
  host.style.setProperty("--cb-on-primary-tint", onPrimary(tint));
  host.style.setProperty("--cb-bg", tokens.bg);
  host.style.setProperty("--cb-surface", tokens.surface);
  host.style.setProperty("--cb-surface-container", tokens.surfaceContainer);
  host.style.setProperty("--cb-outline", tokens.outline);
  host.style.setProperty("--cb-outline-strong", tokens.outlineStrong);
  host.style.setProperty("--cb-text", tokens.text);
  host.style.setProperty("--cb-muted", tokens.muted);
  host.style.setProperty("--cb-success", tokens.success);
  host.style.setProperty("--cb-success-tint", tokens.successTint);
  host.style.setProperty("--cb-on-success-tint", tokens.onSuccessTint);
  host.style.setProperty("--cb-danger", tokens.danger);
  host.style.setProperty("--cb-danger-tint", tokens.dangerTint);
  host.style.setProperty("--cb-shadow", tokens.shadow);
  host.style.setProperty("--cb-radius", `${config.theme.borderRadius}px`);
  host.style.setProperty("--cb-font", config.theme.fontFamily);
  host.style.setProperty("--cb-z", String(config.zIndex || 2147483647));
}
export { applyTheme, isDarkMode, onPrimary };
