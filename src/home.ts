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

export interface HomeModel {
  lights: HomeThing[];
  shades: HomeThing[];
  climate: HomeThing[];
  locks: HomeThing[];
  garage: HomeThing[];
  media: HomeThing[];
  cameras: HomeThing[];
  scenes: HomeThing[];
  floors: string[];      // in order (by level), "" for things in no area
}

export interface HomeOptions {
  /** entity ids to leave out */
  hide?: string[];
  /** entity ids to show even if Hisho would leave them out */
  show?: string[];
  /** better names: {entity_id: name} */
  names?: Record<string, string>;
}

const OUT = new Set(["unavailable", "unknown"]);
// a light entity that is really a status LED or a screen, not a room's light
const NOT_A_LIGHT = /\b(led|leds|backlight|screen|ring|flashlight|indicator|status light)\b/i;
// a switch that is a light (its own name or its device's says so), not its settings
const LIGHT_SWITCH = /light|lamp|lights/i;
const SWITCH_SETTING = /enable|input lock|flashlight|night mode|disable|moonlight/i;
const GARAGE = /garage[-_ ]?door/i;
const MODEL = /webos|oled|shield|google mini|^\[/i;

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
  if ((id.startsWith("light.") || id.startsWith("switch.")) && !/light|lamp/i.test(n) && !GARAGE.test(n) && !NOT_A_LIGHT.test(n)) n += " light";   // "Laundry Room light"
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

  const lights = [
    ...domain("light").filter((id) => show.has(id) || !NOT_A_LIGHT.test(nameish(id))),
    ...domain("switch").filter((id) => show.has(id) || (LIGHT_SWITCH.test(nameish(id)) && !SWITCH_SETTING.test(
      String(hass.states[id].attributes.friendly_name ?? id)) && !GARAGE.test(nameish(id)))),
  ].map((id) => make(id, isOn));
  // a light that has never answered (no area, unavailable) is a leftover, not a light he uses
  const lightsShown = lights.filter((l) => show.has(l.entity_id) || !(l.out && !l.room));

  const covers = domain("cover").map((id) => make(id, (s) => s.state === "open" || s.state === "opening"));
  const garageCover = covers.filter((c) => c.s.attributes.device_class === "garage" || GARAGE.test(nameish(c.entity_id)));
  const shades = covers.filter((c) => !garageCover.includes(c));
  const garage = [...garageCover,
    ...domain("switch").filter((id) => GARAGE.test(nameish(id)) && !SWITCH_SETTING.test(String(hass.states[id].attributes.friendly_name ?? "")))
      .map((id) => make(id, isOn))];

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
