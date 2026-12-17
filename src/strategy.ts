// The Hisho dashboard strategy: `strategy: {type: custom:hisho}` builds a whole dashboard from the hisho
// integration's devices, so it grows with the fleet. "Take control" turns it into a normal, editable one.
import type { HomeAssistant, LovelaceCardConfig } from "./hass";
import { byKind, entityId, hub, type HishoDevice } from "./model";
import { HA_CARD_GLASS, viewBackground } from "./styles";

interface Section {
  type: "grid";
  cards: LovelaceCardConfig[];
  column_span?: number;
}

interface View {
  title: string;
  theme?: string;
  header?: Record<string, unknown>;
  badges?: LovelaceCardConfig[];
  path: string;
  icon: string;
  type?: string;
  cards?: LovelaceCardConfig[];
  sections?: Section[];
  max_columns?: number;
  dense_section_placement?: boolean;
  background?: string;
}

/** The theme the hisho integration adds to Home Assistant. */
const THEME = "Hisho";

export interface StrategyConfig {
  /** The dashboard's picture: a URL ("/local/my-photo.jpg"), or "" for none (just the colours). */
  background?: string;
  /** The Home view's card: entities to leave out (`hide`), to show anyway (`show`), better `names`. */
  home?: { hide?: string[]; show?: string[]; names?: Record<string, string> };
}

/** Home Assistant's own cards in Hisho's dark glass, when card-mod is installed (without it they keep the theme). */
function glass(card: LovelaceCardConfig): LovelaceCardConfig {
  return { ...card, card_mod: { style: HA_CARD_GLASS } };
}

/** A card that fills a wide section (otherwise a card takes one column of it). */
const FULL = { grid_options: { columns: "full" } };

/** HA's sections view: its sections are columns that fill a wide screen (up to four here) and stack on a phone. */
function sections(view: Omit<View, "type" | "sections">, groups: (LovelaceCardConfig[] | Section)[]): View {
  return {
    ...view, type: "sections", max_columns: 4, dense_section_placement: true,
    sections: groups.filter((g) => (Array.isArray(g) ? g : g.cards).length)
      .map((g) => (Array.isArray(g) ? { type: "grid", cards: g } : g)),
  };
}

/** A button entity as a tile that presses it (with HA's own confirm for the ones that end a game or switch off). */
function pressTile(entity: string, name: string, icon: string, confirm?: string): LovelaceCardConfig {
  const press = { action: "perform-action", perform_action: "button.press", target: { entity_id: entity },
                  ...(confirm ? { confirmation: { text: confirm } } : {}) };
  return glass({ type: "tile", entity, name, icon, tap_action: press, icon_tap_action: press });
}

/** One kid's PC (Hisho's parental controls): time left and played today, signed in, then its buttons. Time's up and
 * Shut down are created disabled in Home Assistant; they show here once turned on, behind a confirm. */
function kidsPc(hass: HomeAssistant, pc: HishoDevice): Section {
  const id = (k: string) => entityId(pc, k);
  const on = (k: string) => { const e = id(k); return e && hass.states[e] ? e : undefined; };
  const cards: LovelaceCardConfig[] = [{ type: "heading", heading: pc.name.replace(/^Hashira Kocho /, "") + "'s PC" }];
  for (const [k, name] of [["parental_time_left", "Time left today"], ["parental_played_today", "Played today"],
                           ["parental_signed_in", "Signed in"]] as const) {
    const e = on(k);
    if (e) cards.push(glass({ type: "tile", entity: e, name }));
  }
  const lock = on("parental_lock"), more = on("parental_more"), stop = on("parental_stop"), off = on("parental_off");
  if (lock) cards.push(pressTile(lock, "Lock screen", "mdi:lock"));
  if (more) cards.push(pressTile(more, "30 more minutes", "mdi:timer-plus"));
  if (stop) cards.push(pressTile(stop, "Time's up for today", "mdi:timer-off", `End ${pc.name.replace(/^Hashira Kocho /, "")}'s play for today?`));
  if (off) cards.push(pressTile(off, "Shut down", "mdi:power", `Shut down ${pc.name}?`));
  return { type: "grid", cards };
}

