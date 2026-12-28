// hisho-home-card: the house's controls on one page, "B · By kind" (Jonathan picked it 2026-12-17; Penpot team
// Hisho > Home controller > House controls): what's going on at a glance, the scenes, then lights, shades, climate,
// doors, media and cameras, each with its room. Side by side on a wide screen, as tabs on a phone. It works for
// anyone on the dashboard (it is the house, not Hisho's admin), and every press goes through Home Assistant.
import { css, html, nothing, type CSSResultGroup, type PropertyValues, type TemplateResult } from "lit";
import { HishoCard } from "../base";
import { asksFirst, everyControl, homeModel, houseLine, type AnyControl, type HomeModel, type HomeThing } from "../home";
import { hub } from "../model";
import { confirmDialog } from "../confirm";
import { choosePin, pinGate, type PinConfig } from "../pin";
import { moreInfo, shutdown } from "../actions";
import { cardStyles } from "../styles";
import { greeting, localParts } from "../ui";
import { usageSeen } from "../usage";
import type { HomeAssistant } from "../hass";

const TABS = [["lights", "Lights"], ["shades", "Shades"], ["climate", "Climate"], ["doors", "Doors"],
  ["switches", "Switches"], ["media", "Media"], ["cameras", "Cameras"], ["computers", "Computers"]] as const;
type Tab = (typeof TABS)[number][0];

const MODE: Record<string, string> = { off: "Off", heat: "Heat", cool: "Cool", heat_cool: "Auto", auto: "Auto",
  dry: "Dry", fan_only: "Fan" };

export class HishoHomeCard extends HishoCard {
  static properties = { ...HishoCard.properties, tab: { state: true }, dayTick: { state: true } };
  declare dayTick: number;
  declare tab: Tab;
  private watched = new Set<string>();
  private opened = new Set<string>();   // "Show all" pressed on these devices (room|device)
  // "Your day" (Jonathan's tablet dashboard, Penpot page 02): to-do lists and calendar events, read from Home
  // Assistant every minute and whenever a list's count changes
  private lists: Record<string, any[]> = {};
  private events: any[] = [];
  private fetchedAt = 0;
  private fetchedKey = "";
  private timer?: number;

  constructor() {
    super();
    this.tab = "lights";
  }

