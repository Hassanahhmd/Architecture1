/**
 * Sends a named event to Google Analytics and Microsoft Clarity when they are loaded
 * (see components/seo/analytics.tsx). Without analytics IDs in config/site.ts this does nothing.
 */
type Params = Record<string, string | number>;

type AnalyticsWindow = Window & {
  gtag?: (command: "event", name: string, params?: Params) => void;
  clarity?: (command: "event" | "set", name: string, value?: string) => void;
};

export function track(name: string, params: Params = {}) {
  if (typeof window === "undefined") return;
  const w = window as AnalyticsWindow;
  w.gtag?.("event", name, params);
  w.clarity?.("event", name);
  for (const [key, value] of Object.entries(params)) w.clarity?.("set", key, String(value));
}
