// hisho-kid-card: Oli's and Benji's own page in the look of a game they like (Jonathan 2026-12-28: "make it more like this,
// more custom", on the mockups kept in Hisho notes Companies/Hisho/Projects/Hisho-HA/kid-themes). `style: survivor` is the
// ruined-city survival look (Oli), `style: blocks` the pixel block world (Benji). `part: header` draws the greeting and
// clock, `part: panels` the room, PC and field-report panels, so the 3D house can sit between them. No Hisho needed and
// no admin check: it is a boy's own page. Everything goes through Home Assistant's own services.
import { LitElement, css, html, nothing, type PropertyValues, type TemplateResult } from "lit";
import type { HomeAssistant, LovelaceCardConfig } from "../hass";
import { confirmDialog } from "../confirm";
import { moreInfo } from "../actions";
import { localParts } from "../ui";

interface RoomThing { entity: string; name?: string; }
interface KidConfig extends LovelaceCardConfig {
  style?: "survivor" | "blocks";
  part?: "header" | "panels" | "all";
  name?: string;
  room?: RoomThing[];
  /** house lights he may switch (Jonathan 2026-12-28: some lights, as buttons in his panels, not in the 3D house) */
  house?: RoomThing[];
  pc?: { state?: string; played?: string; left?: string; power?: string };
  phone?: string;
  weather?: string;
}

const OUT = new Set(["unavailable", "unknown"]);

/** minutes -> "01:20"; nothing to show -> "--:--" */
function hm(v: string | undefined): string {
  const n = Number(v);
  if (v === undefined || OUT.has(v) || Number.isNaN(n)) return "--:--";
  return `${String(Math.floor(n / 60)).padStart(2, "0")}:${String(Math.round(n % 60)).padStart(2, "0")}`;
}

export class HishoKidCard extends LitElement {
  static properties = { hass: { attribute: false }, config: { attribute: false }, forecast: { state: true } };
  declare hass: HomeAssistant;
  declare config: KidConfig;
  declare forecast: any[];
  private fetched = 0;

  setConfig(config: KidConfig) {
    if (!config) throw new Error("Invalid configuration");
    this.config = config;
  }
  getCardSize() { return this.config?.part === "header" ? 2 : 6; }
  getGridOptions() { return { columns: "full" as const, min_columns: 6 }; }

  private get ids(): string[] {
    const c = this.config;
    return [...[...(c.room ?? []), ...(c.house ?? [])].map((r) => r.entity), c.pc?.state, c.pc?.played, c.pc?.left, c.phone, c.weather].filter(Boolean) as string[];
  }

  protected shouldUpdate(changed: PropertyValues): boolean {
    if (!changed.has("hass") || changed.size > 1) return true;
    const old = changed.get("hass") as HomeAssistant | undefined;
    return !old || this.ids.some((id) => old.states[id] !== this.hass.states[id]);
  }

  connectedCallback() {
    super.connectedCallback();
    this.tick = window.setInterval(() => this.requestUpdate(), 30_000);
  }
  disconnectedCallback() { super.disconnectedCallback(); clearInterval(this.tick); }
  private tick?: number;

  private async loadForecast() {
    const w = this.config.weather;
    if (!w || Date.now() - this.fetched < 30 * 60_000) return;
    this.fetched = Date.now();
    try {
      const r: any = await this.hass.callService("weather", "get_forecasts", { type: "daily" }, { entity_id: w }, false, true);
      this.forecast = (r?.response?.[w]?.forecast ?? []).slice(0, 5);
    } catch { this.forecast = []; }
  }

  private st(id?: string) { return id ? this.hass.states[id] : undefined; }

  private async toggle(id: string) {
    const d = id.split(".")[0];
    if (d === "cover") {
      const open = this.st(id)?.state === "open";
      await this.hass.callService("cover", open ? "close_cover" : "open_cover", {}, { entity_id: id });
    } else if (d === "media_player") {
      await this.hass.callService("media_player", "toggle", {}, { entity_id: id });
    } else {
      await this.hass.callService(d, "toggle", {}, { entity_id: id });
    }
  }

  private async power() {
    const id = this.config.pc?.power;
    if (!id) return;
    if (await confirmDialog(this, "Press your PC's power button?")) await this.hass.callService("button", "press", {}, { entity_id: id });
  }