  static styles: CSSResultGroup = [cardStyles, css`
    ha-card { padding: 0; }
    .hello h1 { margin: 0; font-family: var(--hisho-serif); font-weight: 500; font-size: clamp(1.9em, 4vw, 2.6em); line-height: 1.15; }
    .hello p { margin: 6px 0 0; color: var(--hisho-text-2); }
    .eyebrow { display: flex; justify-content: space-between; align-items: baseline; margin: 26px 0 10px;
      font-size: 0.72em; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; color: var(--hisho-text-2); }
    .eyebrow button { letter-spacing: 0; text-transform: none; font-size: 1.3em; }
    .glance { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 12px; margin-top: 22px; }
    .g, .scene, .panel { background: #141210; border: 1px solid var(--hisho-line); border-radius: 12px; }
    .g { padding: 12px 16px; cursor: pointer; text-align: left; font: inherit; color: inherit; }
    .g .k { font-size: 0.7em; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: var(--hisho-text-2); }
    .g .v { display: flex; align-items: center; gap: 8px; margin-top: 6px; font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .dot { width: 8px; height: 8px; border-radius: 50%; background: var(--hisho-off); flex: none; }
    .dot.ok { background: var(--hisho-ok); } .dot.lit { background: #F2C46D; } .dot.play { background: var(--hisho-accent); }
    .dot.bad { background: var(--hisho-warn); }
    .scenes { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 12px; }
    .scene { padding: 14px 18px; border-left: 3px solid var(--hisho-faint); cursor: pointer; text-align: left;
      font: inherit; color: inherit; }
    .scene:hover, .g:hover { border-color: #3A352F; }
    .scene b { display: block; font-family: var(--hisho-serif); font-weight: 600; font-size: 1.15em; }
    .scene.ran { border-left-color: var(--hisho-accent); }
    .cols { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; }
    .tabs { display: none; gap: 8px; overflow-x: auto; margin-top: 24px; padding-bottom: 2px; }
    .tabs button { flex: none; padding: 7px 14px; border-radius: 16px; border: 1px solid var(--hisho-line);
      background: #141210; color: var(--hisho-text-2); font: inherit; font-size: 0.86em; cursor: pointer; }
    .tabs button.on { border-color: var(--hisho-accent); background: #2A1418; color: var(--hisho-text); }
    @container (max-width: 860px) {
      .tabs { display: flex; }
      .cols { grid-template-columns: 1fr; }
      .cols > div > section:not(.shown) { display: none; }
      .cols > div > section .eyebrow .lbl { visibility: hidden; }
    }
    .floor { margin: 14px 0 2px; font-size: 0.66em; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; color: var(--hisho-faint); }
    .row { display: flex; align-items: center; gap: 12px; min-height: 48px; padding: 4px 0; border-bottom: 1px solid var(--hisho-line); }
    .row .n { flex: 1; min-width: 0; }
    .row .n b { display: block; font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .row .n span, .sub { font-family: var(--hisho-mono); font-size: 0.74em; color: var(--hisho-text-2); }
    .row.out { opacity: 0.55; }
    .sw { width: 40px; height: 22px; border-radius: 11px; border: 1px solid var(--hisho-line); background: #1A1816;
      position: relative; cursor: pointer; flex: none; padding: 0; }
    .sw::after { content: ""; position: absolute; top: 2px; left: 2px; width: 16px; height: 16px; border-radius: 50%;
      background: var(--hisho-text-2); transition: left 0.15s; }
    .sw.on { background: #F2C46D; border-color: #F2C46D; } .sw.on::after { left: 20px; background: #0B0A09; }
    .sw:disabled { cursor: default; }
    .pill { padding: 5px 12px; border-radius: 13px; border: 1px solid var(--hisho-line); background: #1A1816;
      color: var(--hisho-text); font: inherit; font-size: 0.78em; cursor: pointer; flex: none; }
    .pill:hover { border-color: #3A352F; }
    .eyebrow .link, .link { background: none; border: none; padding: 0; color: var(--hisho-accent-text) !important; font: inherit; font-weight: 600; cursor: pointer; }
    .panel { padding: 20px; margin-bottom: 12px; }
    .thermo { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
    .dial { width: 168px; height: 168px; border-radius: 50%; border: 10px solid var(--hisho-line); display: flex;
      flex-direction: column; align-items: center; justify-content: center; cursor: pointer; }
    .dial.heat { border-color: color-mix(in srgb, #E0703A 55%, var(--hisho-line)); }
    .dial.cool { border-color: color-mix(in srgb, #4A90D9 55%, var(--hisho-line)); }
    .dial b { font-family: var(--hisho-serif); font-weight: 500; font-size: 3.4em; line-height: 1; }
    .round { width: 40px; height: 40px; border-radius: 50%; border: 1px solid var(--hisho-line); background: #1A1816;
      color: var(--hisho-text); font-size: 1.3em; cursor: pointer; }
    .modes { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 6px; margin-top: 18px; }
    .modes button { padding: 10px 0; border-radius: 8px; border: 1px solid var(--hisho-line); background: #1A1816;
      color: var(--hisho-text-2); font: inherit; font-size: 0.86em; cursor: pointer; }
    .modes button.on { border-color: var(--hisho-accent); background: #2A1418; color: var(--hisho-text); }
    .door { display: flex; align-items: center; gap: 12px; }
    .door .n { flex: 1; } .door .n b { display: block; font-family: var(--hisho-serif); font-weight: 600; font-size: 1.1em; }
    .door .big, .pc .big { padding: 9px 18px; border-radius: 8px; font-size: 0.9em; }
    .pc { display: flex; align-items: center; gap: 12px; margin: 22px 0 0; }
    .pc .n { flex: 1; } .pc .n b { display: block; font-family: var(--hisho-serif); font-weight: 600; font-size: 1.25em; }
    .cams { display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 8px; }
    .cam { position: relative; aspect-ratio: 16 / 10; border-radius: 10px; overflow: hidden; background: #1F1C19;
      border: 1px solid var(--hisho-line); cursor: pointer; padding: 0; }
    .cam img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .cam span { position: absolute; left: 8px; bottom: 6px; font-size: 0.74em; font-weight: 600; color: #fff;
      text-shadow: 0 1px 3px #000; }
    .hint { margin-top: 8px; font-size: 0.8em; color: var(--hisho-text-2); }
    .empty { color: var(--hisho-text-2); padding: 8px 0; }
    .pinline { margin-top: 28px; text-align: right; font-size: 0.85em; }
    .rooms { columns: 3 320px; column-gap: 16px; margin-top: 18px; }
    .rooms .room { break-inside: avoid; display: inline-block; width: 100%; margin: 0 0 16px; box-sizing: border-box; }
    .room .floor { margin-top: 16px; }
    .more { display: block; margin: 8px 0 2px; }
    .pick { max-width: 150px; padding: 5px 8px; border-radius: 8px; border: 1px solid var(--hisho-line); background: #1A1816;
      color: var(--hisho-text); font: inherit; font-size: 0.8em; }
    .slide { width: 130px; accent-color: var(--hisho-accent); }
    .top { display: flex; justify-content: space-between; align-items: flex-start; gap: 20px; }
    .clock { text-align: right; flex: none; }
    .clock b { font-family: var(--hisho-serif); font-weight: 500; font-size: clamp(2.6em, 5vw, 3.6em); line-height: 1; }
    .clock small { font-family: var(--hisho-mono); color: var(--hisho-text-2); margin-left: 4px; }
    .clock p { margin: 6px 0 0; color: var(--hisho-text-2); }
    .glance-label { margin: 18px 0 -10px; font-size: 0.72em; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; color: var(--hisho-text-2); }
    .day { margin-top: 32px; padding-top: 20px; border-top: 1px solid var(--hisho-line); }
    .day h2 { margin: 0; font-family: var(--hisho-serif); font-weight: 500; font-size: 1.8em; }
    .day > p { margin: 6px 0 0; color: var(--hisho-text-2); }
    .tick { width: 18px; height: 18px; border: 1.5px solid var(--hisho-text-2); border-radius: 4px; background: none; padding: 0;
      cursor: pointer; flex: none; }
    .tick:hover { border-color: var(--hisho-ok); }
    .money { background: #141210; border: 1px solid var(--hisho-line); border-radius: 12px; padding: 16px 18px; }
    .money b { font-family: var(--hisho-serif); font-weight: 600; font-size: 1.1em; }
    .money .mr { display: flex; justify-content: space-between; gap: 10px; padding: 6px 0; border-bottom: 1px solid var(--hisho-line); font-size: 0.9em; }
    .money .mr:last-child { border-bottom: none; } .money .mr.warn span:first-child::before { content: "● "; color: var(--hisho-warn); }
  `];

