// hisho-home-card: the house's controls on one page, "B · By kind" (Jonathan picked it 2026-12-17; Penpot team
// Hisho > Home controller > House controls): what's going on at a glance, the scenes, then lights, shades, climate,
// doors, media and cameras, each with its room. Side by side on a wide screen, as tabs on a phone. It works for
// anyone on the dashboard (it is the house, not Hisho's admin), and every press goes through Home Assistant.
import { css, html, nothing, type CSSResultGroup, type PropertyValues, type TemplateResult } from "lit";
import { HishoCard } from "../base";
import { homeModel, houseLine, type HomeModel, type HomeThing } from "../home";
import { hub } from "../model";
import { confirmDialog } from "../confirm";
import { moreInfo } from "../actions";
import { cardStyles } from "../styles";
import { greeting, localParts } from "../ui";
import { usageSeen } from "../usage";
import type { HomeAssistant } from "../hass";

const TABS = [["lights", "Lights"], ["shades", "Shades"], ["climate", "Climate"], ["doors", "Doors"],
  ["media", "Media"], ["cameras", "Cameras"]] as const;
type Tab = (typeof TABS)[number][0];

const MODE: Record<string, string> = { off: "Off", heat: "Heat", cool: "Cool", heat_cool: "Auto", auto: "Auto",
  dry: "Dry", fan_only: "Fan" };

export class HishoHomeCard extends HishoCard {
  static properties = { ...HishoCard.properties, tab: { state: true } };
  declare tab: Tab;
  private watched = new Set<string>();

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
    .door .big { padding: 9px 18px; border-radius: 8px; font-size: 0.9em; }
    .cams { display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 8px; }
    .cam { position: relative; aspect-ratio: 16 / 10; border-radius: 10px; overflow: hidden; background: #1F1C19;
      border: 1px solid var(--hisho-line); cursor: pointer; padding: 0; }
    .cam img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .cam span { position: absolute; left: 8px; bottom: 6px; font-size: 0.74em; font-weight: 600; color: #fff;
      text-shadow: 0 1px 3px #000; }
    .hint { margin-top: 8px; font-size: 0.8em; color: var(--hisho-text-2); }
    .empty { color: var(--hisho-text-2); padding: 8px 0; }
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

  private async ask(text: string, go: () => unknown) {
    if (await confirmDialog(this, text)) await go();
  }

  protected body() {
    const m = homeModel(this.hass, { hide: this.config.hide, show: this.config.show, names: this.config.names });
    this.watched = new Set([m.lights, m.shades, m.climate, m.locks, m.garage, m.media, m.cameras, m.scenes]
      .flat().map((t) => t.entity_id));
    const { date } = localParts(this.hass);
    const tab = this.tab;
    const sec = (id: Tab, inner: TemplateResult | typeof nothing) =>
      inner === nothing ? nothing : html`<section class=${tab === id ? "shown" : ""}>${inner}</section>`;
    const tabs = TABS.filter(([id]) => this.has(m, id));
    return this.frame(html`
      ${this.config.greeting === false ? nothing : html`<div class="hello">
        <h1>${greeting(this.hass).replace(/\.$/, "")}</h1>
        <p>${date} · ${houseLine(m)}</p>
      </div>`}
      ${this.glance(m)}
      ${m.scenes.length ? html`<div class="eyebrow">Scenes</div>
        <div class="scenes">${m.scenes.map((s) => html`<button class="scene" @click=${() => this.call("scene", "turn_on", s.entity_id)}>
          <b>${s.name.replace(/!$/, "")}</b></button>`)}</div>` : nothing}
      <div class="tabs" role="tablist">${tabs.map(([id, label]) => html`<button role="tab" class=${tab === id ? "on" : ""}
        aria-selected=${tab === id} @click=${() => (this.tab = id)}>${label}</button>`)}</div>
      <div class="cols">
        <div>${sec("lights", this.lights(m))}${sec("shades", this.shades(m))}</div>
        <div>${sec("climate", this.climate(m))}${sec("doors", this.doors(m))}</div>
        <div>${sec("media", this.media(m))}${sec("cameras", this.cameras(m))}</div>
      </div>
    `);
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
