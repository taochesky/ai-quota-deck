export const WIDGET_PROVIDERS = [
  { id: "claude", name: "Claude", stripName: "CL" },
  { id: "codex", name: "Codex", stripName: "CO" },
  { id: "antigravity", name: "Antigravity", stripName: "AG" },
  { id: "gemini", name: "Gemini", stripName: "GE" },
  { id: "grok", name: "Grok", stripName: "GR" },
  { id: "grok_bot", name: "Grok Bot", stripName: "GB" },
];

export function compactWindowLabel(window_) {
  const scopedLabel = window_.label.split("·")[1]?.trim();
  if (scopedLabel && !/^gemini$/i.test(scopedLabel)) return scopedLabel;

  const seconds = window_.window_seconds;
  if (seconds === 5 * 60 * 60 || /^session\b/i.test(window_.label)) return "5h";
  if (seconds === 24 * 60 * 60 || /^daily\b/i.test(window_.label)) return "1d";
  if (isSevenDayWindow(window_)) return "7d";
  if (seconds === 30 * 24 * 60 * 60 || /^monthly\b/i.test(window_.label)) return "30d";
  return window_.label.length > 8 ? `${window_.label.slice(0, 7)}…` : window_.label;
}

export function widgetWindows(providerId, windows = []) {
  if (providerId === "grok") {
    const weekly = windows.filter(isSevenDayWindow);
    return weekly.length ? weekly.slice(0, 1) : windows;
  }
  if (providerId === "grok_bot") {
    const weekly = windows.filter(isSevenDayWindow);
    return weekly.length ? weekly.slice(0, 1) : windows.slice(0, 1);
  }
  if (providerId === "antigravity") {
    const gemini = windows.filter((w) => /·\s*gemini\b/i.test(w.label));
    return (gemini.length ? gemini : windows)
      .slice()
      .sort((a, b) => (a.window_seconds ?? 0) - (b.window_seconds ?? 0));
  }
  return windows;
}

// Grok shows its single seven-day pool; Grok Bot already reports one weekly
// pool. Antigravity shows the weekly bucket of each of its two pools. The
// five-hour buckets stay on the dashboard.
export function widgetWindows(providerId, windows = []) {
  if (providerId === "grok") {
    const weekly = windows.filter(isSevenDayWindow);
    return weekly.length ? weekly.slice(0, 1) : windows;
  }
  if (providerId === "grok_bot") {
    const weekly = windows.filter(isSevenDayWindow);
    return weekly.length ? weekly.slice(0, 1) : windows.slice(0, 1);
  }
  if (providerId === "antigravity") return windows.filter(isSevenDayWindow);
  return windows;
}

export function quotaTone(percent, severity) {
  if (severity === "critical" || severity === "severe") return "critical";
  if (severity === "warning") return "warning";
  if (severity === "normal") return percent >= 90 ? "critical" : "ok";
  if (percent >= 90) return "critical";
  if (percent >= 70) return "warning";
  return "ok";
}

export function displayedPercent(usedPercent, mode = "used") {
  const used = Math.min(100, Math.max(0, usedPercent));
  return mode === "remaining" ? 100 - used : used;
}

export function usageDisplayLabel(mode = "used") {
  return mode === "remaining" ? "left" : "used";
}
