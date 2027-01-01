import { describe, expect, it, vi } from "vitest";
import "../src/index";
import { everyControl, homeModel, houseLine } from "../src/home";

type Row = [string, string, Record<string, any>?, { device?: string; area?: string; category?: string; hidden?: boolean; platform?: string }?];

/** A small house shaped like Jonathan's (2026-12-17): two floors, lights on light.* and switch.*, the clutter HA adds. */
function house(rows: Row[] = HOUSE) {
  const states: Record<string, any> = {};
  const entities: Record<string, any> = {};
  for (const [id, state, attrs, reg] of rows) {
    states[id] = { entity_id: id, state, attributes: attrs ?? {} };
    entities[id] = { entity_id: id, device_id: reg?.device, area_id: reg?.area, entity_category: reg?.category,
      hidden: reg?.hidden, platform: reg?.platform };
  }
  return {
    states, entities,
    devices: { cam: { id: "cam", name: "Side Door" }, rem: { id: "rem", name: "Remote", area_id: "living" } },
    areas: { living: { area_id: "living", name: "Living Room", floor_id: "f1" }, entrance: { area_id: "entrance", name: "Entrance", floor_id: "f1" },
      bedroom: { area_id: "bedroom", name: "Bedroom", floor_id: "f2" }, garage: { area_id: "garage", name: "Garage", floor_id: "f1" } },
    floors: { f2: { floor_id: "f2", name: "2nd", level: 2 }, f1: { floor_id: "f1", name: "1st", level: 1 } },
    user: { id: "u", name: "Jonathan Yepiz", is_admin: false },
    config: { time_zone: "America/Los_Angeles" },
    callService: vi.fn().mockResolvedValue({}),
    callWS: vi.fn(),
  } as any;
}

const HOUSE: Row[] = [
  ["light.stairs_2", "off", { friendly_name: "Stairs" }, { area: "entrance" }],
  ["switch.bedroom_light", "on", { friendly_name: "Bedroom-Light" }, { area: "bedroom" }],
  ["switch.side_door_light", "off", { friendly_name: "Side Door Light" }, { device: "cam", category: "config" }],
  ["switch.side_door_light_enable", "on", { friendly_name: "Side Door Light Enable" }, { device: "cam", category: "config" }],
  ["light.u7_pro_led", "on", { friendly_name: "U7 Pro LED" }, { area: "garage" }],
  ["light.tab6_screen", "unavailable", { friendly_name: "TAB6 Screen" }, { area: "entrance" }],
  ["switch.garagelight_old", "unavailable", { friendly_name: "Old garage light" }],
  ["switch.garage_door", "off", { friendly_name: "Garage-Door" }, { area: "garage" }],
  ["cover.bedroom_bedroom_big_window_covering", "closed", { friendly_name: "Bedroom Big Window Covering" }, { area: "bedroom" }],
  ["climate.entrance_thermostat", "off", { friendly_name: "Thermostat", current_temperature: 63, temperature: 65,
    hvac_modes: ["off", "heat", "cool", "heat_cool"], min_temp: 41, max_temp: 93 }, { area: "entrance" }],
  ["lock.entrance_front_door", "locked", { friendly_name: "Front_Door" }, { area: "entrance" }],
  ["media_player.lg_webos_tv_oled77c4aua", "off", { friendly_name: "[LG] webOS TV OLED77C4AUA" }, { area: "living" }],
  ["media_player.lg_webos_tv_oled77c4aua_3", "playing", { friendly_name: "[LG] webOS TV OLED77C4AUA", media_title: "Bluey", volume_level: 0.18 }],
  ["media_player.shield_7", "idle", { friendly_name: "SHIELD" }],
  ["media_player.remote_media_player", "off", { friendly_name: "Remote Media Player" }, { device: "rem" }],
  ["media_player.plex_kids_shield", "unavailable", { friendly_name: "Plex (Kids - SHIELD)" }, { platform: "plex" }],
  ["camera.side_door", "idle", { friendly_name: "Side Door", entity_picture: "/api/camera_proxy/camera.side_door?token=x" }, { device: "cam" }],
  ["camera.tab6_screenshot", "idle", { friendly_name: "TAB6 Screenshot" }, { area: "entrance" }],
  ["scene.good_night", "unknown", { friendly_name: "Good Night!" }],
  ["scene.good_morning", "unknown", { friendly_name: "Good Morning!" }],
];

