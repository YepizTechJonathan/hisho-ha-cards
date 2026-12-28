// The house as the Home card shows it (Jonathan 2026-12-17, design "B · By kind" in Penpot team Hisho > Home
// controller > House controls): every light, shade, thermostat, door, TV/speaker, camera and scene Home Assistant
// has, picked from its registries the way HA's own Overview does, so a new light shows up by itself. Left out:
// what isn't a house control (network gear LEDs, tablet screens, a remote's backlight), Plex clients and the extra
// copies HA keeps of one TV or SHIELD.
import type { HassEntity, HomeAssistant } from "./hass";

export interface HomeThing {
  entity_id: string;
  name: string;
  room: string;
  floor: string;
  state: string;
  on: boolean;
  out: boolean;          // not answering (unavailable / unknown)
  s: HassEntity;
}

export interface HomeComputer {
  entity_id: string;        // its Hisho state sensor
  name: string;
  room: string;
  /** Hisho's word for it: up, off, parked... */
  state: string;
  on: boolean;
  pc: boolean;
  wake?: string;            // its Wake button
  machine: string;          // Hisho's name, for machine.shutdown
  shutdown: boolean;        // Hisho can shut it down (admins only, asked first)
}

export interface HomeModel {
  lights: HomeThing[];
  shades: HomeThing[];
  climate: HomeThing[];
  locks: HomeThing[];
  garage: HomeThing[];
  media: HomeThing[];
  cameras: HomeThing[];
  scenes: HomeThing[];
  /** plugs, vents, the desk, a remote's activities...: every other switch that does something in the house */
  switches: HomeThing[];
  /** Hisho's machines: PCs, then the server room (Hisho's own machine sensors and Wake buttons) */
  computers: HomeComputer[];
  floors: string[];      // in order (by level), "" for things in no area
}

export interface HomeOptions {
  /** entity ids to leave out */
  hide?: string[];
  /** entity ids to show even if Hisho would leave them out */
  show?: string[];
  /** better names: {entity_id: name} */
  names?: Record<string, string>;
  /** a machine shown on its own (his Main PC), left out of Computers */
  skipMachine?: string;
}