/** The LAN game cache (Hisho reads it from the NAS): how full, how much the last day came from it, the newest download. */
function gameCache(h: HishoDevice): Section | undefined {
  const used = entityId(h, "game_cache_used"), share = entityId(h, "game_cache_share_24h");
  if (!used && !share) return undefined;
  const last = `{% set d = state_attr('${used ?? share}', 'last_download') %}` +
    "{% if d %}Newest download: **{{ d.pc }}**, {{ d.gb_from_cache }} GB from the cache and {{ d.gb_from_internet }} GB " +
    "from the internet ({{ d.percent_from_cache if d.percent_from_cache is not none else '–' }}% from the cache)." +
    "{% else %}No game has gone through the cache yet: the first PC to download a game fills it, every PC after " +
    "that gets it from here.{% endif %}";
  return { type: "grid", cards: [
    { type: "heading", heading: "Game cache" },
    ...(used ? [glass({ type: "tile", entity: used, name: "Used" })] : []),
    ...(share ? [glass({ type: "tile", entity: share, name: "From the cache, last 24 h" })] : []),
    glass({ type: "markdown", content: last }),
  ] };
}

/** The Overview's header, as Hisho's own Home: the day and time, the greeting, one sentence on what needs you.
 *  A Markdown card (HA renders the template on the server), its type set by the Hisho theme or card-mod. */
function greetingMarkdown(needs: string | undefined, approvals: string | undefined): LovelaceCardConfig {
  const n = needs ? `states('${needs}')|int(0)` : "0";
  const a = approvals ? `states('${approvals}')|int(0)` : "0";
  const content =
    "{% set h = now().hour %}{% set n = " + n + " %}{% set a = " + a + " %}" +
    "{% set w = ['Nothing', 'One thing', 'Two things', 'Three things', 'Four things', 'Five things', 'Six things', " +
    "'Seven things', 'Eight things', 'Nine things'] %}" +
    "<p class=\"when\">{{ now().strftime('%A %-d %B · %-I:%M %p') }}</p>\n\n" +
    "# Good {{ 'morning' if 5 <= h < 12 else 'afternoon' if 12 <= h < 18 else 'evening' if 18 <= h < 22 else 'night' }}" +
    "{{ ', ' ~ user.split(' ')[0] if user else '' }}.\n\n" +
    "<p class=\"sum\">{% if n == 0 %}Nothing needs you. Everything is handled." +
    "{% else %}{{ w[n] if n < 10 else n ~ ' things' }} need{{ 's' if n == 1 else '' }} you" +
    "{{ ', one is an approval' if a == 1 else (', ' ~ a ~ ' are approvals') if a > 1 else '' }}. " +
    "Everything else is handled.{% endif %}</p>";
  return {
    type: "markdown", text_only: true, content,
    card_mod: { style: { ".": "ha-card { background: none; border: none !important; padding: 0; }",
      "ha-markdown$": ".when { margin: 0 0 6px; color: #8C857B; font-family: 'Inter Tight', system-ui, sans-serif; } " +
        "h1 { margin: 0 0 6px; font-family: 'Shippori Mincho', Georgia, serif; font-weight: 600; font-size: clamp(2em, 4.4vw, 3.1em); " +
        "line-height: 1.1; color: #ECE6DC; letter-spacing: 0; } " +
        ".sum { margin: 0; font-family: 'Shippori Mincho', Georgia, serif; font-size: clamp(1.15em, 2vw, 1.4em); color: #8C857B; }" } },
  };
}

/** The status counts line under the greeting, as HA badges: plain words, no icons; a tap opens the entity. */
function statusBadges(h: HishoDevice): LovelaceCardConfig[] {
  const badge = (key: string, name: string): LovelaceCardConfig[] => {
    const entity = entityId(h, key);
    return entity ? [{ type: "entity", entity, name, show_name: true, show_state: true, show_icon: false, state_content: "state" }] : [];
  };
  return [...badge("machines_online", "machines up"), ...badge("needs_you_count", "need you"),
    ...badge("approvals_waiting", "approvals"), ...badge("jobs_active", "jobs"), ...badge("sync_conflicts", "sync conflicts")];
}