async function mount(config: Record<string, any> = {}, hass = house()) {
  const el = document.createElement("hisho-home-card") as any;
  el.setConfig({ type: "custom:hisho-home-card", ...config });
  el.hass = hass;
  document.body.appendChild(el);
  await el.updateComplete;
  return { el, hass, root: el.shadowRoot as ShadowRoot };
}

const btn = (root: ShadowRoot, text: string) => {
  const b = [...root.querySelectorAll("button")].find((x) => x.textContent?.trim() === text);
  if (!b) throw new Error(`no button "${text}"`);
  return b as HTMLButtonElement;
};

describe("the house as the Home card picks it", () => {
  it("finds the lights by floor, and leaves out LEDs, screens, settings and dead leftovers", () => {
    const m = homeModel(house());
    expect(m.lights.map((l) => [l.name, l.room, l.floor])).toEqual([
      ["Stairs light", "Entrance", "1st"], ["Bedroom Light", "Bedroom", "2nd"], ["Side Door Light", "", ""]]);
    expect(m.floors).toEqual(["1st", "2nd", ""]);
  });

  it("keeps the garage door out of the lights, shades get a name he'd say", () => {
    const m = homeModel(house());
    expect(m.garage.map((g) => g.entity_id)).toEqual(["switch.garage_door"]);
    expect(m.shades.map((s) => s.name)).toEqual(["Big shade"]);
  });

  it("shows one player per TV: no Plex clients, no remote, a roomless copy takes its twin's room", () => {
    const m = homeModel(house());
    expect(m.media.map((p) => [p.name, p.room, p.state])).toEqual([["Living Room TV", "Living Room", "playing"]]);
  });

  it("cameras without screenshots, scenes by name, and the line under the greeting", () => {
    const m = homeModel(house());
    expect(m.cameras.map((c) => c.name)).toEqual(["Side Door"]);
    expect(m.scenes.map((s) => s.name)).toEqual(["Good Morning!", "Good Night!"]);
    expect(houseLine(m)).toBe("63° inside · 1 light on · front door locked");
  });

  it("hide, show and names from the card's config", () => {
    const m = homeModel(house(), { hide: ["light.stairs_2"], show: ["light.u7_pro_led"], names: { "switch.bedroom_light": "Our room" } });
    expect(m.lights.map((l) => l.name)).toEqual(["U7 Pro LED", "Our room", "Side Door Light"]);
  });
});

describe("hisho-home-card", () => {
  it("works for anyone, not only admins, and without Hisho", async () => {
    const { root } = await mount();
    expect(root.textContent).toContain("Jonathan");
    expect(root.textContent).toContain("63° inside");
    expect(root.textContent).not.toContain("administrators");
  });

  it("toggles a light with its own domain's service, and All off turns off only what is on", async () => {
    const { root, hass } = await mount();
    (root.querySelector('button.sw[aria-label="Stairs light on"]') as HTMLButtonElement).click();
    expect(hass.callService).toHaveBeenCalledWith("light", "toggle", {}, { entity_id: "light.stairs_2" });
    btn(root, "All off").click();
    expect(hass.callService).toHaveBeenCalledWith("homeassistant", "turn_off", {}, { entity_id: ["switch.bedroom_light"] });
  });

  it("runs a scene, sets the thermostat a degree up, switches its mode", async () => {
    const { root, hass } = await mount();
    btn(root, "Good Night").click();
    expect(hass.callService).toHaveBeenCalledWith("scene", "turn_on", {}, { entity_id: "scene.good_night" });
    (root.querySelector('button[aria-label="Warmer"]') as HTMLButtonElement).click();
    expect(hass.callService).toHaveBeenCalledWith("climate", "set_temperature", { temperature: 66 }, { entity_id: "climate.entrance_thermostat" });
    btn(root, "Heat").click();
    expect(hass.callService).toHaveBeenCalledWith("climate", "set_hvac_mode", { hvac_mode: "heat" }, { entity_id: "climate.entrance_thermostat" });
  });

  it("asks before unlocking the front door or pressing the garage door", async () => {
    const { root, hass } = await mount();
    btn(root, "Unlock").click();
    await new Promise((r) => setTimeout(r, 0));
    const dialog = root.querySelector("hisho-confirm") as any;
    expect(dialog.open).toBe(true);
    expect(dialog.text).toBe("Unlock Front Door?");
    expect(hass.callService).not.toHaveBeenCalledWith("lock", "unlock", expect.anything(), expect.anything());
    btn(root, "Press").click();
    await new Promise((r) => setTimeout(r, 0));
    expect(dialog.text).toBe("Press the Garage Door button? The door opens or closes.");
  });

  it("shows what's playing with a Pause, and opens shades", async () => {
    const { root, hass } = await mount();
    expect(root.textContent).toContain("Bluey");
    btn(root, "Pause").click();
    expect(hass.callService).toHaveBeenCalledWith("media_player", "media_play_pause", {}, { entity_id: "media_player.lg_webos_tv_oled77c4aua_3" });
    btn(root, "Open all").click();
    expect(hass.callService).toHaveBeenCalledWith("cover", "open_cover", {}, { entity_id: ["cover.bedroom_bedroom_big_window_covering"] });
  });

  it("has a tab per kind for the phone, only for the kinds the house has", async () => {
    const { root, el } = await mount();
    const tabs = [...root.querySelectorAll(".tabs button")].map((b) => b.textContent?.trim());
    expect(tabs).toEqual(["Lights", "Shades", "Climate", "Doors", "Media", "Cameras"]);
    btn(root, "Media").click();
    await el.updateComplete;
    expect(root.querySelector("section.shown")?.textContent).toContain("Living Room TV");
  });
});