  private label(id: string, s: any): string {
    if (!s || OUT.has(s.state)) return "offline";
    const d = id.split(".")[0];
    if (d === "cover") return s.state === "open" ? "open" : "closed";
    if (d === "media_player") return s.state;
    return s.state === "on" ? "on" : "off";
  }

  render() {
    if (!this.hass || !this.config) return html``;
    this.loadForecast();
    const blocks = this.config.style === "blocks";
    const part = this.config.part ?? "all";
    return html`<div class=${blocks ? "blocks" : "survivor"}>
      ${part !== "panels" ? (blocks ? this.blocksHeader() : this.survivorHeader()) : nothing}
      ${part !== "header" ? (blocks ? this.blocksPanels() : this.survivorPanels()) : nothing}
    </div>`;
  }

  // ---------------- shared numbers ----------------
  private numbers() {
    const c = this.config, w = this.st(c.weather), pc = c.pc ?? {};
    const played = Number(this.st(pc.played)?.state), left = Number(this.st(pc.left)?.state);
    const share = Number.isFinite(played) && Number.isFinite(left) && played + left > 0 ? played / (played + left) : 0;
    const on = this.st(pc.state)?.state === "on";
    const phone = Number(this.st(c.phone)?.state);
    const { date, time } = localParts(this.hass);
    return { w, played, left, share, on, phone, date, time, pc };
  }

  // ---------------- survivor (Oli) ----------------
  private survivorHeader(): TemplateResult {
    const { w, date, time } = this.numbers();
    const temp = w?.attributes.temperature;
    const status = w ? `${String(w.state).replace(/-/g, " ").toUpperCase()} // ${temp !== undefined ? Math.round(temp) + "°" : "--"}` : "";
    return html`<div class="s-top"><div><h1>WELCOME BACK, ${String(this.config.name ?? "").toUpperCase()}</h1>
        <div class="s-sub">${date.toUpperCase()} // ${status} // SECTOR STATUS: ALL CLEAR</div></div>
      <div class="s-clock">${time.replace(/\s?[AP]M$/i, "")}<small>LOCAL TIME</small></div></div>
      <div class="hazard"></div>`;
  }