const NO_DEVICES = "**No devices from Hisho right now.** Hisho's add-ons (Proxmox, TrueNAS, UniFi...) report the " +
  "servers, VMs, storage and network gear shown here. If Hisho's own dashboard lists them, reload the Hisho " +
  "integration (Settings › Devices & services › Hisho › ⋮ › Reload).";

const KIND_ORDER = ["Server", "Vm", "Storage", "Device", "Network"];
const KIND_TITLE: Record<string, string> = {
  Server: "Servers", Vm: "Virtual machines", Storage: "Storage", Device: "Devices", Network: "Network",
};

export function generateDashboard(hass: HomeAssistant, config: StrategyConfig = {}): { title: string; views: View[] } {
  const h = hub(hass);
  if (!h) {
    return {
      title: "Hisho",
      views: [{ title: "Hisho", path: "hisho", icon: "mdi:server-network", cards: [{
        type: "markdown",
        content: "The **Hisho** integration is not set up yet: Settings › Devices & services › Add integration › Hisho.",
      }] }],
    };
  }
  const machines = byKind(hass, "machine");
  const boxes = byKind(hass, "box");
  const addons = byKind(hass, "addon");
  const todayList = entityId(h, "today");
  const dueDates = entityId(h, "due_dates");
  const myCalendar = entityId(h, "my_calendar");
  const phone = ["phone", "phone_alerts", "clear_phone", "hide_acked"].map((k) => entityId(h, k)).filter((id): id is string => !!id);

  const groups = new Map<string, string[]>();
  for (const b of boxes) {
    const kind = KIND_ORDER.includes(b.model) ? b.model : "Device";
    groups.set(kind, [...(groups.get(kind) ?? []), b.name]);
  }

  const kids = machines.filter((m) => entityId(m, "parental_time_left"));
  const cache = gameCache(h);
  const background = viewBackground(config.background);
  const invoicing = addons.find((a) => /invoic/i.test(a.name) || /invoic/i.test(String(hass.states[entityId(a, "addon_status") ?? ""]?.attributes.addon ?? "")));
  const views: View[] = [
      // The house first (Jonathan 2026-12-17): the dashboard is the house's controller, so it opens on its controls.
      { title: "Home", path: "home", icon: "mdi:home", type: "sections", max_columns: 4,
        sections: [{ type: "grid", column_span: 4, cards: [{ type: "custom:hisho-home-card", ...(config.home ?? {}), ...FULL }] }] },
      // Hisho's Home as Home Assistant builds it: the greeting and the status counts in the view's header, then
      // the brief (what needs you, today, Ask Hisho) beside the ledger (machines, load, money). A phone stacks them.
      { title: "Overview", path: "overview", icon: "mdi:view-dashboard", type: "sections", max_columns: 3,
        header: { layout: "start", badges_position: "bottom", badges_wrap: "wrap",
          card: greetingMarkdown(entityId(h, "needs_you_count"), entityId(h, "approvals_waiting")) },
        badges: statusBadges(h),
        sections: [
          { type: "grid", column_span: 2, cards: [
            { type: "custom:hisho-needs-you-card", title: "Needs you", limit: 5, ...FULL },
            ...(todayList ? [glass({ type: "todo-list", entity: todayList, title: "Today", hide_completed: true, ...FULL })] : []),
            { type: "custom:hisho-ask-card", ...FULL },
          ] },
          { type: "grid", cards: [
            { type: "custom:hisho-fleet-card", ...FULL },
            { type: "custom:hisho-load-card", ...FULL },
            ...(invoicing ? [{ type: "custom:hisho-addon-card", addon: invoicing.name, ...FULL }] : []),
          ] },
        ] },
      // The system lives here, not on the Overview: the fleet's pulse across the top, then each machine.
      sections({ title: "Machines", path: "machines", icon: "mdi:server" }, [
        { type: "grid", column_span: 4, cards: [{ type: "custom:hisho-pulse-card", ...FULL }] },
        // How Hisho itself is set up (Core 2026-11-01+ / hisho 1.9.0); left out for an older integration.
        ...(["souko_check", "backup_last_good", "approvals_waiting", "logins_not_in_vault", "trust_window"]
          .some((k) => entityId(h, k))
          ? [{ type: "grid" as const, column_span: 4, cards: [{ type: "custom:hisho-setup-card", ...FULL }] }] : []),
        ...machines.map((m) => [{ type: "custom:hisho-machine-card", machine: m.name }]),
      ]),
      // A group as wide as its devices (up to the four columns), its cards side by side inside it. With none, a
      // card that says so: an empty sections view is only the background, which looks like a page that failed.
      sections({ title: "Devices", path: "devices", icon: "mdi:devices" }, groups.size
        ? KIND_ORDER.filter((k) => groups.has(k)).map((k) => ({
          type: "grid" as const, column_span: Math.min(4, groups.get(k)!.length), cards: [
            { type: "heading", heading: KIND_TITLE[k] },
            ...groups.get(k)!.map((name) => ({ type: "custom:hisho-device-card", device: name })),
          ] }))
        : [{ type: "grid", column_span: 2, cards: [glass({ type: "markdown", ...FULL, content: NO_DEVICES })] }]),
      sections({ title: "Add-ons", path: "addons", icon: "mdi:puzzle" }, [
        ...(entityId(h, "addon_updates") ? [{ type: "grid" as const, column_span: 2, cards: [{ type: "custom:hisho-store-card", ...FULL }] }] : []),
        ...addons.map((a) => [{ type: "custom:hisho-device-card", device: a.name }]),
      ]),
      ...(todayList || dueDates || myCalendar ? [sections({ title: "Today", path: "today", icon: "mdi:calendar-today" }, [
        todayList ? [glass({ type: "todo-list", entity: todayList, title: "Today" })] : [],
        // your calendar (every company, each in its colour) when Hisho has one; else the due dates alone
        myCalendar ? { type: "grid" as const, column_span: 3, cards: [{ type: "custom:hisho-calendar-card", ...FULL }] }
        : dueDates ? { type: "grid" as const, column_span: 3, cards: [
          glass({ type: "calendar", entities: [dueDates], initial_view: "dayGridMonth", title: "Due dates", ...FULL })] } : [],
      ])] : []),
      // The kids' PCs (parental controls) and the game cache, when Hisho has them
      ...(kids.length || cache ? [sections({ title: "Kids' PCs", path: "kids", icon: "mdi:human-child" },
        [...kids.map((pc) => kidsPc(hass, pc)), ...(cache ? [cache] : [])])] : []),
      sections({ title: "Projects", path: "projects", icon: "mdi:folder-multiple" }, [
        // the Hisho chat first, as on Hisho's own Projects page
        { type: "grid", column_span: 4, cards: [{ type: "custom:hisho-chat-card", ...FULL }] },
        { type: "grid", column_span: 2, cards: [{ type: "custom:hisho-projects-card", ...FULL }] },
        { type: "grid", column_span: 2, cards: [{ type: "custom:hisho-jobs-card", title: "All jobs", limit: 50, ...FULL }] },
      ]),
      // What people asked Hisho through Assist (Hisho keeps it 30 days); the card says so to non-admins, like the rest.
      sections({ title: "Conversations", path: "conversations", icon: "mdi:message-text-clock" }, [
        { type: "grid", column_span: 3, cards: [{ type: "custom:hisho-conversations-card", ...FULL }] },
      ]),
      sections({ title: "Phone", path: "phone", icon: "mdi:cellphone-message" }, [[
        glass({ type: "entities", title: "Hisho phone app", entities: phone }),
        glass({ type: "markdown", content: "Send a message to the Hisho phone app from an automation or script with " +
          "`notify.send_message` on the **Hisho Phone app** entity." }),
      ]]),
      // What gets used on the control panel, everywhere (Hisho's Settings › What gets used)
      sections({ title: "Usage", path: "usage", icon: "mdi:chart-bar" }, [
        { type: "grid", column_span: 2, cards: [{ type: "custom:hisho-usage-card", ...FULL }] },
      ]),
  ];
  // Every view on the same warm black, in the Hisho theme when Home Assistant has it (the hisho integration adds it).
  const theme = hass.themes?.themes?.[THEME] ? THEME : undefined;
  return { title: "Hisho", views: views.map((v) => ({ ...v, background, ...(theme ? { theme } : {}) })) };
}

export class HishoDashboardStrategy extends HTMLElement {
  static async generate(config: StrategyConfig & Record<string, any>, hass: HomeAssistant) {
    return generateDashboard(hass, config);
  }
}