describe("hisho-home-card: Jonathan's tablet (clock, Hisho row, Your day)", () => {
  const day = (hass: any) => {
    hass.states["sensor.hisho_needs_you"] = { entity_id: "sensor.hisho_needs_you", state: "2", attributes: {} };
    hass.states["todo.hisho_needs_you"] = { entity_id: "todo.hisho_needs_you", state: "2", attributes: {} };
    hass.states["sensor.finance_jonathan"] = { entity_id: "sensor.finance_jonathan", state: "1 bill due soon",
      attributes: { title: "Bills & budget", on_tablet: true, rows: [{ label: "EMWD water", value: "about $76.87", detail: "Dec 24", state: "ok" }] } };
    hass.states["input_boolean.money_on"] = { entity_id: "input_boolean.money_on", state: "on", attributes: {} };
    hass.callWS = vi.fn().mockResolvedValue({ items: [
      { uid: "a", summary: "Email: Personal: deadline from CORSAIR", status: "needs_action" },
      { uid: "b", summary: "Done already", status: "completed" }] });
    hass.callApi = vi.fn().mockResolvedValue([{ summary: "🟪 Personal: Amys Birthday", start: { date: "2026-12-20" } }]);
    return hass;
  };
  const cfg = { clock: true, hisho: [{ entity: "sensor.hisho_needs_you", name: "Needs you", tone: "warn" }],
    needs_you: "todo.hisho_needs_you", calendar: "calendar.mine", money: "sensor.finance_jonathan", money_switch: "input_boolean.money_on" };

  it("shows the Hisho row, what needs you, the calendar and money in the same look", async () => {
    const { el, root } = await mount(cfg, day(house()));
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    const text = root.textContent!;
    expect(text).toContain("Your day");
    expect(text).toContain("Deadline from CORSAIR");     // its source under it, the first letter capital
    expect(text).not.toContain("Done already");
    expect(text).toContain("Amys Birthday");
    expect(text).toContain("EMWD water");
    expect(root.querySelector(".clock")).toBeTruthy();
  });

  it("ticks an item done in its own list, and hides money with the switch", async () => {
    const { el, root, hass } = await mount(cfg, day(house()));
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    (root.querySelector("button.tick") as HTMLButtonElement).click();
    expect(hass.callService).toHaveBeenCalledWith("todo", "update_item", { item: "a", status: "completed" }, { entity_id: "todo.hisho_needs_you" });
    btn(root, "Hide on tablets").click();
    expect(hass.callService).toHaveBeenCalledWith("input_boolean", "toggle", {}, { entity_id: "input_boolean.money_on" });
  });
});

