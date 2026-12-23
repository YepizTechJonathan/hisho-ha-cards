// hisho-needs-you-card: Hisho's needs-you list, most urgent first, with Hisho's finding and the answers
// Hisho's dashboard gives: Hisho, reply for me / handle it, show me, acknowledge, snooze, send to the phone again.
import { css, html, type CSSResultGroup, type PropertyValues } from "lit";
import { HishoCard } from "../base";
import { allowed, entity, entityId, hub } from "../model";
import { runAction, toggle } from "../actions";
import { rowHref } from "./addon-card";
import { cardStyles, stateClass } from "../styles";
import { icon } from "../ui";
import {
  mdiCheckCircleOutline,
} from "@mdi/js";

interface TodoItem {
  uid: string;
  summary: string;
  status: "needs_action" | "completed";
  description?: string;
}

const SEVERITY_CLASS: Record<string, string> = { critical: "bad", decision: "decide", warn: "warn", info: "off" };

/** The brief numbers what needs you 一, 二, 三... (the Hisho font has the first five), then plain numbers. */
const KANJI = ["一", "二", "三", "四", "五"];
export function numeral(n: number): string {
  return KANJI[n - 1] ?? String(n);
}

/** The box an alert says stopped answering ('' when it isn't that kind of alert): the add-on entry, or the machine. */
export function offTarget(a: any): string {
  if (!a || a.off || !/not answer|not responding|unreachable|offline|is down|stopped reporting|not reachable/i.test(a.title ?? "")) return "";
  return a.entry || (a.machine && !String(a.machine).startsWith("addon:") ? a.machine : "");
}

export class HishoNeedsYouCard extends HishoCard {
  static styles: CSSResultGroup = [cardStyles, css`
    ol.brief { list-style: none; margin: 0; padding: 0; }
    ol.brief > li { display: flex; gap: 22px; align-items: flex-start; padding: 20px 0 16px; border-top: 1px solid var(--hisho-line); }
    ol.brief > li:last-child { border-bottom: 1px solid var(--hisho-line); }
    .nth { flex: none; width: 44px; font-family: var(--hisho-serif); font-weight: 700; font-size: 2.1em; line-height: 1;
      color: var(--hisho-accent); text-align: center; }
    li.off .nth { color: var(--hisho-faint); }
    .bodycol { display: flex; flex-direction: column; gap: 6px; flex: 1; min-width: 0; }
    .summary { font-size: 1.32em; font-weight: 500; line-height: 1.3; }
    li.off .summary { color: var(--hisho-text-2); }
    .detail { font-size: 1em; color: var(--hisho-text-2); }
    .sev { font-size: 0.78em; letter-spacing: 0.14em; text-transform: uppercase; font-weight: 600; color: var(--hisho-text-2); }
    .sev.bad { color: var(--hisho-crit); }
    .acts { margin-top: 4px; }
    .acts button.act { font-size: 1.05em; padding: 8px 0; }
    @container (max-width: 480px) {
      ol.brief > li { gap: 14px; }
      .nth { width: 32px; font-size: 1.7em; }
      .summary { font-size: 1.15em; }
    }
  `];

  static properties = { ...HishoCard.properties, items: { state: true }, showDone: { state: true },
    expanded: { state: true }, showAll: { state: true } };
  declare items: TodoItem[];
  declare showDone: boolean;
  declare expanded: Set<string>;
  declare showAll: boolean;
  private seen?: string;

  static getStubConfig() {
    return { type: "custom:hisho-needs-you-card" };
  }

  constructor() {
    super();
    this.items = [];
    this.showDone = false;
    this.expanded = new Set();
    this.showAll = false;
  }

  protected updated(changed: PropertyValues) {
    super.updated(changed);
    const todo = entityId(hub(this.hass), "needs_you");
    const stamp = todo ? this.hass.states[todo]?.last_changed + "|" + this.hass.states[todo]?.state : undefined;
    if (todo && stamp !== this.seen) {
      this.seen = stamp;
      this.hass
        .callWS<{ items: TodoItem[] }>({ type: "todo/item/list", entity_id: todo })
        .then((r) => (this.items = r.items ?? []))
        .catch(() => (this.items = []));
    }
  }