  static getStubConfig() {
    return { type: "custom:hisho-home-card" };
  }

  getGridOptions(): { columns: number | "full"; min_columns: number } {
    return { columns: "full", min_columns: 6 };
  }

  getCardSize(): number {
    return 12;
  }

  /** Re-render when one of the house's entities changed, not on every state change in Home Assistant. */
  protected shouldUpdate(changed: PropertyValues): boolean {
    if (!changed.has("hass") || changed.size > 1) return true;
    const old = changed.get("hass") as HomeAssistant | undefined;
    if (!old || old.entities !== this.hass.entities || old.devices !== this.hass.devices || old.areas !== this.hass.areas) return true;
    for (const id of this.watched) if (old.states[id] !== this.hass.states[id]) return true;
    return Object.keys(this.hass.states).length !== Object.keys(old.states).length;
  }

  // The house is everyone's: no admin check and no Hisho needed (base.render asks for both).
  render() {
    if (!this.hass || !this.config) return html``;
    if (this.hass.user?.is_admin && hub(this.hass)) usageSeen(this.hass);
    return this.body();
  }

  private call(domain: string, service: string, entity_id: string | string[], data: Record<string, any> = {}) {
    return this.hass.callService(domain, service, data, { entity_id });
  }

  /** A risky press: the PIN when this page has one (a wall tablet that just saw the person skips it, asking once), else a
   *  plain "are you sure" (Jonathan 2026-12-28). */
  private async ask(text: string, go: () => unknown) {
    const pin: PinConfig | undefined = this.config.pin;
    let ok: boolean;
    if (pin?.hash) {
      const seen = pin.face_name && Date.now() - this.faceAt < (pin.face_secs ?? 30) * 1000;
      ok = seen ? await confirmDialog(this, `${text} Face unlock saw ${pin.face_name}, so no PIN.`)
        : await pinGate(this, text.replace(/\?$/, ""), pin);
    } else {
      ok = await confirmDialog(this, text);
    }
    if (ok) await go();
  }

  /** The time a wall tablet last recognised this page's person (pin.face sensors showing pin.face_name). */
  private faceAt = 0;
  protected updated(changed: PropertyValues) {
    super.updated?.(changed);
    const pin: PinConfig | undefined = this.config?.pin;
    if (pin?.face_name && (pin.face ?? []).some((id) => this.hass?.states[id]?.state === pin.face_name)) this.faceAt = Date.now();
  }

  /** Admins set or change the page's PIN; it is saved (salted hash only) into this dashboard's own config. */
  private async setPin() {
    const got = await choosePin(this);
    if (!got) { await confirmDialog(this, "The two PINs didn't match, or it was cancelled. Nothing changed."); return; }
    const path = window.location.pathname.split("/")[1];
    const cfg: any = await this.hass.callWS({ type: "lovelace/config", url_path: path });
    const walk = (o: any): void => {
      if (Array.isArray(o)) o.forEach(walk);
      else if (o && typeof o === "object") {
        if (o.type === "custom:hisho-home-card") o.pin = { ...(o.pin ?? {}), ...got };
        Object.values(o).forEach(walk);
      }
    };
    walk(cfg);
    await this.hass.callWS({ type: "lovelace/config/save", url_path: path, config: cfg });
    await confirmDialog(this, "PIN saved for this page.");
  }


  protected body() {
    const m = homeModel(this.hass, { hide: this.config.hide, show: this.config.show, names: this.config.names,
      skipMachine: this.config.main_pc?.machine });
    this.watched = new Set([m.lights, m.shades, m.climate, m.locks, m.garage, m.media, m.cameras, m.scenes, m.switches,
      m.computers].flat().map((t) => t.entity_id));
    const c = this.config;
    for (const id of [c.weather, c.needs_you, c.today, c.calendar, c.money, c.money_switch, c.main_pc?.state, ...(c.pin?.face ?? []),
      ...(c.hisho ?? []).map((h: any) => h.entity)]) {
      if (id) this.watched.add(id);
    }
    this.fetchDay();
    const { date, time } = localParts(this.hass);
    const wx = c.weather ? this.hass.states[c.weather] : undefined;
    const tab = this.tab;
    // a section left out of this person's page (Amy's: no computers, Jonathan 2026-12-27)
    const out: string[] = this.config.exclude ?? [];
    const sec = (id: Tab, inner: TemplateResult | typeof nothing) =>
      inner === nothing || out.includes(id) ? nothing : html`<section class=${tab === id ? "shown" : ""}>${inner}</section>`;
    const tabs = TABS.filter(([id]) => this.has(m, id) && !(this.config.exclude ?? []).includes(id));
    return this.frame(html`
      <div class="top">
        ${this.config.greeting === false ? html`<span></span>` : html`<div class="hello">
          <h1>${greeting(this.hass).replace(/\.$/, "")}</h1>
          <p>${date} · ${houseLine(m)}</p>
        </div>`}
        ${c.clock ? html`<div class="clock"><b>${time.replace(/\s?[AP]M$/i, "")}</b><small>${(time.match(/[AP]M$/i) ?? [""])[0]}</small>
          ${wx ? html`<p>${cap(String(wx.state).replace(/-/g, " "))} · ${temp(wx.attributes.temperature)} outside</p>` : nothing}</div>` : nothing}
      </div>
      ${c.hisho?.length ? html`<div class="glance-label">House</div>` : nothing}
      ${this.glance(m)}
      ${this.hishoGlance()}
      ${this.mainPc()}
      ${m.scenes.length ? html`<div class="eyebrow">Scenes</div>
        <div class="scenes">${m.scenes.map((s) => html`<button class="scene" @click=${() => this.call("scene", "turn_on", s.entity_id)}>
          <b>${s.name.replace(/!$/, "")}</b></button>`)}</div>` : nothing}
      <div class="tabs" role="tablist">${tabs.map(([id, label]) => html`<button role="tab" class=${tab === id ? "on" : ""}
        aria-selected=${tab === id} @click=${() => (this.tab = id)}>${label}</button>`)}</div>
      <div class="cols">
        <div>${sec("lights", this.lights(m))}${sec("shades", this.shades(m))}</div>
        <div>${sec("climate", this.climate(m))}${sec("doors", this.doors(m))}${sec("switches", this.switches(m))}</div>
        <div>${sec("media", this.media(m))}${sec("cameras", this.cameras(m))}${sec("computers", this.computers(m))}</div>
      </div>
      ${this.config.every ? this.every() : nothing}
      ${this.day()}
      ${this.hass.user?.is_admin ? html`<div class="pinline"><button class="link" @click=${() => this.setPin()}>
        ${this.config.pin?.hash ? "Change this page's PIN" : "Set a PIN for this page"}</button></div>` : nothing}
    `);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    if (this.timer) clearInterval(this.timer);
    this.timer = undefined;
  }

