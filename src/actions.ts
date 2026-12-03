// Pressing Hisho's controls, always through Home Assistant's `hisho` services (never Hisho directly:
// no Hisho key ever reaches a browser). Risky ones ask first, like Hisho's own dashboard.
import type { HomeAssistant } from "./hass";
import { confirmDialog } from "./confirm";

export async function runAction(
  host: HTMLElement,
  hass: HomeAssistant,
  action: string,
  target = "",
  args: Record<string, any> = {},
  ask?: string,
): Promise<boolean> {
  if (ask && !(await confirmDialog(host, ask))) return false;
  await hass.callService("hisho", "run_action", { action, target, args, confirm: !!ask });
  return true;
}

// A machine's shut down (the system's own, Windows' shutdown or a poweroff): asked first; when someone is watching on
// its media servers Hisho says so, and the same press can go ahead anyway
export async function shutdown(host: HTMLElement, hass: HomeAssistant, target: string, name: string): Promise<boolean> {
  if (!(await confirmDialog(host, `Shut down ${name}? It closes its apps and shuts down properly (Windows warns for 1 minute first). Hisho tells you when it is off.`))) return false;
  const call = (args: Record<string, any>) => hass.callService("hisho", "run_action",
    { action: "machine.shutdown", target, args, confirm: true }, undefined, true, true) as Promise<any>;
  const reply = await call({});
  const said = reply?.response ?? {};
  if (said.busy && (await confirmDialog(host, `${said.error} Shut it down anyway?`))) await call({ anyway: true });
  return true;
}

export async function toggle(host: HTMLElement, hass: HomeAssistant, entityId: string, on: boolean, ask?: string) {
  if (ask && !(await confirmDialog(host, ask))) return false;
  await hass.callService("switch", on ? "turn_on" : "turn_off", {}, { entity_id: entityId });
  return true;
}

export async function press(host: HTMLElement, hass: HomeAssistant, entityId: string, ask?: string) {
  if (ask && !(await confirmDialog(host, ask))) return false;
  await hass.callService("button", "press", {}, { entity_id: entityId });
  return true;
}

export function moreInfo(host: HTMLElement, entityId: string) {
  host.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }));
}