describe("every light, the other switches and the computers (Jonathan 2026-12-17)", () => {
  const more = (): any => {
    const h = house();
    const add = (id: string, state: string, attrs: any, reg: any = {}) => {
      h.states[id] = { entity_id: id, state, attributes: attrs };
      h.entities[id] = { entity_id: id, ...reg };
    };
    add("switch.overhead", "off", { friendly_name: "Overhead" }, { platform: "shelly", area_id: "bedroom" });
    add("switch.vent", "off", { friendly_name: "MainBathroomVent" }, { platform: "shelly", area_id: "bedroom" });
    add("switch.desk", "on", { friendly_name: "Desk" }, { platform: "mqtt" });
    add("switch.ef_ac_ports", "on", { friendly_name: "DeltaProUltraX AC Ports" }, { platform: "ef_ble", area_id: "garage" });
    add("switch.ef_usb", "off", { friendly_name: "DeltaProUltraX USB Ports" }, { platform: "ef_ble", area_id: "garage" });
    add("switch.x32_ch1", "on", { friendly_name: "Mixer - X32 Ch 1 On" }, { platform: "ha_behringer_mixer" });
    add("switch.kihon_maint", "off", { friendly_name: "Kihon Maintenance" }, { platform: "hisho" });
    h.devices.pc = { id: "pc", name: "Hashira Kocho Main" };
    add("sensor.main_state", "off", { machine: "hashira-kocho-main", power: ["shutdown", "wake"] },
      { platform: "hisho", device_id: "pc", translation_key: "machine_state" });
    add("button.main_wake", "unknown", {}, { platform: "hisho", device_id: "pc", translation_key: "wake" });
    return h;
  };

  it("takes a Shelly wall relay in a room as a light, and leaves the mixer and Hisho's toggles out", () => {
    const m = homeModel(more());
    expect(m.lights.map((l) => l.name)).toContain("Overhead light");
    expect(m.switches.map((t) => t.name)).toEqual(["Garage EcoFlow AC outlets", "Main Bathroom Vent", "Desk"]);
    expect(homeModel(more(), { show: [] }).lights.some((l) => l.entity_id === "switch.vent")).toBe(false);
    expect(m.computers.map((c) => [c.name, c.wake, c.shutdown, c.pc])).toEqual([["Main PC", "button.main_wake", true, true]]);
  });

  it("asks before cutting the EcoFlow outlets, and wakes a PC with its button", async () => {
    const { root, hass } = await mount({}, more());
    (root.querySelector('button.sw[aria-label="Garage EcoFlow AC outlets off"]') as HTMLButtonElement).click();
    await new Promise((r) => setTimeout(r, 0));
    expect((root.querySelector("hisho-confirm") as any).text).toBe("Turn off Garage EcoFlow AC outlets?");
    btn(root, "Power on").click();
    expect(hass.callService).toHaveBeenCalledWith("button", "press", {}, { entity_id: "button.main_wake" });
  });

  it("puts his Main PC at hand with its power board's buttons, and leaves it out of Computers", async () => {
    const h = more();
    h.states["binary_sensor.mainpc_power_state"] = { entity_id: "binary_sensor.mainpc_power_state", state: "on", attributes: {} };
    const cfg = { main_pc: { machine: "hashira-kocho-main", state: "binary_sensor.mainpc_power_state",
      power: "button.mainpc_power_button", reset: "button.mainpc_reset_button", force_off: "button.mainpc_force_power_off" } };
    expect(homeModel(h, { skipMachine: "hashira-kocho-main" }).computers).toEqual([]);
    const { root, hass } = await mount(cfg, h);
    btn(root, "Power off").click();
    await new Promise((r) => setTimeout(r, 0));
    const dialog = root.querySelector("hisho-confirm") as any;
    expect(dialog.text).toBe("Press Main PC's power button? It is on, so it shuts down.");
    expect(hass.callService).not.toHaveBeenCalledWith("button", "press", {}, { entity_id: "button.mainpc_power_button" });
    expect(btn(root, "Reset")).toBeTruthy();
    expect(btn(root, "Force off")).toBeTruthy();
  });

  it("starts Main PC on Windows: pressed at once when off, asked first when on", async () => {
    const h = more();
    h.states["binary_sensor.mainpc_power_state"] = { entity_id: "binary_sensor.mainpc_power_state", state: "off", attributes: {} };
    const cfg = { main_pc: { machine: "hashira-kocho-main", state: "binary_sensor.mainpc_power_state",
      power: "button.mainpc_power_button", windows: "button.hashira_kocho_main_start_on_windows" } };
    const { root, hass } = await mount(cfg, h);
    btn(root, "Start on Windows").click();
    expect(hass.callService).toHaveBeenCalledWith("button", "press", {}, { entity_id: "button.hashira_kocho_main_start_on_windows" });
  });

  it("offers Restart to Linux in place of Start on Windows while Windows runs, and asks first", async () => {
    const h = more();
    const put = (id: string, state: string, attributes: any = {}) => { h.states[id] = { entity_id: id, state, attributes }; };
    put("binary_sensor.mainpc_power_state", "on");
    put("sensor.hashira_kocho_main_state", "up", { running: "Windows" });
    put("button.hashira_kocho_main_restart_to_linux", "unknown");      // never pressed yet
    const cfg = { main_pc: { machine: "hashira-kocho-main", state: "binary_sensor.mainpc_power_state",
      system: "sensor.hashira_kocho_main_state", power: "button.mainpc_power_button",
      windows: "button.hashira_kocho_main_start_on_windows", linux: "button.hashira_kocho_main_restart_to_linux" } };
    const { root, hass } = await mount(cfg, h);
    expect(root.textContent).toContain("On · Windows");
    expect(() => btn(root, "Start on Windows")).toThrow();
    btn(root, "Restart to Linux").click();
    expect(hass.callService).not.toHaveBeenCalled();
    put("sensor.hashira_kocho_main_state", "up", { running: "Linux" });
    const linux = await mount(cfg, h);
    expect(linux.root.textContent).toContain("On · Linux");
    expect(btn(linux.root, "Start on Windows")).toBeTruthy();
    expect(() => btn(linux.root, "Restart to Linux")).toThrow();
  });
});