  /** The lists and the calendar: again after a minute, or at once when a list's count changed. */
  private fetchDay() {
    const c = this.config;
    // the clock and the lists move every minute even when nothing in the house changes
    if (!this.timer && (c.clock || c.needs_you || c.today || c.calendar)) {
      this.timer = window.setInterval(() => { this.fetchedAt = 0; this.requestUpdate(); }, 30_000);
    }
    if (!c.needs_you && !c.today && !c.calendar) return;
    const key = [c.needs_you, c.today].map((id) => (id ? this.hass.states[id]?.state : "")).join("|");
    if (key === this.fetchedKey && Date.now() - this.fetchedAt < 60_000) return;
    this.fetchedKey = key;
    this.fetchedAt = Date.now();
    const done = () => { this.dayTick = Date.now(); };
    for (const id of [c.needs_you, c.today].filter(Boolean) as string[]) {
      this.hass.callWS<any>({ type: "todo/item/list", entity_id: id })
        .then((r) => { this.lists[id] = (r?.items ?? []).filter((i: any) => i.status === "needs_action"); done(); }).catch(() => {});
    }
    if (c.calendar && this.hass.callApi) {
      const start = new Date(), end = new Date(Date.now() + 7 * 86400_000);
      this.hass.callApi<any[]>("GET", `calendars/${c.calendar}?start=${start.toISOString()}&end=${end.toISOString()}`)
        .then((r) => { this.events = r ?? []; done(); }).catch(() => {});
    }
  }