const OUT = new Set(["unavailable", "unknown"]);
// a light entity that is really a status LED or a screen, not a room's light
const NOT_A_LIGHT = /\b(led|leds|backlight|screen|ring|flashlight|indicator|status light)\b/i;
// a switch that is a light (its own name or its device's says so), not its settings
const LIGHT_SWITCH = /light|lamp|lights/i;
const SWITCH_SETTING = /enable|input lock|flashlight|night mode|disable|moonlight/i;
const GARAGE = /garage[-_ ]?door/i;
const MODEL = /webos|oled|shield|google mini|^\[/i;
// a wall relay (Shelly) in a room is a light unless its name says it is something else (2026-12-17: Overhead, Vanity,
// Counter... were missed because their names don't say "light")
const NOT_A_LIGHT_RELAY = /vent|fan|power|plug|outlet|pump|heater|unused/i;   // Side Door is a light (Jonathan 12-17)
const RELAYS = new Set(["shelly"]);
// Christmas plugs are lights over Christmas (Jonathan 2026-12-28), until a plug is moved and renamed
const XMAS = /christmas|xmas/i;
// switches from these are house things; anything else (the X32 mixer's 576, Hisho's maintenance, network gear) is not
const SWITCH_PLATFORMS = new Set(["shelly", "mqtt", "unfoldedcircle", "ef_ble", "tplink", "tuya", "zha", "matter",
  "sonoff", "kasa", "tasmota", "wemo", "smartthings", "switchbot", "meross", "input_boolean"]);
const SWITCH_NOISE = /unused|maintenance|agent|screen|mic\b|mic |music assistant|read aloud|wake word|voice satellite|own sounds|dante|mode$|reserve|usb ports|dc 12v|now playing|screensaver|moonlight|gate|camera enabled|pikaraoke|hisho|finance|backup|permit join|leds?\b|night mode/i;
const ASK_FIRST = /ac ports|ecoflow|outlet|rack|server/i;

function deviceOf(hass: HomeAssistant, id: string) {
  const d = hass.entities[id]?.device_id;
  return d ? hass.devices[d] : undefined;
}

function areaOf(hass: HomeAssistant, id: string): string | undefined {
  return (hass.entities[id] as any)?.area_id ?? deviceOf(hass, id)?.area_id ?? undefined;
}

function floorOf(hass: HomeAssistant, area: string | undefined): { name: string; level: number } {
  const a = area ? (hass.areas?.[area] as any) : undefined;
  const f = a?.floor_id ? hass.floors?.[a.floor_id] : undefined;
  return f ? { name: f.name, level: f.level ?? 0 } : { name: "", level: 99 };
}

/** A name a person would say: the one he gave it, else the device's, without HA's model numbers and copies' "+". */
export function niceName(hass: HomeAssistant, id: string, room: string): string {
  const s = hass.states[id];
  const dev = deviceOf(hass, id);
  let n = String(s?.attributes.friendly_name ?? dev?.name_by_user ?? dev?.name ?? id.split(".")[1]);
  if (id.startsWith("media_player.")) {
    if (/webos|oled|\btv\b/i.test(n) && room) return `${room} TV`;
    if (/shield/i.test(n) && room) return `${room} SHIELD`;
    if (/google mini|nest|speaker/i.test(n) && room) return `${room} speaker`;
  }
  if (id.startsWith("camera.") && /channel|fluent|clear|balanced/i.test(n)) {
    n = String(dev?.name_by_user ?? dev?.name ?? n).replace(/^Manufacturer\s+/i, "");
    if (/^(reolink|rlc|cx\d)/i.test(n) && room) n = `${room} camera`;
  }
  n = n.replace(/\s*\+$/, "").replace(/\s+Media Player$/i, "").replace(/[_-]/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2").replace(/\s+/g, " ").trim();          // BackYardLight -> Back Yard Light
  if (id.startsWith("cover.")) {
    n = n.replace(/window covering/i, "shade");
    // the room is under the name already: "Bedroom Big shade" -> "Big shade", but "Office shade" stays
    if (room && n.toLowerCase().startsWith(room.toLowerCase() + " ") && n.slice(room.length).trim().split(" ").length > 1) {
      n = n.slice(room.length).trim();
    }
  }
  if ((id.startsWith("light.") || id.startsWith("switch.")) && !/light|lamp/i.test(n) && !GARAGE.test(n) && !NOT_A_LIGHT.test(n) && !XMAS.test(n)) n += " light";   // "Laundry Room light"
  return n[0] ? n[0].toUpperCase() + n.slice(1) : n;
}

function thing(hass: HomeAssistant, id: string, names: Record<string, string>, onWhen: (s: HassEntity) => boolean): HomeThing {
  const s = hass.states[id];
  const area = areaOf(hass, id);
  const room = area ? hass.areas?.[area]?.name ?? "" : "";
  return {
    entity_id: id, name: names[id] ?? niceName(hass, id, room), room, floor: floorOf(hass, area).name,
    state: s.state, on: onWhen(s), out: OUT.has(s.state), s,
  };
}

export function homeModel(hass: HomeAssistant, opts: HomeOptions = {}): HomeModel {
  const hide = new Set(opts.hide ?? []);
  const show = new Set(opts.show ?? []);
  const names = opts.names ?? {};
  const ids = Object.keys(hass.states).filter((id) => {
    if (hide.has(id)) return false;
    if (show.has(id)) return true;
    const reg = hass.entities[id];
    if (reg?.hidden) return false;
    // a camera's floodlight is a "config" switch in HA, but it is a light he switches
    return !reg?.entity_category || (id.startsWith("switch.") && /\blight$/i.test(String(hass.states[id].attributes.friendly_name ?? "")));
  });
  const domain = (d: string) => ids.filter((id) => id.startsWith(d + "."));
  const make = (id: string, onWhen: (s: HassEntity) => boolean) => thing(hass, id, names, onWhen);
  const isOn = (s: HassEntity) => s.state === "on";
  const nameish = (id: string) => `${hass.states[id].attributes.friendly_name ?? ""} ${deviceOf(hass, id)?.name ?? ""}`;
  const platform = (id: string) => hass.entities[id]?.platform ?? (id.startsWith("input_boolean.") ? "input_boolean" : "");
  const isRelayLight = (id: string) => RELAYS.has(platform(id)) && !!areaOf(hass, id)
    && !NOT_A_LIGHT_RELAY.test(nameish(id)) && !GARAGE.test(nameish(id));

  const lights = [
    ...domain("light").filter((id) => show.has(id) || !NOT_A_LIGHT.test(nameish(id))),
    ...domain("switch").filter((id) => show.has(id) || ((LIGHT_SWITCH.test(nameish(id)) || isRelayLight(id) || XMAS.test(nameish(id)))
      && !SWITCH_SETTING.test(String(hass.states[id].attributes.friendly_name ?? id)) && !GARAGE.test(nameish(id)))),
  ].map((id) => make(id, isOn));
  // a light that has never answered (no area, unavailable) is a leftover, not a light he uses
  const lightsShown = lights.filter((l) => show.has(l.entity_id) || !(l.out && !l.room));

  const covers = domain("cover").map((id) => make(id, (s) => s.state === "open" || s.state === "opening"));
  const garageCover = covers.filter((c) => c.s.attributes.device_class === "garage" || GARAGE.test(nameish(c.entity_id)));
  const shades = covers.filter((c) => !garageCover.includes(c));
  const garage = [...garageCover,
    ...domain("switch").filter((id) => GARAGE.test(nameish(id)) && !SWITCH_SETTING.test(String(hass.states[id].attributes.friendly_name ?? "")))
      .map((id) => make(id, isOn))];

  const taken = new Set([...lights, ...garage].map((t) => t.entity_id));
  const switches = [...domain("switch"), ...domain("input_boolean"), ...domain("fan")]
    .filter((id) => !taken.has(id) && (show.has(id) || (
      (id.startsWith("fan.") ? !hass.states[`climate.${id.slice(4)}`] : SWITCH_PLATFORMS.has(platform(id)))
      && !SWITCH_NOISE.test(nameish(id)) && !SWITCH_SETTING.test(String(hass.states[id].attributes.friendly_name ?? ""))
      && (platform(id) !== "ef_ble" || /ac ports/i.test(nameish(id))))))
    .map((id) => {
      const t = make(id, isOn);
      // niceName adds " light" to a switch; these are not lights
      if (!/light|lamp/i.test(String(hass.states[id].attributes.friendly_name ?? ""))) t.name = t.name.replace(/ light$/, "");
      if (/^ac ports$/i.test(t.name.replace(/^\S+\s+/, "")) || /ac ports/i.test(t.name)) {
        t.name = `${t.room ? t.room + " " : ""}EcoFlow AC outlets`;
      }
      return t;
    })
    // the server room's power plugs are not house controls: a press there takes a server down
    .filter((t) => show.has(t.entity_id) || (!(t.out && !t.room) && !/server/i.test(t.room)));

  // Hisho's machines (the hisho integration): its state sensor, and its Wake button when it has one
  const computers: HomeComputer[] = [];
  for (const [id, e] of Object.entries(hass.entities)) {
    if (e.platform !== "hisho" || e.translation_key !== "machine_state" || !hass.states[id] || hide.has(id)) continue;
    if (opts.skipMachine && hass.states[id].attributes.machine === opts.skipMachine) continue;   // shown on its own
    const dev = e.device_id ? hass.devices[e.device_id] : undefined;
    const full = String(dev?.name_by_user ?? dev?.name ?? id);
    const kocho = full.match(/^Hashira Kocho (.+)$/);
    const pc = !!kocho || /souko|plex|pc\b/i.test(full);
    const s = hass.states[id];
    const wake = Object.values(hass.entities).find((x) => x.device_id === e.device_id && x.platform === "hisho"
      && x.translation_key === "wake" && hass.states[x.entity_id] && hass.states[x.entity_id].state !== "unavailable")?.entity_id;
    const area = dev?.area_id ?? undefined;
    computers.push({
      entity_id: id,
      name: names[id] ?? (kocho ? (kocho[1] === "Main" ? "Main PC" : `${kocho[1]}'s PC`) : full.replace(/^Hashira /, "")),
      room: area ? hass.areas?.[area]?.name ?? "" : "", state: s.state, on: s.state === "up", pc, wake,
      machine: String(s.attributes.machine ?? ""), shutdown: (s.attributes.power ?? []).includes("shutdown"),
    });
  }
  computers.sort((a, b) => Number(b.pc) - Number(a.pc) || a.name.localeCompare(b.name));

  // one player per TV or speaker: HA often has several (Cast, AirPlay, webOS, a device per app), plus Plex clients
  // a copy HA found again with no room takes the room of its twin (same name), e.g. the bedroom LG
  const raw = (id: string) => String(hass.states[id].attributes.friendly_name ?? id).toLowerCase().replace(/[^a-z0-9]/g, "");
  const twinRoom = new Map<string, string>();
  for (const id of domain("media_player")) {
    const area = areaOf(hass, id);
    if (area && hass.areas?.[area]) twinRoom.set(raw(id), area);
  }
  const players = domain("media_player")
    .filter((id) => !/^media_player\.plex_/.test(id) && hass.entities[id]?.platform !== "plex")
    .map((id) => {
      const t = make(id, (s) => ["on", "playing", "paused", "buffering"].includes(s.state));
      const area = !t.room ? twinRoom.get(raw(id)) : undefined;
      if (area) {
        t.room = hass.areas![area].name;
        t.floor = floorOf(hass, area).name;
        t.name = names[id] ?? niceName(hass, id, t.room);
      }
      return t;
    })
    // a remote's own player, and the copies of a TV or SHIELD that HA found again with no room
    .filter((p) => show.has(p.entity_id) || (!/^remote\b/i.test(p.name) && !(!p.room && MODEL.test(p.name))));
  const best = new Map<string, HomeThing>();
  const rank = (t: HomeThing) => (t.out ? 0 : 2) + (t.room ? 1 : 0) + (t.on ? 1 : 0);
  for (const p of players) {
    const key = p.name.toLowerCase().replace(/[^a-z0-9]/g, "");
    const had = best.get(key);
    if (!had || rank(p) > rank(had)) best.set(key, p);
  }
  const mediaShown = [...best.values()].filter((p) => show.has(p.entity_id) || !p.out);

  const cameras = domain("camera").map((id) => make(id, (s) => s.state === "recording" || s.state === "streaming"))
    .filter((c) => show.has(c.entity_id) || (!c.out && !/screenshot/i.test(c.entity_id)));

  const floorLevels = new Map<string, number>();
  for (const t of [...lightsShown, ...shades, ...mediaShown]) {
    const level = floorOf(hass, areaOf(hass, t.entity_id)).level;   // a TV with its twin's room has no area: 99
    floorLevels.set(t.floor, Math.min(level, floorLevels.get(t.floor) ?? 99));
  }
  const floors = [...floorLevels.entries()].sort((a, b) => a[1] - b[1]).map(([f]) => f);
  const byPlace = (a: HomeThing, b: HomeThing) =>
    floors.indexOf(a.floor) - floors.indexOf(b.floor) || (a.room || "~").localeCompare(b.room || "~") || a.name.localeCompare(b.name);

  return {
    lights: lightsShown.sort(byPlace),
    shades: shades.sort(byPlace),
    climate: domain("climate").map((id) => make(id, (s) => s.state !== "off")),
    locks: domain("lock").map((id) => make(id, (s) => s.state === "locked")),
    garage,
    media: mediaShown.sort((a, b) => Number(b.on) - Number(a.on) || byPlace(a, b)),
    cameras,
    scenes: domain("scene").map((id) => make(id, () => false)).sort((a, b) => a.name.localeCompare(b.name)),
    switches: switches.sort(byPlace),
    computers,
    floors,
  };
}

/** The line under the greeting: inside temperature, lights on, the front door. */
export function houseLine(m: HomeModel): string {
  const parts: string[] = [];
  const t = m.climate.find((c) => typeof c.s.attributes.current_temperature === "number");
  if (t) parts.push(`${Math.round(t.s.attributes.current_temperature)}° inside`);
  const on = m.lights.filter((l) => l.on).length;
  parts.push(on ? `${on} light${on === 1 ? "" : "s"} on` : "all lights off");
  const lock = m.locks[0];
  if (lock) parts.push(lock.out ? "front door not answering" : lock.state === "locked" ? "front door locked" : "front door unlocked");
  return parts.join(" · ");
}

/** A switch that can cut power to something that matters (the server rack's EcoFlow) is asked about first. */
export function asksFirst(t: HomeThing): boolean {
  return ASK_FIRST.test(t.name);
}

/** One control of "Every control, by room" (Jonathan 2026-12-27: "all the controls need to be in my screen, I meant all
 *  of them", the X32 mixer and Hisho's own toggles included). */
export interface AnyControl {
  entity_id: string;
  name: string;
  domain: string;
  state: string;
  out: boolean;
  s: HassEntity;
}
export interface ControlDevice { name: string; controls: AnyControl[]; }
export interface ControlRoom { room: string; floor: string; devices: ControlDevice[]; count: number; }

const CONTROL_DOMAINS = new Set(["light", "switch", "fan", "cover", "climate", "lock", "media_player", "scene", "script",
  "button", "input_button", "input_boolean", "input_select", "select", "number", "input_number", "vacuum", "valve",
  "humidifier", "water_heater", "siren", "alarm_control_panel", "remote", "automation", "camera"]);

/** Every control Home Assistant has, by room (by floor, "Around the house" for the ones in no room), then by device,
 *  as HA's own Overview shows them: settings and diagnostics of a device (entity_category) and hidden ones left out. */
export function everyControl(hass: HomeAssistant, opts: HomeOptions = {}): ControlRoom[] {
  const hide = new Set(opts.hide ?? []);
  const rooms = new Map<string, { floor: string; level: number; devices: Map<string, AnyControl[]> }>();
  for (const [id, s] of Object.entries(hass.states)) {
    const domain = id.split(".")[0];
    if (!CONTROL_DOMAINS.has(domain) || hide.has(id)) continue;
    const reg = hass.entities[id];
    if (reg?.hidden || reg?.entity_category) continue;
    const area = areaOf(hass, id);
    const room = area ? hass.areas?.[area]?.name ?? "Around the house" : "Around the house";
    const fl = floorOf(hass, area);
    const dev = deviceOf(hass, id);
    const devName = String(dev?.name_by_user ?? dev?.name ?? "Other");
    if (!rooms.has(room)) rooms.set(room, { floor: fl.name, level: room === "Around the house" ? 100 : fl.level, devices: new Map() });
    const r = rooms.get(room)!;
    if (!r.devices.has(devName)) r.devices.set(devName, []);
    let name = String(s.attributes.friendly_name ?? id);
    if (name.startsWith(devName + " ") && name.length > devName.length + 1) name = name.slice(devName.length + 1);
    // a button, scene or script is "unknown" until first pressed: that is not "not answering"
    const out = s.state === "unavailable" || (s.state === "unknown" && !["button", "input_button", "scene", "script"].includes(domain));
    r.devices.get(devName)!.push({ entity_id: id, name, domain, state: s.state, out, s });
  }
  return [...rooms.entries()]
    .map(([room, r]) => ({ room, floor: r.floor, level: r.level,
      devices: [...r.devices.entries()].map(([name, controls]) => ({ name, controls: controls.sort((a, b) => a.name.localeCompare(b.name)) }))
        .sort((a, b) => a.name.localeCompare(b.name)) }))
    .sort((a, b) => a.level - b.level || a.room.localeCompare(b.room))
    .map(({ room, floor, devices }) => ({ room, floor, devices, count: devices.reduce((n, d) => n + d.controls.length, 0) }));
}
