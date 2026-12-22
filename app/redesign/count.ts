import { inject, pageview } from "@vercel/analytics";

// Anonymous counts only: each milestone is sent once per device, as a page view in Vercel Web Analytics.
const KEY = "cc_counts_v1";
let ready = false;
export function count(step: string) {
  if (typeof window === "undefined" || !/(^|\.)exposure-ly\.com$|\.vercel\.app$/.test(location.hostname)) return;
  try {
    const sent: string[] = JSON.parse(localStorage.getItem(KEY) || "[]");
    if (sent.includes(step)) return;
    localStorage.setItem(KEY, JSON.stringify(sent.concat(step)));
  } catch { /* storage blocked: still count this visit */ }
  if (!ready) { inject({ disableAutoTrack: true }); ready = true; }
  pageview({ path: "/redesign/" + step });
}
