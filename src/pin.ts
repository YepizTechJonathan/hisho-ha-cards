// A PIN in front of the presses that could cut power or open the house (Jonathan 2026-12-28; Penpot House controls
// page 05): a keypad dialog in the card's own look; three wrong tries lock it for a minute. The PIN is kept only as a
// salted SHA-256 in the card's config. It stops a stray tap or a curious kid, not someone with the house's logins.
import { LitElement, css, html } from "lit";

/** SHA-256 of a short text, in plain JS: wall tablets open Home Assistant over http, where crypto.subtle is missing. */
export function sha256(text: string): string {
  const k = [0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98,
    0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786, 0x0fc19dc6,
    0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3,
    0xd5a79147, 0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e,
    0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070, 0x19a4c116,
    0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814,
    0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2];
  const bytes = Array.from(new TextEncoder().encode(text));
  const bits = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  for (let i = 7; i >= 0; i--) bytes.push(i > 3 ? 0 : (bits >>> (i * 8)) & 0xff);
  const h = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
  const r = (x: number, n: number) => (x >>> n) | (x << (32 - n));
  for (let o = 0; o < bytes.length; o += 64) {
    const w: number[] = [];
    for (let i = 0; i < 16; i++) w[i] = (bytes[o + i * 4] << 24) | (bytes[o + i * 4 + 1] << 16) | (bytes[o + i * 4 + 2] << 8) | bytes[o + i * 4 + 3];
    for (let i = 16; i < 64; i++) {
      const s0 = r(w[i - 15], 7) ^ r(w[i - 15], 18) ^ (w[i - 15] >>> 3), s1 = r(w[i - 2], 17) ^ r(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
    }
    let [a, b, c, d, e, f, g, hh] = h;
    for (let i = 0; i < 64; i++) {
      const t1 = (hh + (r(e, 6) ^ r(e, 11) ^ r(e, 25)) + ((e & f) ^ (~e & g)) + k[i] + w[i]) | 0;
      const t2 = ((r(a, 2) ^ r(a, 13) ^ r(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
      hh = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
    }
    [a, b, c, d, e, f, g, hh].forEach((v, i) => { h[i] = (h[i] + v) | 0; });
  }
  return h.map((v) => (v >>> 0).toString(16).padStart(8, "0")).join("");
}

export interface PinConfig { hash?: string; salt?: string; face?: string[]; face_name?: string; face_secs?: number; }

let wrong = 0, lockedUntil = 0;

export class HishoPin extends LitElement {
  static properties = { title: {}, note: {}, open: { type: Boolean, reflect: true }, entered: { state: true }, said: { state: true } };
  declare title: string; declare note: string; declare open: boolean; declare entered: string; declare said: string;
  private resolve?: (pin: string | null) => void;

  static styles = css`
    :host { display: none; } :host([open]) { display: flex; position: fixed; inset: 0; z-index: 1000; align-items: center;
      justify-content: center; background: rgba(0, 0, 0, 0.6); }
    .box { width: min(340px, 90vw); background: #141210; border: 1px solid #26231F; border-radius: 18px; padding: 26px 24px 18px;
      color: #ECE6DC; font-family: "Inter Tight", system-ui, sans-serif; text-align: center; }
    h2 { margin: 0; font-family: "Shippori Mincho", Georgia, serif; font-weight: 600; font-size: 1.35em; }
    p { margin: 6px 0 0; color: #8C857B; font-size: 0.86em; min-height: 1.2em; }
    .dots { display: flex; gap: 12px; justify-content: center; margin: 16px 0 18px; }
    .dots i { width: 13px; height: 13px; border-radius: 50%; border: 1.5px solid #8C857B; } .dots i.on { background: #ECE6DC; border-color: #ECE6DC; }
    .keys { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
    button { height: 62px; border-radius: 31px; border: 1px solid #26231F; background: #1A1816; color: #ECE6DC;
      font: 500 1.5em "Shippori Mincho", Georgia, serif; cursor: pointer; }
    button.plain { border: none; background: none; font: 0.9em "Inter Tight", sans-serif; color: #8C857B; }
  `;

  ask(title: string, note: string): Promise<string | null> {
    this.title = title; this.note = note; this.entered = ""; this.said = ""; this.open = true;
    return new Promise((res) => (this.resolve = res));
  }

  private key(k: string) {
    if (k === "⌫") { this.entered = this.entered.slice(0, -1); return; }
    if (this.entered.length >= 8) return;
    this.entered += k;
    if (this.entered.length >= 4 && this.note !== "set") this.done(this.entered);
  }

  done(pin: string | null) { this.open = false; this.resolve?.(pin); this.resolve = undefined; }

  render() {
    const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "⌫"];
    return html`<div class="box" role="dialog" aria-modal="true"><h2>${this.title}</h2><p>${this.said || (this.note === "set" ? "Choose 4 digits" : "Enter your PIN")}</p>
      <div class="dots">${[0, 1, 2, 3].map((i) => html`<i class=${i < this.entered.length ? "on" : ""}></i>`)}</div>
      <div class="keys">${keys.map((k) => k ? html`<button @click=${() => this.key(k)}>${k}</button>` : html`<span></span>`)}</div>
      <div class="keys" style="margin-top:8px"><button class="plain" @click=${() => this.done(null)}>Cancel</button><span></span>
        ${this.note === "set" ? html`<button class="plain" ?disabled=${this.entered.length < 4} @click=${() => this.done(this.entered)}>Save</button>` : html`<span></span>`}</div>
    </div>`;
  }
}
if (!customElements.get("hisho-pin")) customElements.define("hisho-pin", HishoPin);

function dialog(host: HTMLElement): HishoPin {
  const root = host.shadowRoot ?? host;
  let d = root.querySelector("hisho-pin") as HishoPin | null;
  if (!d) { d = document.createElement("hisho-pin") as HishoPin; root.appendChild(d); }
  return d;
}

/** Ask for the PIN; true when it matches. Three wrong tries lock it for a minute. */
export async function pinGate(host: HTMLElement, title: string, cfg: PinConfig): Promise<boolean> {
  const d = dialog(host);
  if (Date.now() < lockedUntil) {
    const wait = d.ask(title, "locked");
    d.said = "Too many wrong tries. Try again in a minute.";
    await wait;
    return false;
  }
  const pin = await d.ask(title, "");
  if (pin === null) return false;
  if (sha256(`${cfg.salt ?? ""}:${pin}`) === cfg.hash) { wrong = 0; return true; }
  wrong += 1;
  if (wrong >= 3) { lockedUntil = Date.now() + 60_000; wrong = 0; }
  return false;
}

/** Choose a new PIN (twice); returns {hash, salt} or null. */
export async function choosePin(host: HTMLElement): Promise<{ hash: string; salt: string } | null> {
  const a = await dialog(host).ask("New PIN", "set");
  if (!a || a.length < 4) return null;
  const b = await dialog(host).ask("Same PIN again", "set");
  if (a !== b) return null;
  const salt = Array.from({ length: 16 }, () => Math.floor(Math.random() * 16).toString(16)).join("");
  return { hash: sha256(`${salt}:${a}`), salt };
}
