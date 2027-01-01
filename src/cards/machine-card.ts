// hisho-machine-card: one machine in full: readings, services, its add-on buttons, power, maintenance.
import { html } from "lit";
import { HishoCard } from "../base";
import type { HassEntity } from "../hass";
import { allowed, available, entities, entity, entityId, findDevice, friendly } from "../model";
import { moreInfo, press, runAction, toggle } from "../actions";
import { pct, stateClass } from "../styles";
import { machineIcon, RING_READINGS, sparkReading, usageLines, usageWarnings } from "./fleet-card";
import "../spark";
import { setupLink } from "./addon-card";
import { icon, ring } from "../ui";
import { mdiPower, mdiPowerSleep, mdiWrenchOutline } from "@mdi/js";

/** A service's chip (tone, words). Home Assistant having nothing for it, or Hisho not able to ask, is
 * grey "no data", never a red "stopped"; a job Semaphore runs reads by its last run. */
export function serviceChip(s: HassEntity, timeZone?: string | null): [string, string] {
  if (!available(s)) return ["off", "no data"];
  const st: string = s.attributes.state ?? "";
  if (st === "probe-error") return ["off", "no data"];
  if (s.attributes.kind === "scheduled") {
    if (s.state === "on") {
      const ran = s.attributes.last_run ? new Date(s.attributes.last_run).toLocaleTimeString("en-US",
        { hour: "numeric", minute: "2-digit", timeZone: timeZone || undefined }) : "";
      return ["ok", ran ? `ok · ran ${ran}` : st === "waiting-for-first-run" ? "waiting for its first run" : "ok"];
    }
    if (st.startsWith("missed")) return ["bad", "missed"];
    if (st === "not-scheduled") return ["warn", "not scheduled"];
    return ["bad", "failed"];
  }
  return s.state === "on" ? ["ok", "running"] : ["bad", st || "stopped"];
}

export class HishoMachineCard extends HishoCard {
  static getStubConfig(hass: any) {
    const first = hass ? Object.values(hass.devices ?? {}).find((d: any) => d.model && d.via_device_id) : undefined;
    return { type: "custom:hisho-machine-card", machine: (first as any)?.name ?? "" };
  }

  setConfig(config: any) {
    if (!config?.machine) throw new Error("Say which machine: machine: <name>");
    super.setConfig(config);
  }

