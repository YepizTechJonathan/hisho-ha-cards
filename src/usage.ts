// What gets used on Hisho's cards (Jonathan, 2026-12-11: track usage so the control panel can be cleaned up around
// what is really used). Every Hisho card counts the views of its dashboard page and the controls pressed in it, and
// sends the counts to Hisho every two minutes and when the page is put away, through Home Assistant's
// `hisho.run_action` (`usage.record`): counts only (page, card, the control's words), nothing typed, nothing anywhere
// but Hisho. Hisho's own dashboard counts the same way; Hisho shows both on What gets used.
import type { HomeAssistant } from "./hass";
import { allowed } from "./model";

const queue = new Map<string, number>();
let hassRef: HomeAssistant | undefined;
let lastView = "";
let timer: ReturnType<typeof setInterval> | undefined;

/** The dashboard page: the view's path (`/hisho-fleet/machines` → `machines`). */
export function usagePage(path = location.pathname): string {
  const parts = path.split("/").filter(Boolean);
  return parts.length ? parts[parts.length - 1] : "home";
}

function add(kind: "view" | "press", page: string, card = "", control = "") {
  const key = JSON.stringify([kind, page, card, control]);
  queue.set(key, (queue.get(key) ?? 0) + 1);
}

/** A card is on screen: count its page once each time the page changes. */
export function usageSeen(hass: HomeAssistant) {
  hassRef = hass;
  const page = usagePage();
  if (page !== lastView) {
    lastView = page;
    add("view", page);
  }
  if (!timer) {
    timer = setInterval(() => void usageFlush(), 120_000);
    document.addEventListener("visibilitychange", () => { if (document.hidden) void usageFlush(); });
    window.addEventListener("pagehide", () => void usageFlush());
  }
}

const CONTROL = "button, a, summary, select, label, ha-button, ha-icon-button, mwc-button, ha-switch, [role=button], .tile, .pill, .chip";

/** A click inside a card: the control's words (or its label), counted once even inside an embedded card. */
export function usageClick(e: Event, card: string) {
  const ev = e as Event & { hishoCounted?: boolean };
  if (ev.hishoCounted) return;
  const el = e.composedPath().find((n): n is HTMLElement => n instanceof HTMLElement && n.matches?.(CONTROL));
  if (!el) return;
  ev.hishoCounted = true;
  // its own words, without a badge or a description inside it; else its first line, its tooltip, its kind
  const own = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join(" ").replace(/\s+/g, " ").trim();
  const words = el.getAttribute("aria-label") || el.getAttribute("label") || own
    || (el.textContent ?? "").trim().split("\n")[0].trim() || el.getAttribute("title") || el.tagName.toLowerCase();
  add("press", usagePage(), card, words.slice(0, 80));
}

/** Send what was counted (only to a Hisho that knows `usage.record`). */
export async function usageFlush(): Promise<number> {
  const hass = hassRef;
  if (!queue.size || !hass || !allowed(hass).has("usage.record")) return 0;
  const events = [...queue].map(([k, n]) => {
    const [kind, page, card, control] = JSON.parse(k);
    return { kind, page, card, control, n };
  });
  queue.clear();
  try {
    await hass.callService("hisho", "run_action", { action: "usage.record", target: "", args: { events } }, undefined, false);
  } catch {
    // counts are a nice-to-have: a failed send is dropped, never shown
  }
  return events.length;
}

/** For tests: forget what was counted. */
export function usageReset() {
  queue.clear();
  lastView = "";
}
