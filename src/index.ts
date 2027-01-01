// Registers the Hisho cards and the Hisho dashboard strategy with Home Assistant's frontend.
import { HishoFleetCard } from "./cards/fleet-card";
import { HishoControlCenterCard } from "./cards/control-center";
import { HishoMachineCard } from "./cards/machine-card";
import { HishoNeedsYouCard } from "./cards/needs-you-card";
import { HishoDeviceCard } from "./cards/device-card";
import { HishoJobsCard, HishoProjectsCard } from "./cards/lists";
import { HishoStoreCard } from "./cards/store-card";
import { HishoLoadCard, HishoPulseCard } from "./cards/pulse-card";
import { HishoSetupCard } from "./cards/setup-card";
import { HishoAskCard } from "./cards/assistant";
import { HishoConversationsCard } from "./cards/conversations-card";
import { HishoChatCard } from "./cards/chat-card";
import { HishoCalendarCard } from "./cards/calendar-card";
import { HishoAddonCard } from "./cards/addon-card";
import { HishoUsageCard } from "./cards/usage-card";
import { HishoHomeCard } from "./cards/home-card";
import { HishoKidCard } from "./cards/kid-card";
import { HishoDashboardStrategy } from "./strategy";
import { registerIcons } from "./icons";

export const VERSION = "0.27.1";

registerIcons();

const CARDS: [string, CustomElementConstructor, string, string][] = [
  ["hisho-kid-card", HishoKidCard, "Hisho kid page",
    "A boy's own page in a game look (style: survivor or blocks): greeting and clock, his room, his PC's time and power, phone and weather."],
  ["hisho-home-card", HishoHomeCard, "Hisho home",
    "The house's controls on one page: at a glance, scenes, lights, shades, climate, doors, media and cameras (tabs on a phone). For everyone, not only admins."],
  ["hisho-control-center-card", HishoControlCenterCard, "Hisho control center",
    "Hisho's Overview in one wide card: your day, decisions, what Hisho is doing and did, Ask Hisho. Best in a panel view."],
  ["hisho-pulse-card", HishoPulseCard, "Hisho pulse", "Machines online, needs you, jobs, sync conflicts, with their last 24 hours."],
  ["hisho-load-card", HishoLoadCard, "Hisho load", "How loaded the running machines are: memory or GPU, as thin lines."],
  ["hisho-setup-card", HishoSetupCard, "Hisho setup",
    "Check my Souko, last good backup, approvals waiting, logins not in the vault, the trust window (End now)."],
  ["hisho-ask-card", HishoAskCard, "Ask Hisho", "Ask Hisho anything, right on the dashboard (the same Hisho as Assist)."],
  ["hisho-fleet-card", HishoFleetCard, "Hisho fleet", "Every machine as a rack list (or `look: lights`): its light and what it does; tap for wake / park, maintenance."],
  ["hisho-machine-card", HishoMachineCard, "Hisho machine", "One machine in full: readings, services, its add-on buttons."],
  ["hisho-needs-you-card", HishoNeedsYouCard, "Hisho needs you", "Hisho's needs-you list: acknowledge, snooze, investigate."],
  ["hisho-device-card", HishoDeviceCard, "Hisho device", "A box an add-on knows (TrueNAS, a Proxmox host...) or an add-on."],
  ["hisho-addon-card", HishoAddonCard, "Hisho add-on card",
    "An add-on's own overview card (Gov bids, Invoicing's Money): its rows, each linking to its page."],
  ["hisho-jobs-card", HishoJobsCard, "Hisho jobs", "Hisho's jobs: cancel, retry, clear."],
  ["hisho-projects-card", HishoProjectsCard, "Hisho projects", "Active projects, what waits on you, open or archive."],
  ["hisho-store-card", HishoStoreCard, "Hisho add-on store", "Install, update, roll back or remove add-ons; repositories."],
  ["hisho-calendar-card", HishoCalendarCard, "Hisho calendar",
    "Your calendar: every company's events and Hisho's due dates in one agenda, each in its company's colour."],
  ["hisho-chat-card", HishoChatCard, "Hisho chat",
    "The Hisho chat (as on Hisho's Projects page): ask anything; project work goes to a thread, shown as a card you can open, answer, approve and mark done. Admins only."],
  ["hisho-conversations-card", HishoConversationsCard, "Hisho conversations",
    "What people asked Hisho through Home Assistant (30 days): who, where, when; open or delete one. Admins only."],
  ["hisho-usage-card", HishoUsageCard, "Hisho what gets used",
    "Which pages and buttons get used most and least, on Hisho's dashboard, the Hisho app and these cards, and when there is enough to clean up."],
];

for (const [tag, cls] of CARDS) {
  if (!customElements.get(tag)) customElements.define(tag, cls);
}
if (!customElements.get("ll-strategy-dashboard-hisho")) {
  customElements.define("ll-strategy-dashboard-hisho", HishoDashboardStrategy);
}

const w = window as any;
w.customCards = w.customCards || [];
for (const [tag, , name, description] of CARDS) {
  if (!w.customCards.some((c: any) => c.type === tag)) {
    w.customCards.push({ type: tag, name, description, preview: false, documentationURL:
      "https://github.com/YepizTechJonathan/hisho-ha-cards" });
  }
}
// Lists the strategy in Settings › Dashboards › Add dashboard (HA versions that support custom strategies there).
w.customStrategies = w.customStrategies || [];
if (!w.customStrategies.some((s: any) => s.type === "hisho")) {
  w.customStrategies.push({ type: "hisho", strategyType: "dashboard", name: "Hisho",
    description: "A full Hisho dashboard: fleet, needs you, machines, devices, add-ons, projects, conversations." });
}

console.info(`%c HISHO-HA-CARDS %c ${VERSION} `, "background:#151515;color:#eee", "background:#444;color:#fff");