  protected body() {
    const hass = this.hass;
    const m = findDevice(hass, this.config.machine, "machine");
    if (!m) return html`<ha-card><div class="empty">No Hisho machine named ${this.config.machine}.</div></ha-card>`;
    const state = entity(hass, m, "machine_state");
    const target: string = state?.attributes.machine ?? m.name;
    const can = allowed(hass);
    const power: string[] = state?.attributes.power ?? [];
    const grids: any[] = state?.attributes.grids ?? [];
    // an add-on that gives a routing grid for this machine shows the grid instead of its rows
    const gridded = new Set(grids.map((g: any) => `${g.addon}|${g.entry}`));
    const items: any[] = (state?.attributes.items ?? []).filter((it: any) => !gridded.has(`${it.addon}|${it.entry}`));
    const units = entities(hass, m, "unit");
    const restarts = entities(hass, m, "restart_unit");
    const services = entities(hass, m, "service");
    const maint = entityId(m, "maintenance");
    const row = (key: string, label: string) => {
      const s = entity(hass, m, key);
      return available(s) ? html`<div class="row spread kvrow"><span class="muted">${label}</span>
        <span>${s.state}${s.attributes.unit_of_measurement ? " " + s.attributes.unit_of_measurement : ""}</span></div>` : "";
    };
    const isOn = entity(hass, m, "online")?.state === "on";
    const spark = sparkReading(m);
    const tone = stateClass(state?.state);
    const warns = usageWarnings(hass, m);
    const use = usageLines(hass, m);
    const readings = RING_READINGS
      .map(([label, key]) => [label, pct(entity(hass, m, key)?.state)] as const)
      .filter((r): r is readonly [string, number] => r[1] !== undefined);
    return this.frame(html`<div class="mcard"><div class="mleft">
      <div class="mhead" style="margin-bottom:14px">
        <span class="bubble ${isOn ? (tone === "ok" ? "accent" : tone) : "off"}">${icon(machineIcon(m), "")}</span>
        <span class="grow"><span class="name">${this.config.title ?? m.name}</span>
          ${state?.attributes.role ? html`<span class="muted ellipsis sub">${state.attributes.role}</span>` : ""}</span>
        <span class="chip ${tone}">${state?.state ?? "unknown"}${state?.state === "up" && state.attributes.running ? ` · ${state.attributes.running}` : ""}</span>
      </div>
      ${readings.length ? html`<div class="rings" style="margin-bottom:12px;max-width:420px">${readings.map(([label, v]) => ring(label, v))}</div>` : ""}
      ${warns.length ? html`<div class="detail" style="color:var(--hisho-warn);margin-bottom:8px">⚠ ${warns.join(" · ")}</div>` : ""}
      ${use.claude ? html`<div class="row spread kvrow"><span class="muted">Claude</span><span>${use.claude}</span></div>` : ""}
      ${use.apps ? html`<div class="row spread kvrow"><span class="muted">Most memory</span><span style="text-align:right">${use.apps}</span></div>` : ""}
      ${row("load", "Load")}
      ${row("awake", "Parking")} ${row("jobs_running", "Jobs running")} ${row("jobs_queued", "Jobs queued")}
      ${row("containers_running", "Containers")} ${row("sync_connected", "Sync")}
      <div class="row" style="margin-top:8px">
        ${power.includes("wake") && can.has("machine.wake")
          ? html`<button class="act" @click=${() => runAction(this, hass, "machine.wake", target)}>${icon(mdiPower, "")}Wake</button>` : ""}
        ${power.includes("park") && can.has("machine.park")
          ? html`<button class="act danger" @click=${() => runAction(this, hass, "machine.park", target, {},
              `Park ${m.name}? It powers off until something needs it.`)}>${icon(mdiPowerSleep, "")}Park</button>` : ""}
        ${power.includes("linux") && state?.attributes.running === "Windows" && can.has("machine.linux")
          ? html`<button class="act" @click=${() => runAction(this, hass, "machine.linux", target, {},
              `Restart ${m.name} into Linux? Windows closes in 1 minute: save your work first.`)}>${icon(mdiPower, "")}Restart to Linux</button>` : ""}
        ${maint ? html`<button class="act ${hass.states[maint]?.state === "on" ? "brown" : ""}" @click=${() => {
            const on = hass.states[maint]?.state === "on";
            toggle(this, hass, maint, !on, on ? undefined : `Put ${m.name} in maintenance? Its alerts are held and its VM shuts down.`);
          }}>${icon(mdiWrenchOutline, "")}${hass.states[maint]?.state === "on" ? "End maintenance" : "Maintenance"}</button>` : ""}
      </div>
      ${spark ? html`<div class="eyebrow" style="margin-top:18px">${spark[1]} · last 24 hours</div>
        <hisho-spark .hass=${hass} .entity=${spark[0]} .min=${0} .max=${100} style="height:56px"></hisho-spark>` : ""}
      </div><div class="mright">
      ${services.length || units.length ? html`<div class="eyebrow">Services</div>` : ""}
      <ul class="list">
        ${services.map((s) => {
          const [tone, text] = serviceChip(s, hass.config?.time_zone);
          return html`<li><div class="row spread"><span>${friendly(s, m)}</span>
          <span class="chip ${tone}" title=${s.attributes.state ?? ""}>${text}</span></div></li>`;
        })}
        ${units.map((u) => {
          const label = friendly(u, m);
          const restart = restarts.find((r) => friendly(r, m) === `Restart ${label}`);
          const unitState = u.state;
          return html`<li><div class="row spread"><span>${label}</span><span class="row">
            ${available(u) ? html`<button class="act ${u.state === "on" ? "danger" : ""}" @click=${() =>
              toggle(this, hass, u.entity_id, u.state !== "on", u.state === "on" ? `Stop ${label} on ${m.name}?` : undefined)}>
              ${u.state === "on" ? "Stop" : "Start"}</button>` : html`<span class="muted">${unitState}</span>`}
            ${restart ? html`<button class="act" @click=${() => press(this, hass, restart.entity_id)}>Restart</button>` : ""}
          </span></div></li>`;
        })}
      </ul>
      ${grids.map((g: any) => this.routeGrid(g, can.has("device.press")))}
      ${items.length ? html`<div class="eyebrow" style="margin-top:18px">From add-ons</div>` : ""}
      <ul class="list">${items.map((it) => html`<li>
        <div class="row spread"><span>${it.name}</span><span class="chip ${stateClass(it.state)}">${it.state}</span></div>
        ${it.facts?.length ? html`<div class="detail">${it.facts.join(" · ")}</div>` : ""}
        ${can.has("device.press") && it.actions?.length ? html`<div class="row">${it.actions.map((a: any) => setupLink(hass, a) ?? html`
          <button class="act ${a.danger ? "danger" : ""}" @click=${() => runAction(this, hass, "device.press", it.addon,
            { entry: it.entry, item: it.id, action: a.id },
            a.danger ? `${a.label}: ${it.name} on ${m.name}?` : a.setup ? a.confirm : undefined)}>${a.label}</button>`)}</div>` : ""}
      </li>`)}</ul>
    </div></div>
      <button class="link" style="margin-top:12px;font-size:0.86em" @click=${() => state && moreInfo(this, state.entity_id)}>History…</button>`);
  }