  // Top of Needs you, like the dashboard: whether Hisho starts its own fix threads (switch Hisho auto-fix, the
  // same Fleet.yaml setting as the dashboard's Pause / Turn on).
  private autoFix() {
    const id = entityId(hub(this.hass), "auto_fix");
    const st = id ? this.hass.states[id] : undefined;
    if (!id || !st) return "";
    const on = st.state === "on";
    return html`<div class="tile" style="margin-bottom:8px"><span class="row spread">
        <span><b>Hisho fixes things on its own:</b> <b style="color:var(${on ? "--hisho-ok" : "--hisho-warn"})">${on ? "On" : "Paused"}</b>
          <div class="muted">${on ? "Hisho starts a thread on each of its own items." : "Alerts and notifications still come in; nothing is fixed without you."}</div></span>
        <button class="act" @click=${() => toggle(this, this.hass, id, !on)}>${on ? "Pause" : "Turn on"}</button></span></div>`;
  }

  protected body() {
    const hass = this.hass;
    const h = hub(hass);
    const open: any[] = entity(hass, h, "needs_you_count")?.attributes.alerts ?? [];
    const severity = new Map(open.map((a) => [a.id, a.severity]));
    const byId = new Map(open.map((a) => [a.id, a]));
    const pairing = open.filter((a) => a.severity === "decision" && /asks to connect/.test(a.title));
    const todo = this.items.filter((i) => this.showDone || i.status === "needs_action");
    const done = this.items.filter((i) => i.status === "completed").length;
    const limit: number = this.config.limit ?? 50;
    const shown = this.showAll ? todo : todo.slice(0, limit);
    const can = allowed(hass);
    return this.frame(html`
      <div class="head">${this.heading("Needs you")}
        <span class="row">${todo.length ? html`<span class="chip ${open.some((a) => a.severity === "critical") ? "bad" : "warn"} num">${
          todo.filter((i) => i.status === "needs_action").length} open</span>` : ""}
        ${done ? html`<button class="act" @click=${() => (this.showDone = !this.showDone)}>
          ${this.showDone ? "Hide" : "Show"} ${done} acknowledged</button>` : ""}</span></div>
      ${this.autoFix()}
      ${pairing.map((p) => html`<div class="tile decide" style="margin-bottom:8px"><span class="row"><span class="chip decide">decide</span>
        <span>${p.title}</span></span><span class="muted">Approve it in Hisho's own Needs you (or the phone notification).</span></div>`)}
      ${todo.length ? "" : html`<div class="empty">${icon(mdiCheckCircleOutline, "")}Nothing needs you right now.</div>`}
      <ol class="brief">${shown.map((i, n) => {
        const sev = severity.get(i.uid) ?? (i.description?.split(":")[0] || "").toLowerCase();
        const acked = i.status === "completed";
        const isOpen = !this.config.compact || this.expanded.has(i.uid);
        const tone = acked ? "off" : SEVERITY_CLASS[sev] ?? stateClass(sev);
        return html`<li class="${tone}">
          <span class="nth">${numeral(n + 1)}</span>
          <div class="bodycol">
          <div class="row spread" style="cursor:${this.config.compact ? "pointer" : "default"}" @click=${() => this.flip(i.uid)}>
            <span class="grow"><span class="summary ${this.config.compact && !isOpen ? "ellipsis" : ""}">${i.summary}</span></span>
            <span class="sev ${tone}">${acked ? "acknowledged" : sev === "critical" ? "urgent" : ""}</span></div>
          ${isOpen && i.description ? html`<div class="detail">${i.description.replace(/^[A-Z]+:\s*/, "")}</div>` : ""}
          ${isOpen ? this.handled(byId.get(i.uid), i.description ?? "") : ""}
          ${isOpen && can.has("alert.ack") ? html`<div class="row acts">
            ${!acked && can.has("alert.handle") ? this.handleButton(i.uid, byId.get(i.uid)) : ""}
            ${acked
              ? html`<button class="act" @click=${() => this.alert(i.uid, "unack")}>Un-acknowledge</button>`
              : html`<button class="act primary" @click=${() => this.alert(i.uid, "ack")}>Acknowledge</button>
                     <button class="act" @click=${() => this.alert(i.uid, "snooze")}>Snooze 1 h</button>`}
            ${!acked ? this.offButton(byId.get(i.uid), can) : ""}
            <button class="act" title="Hisho looks into it and tells you what it found. Changes nothing"
              @click=${() => this.alert(i.uid, "investigate")}>Show me</button>
            <button class="act" @click=${() => this.alert(i.uid, "notify")}>Send to phone</button>
          </div>` : ""}
          </div>
        </li>`;
      })}</ol>
      ${todo.length > shown.length || this.showAll ? html`<button class="link" style="margin-top:6px;font-size:0.86em"
        @click=${() => (this.showAll = !this.showAll)}>${this.showAll ? "Show fewer" : `Show all ${todo.length}`}</button>` : ""}
    `);
  }

  /** "Hisho, reply for me / handle it" (Hisho 2026-12-01, the owner: "I want hisho to be able to continue or reply on
   * them"): an email's reply is drafted onto Hisho's Approvals, anything else goes to the Hisho chat. Never sends. */
  private handleButton(uid: string, a: any) {
    if (!a?.handle || a.handled || a.handling?.thread) return "";
    const busy = a.handling?.status === "running";
    return html`<button class="act primary" ?disabled=${busy} @click=${() => this.alert(uid, "handle")}>${
      busy ? a.handling.busy || "Working…" : a.handle}</button>`;
  }

  /** "I turned it off" (Hisho 2026-12-12, as on Hisho's Needs you): a box that stopped answering because the owner
   * switched it off is off on purpose, no warning, until it answers again; after that it warns as usual. */
  private offButton(a: any, can: Set<string>) {
    const target = offTarget(a);
    if (!target || !can.has("maintenance.intentional")) return "";
    return html`<button class="act" title="You switched it off: no warning until it answers again"
      @click=${() => runAction(this, this.hass, "maintenance.intentional", target, {},
        `Did you turn ${target} off on purpose? Hisho shows it as off, with no warning, until it answers again. If it stops answering after that, it warns as usual.`)}>I turned it off</button>`;
  }

  /** Where Hisho's work on it stands; the integration's description may already say it (then only the link). */
  private handled(a: any, said: string) {
    if (a?.handled) {
      const href = rowHref(this.hass, "#/approvals");
      const link = href ? html`<a href=${href} target="_blank" rel="noopener">Open in Approvals →</a>` : "";
      if (said.includes(a.handled)) return link ? html`<div class="detail">${link}</div>` : "";
      return html`<div class="detail" style="color:var(--hisho-warn)">✓ ${a.handled}${link ? html` · ${link}` : ""}</div>`;
    }
    const d = a?.handling;
    if (!d || said.includes(d.busy || "\u0000") || said.includes(d.message || "\u0000")) return "";
    if (d.status === "running") return html`<div class="detail">${d.busy || "Working…"} It shows here when it's ready.</div>`;
    if (d.status === "failed") return html`<div class="detail" style="color:var(--hisho-crit)">Hisho couldn't do it: ${d.error || "no answer"}</div>`;
    return d.message ? html`<div class="detail">${d.message}</div>` : "";
  }

  private flip(uid: string) {
    if (!this.config.compact) return;
    const next = new Set(this.expanded);
    if (!next.delete(uid)) next.add(uid);
    this.expanded = next;
  }

  private alert(id: string, verb: string) {
    return runAction(this, this.hass, `alert.${verb}`, id, verb === "snooze" ? { hours: 1 } : {});
  }
}