describe("every control, by room (Jonathan 2026-12-27: all of them, the mixer and Hisho's toggles too)", () => {
  it("lists every control by room and device, leaves settings and hidden ones out, and pages long devices", async () => {
    const h = house();
    h.devices.x32 = { id: "x32", name: "Mixer - X32", area_id: "garage" };
    for (let n = 1; n <= 9; n++) {
      h.states[`switch.x32_ch${n}`] = { entity_id: `switch.x32_ch${n}`, state: "on", attributes: { friendly_name: `Mixer - X32 Ch ${n} On` } };
      h.entities[`switch.x32_ch${n}`] = { entity_id: `switch.x32_ch${n}`, device_id: "x32", platform: "ha_behringer_mixer" };
    }
    h.states["number.x32_fader"] = { entity_id: "number.x32_fader", state: "0.75", attributes: { friendly_name: "Mixer - X32 Main Fader", min: 0, max: 1, step: 0.01 } };
    h.entities["number.x32_fader"] = { entity_id: "number.x32_fader", device_id: "x32" };
    h.states["switch.hidden_setting"] = { entity_id: "switch.hidden_setting", state: "off", attributes: {} };
    h.entities["switch.hidden_setting"] = { entity_id: "switch.hidden_setting", entity_category: "config", area_id: "garage" };
    const rooms = everyControl(h);
    const garage = rooms.find((r) => r.room === "Garage")!;
    const mixer = garage.devices.find((d) => d.name === "Mixer - X32")!;
    expect(mixer.controls.length).toBe(10);
    expect(mixer.controls[0].name).toBe("Ch 1 On");               // the device's name is not repeated
    expect(rooms.flatMap((r) => r.devices.flatMap((d) => d.controls.map((c) => c.entity_id)))).not.toContain("switch.hidden_setting");
    expect(rooms[rooms.length - 1].room).toBe("Around the house");
    const { root, el, hass } = await mount({ every: true }, h);
    expect(root.textContent).toContain("Every control, by room");
    btn(root, "Show all 10 ›").click();
    await el.updateComplete;
    expect(root.textContent).toContain("Ch 9 On");
    const slide = root.querySelector("input.slide") as HTMLInputElement;
    slide.value = "0.5"; slide.dispatchEvent(new Event("change"));
    expect(hass.callService).toHaveBeenCalledWith("number", "set_value", { value: 0.5 }, { entity_id: "number.x32_fader" });
  });
});

describe("a person's own page (Amy: the house, no computers)", () => {
  it("leaves out the sections in exclude, and their tabs", async () => {
    const h = house();
    h.devices.pc = { id: "pc", name: "Hashira Kocho Main" };
    h.states["sensor.main_state"] = { entity_id: "sensor.main_state", state: "off", attributes: { machine: "m", power: [] } };
    h.entities["sensor.main_state"] = { entity_id: "sensor.main_state", platform: "hisho", device_id: "pc", translation_key: "machine_state" };
    const { root } = await mount({ exclude: ["computers"] }, h);
    expect(root.textContent).not.toContain("Main PC");
    expect([...root.querySelectorAll(".tabs button")].map((b) => b.textContent?.trim())).not.toContain("Computers");
    expect(root.textContent).toContain("Stairs light");
  });
});