  // A routing grid (the Wireless Hub, Dante Controller style): devices are rows, machines are columns. A lit
  // cell is where the device is in use, a dashed one its home (the hub), and a button sends it there; a machine's
  // "all here" moves everything. Presses go through hisho.run_action device.press, like the add-on's rows.
  private routeGrid(g: any, canPress: boolean) {
    const hass = this.hass;
    const cols: any[] = g.columns ?? [];
    const send = (item: string, action: string) => runAction(this, hass, "device.press", g.addon, { entry: g.entry, item, action });
    return html`<div class="eyebrow" style="margin-top:18px">${g.title ?? "Routing"}</div>
      <div class="rg" style="--rg-cols:${cols.length}">
        <div class="rg-row rg-head"><span></span>${cols.map((c) => html`<span>
          <span class="chip ${stateClass(c.state)}">${c.name}</span>
          ${canPress && c.state === "up" && c.action ? html`<button class="act" @click=${() => send(c.item, c.action)}>all here</button>` : ""}</span>`)}</div>
        ${(g.groups ?? []).map((gr: any) => html`<div class="rg-group">${gr.title}${gr.sub ? html` · ${gr.sub}` : ""}</div>
          ${(gr.rows ?? []).map((r: any) => html`<div class="rg-row"><span>${r.name}<br><span class="muted">${r.kind ?? ""}</span></span>
            ${cols.map((c) => {
              const cell = (r.cells ?? {})[c.id] ?? {};
              const cls = `rg-cell${cell.here ? " rg-here" : ""}${cell.home ? " rg-home" : ""}`;
              if (cell.action && canPress) return html`<button class=${cls} @click=${() => send(r.item, cell.action)}>${cell.home ? "home" : "send"}</button>`;
              return html`<span class="${cls}${cell.here ? "" : " rg-off"}">${cell.here ? "● here" : cell.home ? "home" : "—"}</span>`;
            })}</div>`)}`)}
      </div>`;
  }
}