  /** His own PC, right at hand (Jonathan 2026-12-17: "Main PC should be handy since it is the one I use"): its power
   *  board's buttons, like the ones on the case (Power, Reset, Force off), each asked first when it would cut it off. */
  private mainPc() {
    const p = this.config.main_pc;
    if (!p?.power) return nothing;
    const name = p.name ?? "Main PC";
    const s = p.state ? this.hass.states[p.state] : undefined;
    const on = s?.state === "on";
    const press = (id: string, ask?: string) => () => (ask ? this.ask(ask, () => this.call("button", "press", id))
      : this.call("button", "press", id));
    return html`<div class="glance-label">Your PC</div><div class="panel pc">
      <i class="dot ${on ? "ok" : ""}"></i>
      <div class="n" @click=${() => s && moreInfo(this, p.state)}><b>${name}</b>
        <span class="sub">${!s || OUT_STATES.has(s.state) ? "power board not answering" : on ? "On" : "Off"}</span></div>
      <button class="pill big" @click=${press(p.power, on ? `Press ${name}'s power button? It is on, so it shuts down.` : undefined)}>
        ${on ? "Power off" : "Power on"}</button>
      ${p.reset ? html`<button class="pill big" @click=${press(p.reset, `Reset ${name}? Anything unsaved on it is lost.`)}>Reset</button>` : nothing}
      ${p.force_off ? html`<button class="pill big" @click=${press(p.force_off, `Force ${name} off? It cuts the power: anything unsaved is lost.`)}>Force off</button>` : nothing}
    </div>`;
  }

  private hishoGlance() {
    const rows: any[] = this.config.hisho ?? [];
    if (!rows.length) return nothing;
    return html`<div class="glance-label">Hisho</div><div class="glance">${rows.map((h) => {
      const s = this.hass.states[h.entity];
      const n = s ? Number(s.state) : NaN;
      const tone = !s || OUT_STATES.has(s.state) ? "" : h.tone === "warn" && n > 0 ? "bad" : n > 0 ? "ok" : "";
      return html`<button class="g" @click=${() => moreInfo(this, h.entity)}><div class="k">${h.name}</div>
        <div class="v"><i class="dot ${tone}"></i>${s ? (OUT_STATES.has(s.state) ? "–" : s.state) + (h.unit ? " " + h.unit : "") : "–"}</div></button>`;
    })}</div>`;
  }

  /** Every control, by room (config `every: true`): each room a card, each device its controls, the first few shown and
   *  "Show all" for the rest (the X32 mixer has over a thousand). Anything that could cut power or unlock asks first. */
  private every() {
    const rooms = everyControl(this.hass, { hide: this.config.hide });
    for (const r of rooms) for (const d of r.devices) for (const c of d.controls) this.watched.add(c.entity_id);
    const FIRST = this.config.every_first ?? 6;
    return html`<div class="day"><h2>Every control, by room</h2>
      <p>Everything Home Assistant can do in each room${rooms.length ? html` · ${rooms.reduce((n, r) => n + r.count, 0)} controls` : nothing}</p>
      <div class="rooms">${rooms.map((r) => html`<div class="panel room">
        <div class="eyebrow" style="margin-top:0"><span>${r.room}${r.floor ? html` · ${r.floor}` : nothing}</span><span class="sub">${r.count}</span></div>
        ${r.devices.map((d) => {
          const key = `${r.room}|${d.name}`;
          const all = this.opened.has(key);
          const shown = all ? d.controls : d.controls.slice(0, FIRST);
          return html`<div class="floor">${d.name}</div>
            ${shown.map((c) => this.control(c))}
            ${d.controls.length > FIRST ? html`<button class="link more" @click=${() => {
              if (all) this.opened.delete(key); else this.opened.add(key);
              this.requestUpdate();
            }}>${all ? "Show fewer" : `Show all ${d.controls.length} ›`}</button>` : nothing}`;
        })}
      </div>`)}</div></div>`;
  }

  /** One control, in the shape its kind needs. */
  private control(c: AnyControl) {
    const id = c.entity_id, a = c.s.attributes, d = c.domain;
    const risky = /power|reset|restart|shut ?down|force|reboot|off\b|ac ports|ecoflow|outlet|unlock/i.test(c.name);
    const ask = (text: string, go: () => unknown) => (risky ? this.ask(text, go) : go());
 const sub = c.out ? "not answering" : (d === "button" || d === "input_button" || d === "script" || d === "scene") ? "" : d === "number" || d === "input_number"
      ? `${c.state}${a.unit_of_measurement ? " " + a.unit_of_measurement : ""}` : cap(c.state);
    let ctl: TemplateResult | typeof nothing = nothing;
    if (["switch", "input_boolean", "light", "fan", "automation", "siren", "remote", "humidifier"].includes(d)) {
      const on = c.state === "on";
      ctl = html`<button class="sw ${on ? "on" : ""}" ?disabled=${c.out} aria-label="${c.name} ${on ? "off" : "on"}"
        @click=${() => ask(`Turn ${on ? "off" : "on"} ${c.name}?`, () => this.call(d === "automation" ? "automation" : d, "toggle", id))}></button>`;
    } else if (d === "button" || d === "input_button") {
      ctl = html`<button class="pill" ?disabled=${c.out} @click=${() => ask(`Press ${c.name}?`, () => this.call(d, "press", id))}>Press</button>`;
    } else if (d === "script" || d === "scene") {
      ctl = html`<button class="pill" @click=${() => ask(`Run ${c.name}?`, () => this.call(d, "turn_on", id))}>${d === "scene" ? "Set" : "Run"}</button>`;
    } else if (d === "select" || d === "input_select") {
      ctl = html`<select class="pick" ?disabled=${c.out} @change=${(e: Event) => this.call(d, "select_option", id, { option: (e.target as HTMLSelectElement).value })}>
        ${(a.options ?? []).map((o: string) => html`<option ?selected=${o === c.state} .value=${o}>${o}</option>`)}</select>`;
    } else if (d === "number" || d === "input_number") {
      ctl = html`<input class="slide" type="range" ?disabled=${c.out} min=${a.min ?? 0} max=${a.max ?? 100} step=${a.step ?? 1}
        .value=${String(c.state)} @change=${(e: Event) => this.call(d, "set_value", id, { value: Number((e.target as HTMLInputElement).value) })}>`;
    } else if (d === "cover") {
      ctl = html`<button class="pill" @click=${() => this.call("cover", "open_cover", id)}>Open</button>
        <button class="pill" @click=${() => this.call("cover", "close_cover", id)}>Close</button>`;
    } else if (d === "lock") {
      ctl = c.state === "locked" ? html`<button class="pill" @click=${() => this.ask(`Unlock ${c.name}?`, () => this.call("lock", "unlock", id))}>Unlock</button>`
        : html`<button class="pill" @click=${() => this.call("lock", "lock", id)}>Lock</button>`;
    } else if (d === "media_player") {
      ctl = html`<button class="pill" @click=${() => this.call("media_player", "toggle", id)}>Power</button>`;
    } else if (d === "vacuum") {
      ctl = html`<button class="pill" @click=${() => this.call("vacuum", "start", id)}>Start</button>
        <button class="pill" @click=${() => this.call("vacuum", "return_to_base", id)}>Dock</button>`;
    }
    // the rest (thermostat, alarm with its code, camera, valve, water heater) open HA's own control
    if (ctl === nothing) ctl = html`<button class="pill" @click=${() => moreInfo(this, id)}>Open</button>`;
    return html`<div class="row ${c.out ? "out" : ""}"><div class="n" @click=${() => moreInfo(this, id)}><b>${c.name}</b><span>${sub}</span></div>${ctl}</div>`;
  }

  /** Your day: what needs you, today's list, the calendar and money, in the same look as the house. */
  private day() {
    const c = this.config;
    if (!c.needs_you && !c.today && !c.calendar && !c.money) return nothing;
    const list = (id: string | undefined, title: string) => {
      if (!id) return nothing;
      const items = this.lists[id] ?? [];
      const shown = items.slice(0, c.day_limit ?? 5);
      return html`<section><div class="eyebrow"><span>${title} · ${items.length}</span>
          ${items.length > shown.length ? html`<button class="link" @click=${() => moreInfo(this, id)}>All ${items.length} ›</button>` : nothing}</div>
        ${shown.length ? shown.map((i) => {
          const parts = String(i.summary).split(/:\s+/);
          const raw = parts.length > 1 ? parts.slice(parts.length > 2 ? 2 : 1).join(": ") : String(i.summary);
          const text = raw[0] ? raw[0].toUpperCase() + raw.slice(1) : raw;
          const from = parts.length > 1 ? parts.slice(0, parts.length > 2 ? 2 : 1).join(" · ") : "";
          return html`<div class="row"><button class="tick" aria-label="Done: ${i.summary}" @click=${() => this.tickItem(id, i)}></button>
            <div class="n"><b>${text}</b><span>${from}</span></div></div>`;
        }) : html`<div class="empty">Nothing here.</div>`}</section>`;
    };
    const money = c.money ? this.hass.states[c.money] : undefined;
    const showMoney = money && money.state !== "off" && money.attributes.on_tablet !== false;
    return html`<div class="day"><h2>${c.day_title ?? "Your day"}</h2><p>${c.day_note ?? "From Hisho: what needs you, your list, your calendar and money"}</p>
      <div class="cols">
        <div>${list(c.needs_you, "Needs you")}</div>
        <div>${list(c.today, "Today")}</div>
        <div>
          ${c.calendar ? html`<section><div class="eyebrow"><span>Calendar</span></div>
            ${this.events.length ? this.events.slice(0, 5).map((e) => html`<div class="row"><div class="n">
              <b>${String(e.summary).replace(/^\S+\s+\w+:\s*/u, "")}</b><span>${when(this.hass, e)}</span></div></div>`)
              : html`<div class="empty">Nothing in the next 7 days.</div>`}</section>` : nothing}
          ${c.money ? html`<section><div class="eyebrow"><span>${money?.attributes.title ?? "Money"}</span>
              ${c.money_switch ? html`<button class="link" @click=${() => this.call("input_boolean", "toggle", c.money_switch)}>
                ${this.hass.states[c.money_switch]?.state === "on" ? "Hide on tablets" : "Show on tablets"}</button>` : nothing}</div>
            ${showMoney ? html`<div class="money"><b>${money!.state}</b>${(money!.attributes.rows ?? []).map((r: any) => html`<div class="mr ${r.state === "warn" ? "warn" : ""}">
              <span>${r.label}</span><span class="sub">${r.value}${r.detail ? " · " + r.detail : ""}</span></div>`)}</div>`
              : html`<div class="empty">Money is hidden on the tablets.</div>`}</section>` : nothing}
        </div>
      </div></div>`;
  }

  private async tickItem(list: string, item: any) {
    await this.hass.callService("todo", "update_item", { item: item.uid, status: "completed" }, { entity_id: list });
    this.lists[list] = (this.lists[list] ?? []).filter((i) => i.uid !== item.uid);
    this.dayTick = Date.now();
  }

  private has(m: HomeModel, id: Tab): boolean {
    return id === "doors" ? !!(m.locks.length || m.garage.length) : !!(m as any)[id]?.length;
  }

  private glance(m: HomeModel) {
    const items: TemplateResult[] = [];
    const g = (k: string, v: string, tone: string, id?: string) => items.push(html`<button class="g"
      @click=${() => id && moreInfo(this, id)}><div class="k">${k}</div><div class="v"><i class="dot ${tone}"></i>${v}</div></button>`);
    const lock = m.locks[0];
    if (lock) g("Front door", lock.out ? "Not answering" : lock.state === "locked" ? "Locked" : cap(lock.state),
      lock.out ? "bad" : lock.state === "locked" ? "ok" : "bad", lock.entity_id);
    const gar = m.garage.find((x) => x.entity_id.startsWith("cover."));
    if (gar) g("Garage door", cap(gar.state), gar.state === "closed" ? "ok" : "bad", gar.entity_id);
    const t = m.climate[0];
    if (t) g("Thermostat", `${temp(t.s.attributes.current_temperature)} · ${MODE[t.state] ?? cap(t.state)}`, t.on ? "lit" : "", t.entity_id);
    const on = m.lights.filter((l) => l.on).length;
    if (m.lights.length) g("Lights", on ? `${on} on` : "All off", on ? "lit" : "");
    const open = m.shades.filter((s) => s.on).length;
    if (m.shades.length) g("Shades", open ? `${open} open` : "All closed", "");
    const playing = m.media.find((p) => p.state === "playing") ?? m.media.find((p) => p.on);
    if (m.media.length) g("Playing", playing ? playing.name : "Nothing", playing ? "play" : "", playing?.entity_id);
    return items.length ? html`<div class="glance">${items}</div>` : nothing;
  }

  private lights(m: HomeModel) {
    if (!m.lights.length) return nothing;
    const on = m.lights.filter((l) => l.on).map((l) => l.entity_id);
    let floor: string | undefined;
    return html`<div class="eyebrow"><span class="lbl">Lights</span>
        ${on.length ? html`<button class="link" @click=${() => this.call("homeassistant", "turn_off", on)}>All off</button>` : nothing}</div>
      ${m.lights.map((l) => {
        const head = m.floors.length > 1 && l.floor !== floor ? html`<div class="floor">${l.floor || "Other"}</div>` : nothing;
        floor = l.floor;
        return html`${head}<div class="row ${l.out ? "out" : ""}">
          <div class="n" @click=${() => moreInfo(this, l.entity_id)}><b>${l.name}</b>
            <span>${[l.room, l.out ? "not answering" : l.on ? "On" : "Off"].filter(Boolean).join(" · ")}</span></div>
          <button class="sw ${l.on ? "on" : ""}" ?disabled=${l.out} aria-label="${l.name} ${l.on ? "off" : "on"}"
            @click=${() => this.call(l.entity_id.split(".")[0], "toggle", l.entity_id)}></button></div>`;
      })}`;
  }

  private switches(m: HomeModel) {
    if (!m.switches.length) return nothing;
    return html`<div class="eyebrow"><span class="lbl">Switches</span></div>
      ${m.switches.map((t) => {
        const domain = t.entity_id.split(".")[0];
        const press = () => this.call(domain === "input_boolean" ? "input_boolean" : domain, "toggle", t.entity_id);
        const ask = asksFirst(t) ? `Turn ${t.on ? "off" : "on"} ${t.name}?` : "";
        return html`<div class="row ${t.out ? "out" : ""}">
          <div class="n" @click=${() => moreInfo(this, t.entity_id)}><b>${t.name}</b>
            <span>${[t.room, t.out ? "not answering" : t.on ? "On" : "Off", ask ? "asks first" : ""].filter(Boolean).join(" · ")}</span></div>
          <button class="sw ${t.on ? "on" : ""}" ?disabled=${t.out} aria-label="${t.name} ${t.on ? "off" : "on"}"
            @click=${() => (ask ? this.ask(ask, press) : press())}></button></div>`;
      })}`;
  }

  private computers(m: HomeModel) {
    if (!m.computers.length) return nothing;
    const admin = !!this.hass.user?.is_admin;
    let group: boolean | undefined;
    return html`<div class="eyebrow"><span class="lbl">Computers</span></div>
      ${m.computers.map((c) => {
        const head = c.pc !== group ? html`<div class="floor">${c.pc ? "PCs" : "Server room"}</div>` : nothing;
        group = c.pc;
        const wake = !c.on && c.wake ? html`<button class="pill" @click=${() => this.call("button", "press", c.wake!)}>Power on</button>` : nothing;
        const off = c.on && c.shutdown && admin && c.machine
          ? html`<button class="pill" @click=${() => this.ask(`Shut down ${c.name}?`, () => shutdown(this, this.hass, c.machine, c.name))}>Shut down</button>` : nothing;
        return html`${head}<div class="row ${c.state === "unavailable" ? "out" : ""}">
          <i class="dot ${c.on ? "ok" : ""}"></i>
          <div class="n"><b>${c.name}</b><span>${[c.room, c.state === "up" ? "On" : cap(c.state)].filter(Boolean).join(" · ")}</span></div>
          ${wake}${off}</div>`;
      })}`;
  }

  private shades(m: HomeModel) {
    if (!m.shades.length) return nothing;
    const ids = m.shades.map((s) => s.entity_id);
    return html`<div class="eyebrow"><span class="lbl">Shades</span><span>
        <button class="link" @click=${() => this.call("cover", "open_cover", ids)}>Open all</button> ·
        <button class="link" @click=${() => this.call("cover", "close_cover", ids)}>Close all</button></span></div>
      ${m.shades.map((s) => html`<div class="row ${s.out ? "out" : ""}">
        <div class="n" @click=${() => moreInfo(this, s.entity_id)}><b>${s.name}</b>
          <span>${[s.room, s.out ? "not answering" : position(s)].filter(Boolean).join(" · ")}</span></div>
        <button class="pill" @click=${() => this.call("cover", "open_cover", s.entity_id)}>Open</button>
        <button class="pill" @click=${() => this.call("cover", "stop_cover", s.entity_id)}>Stop</button>
        <button class="pill" @click=${() => this.call("cover", "close_cover", s.entity_id)}>Close</button></div>`)}`;
  }

  private climate(m: HomeModel) {
    if (!m.climate.length) return nothing;
    return html`<div class="eyebrow"><span class="lbl">Climate</span></div>${m.climate.map((c) => {
      const a = c.s.attributes;
      const target: number | undefined = a.temperature ?? undefined;
      const step = a.target_temp_step ?? 1;
      const set = (t: number) => this.call("climate", "set_temperature", c.entity_id,
        { temperature: Math.min(a.max_temp ?? 99, Math.max(a.min_temp ?? 40, t)) });
      const modes: string[] = a.hvac_modes ?? [];
      return html`<div class="panel">
        ${m.climate.length > 1 ? html`<div class="sub">${c.name}</div>` : nothing}
        <div class="thermo">
          <button class="round" ?disabled=${target === undefined} aria-label="Cooler" @click=${() => target !== undefined && set(target - step)}>−</button>
          <div class="dial ${a.hvac_action === "heating" ? "heat" : a.hvac_action === "cooling" ? "cool" : ""}"
            @click=${() => moreInfo(this, c.entity_id)}>
            <b>${temp(a.current_temperature)}</b>
            <span class="sub">${target !== undefined ? `set to ${temp(target)} · ` : ""}${(MODE[c.state] ?? c.state).toLowerCase()}</span>
            ${typeof a.current_humidity === "number" ? html`<span class="sub">${Math.round(a.current_humidity)}% humidity</span>` : nothing}
          </div>
          <button class="round" ?disabled=${target === undefined} aria-label="Warmer" @click=${() => target !== undefined && set(target + step)}>+</button>
        </div>
        ${modes.length ? html`<div class="modes">${modes.map((md) => html`<button class=${c.state === md ? "on" : ""}
          @click=${() => this.call("climate", "set_hvac_mode", c.entity_id, { hvac_mode: md })}>${MODE[md] ?? cap(md)}</button>`)}</div>` : nothing}
      </div>`;
    })}`;
  }

  private doors(m: HomeModel) {
    if (!m.locks.length && !m.garage.length) return nothing;
    const door = (t: HomeThing, dot: string, state: string, act: TemplateResult | typeof nothing) => html`<div class="panel door">
      <i class="dot ${dot}"></i><div class="n" @click=${() => moreInfo(this, t.entity_id)}><b>${t.name}</b>
      <span class="sub">${state}</span></div>${act}</div>`;
    return html`<div class="eyebrow"><span class="lbl">Doors</span></div>
      ${m.locks.map((l) => {
        const locked = l.state === "locked";
        return door(l, l.out ? "bad" : locked ? "ok" : "bad", l.out ? "Not answering" : cap(l.state), l.out ? nothing : locked
          ? html`<button class="pill big" @click=${() => this.ask(`Unlock ${l.name}?`, () => this.call("lock", "unlock", l.entity_id))}>Unlock</button>`
          : html`<button class="pill big" @click=${() => this.call("lock", "lock", l.entity_id)}>Lock</button>`);
      })}
      ${m.garage.map((gd) => gd.entity_id.startsWith("cover.")
        ? door(gd, gd.state === "closed" ? "ok" : "bad", cap(gd.state), gd.state === "closed"
          ? html`<button class="pill big" @click=${() => this.ask(`Open ${gd.name}?`, () => this.call("cover", "open_cover", gd.entity_id))}>Open</button>`
          : html`<button class="pill big" @click=${() => this.call("cover", "close_cover", gd.entity_id)}>Close</button>`)
        // a garage door on a relay (a Shelly) has no open/closed of its own: the press is the wall button
        : door(gd, gd.out ? "bad" : "", gd.out ? "Not answering" : "Opens or closes it, like the wall button",
          html`<button class="pill big" ?disabled=${gd.out} @click=${() => this.ask(`Press the ${gd.name} button? The door opens or closes.`,
            () => this.call("switch", "turn_on", gd.entity_id))}>Press</button>`))}`;
  }

  private media(m: HomeModel) {
    if (!m.media.length) return nothing;
    return html`<div class="eyebrow"><span class="lbl">Media</span></div>${m.media.map((p) => {
      const a = p.s.attributes;
      const what = a.media_title ? `${a.media_title}${a.media_artist ? " · " + a.media_artist : ""}` : "";
      const vol = typeof a.volume_level === "number" ? `vol ${Math.round(a.volume_level * 100)}` : "";
      const playable = p.state === "playing" || p.state === "paused";
      return html`<div class="row ${p.out ? "out" : ""}">
        <i class="dot ${p.state === "playing" ? "play" : p.on ? "lit" : ""}"></i>
        <div class="n" @click=${() => moreInfo(this, p.entity_id)}><b>${p.name}</b>
          <span>${[p.room, what || cap(p.state), vol].filter(Boolean).join(" · ")}</span></div>
        ${playable ? html`<button class="pill" @click=${() => this.call("media_player", "media_play_pause", p.entity_id)}>
          ${p.state === "playing" ? "Pause" : "Play"}</button>` : nothing}
        <button class="pill" @click=${() => this.call("media_player", "toggle", p.entity_id)}>Power</button>
        <button class="pill" @click=${() => moreInfo(this, p.entity_id)}>Vol</button></div>`;
    })}`;
  }

  private cameras(m: HomeModel) {
    if (!m.cameras.length) return nothing;
    return html`<div class="eyebrow"><span class="lbl">Cameras</span></div>
      <div class="cams">${m.cameras.map((c) => html`<button class="cam" @click=${() => moreInfo(this, c.entity_id)}>
        ${c.s.attributes.entity_picture ? html`<img loading="lazy" alt="" src=${c.s.attributes.entity_picture}>` : nothing}
        <span>${c.name}</span></button>`)}</div>
      <div class="hint">Tap a camera for live view</div>`;
  }
}

const OUT_STATES = new Set(["unavailable", "unknown"]);

/** When a calendar event is, in Home Assistant's time zone: "Fri Dec 18 · 9:45 PM", or the day alone. */
function when(hass: HomeAssistant, e: any): string {
  const tz = hass.config?.time_zone;
  if (e.start?.date) {
    return new Date(e.start.date + "T12:00:00").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
  }
  const d = new Date(e.start?.dateTime ?? e.start);
  return d.toLocaleString("en-US", { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZone: tz });
}

function cap(s: string): string {
  return s ? s[0].toUpperCase() + s.slice(1).replace(/_/g, " ") : s;
}

function temp(t: unknown): string {
  return typeof t === "number" ? `${Math.round(t)}°` : "–";
}

function position(s: HomeThing): string {
  const p = s.s.attributes.current_position;
  return typeof p === "number" && p > 0 && p < 100 ? `${p}% open` : cap(s.state);
}
