// hisho-usage-card: what gets used on the control panel (Hisho's dashboard, the Hisho app and these cards), as on
// Hisho's Settings › What gets used: whether there is enough to start the clean-up, where uses come from, the pages
// opened most and the controls pressed most and least. Read through `hisho.run_action` `usage.report`.
import { html, css } from "lit";
import { HishoCard } from "../base";
import { cardStyles } from "../styles";
import { allowed } from "../model";

const SURFACES: Record<string, string> = {
  web: "Dashboard in a browser", "web-app": "Phone web app", "app-android": "Hisho app, Android",
  "app-ios": "Hisho app, iPhone/iPad", "app-windows": "Hisho app, Windows", "app-mac": "Hisho app, Mac",
  "app-linux": "Hisho app, Linux", app: "Hisho app", "home-assistant": "Home Assistant cards",
};

export class HishoUsageCard extends HishoCard {
  static properties = { ...HishoCard.properties, report: { state: true }, days: { state: true } };
  declare report: any;
  declare days: number;
  private loadedAt = 0;
  static styles = [cardStyles, css`
    .bar { height: 3px; background: var(--divider-color); border-radius: 2px; margin: 3px 0 8px; }
    .bar i { display: block; height: 3px; border-radius: 2px; background: var(--primary-color); }
    .sub { margin-top: 10px; font-weight: 500; }
  `];

  static getStubConfig() {
    return { type: "custom:hisho-usage-card" };
  }

  getCardSize(): number {
    return 8;
  }

  /** Asks Hisho when shown, then at most every 10 minutes (the counts change slowly). */
  async load(force = false) {
    if (!this.hass || !allowed(this.hass).has("usage.report")) return;
    if (!force && Date.now() - this.loadedAt < 600_000) return;
    this.loadedAt = Date.now();
    try {
      const reply = await this.hass.callService("hisho", "run_action",
        { action: "usage.report", target: "", args: { days: this.days ?? 30 } }, undefined, false, true);
      this.report = reply?.response ?? reply;
    } catch {
      this.report = { verdict: "Hisho couldn't be asked just now." };
    }
  }

  protected body() {
    void this.load();
    if (!allowed(this.hass).has("usage.report")) {
      return this.frame(html`${this.heading("What gets used")}<div class="empty">This Hisho doesn't count usage yet: update Hisho.</div>`);
    }
    const r = this.report;
    const days = this.days ?? 30;
    const bar = (label: unknown, n: number, max: number, note = "") => html`
      <div class="row spread"><span class="ellipsis">${label}</span><span class="muted">${n}${note ? ` · ${note}` : ""}</span></div>
      <div class="bar"><i style="width:${max ? Math.max(2, Math.round((100 * n) / max)) : 0}%"></i></div>`;
    const pick = (d: number) => html`<button class="act ${d === days ? "on" : ""}" @click=${() => { this.days = d; void this.load(true); }}>${d} days</button>`;
    if (!r) return this.frame(html`${this.heading("What gets used")}<div class="empty">Asking Hisho…</div>`);
    const surfaces = Object.entries<number>(r.surfaces ?? {});
    const pages: any[] = r.pages ?? [];
    const controls: any[] = r.controls ?? [];
    const least: any[] = r.least_used ?? [];
    const where = (x: any) => [x.page, x.card].filter(Boolean).join(" · ");
    return this.frame(html`
      <div class="head">${this.heading("What gets used")}<span class="row">${[7, 30, 90].map(pick)}</span></div>
      <div class="detail"><span class="chip ${r.ready ? "ok" : ""}">${r.ready ? "ready" : "gathering"}</span> ${r.verdict}</div>
      ${surfaces.length ? html`<div class="sub">Where from</div>
        ${surfaces.map(([k, n]) => bar(SURFACES[k] ?? k, n, Math.max(...surfaces.map(([, v]) => v))))}` : ""}
      ${pages.length ? html`<div class="sub">Pages opened</div>
        ${pages.map((p) => bar(p.page, p.n, Math.max(1, ...pages.map((x) => x.n)), `${p.presses} presses`))}` : ""}
      ${controls.length ? html`<div class="sub">Most pressed</div>
        ${controls.map((c) => bar(html`${c.control} <span class="muted">${where(c)}</span>`, c.n, Math.max(1, ...controls.map((x) => x.n))))}` : ""}
      ${least.length ? html`<div class="sub">Hardly used</div>
        <ul class="list">${least.map((c) => html`<li>${c.control} <span class="muted">${where(c)} · ${c.n}×</span></li>`)}</ul>` : ""}
    `);
  }
}