  private survivorPanels(): TemplateResult {
    const { share, on, phone, played, left, pc } = this.numbers();
    const room = this.config.room ?? [];
    const first = room[0];
    return html`<div class="s-grid">
      <div class="panel"><i class="rivet"></i><div class="t">MY ROOM <b>● ONLINE</b></div>
        <div class="tiles">${room.map((r) => {
          const s = this.st(r.entity), lab = this.label(r.entity, s), active = ["on", "open", "playing"].includes(lab);
          return html`<button class="tile ${active ? "on" : ""}" @click=${() => this.toggle(r.entity)}>
            <div class="n">${(r.name ?? s?.attributes.friendly_name ?? r.entity).toUpperCase()}</div>
            <div class="s">${lab.toUpperCase()} // TAP</div></button>`;
        })}</div>
        ${first ? html`<button class="btn" @click=${() => this.toggle(first.entity)}>TOGGLE ${(first.name ?? "LIGHT").toUpperCase()}</button>` : nothing}
      </div>
      <div class="panel"><i class="rivet"></i><div class="t">MY RIG <b>${on ? "ONLINE" : "STANDBY"}</b></div>
        <div class="kv"><span>STATUS</span><b>${on ? "UP" : "DOWN"}</b></div>
        <div class="kv"><span>PLAYED TODAY</span><b>${hm(this.st(pc.played)?.state)}</b></div>
        <div class="kv"><span>TIME LEFT</span><b class="warn">${hm(this.st(pc.left)?.state)}</b></div>
        <div class="meter"><i style="width:${Math.round(share * 100)}%"></i></div>
        ${pc.power ? html`<button class="btn" @click=${() => this.power()}>${on ? "POWER" : "BOOT THE RIG"}</button>` : nothing}
      </div>
      <div class="panel"><i class="rivet"></i><div class="t">FIELD REPORT <b>LIVE</b></div>
        ${this.config.phone ? html`<div class="phone ${phone < 25 ? "low" : ""}" @click=${() => moreInfo(this, this.config.phone!)}>
          PHONE ${Number.isFinite(phone) ? Math.round(phone) + "%" : "--"}</div>
          ${phone < 25 ? html`<div class="pwarn">▲ CHARGE BEFORE YOU HEAD OUT</div>` : html`<div class="pok">CHARGED // READY</div>`}` : nothing}
        <div class="wx">${(this.forecast ?? []).map((f) => html`<div>${new Date(f.datetime).toLocaleDateString("en-US", { weekday: "short" }).toUpperCase()}<b>${Math.round(f.temperature)}°</b></div>`)}</div>
      </div>
      ${this.config.house?.length ? html`<div class="panel wide"><i class="rivet"></i><div class="t">BASE LIGHTS <b>${this.config.house.filter((r) => this.st(r.entity)?.state === "on").length} ON</b></div>
        <div class="flicks">${this.config.house.map((r) => {
          const s = this.st(r.entity), lab = this.label(r.entity, s);
          // a black bat-handle toggle with a chrome knurled ring (Jonathan's picture 2026-12-28): the lever flicks over, the lamp glows
          return html`<button class="flick ${lab === "on" ? "on" : ""}" ?disabled=${lab === "offline"} aria-label=${r.name ?? r.entity} @click=${() => this.toggle(r.entity)}>
            <span class="lamp"></span><span class="tog"><span class="lever"></span><span class="collar"></span><span class="ring"></span><span class="body"><i></i><i></i></span><span class="legs"><i></i><i></i></span></span>
            <span class="tag">${(r.name ?? s?.attributes.friendly_name ?? r.entity).toUpperCase()}</span><span class="st">${lab.toUpperCase()}</span></button>`;
        })}</div></div>` : nothing}</div>`;
  }

  // ---------------- blocks (Benji) ----------------
  private blocksHeader(): TemplateResult {
    const { w, date, time } = this.numbers();
    const temp = w?.attributes.temperature;
    return html`<div class="b-top"><div><h1>HI ${String(this.config.name ?? "").toUpperCase()}!</h1>
        <div class="b-sub">${date} · ${w ? String(w.state).replace(/-/g, " ") : ""}${temp !== undefined ? " · " + Math.round(temp) + "°" : ""}</div></div>
      <div class="b-clock">${time.replace(/\s?[AP]M$/i, "")}<small>${(time.match(/[AP]M$/i) ?? [""])[0]}</small></div></div>`;
  }

  private blocksPanels(): TemplateResult {
    const { share, on, pc } = this.numbers();
    const room = this.config.room ?? [];
    const hearts = 10, full = Math.round((1 - share) * hearts);
    const w = this.st(this.config.weather);
    return html`<div class="b-grid">
      <div class="stone"><div class="bar">MY ROOM</div>
        <div class="slots">${room.map((r) => {
          const s = this.st(r.entity), lab = this.label(r.entity, s), active = ["on", "open", "playing"].includes(lab);
          return html`<button class="slot ${active ? "on" : ""}" @click=${() => this.toggle(r.entity)}>
            <span class="pix ${r.entity.split(".")[0]}"></span>${r.name ?? s?.attributes.friendly_name ?? r.entity}<small>${lab}</small></button>`;
        })}</div>
      </div>
      <div class="stone"><div class="bar">MY PC</div>
        <div class="row"><span>PC</span><b>${on ? "On" : "Off"}</b></div>
        <div class="row"><span>Played today</span><b>${hm(this.st(pc.played)?.state)}</b></div>
        <div class="row"><span>Time left</span><b>${hm(this.st(pc.left)?.state)}</b></div>
        <div class="hearts">${Array.from({ length: hearts }, (_, i) => html`<i class="heart ${i < full ? "" : "off"}"></i>`)}</div>
        <div class="xp"><i style="width:${Math.round(share * 100)}%"></i></div><div class="xpl">${Math.round(share * 100)}% OF TODAY'S PLAY USED</div>
        ${pc.power ? html`<button class="gbtn go" @click=${() => this.power()}>POWER</button>` : nothing}
      </div>
      <div class="stone"><div class="bar">WEATHER</div>
        <div class="wx"><b>${w?.attributes.temperature !== undefined ? Math.round(w.attributes.temperature) + "°" : "--"}</b><span>${w ? String(w.state).replace(/-/g, " ") : ""}</span></div>
        <div class="days">${(this.forecast ?? []).map((f) => html`<div class="day">${new Date(f.datetime).toLocaleDateString("en-US", { weekday: "short" }).toUpperCase()}<br>${Math.round(f.temperature)}°</div>`)}</div>
      </div>
      ${this.config.house?.length ? html`<div class="stone wide"><div class="bar">HOUSE LIGHTS</div>
        <div class="levers">${this.config.house.map((r) => {
          const s = this.st(r.entity), lab = this.label(r.entity, s);
          // a redstone lamp over an oak button (Jonathan's picture 2026-12-28): press the button, it sinks in, the lamp lights
          return html`<button class="mlever ${lab === "on" ? "on" : ""}" ?disabled=${lab === "offline"} aria-label=${r.name ?? r.entity} @click=${() => this.toggle(r.entity)}>
            <span class="rlamp"></span><span class="wall"><span class="oak"><span class="top"></span><span class="side"></span><span class="face"></span></span></span>
            <span class="sign">${r.name ?? s?.attributes.friendly_name ?? r.entity}</span></button>`;
        })}</div></div>` : nothing}</div>`;
  }

  static styles = css`
    :host { display: block; }
    button { font: inherit; cursor: pointer; }
    /* survivor */
    .survivor { font-family: 'Share Tech Mono', monospace; color: #d8d3c6; }
    .s-top { display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; }
    .survivor h1 { font-family: Teko, sans-serif; font-weight: 600; font-size: clamp(44px, 6vw, 76px); line-height: .85; margin: 0; letter-spacing: 3px;
      color: #ece6d6; text-shadow: 0 0 18px rgba(63,224,197,.35), 2px 0 0 rgba(232,80,60,.6), -2px 0 0 rgba(63,224,197,.6); }
    .s-sub { color: #E88A3A; letter-spacing: 3px; font-size: 13px; margin-top: 8px; }
    .s-clock { font-family: Teko, sans-serif; font-size: clamp(56px, 7vw, 84px); line-height: .8; color: #ece6d6; text-align: right; }
    .s-clock small { display: block; font-family: 'Share Tech Mono', monospace; font-size: 13px; color: #3FE0C5; letter-spacing: 3px; }
    .hazard { height: 10px; background: repeating-linear-gradient(135deg, #E8A33A 0 14px, #111 14px 28px); opacity: .85; margin: 8px 0 4px; }
    .s-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 18px; }
    .panel { position: relative; padding: 16px 18px 18px; border: 1px solid #2c3d3a; background:
      radial-gradient(ellipse at 20% 0%, rgba(232,138,58,.10), transparent 60%),
      repeating-linear-gradient(0deg, rgba(255,255,255,.015) 0 2px, transparent 2px 4px),
      linear-gradient(160deg, rgba(28,38,38,.92), rgba(14,20,21,.94)); }
    .panel::before, .panel::after { content: ""; position: absolute; width: 22px; height: 22px; border: 0 solid #E88A3A; }
    .panel::before { left: -2px; top: -2px; border-width: 3px 0 0 3px; } .panel::after { right: -2px; bottom: -2px; border-width: 0 3px 3px 0; }
    .rivet { position: absolute; right: 10px; top: 10px; width: 6px; height: 6px; border-radius: 50%; background: #55605d; }
    .t { font-size: 13px; letter-spacing: 3px; color: #7f8f8c; margin-bottom: 10px; display: flex; justify-content: space-between; padding-right: 14px; }
    .t b { color: #3FE0C5; font-weight: 400; }
    .tiles { display: flex; gap: 12px; flex-wrap: wrap; }
    .wide { grid-column: 1 / -1; }
    .tiles.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); }
    .tile:disabled, .slot:disabled { opacity: .45; cursor: default; }
    /* Oli: flick switches */
    .flicks { display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 14px; }
    .flick { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 6px 10px; color: inherit;
      border: 1px solid #263532; background: rgba(5,9,9,.55); }
    .flick:disabled { opacity: .4; cursor: default; }
    .flick .lamp { width: 14px; height: 14px; border-radius: 50%; background: radial-gradient(circle at 35% 35%, #5a3a22, #1e140c); border: 2px solid #3a3a36; }
    .flick.on .lamp { background: radial-gradient(circle at 35% 35%, #ffe3b0, #E88A3A 60%, #a3521b); box-shadow: 0 0 14px 3px rgba(232,138,58,.7); }
    .tog { position: relative; width: 72px; height: 104px; }
    .tog .lever { position: absolute; left: 29px; top: 4px; width: 14px; height: 48px; transform-origin: 50% 100%; transform: rotate(-22deg);
      transition: transform .12s cubic-bezier(.5,1.8,.5,1); clip-path: polygon(8% 0, 92% 0, 78% 100%, 22% 100%); border-radius: 3px 3px 0 0;
      background: linear-gradient(90deg, #050505, #3a3a3a 35%, #0d0d0d 60%, #000); }
    .flick.on .tog .lever { transform: rotate(22deg); }
    .tog .collar { position: absolute; left: 22px; top: 44px; width: 28px; height: 16px; border-radius: 3px;
      background: repeating-linear-gradient(0deg, #111 0 2px, #2b2b2b 2px 4px); box-shadow: inset 2px 0 0 #333, inset -2px 0 0 #000; }
    .tog .ring { position: absolute; left: 13px; top: 56px; width: 46px; height: 14px; border-radius: 50%;
      background: repeating-linear-gradient(90deg, #f4f4f4 0 2px, #9a9a9a 2px 4px); box-shadow: 0 2px 0 #5c5c5c, inset 0 -3px 4px rgba(0,0,0,.35); }
    .tog .body { position: absolute; left: 6px; top: 64px; width: 60px; height: 30px; border-radius: 3px;
      background: linear-gradient(180deg, #1c1c1c, #070707); box-shadow: inset 0 2px 0 #2e2e2e, 0 3px 6px rgba(0,0,0,.7); }
    .tog .body i { position: absolute; top: 12px; width: 7px; height: 7px; border-radius: 50%; background: #000; box-shadow: inset 0 1px 0 #333; }
    .tog .body i:first-child { left: 14px; } .tog .body i:last-child { right: 14px; }
    .tog .legs i { position: absolute; top: 94px; width: 10px; height: 10px; background: linear-gradient(90deg, #8f8f8f, #e2e2e2, #8f8f8f); }
    .tog .legs i:first-child { left: 22px; } .tog .legs i:last-child { left: 40px; }
    .flick .tag { font-family: Teko, sans-serif; font-size: 20px; line-height: 1; color: #ece6d6; letter-spacing: 1px; text-align: center;
      background: #12191a; border: 1px solid #2c3d3a; padding: 3px 8px 1px; min-height: 18px; }
    .flick .st { font-size: 11px; letter-spacing: 3px; color: #7f8f8c; } .flick.on .st { color: #E88A3A; }
    /* Benji: redstone lamp over an oak button */
    .levers { display: grid; grid-template-columns: repeat(auto-fill, minmax(112px, 1fr)); gap: 14px; padding: 14px; }
    .mlever { display: flex; flex-direction: column; align-items: center; gap: 0; border: none; background: none; padding: 0; color: #2b2b2b;
      -webkit-tap-highlight-color: transparent; }
    .mlever:disabled { opacity: .4; cursor: default; }
    .rlamp { width: 56px; height: 56px; border: 3px solid #1f1f1f;
      background: repeating-linear-gradient(0deg, transparent 0 13px, rgba(0,0,0,.35) 13px 14px), repeating-linear-gradient(90deg, transparent 0 13px, rgba(0,0,0,.35) 13px 14px),
        radial-gradient(circle at 50% 50%, #7a3a1a 0 30%, #4a2412 31% 100%); box-shadow: inset 4px 4px 0 #6b3a20, inset -4px -4px 0 #2a140a; }
    .mlever.on .rlamp { background: repeating-linear-gradient(0deg, transparent 0 13px, rgba(120,60,0,.45) 13px 14px), repeating-linear-gradient(90deg, transparent 0 13px, rgba(120,60,0,.45) 13px 14px),
        radial-gradient(circle at 50% 50%, #fff4b0 0 30%, #ffc23a 31% 100%); box-shadow: inset 4px 4px 0 #fff0a0, inset -4px -4px 0 #c97a12, 0 0 22px 6px rgba(255,200,60,.75); }
    .wall { position: relative; width: 56px; height: 56px; border: 3px solid #1f1f1f; border-top: none;
      background: conic-gradient(from 90deg at 50% 50%, #8a8a8a 0 25%, #6e6e6e 0 50%, #7c7c7c 0 75%, #5f5f5f 0) 0 0 / 14px 14px, #7a7a7a;
      box-shadow: inset 3px 3px 0 rgba(255,255,255,.2), inset -3px -3px 0 rgba(0,0,0,.3); }
    /* the oak button: a face with a top and a side, so it stands out of the wall; pressing pushes it in */
    .oak { position: absolute; left: 8px; top: 20px; width: 34px; height: 22px; --d: 9px; transition: transform .08s; }
    .oak .face { position: absolute; inset: 0; transform: translate(0, 0);
      background: linear-gradient(180deg, #c19a5b 0 30%, #a9824a 30% 45%, #8a6534 45% 62%, #b48d52 62% 100%);
      box-shadow: inset 2px 0 0 #d2ad6c, inset 0 -2px 0 #7a5a2e; }
    .oak .top { position: absolute; left: 0; top: calc(-1 * var(--d)); width: 100%; height: var(--d); transform-origin: 0 100%; transform: skewX(-45deg);
      background: linear-gradient(90deg, #d9b97c, #c9a465); }
    .oak .side { position: absolute; left: 100%; top: 0; width: var(--d); height: 100%; transform-origin: 0 0; transform: skewY(-45deg);
      background: linear-gradient(180deg, #7d5b2c, #5e4320); }
    .oak .top, .oak .side { transition: width .08s, height .08s, top .08s; }
    .mlever:not(:disabled):active .oak { --d: 2px; transform: translate(-3px, 3px); }
    .sign { margin-top: 8px; width: 100%; font-size: 14px; font-weight: 700; text-align: center; padding: 4px 2px; color: #3b2410;
      background: #c79a5a; border: 3px solid #5a3a1c; box-shadow: inset 2px 2px 0 #e0bb7d; }
    .tile { flex: 1; min-width: 120px; text-align: left; border: 1px solid #2c3d3a; background: rgba(5,9,9,.6); padding: 12px; color: inherit; }
    .tile.on { border-color: #3FE0C5; box-shadow: 0 0 12px rgba(63,224,197,.25) inset; }
    .tile .n { font-family: Teko, sans-serif; font-size: 30px; line-height: 1; color: #ece6d6; }
    .tile .s { font-size: 11px; letter-spacing: 2px; color: #7f8f8c; } .tile.on .s { color: #3FE0C5; }
    .kv { display: flex; justify-content: space-between; align-items: baseline; border-bottom: 1px dashed #263532; padding: 7px 0; }
    .kv span { font-size: 12px; letter-spacing: 2px; color: #7f8f8c; } .kv b { font-family: Teko, sans-serif; font-size: 30px; font-weight: 500; color: #ece6d6; }
    .kv b.warn { color: #E88A3A; }
    .meter { height: 8px; background: #0a0f10; border: 1px solid #2c3d3a; margin-top: 10px; }
    .meter i { display: block; height: 100%; background: linear-gradient(90deg, #3FE0C5, #E88A3A); }
    .btn { display: block; width: 100%; margin-top: 14px; font-family: Teko, sans-serif; font-size: 30px; letter-spacing: 4px; color: #E88A3A;
      border: 1px solid #E88A3A; background: repeating-linear-gradient(135deg, rgba(232,138,58,.12) 0 10px, transparent 10px 20px); padding: 6px 0; }
    .phone { font-family: Teko, sans-serif; font-size: 58px; line-height: 1; color: #ece6d6; cursor: pointer; }
    .phone.low { color: #E8503C; text-shadow: 0 0 14px rgba(232,80,60,.5); }
    .pwarn { font-size: 12px; letter-spacing: 3px; color: #E8503C; } .pok { font-size: 12px; letter-spacing: 3px; color: #3FE0C5; }
    .survivor .wx { display: flex; gap: 10px; margin-top: 12px; }
    .survivor .wx div { flex: 1; border: 1px solid #263532; text-align: center; padding: 6px 0; font-size: 12px; color: #7f8f8c; }
    .survivor .wx b { display: block; font-family: Teko, sans-serif; font-size: 24px; color: #ece6d6; }
    /* blocks */
    .blocks { font-family: 'Pixelify Sans', sans-serif; color: #2b2b2b; }
    .b-top { display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; }
    .blocks h1 { font-family: 'Press Start 2P', monospace; font-size: clamp(22px, 3vw, 34px); margin: 0; color: #fff;
      text-shadow: 4px 4px 0 #3a3a3a, -2px -2px 0 #3a3a3a; }
    .b-sub { font-size: 20px; color: #fff; text-shadow: 2px 2px 0 #2b2b2b; margin-top: 10px; }
    .b-clock { font-family: 'Press Start 2P', monospace; font-size: clamp(26px, 3.4vw, 40px); color: #FFE45C; text-shadow: 4px 4px 0 #6b4a00; }
    .b-clock small { font-size: 16px; margin-left: 6px; }
    .b-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; }
    .stone { padding: 0 0 16px; border: 4px solid #1f1f1f; box-shadow: inset 4px 4px 0 #fff, inset -4px -4px 0 #555; background:
      repeating-linear-gradient(90deg, rgba(0,0,0,.05) 0 8px, transparent 8px 16px), repeating-linear-gradient(0deg, rgba(255,255,255,.06) 0 8px, transparent 8px 16px), #c6c6c6; }
    .bar { background: repeating-linear-gradient(90deg, #9c6b3b 0 30px, #8a5d32 30px 32px), #9c6b3b; border-bottom: 4px solid #5a3a1c;
      font-family: 'Press Start 2P', monospace; font-size: 12px; color: #fff; text-shadow: 2px 2px 0 #3b2410; padding: 12px 14px; }
    .slots { display: flex; flex-wrap: wrap; gap: 10px; padding: 14px; }
    .slot { width: 110px; height: 104px; border: none; background: #8b8b8b; box-shadow: inset 4px 4px 0 #373737, inset -4px -4px 0 #fff;
      display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; font-size: 15px; font-weight: 600; color: #2b2b2b; }
    .slot small { font-size: 12px; font-weight: 400; } .slot.on { background: #a7d07c; }
    .pix { width: 32px; height: 32px; background: #555; box-shadow: inset -6px -6px 0 rgba(0,0,0,.25); }
    .pix.light, .pix.switch { background: #FFE45C; } .pix.light.dim { background: #6b6b4a; } .pix.media_player { background: #3a3a3a; box-shadow: inset 6px 6px 0 #7fd7ff; } .pix.cover { background: #9c6b3b; }
    .row { display: flex; justify-content: space-between; padding: 8px 16px; font-size: 20px; } .row b { font-weight: 700; }
    .hearts { display: flex; gap: 4px; padding: 6px 16px; }
    .heart { width: 22px; height: 20px; background: #E0312F; box-shadow: inset -3px -3px 0 #8f1514;
      clip-path: polygon(25% 0, 45% 0, 50% 15%, 55% 0, 75% 0, 100% 25%, 100% 50%, 50% 100%, 0 50%, 0 25%); }
    .heart.off { background: #4a4a4a; box-shadow: none; }
    .xp { margin: 10px 16px 0; height: 16px; background: #2b2b2b; border: 3px solid #1f1f1f; }
    .xp i { display: block; height: 100%; background: linear-gradient(#b6ff6a, #5fd42c); }
    .xpl { font-family: 'Press Start 2P', monospace; font-size: 10px; color: #2f6b12; padding: 6px 16px; }
    .gbtn { margin: 12px 16px 0; font-family: 'Press Start 2P', monospace; font-size: 11px; color: #fff; border: none; padding: 12px 16px;
      background: #6f6f6f; box-shadow: inset 3px 3px 0 #a9a9a9, inset -3px -3px 0 #3c3c3c, 0 0 0 3px #1f1f1f; text-shadow: 2px 2px 0 #3c3c3c; }
    .gbtn.go { background: #4c9a2a; box-shadow: inset 3px 3px 0 #79c64f, inset -3px -3px 0 #2c5e15, 0 0 0 3px #1f1f1f; }
    .blocks .wx { display: flex; align-items: baseline; gap: 14px; padding: 14px 16px; } .blocks .wx b { font-size: 34px; } .blocks .wx span { font-size: 20px; }
    .days { display: flex; gap: 8px; padding: 0 16px; }
    .day { flex: 1; background: #8b8b8b; box-shadow: inset 3px 3px 0 #373737, inset -3px -3px 0 #fff; text-align: center; padding: 8px 0; font-size: 15px; font-weight: 600; }
  `;
}