describe("hisho-kid-card (Oli survivor, Benji blocks)", () => {
  const kid = (style: string) => {
    const h = house();
    const s = (id: string, state: string, attrs: any = {}) => { h.states[id] = { entity_id: id, state, attributes: attrs }; };
    s("light.olisroom_2", "off", { friendly_name: "OlisRoom" });
    s("binary_sensor.pc_on", "on"); s("sensor.played", "80"); s("sensor.left", "40"); s("sensor.phone", "15");
    s("weather.home", "clear-night", { temperature: 47 });
    h.callService = vi.fn().mockResolvedValue({ response: { "weather.home": { forecast: [{ datetime: "2026-12-28T12:00:00", temperature: 77 }] } } });
    return { h, cfg: { type: "custom:hisho-kid-card", style, name: "Oli", room: [{ entity: "light.olisroom_2", name: "Light" }],
      pc: { state: "binary_sensor.pc_on", played: "sensor.played", left: "sensor.left", power: "button.pc_power" }, phone: "sensor.phone", weather: "weather.home" } };
  };
  const mountKid = async (cfg: any, h: any) => {
    const el = document.createElement("hisho-kid-card") as any; el.setConfig(cfg); el.hass = h; document.body.appendChild(el);
    await el.updateComplete; await new Promise((r) => setTimeout(r, 0)); await el.updateComplete; return el.shadowRoot as ShadowRoot;
  };
  it("survivor: greeting, the rig's time as HH:MM, a low phone warning, and the light toggles", async () => {
    const { h, cfg } = kid("survivor");
    const root = await mountKid(cfg, h);
    expect(root.textContent).toContain("WELCOME BACK, OLI");
    expect(root.textContent).toContain("01:20");
    expect(root.textContent).toContain("CHARGE BEFORE YOU HEAD OUT");
    (root.querySelector("button.tile") as HTMLButtonElement).click();
    expect(h.callService).toHaveBeenCalledWith("light", "toggle", {}, { entity_id: "light.olisroom_2" });
  });
  it("blocks: hearts for the time left and the header alone with part: header", async () => {
    const { h, cfg } = kid("blocks");
    const root = await mountKid(cfg, h);
    expect(root.querySelectorAll(".heart:not(.off)").length).toBe(3);   // 40 of 120 min left
    const head = await mountKid({ ...cfg, part: "header" }, h);
    expect(head.textContent).toContain("HI OLI!");
    expect(head.querySelector(".stone")).toBeNull();
  });
  it("house lights: only the ones Jonathan gave him, as buttons that toggle (both looks)", async () => {
    for (const style of ["survivor", "blocks"]) {
      const { h, cfg } = kid(style);
      h.states["switch.stairs"] = { entity_id: "switch.stairs", state: "on", attributes: { friendly_name: "Stairs" } };
      h.states["switch.kitchen"] = { entity_id: "switch.kitchen", state: "unavailable", attributes: { friendly_name: "Kitchen" } };
      const root = await mountKid({ ...cfg, house: [{ entity: "switch.stairs", name: "Stairs" }, { entity: "switch.kitchen", name: "Kitchen" }] }, h);
      const btns = [...root.querySelectorAll(".wide button")] as HTMLButtonElement[];
      expect(btns.length).toBe(2);
      expect(btns[1].disabled).toBe(true);   // not answering: nothing to press
      btns[0].click();
      expect(h.callService).toHaveBeenCalledWith("switch", "toggle", {}, { entity_id: "switch.stairs" });
    }
  });
});

describe("Christmas plugs (Jonathan 2026-12-28)", () => {
  it("counts a Christmas plug as a light", () => {
    const h = house();
    h.states["switch.christmas_tree"] = { entity_id: "switch.christmas_tree", state: "on", attributes: { friendly_name: "Christmas_Tree" } };
    h.entities["switch.christmas_tree"] = { entity_id: "switch.christmas_tree", platform: "mqtt", area_id: "entrance" };
    const m = homeModel(h);
    expect(m.lights.map((l) => l.entity_id)).toContain("switch.christmas_tree");
    expect(m.switches.map((t) => t.entity_id)).not.toContain("switch.christmas_tree");
  });
});
