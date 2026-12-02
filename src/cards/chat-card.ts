// hisho-chat-card: the Hisho chat, the same conversation as on Hisho's Projects page (Jonathan, 2026-12-01: every fix
// on the app is made on the HA dashboard too). Ask anything; work on a project goes to a thread there, shown as a card
// with where it stands. A card opens its thread here: read it, tell it what next, approve the step it asked for, mark
// it done. Done threads leave the list; the search finds every thread. The chat scrolls in its own box, newest at the
// bottom. Admins only, through the hisho integration's websocket commands hisho/threads/* (1.27.0).
import { html, type PropertyValues, type TemplateResult } from "lit";
import { HishoCard } from "../base";
import { hub } from "../model";

interface Thread {
  id: string;
  kind?: string;
  project?: string | null;
  project_title?: string;
  title?: string;
  status?: string;
  last?: string;
  needs_ok?: string | null;
  done?: boolean;
  parent?: string | null;
}

interface ThreadEvent {
  n: number;
  type: string;
  text?: string;
  name?: string;
  message?: string;
  thread?: string;
  project?: string;
  project_title?: string;
  title?: string;
  status?: string;
  last?: string;
  needs_ok?: string | null;
  by?: string;
  done?: boolean;
  queued?: boolean;
  hidden?: boolean;
}

const STATUS: Record<string, string> = { working: "Working", waiting: "Answered", "needs-ok": "Needs your OK",
  failed: "Stopped with an error", stopped: "Stopped", new: "Starting" };

export class HishoChatCard extends HishoCard {
  static properties = { ...HishoCard.properties, chat: { state: true }, events: { state: true },
    threads: { state: true }, open: { state: true }, search: { state: true }, error: { state: true },
    busy: { state: true } };
  declare chat: Thread | null;           // the Hisho chat, or the thread opened from it (open)
  declare events: ThreadEvent[];
  declare threads: Thread[];
  declare open: Thread | null;
  declare search: string;
  declare error: string;
  declare busy: boolean;
  private mainId: string | null = null;
  private n = 0;
  private timer: number | undefined;
  private started = false;

  static getStubConfig() {
    return { type: "custom:hisho-chat-card" };
  }

  constructor() {
    super();
    this.chat = null;
    this.events = [];
    this.threads = [];
    this.open = null;
    this.search = "";
    this.error = "";
    this.busy = false;
  }

  // The chat is its own state, not Hisho's entities: always re-render on its own changes.
  protected shouldUpdate(changed: PropertyValues): boolean {
    return changed.size > 1 || !changed.has("hass") || super.shouldUpdate(changed);
  }

  connectedCallback() {
    super.connectedCallback();
    if (this.started) this.poll();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.clearTimeout(this.timer);
  }

  protected updated(changed: PropertyValues) {
    super.updated(changed);
    if (!this.started && this.hass && hub(this.hass) && this.hass.user?.is_admin !== false) {
      this.started = true;
      this.load();
    }
  }

  private ws<T>(msg: Record<string, any>): Promise<T> {
    const entry = this.config.config_entry_id ? { config_entry_id: this.config.config_entry_id } : {};
    return this.hass.callWS<T>({ ...msg, ...entry });
  }

  private async load() {
    try {
      const [main, projects] = await Promise.all([
        this.ws<{ threads: Thread[] }>({ type: "hisho/threads/list", kind: "main" }),
        this.ws<{ threads: Thread[] }>({ type: "hisho/threads/list", kind: "project" })]);
      this.threads = projects.threads ?? [];
      const first = this.mainId === null && !this.events.length;
      this.mainId = main.threads?.[0]?.id ?? null;
      this.error = "";
      if (first && !this.open) this.show(this.mainId);   // only the first time: later loads refresh the lists
    } catch (err: any) {
      this.error = `Couldn't reach Hisho: ${err?.message ?? err}`;
    }
  }

  /** Show a conversation (the chat, or a thread) from its start. */
  private show(id: string | null) {
    window.clearTimeout(this.timer);
    this.events = [];
    this.n = 0;
    this.chat = null;
    this.stickToEnd = true;
    if (id) this.poll(id);
  }

  private stickToEnd = true;

  private async poll(id = this.chat?.id ?? this.mainId ?? "") {
    window.clearTimeout(this.timer);
    if (!id || !this.isConnected) return;
    try {
      const got = await this.ws<Thread & { events: ThreadEvent[] }>({ type: "hisho/threads/get", thread_id: id, after: this.n });
      const { events, ...meta } = got;
      if ((this.open?.id ?? this.mainId) !== id) return;   // moved on meanwhile
      const log = this.renderRoot?.querySelector(".chat-log") as HTMLElement | null;
      if (log) this.stickToEnd = log.scrollTop + log.clientHeight >= log.scrollHeight - 8;
      this.chat = meta;
      if (events?.length) {
        this.events = [...this.events, ...events];
        this.n = events[events.length - 1].n;
        if (events.some((e) => e.type === "child")) this.load();   // a thread started or moved on: the list too
        // (load only refreshes the lists after the first time: it never restarts this conversation)
      }
    } catch (err: any) {
      this.error = `Couldn't read it: ${err?.message ?? err}`;
    }
    this.timer = window.setTimeout(() => this.poll(id), this.chat?.status === "working" ? 2000 : 8000);
  }

  protected updatedLog() {
    const log = this.renderRoot?.querySelector(".chat-log") as HTMLElement | null;
    if (log && this.stickToEnd) log.scrollTop = log.scrollHeight;
  }

  protected firstUpdated() {
    this.updatedLog();
  }

  protected update(changed: PropertyValues) {
    super.update(changed);
    this.updatedLog();
  }

  private async send(form: HTMLFormElement, approve = false) {
    const box = form.querySelector("textarea") as HTMLTextAreaElement | null;
    const text = (box?.value ?? "").trim();
    if (!text && !approve) return;
    this.busy = true;
    try {
      const id = this.open?.id ?? this.mainId;
      const got = await this.ws<Thread>({ type: "hisho/threads/send", ...(id ? { thread_id: id } : {}), text, approve });
      if (box) box.value = "";
      if (!id) { this.mainId = got.id; this.show(got.id); } else this.poll(id);
      this.error = "";
    } catch (err: any) {
      this.error = `Couldn't send it: ${err?.message ?? err}`;
    } finally {
      this.busy = false;
    }
  }

  private async markDone(t: Thread, done: boolean) {
    try {
      await this.ws({ type: "hisho/threads/done", thread_id: t.id, done });
      this.open = { ...t, done };
      this.load();
      this.poll(t.id);
    } catch (err: any) {
      this.error = `Couldn't change it: ${err?.message ?? err}`;
    }
  }

  private openThread(id: string) {
    const t = this.threads.find((x) => x.id === id) ?? { id };
    this.open = t;
    this.search = "";
    this.show(id);
  }

  private back() {
    this.open = null;
    this.show(this.mainId);
  }

  private plain(text: string | null | undefined): string {
    return String(text ?? "").replace(/\*\*|`/g, "");
  }

  private state(e: { status?: string; done?: boolean; needs_ok?: string | null; last?: string }): string {
    const word = e.done ? "✓ Done" : STATUS[e.status ?? ""] ?? e.status ?? "";
    const tail = e.needs_ok && !e.done ? e.needs_ok : e.last && e.status !== "working" ? e.last : "";
    return word + (tail ? `: ${this.plain(tail)}` : "");
  }

  /** A thread the chat started: a card where it started showing where it stands now; a line when the work the chat
   * handed over finishes a turn (talk in the thread stays in the thread). */
  private child(e: ThreadEvent): TemplateResult | string {
    const mine = this.events.filter((x) => x.type === "child" && x.thread === e.thread);
    const now = mine[mine.length - 1];
    if (mine[0] === e) {
      return html`<div class="tcard" @click=${() => this.openThread(e.thread!)}>
        <span class="go">Open thread →</span>
        <div class="h">${e.project_title ?? e.project} · thread</div><div class="t">${e.title}</div>
        <div class="s ${now.done || now.status === "waiting" ? "done" : now.status}">${this.state(now)}</div></div>`;
    }
    if (e.status === "working" || e.by !== "hisho-chat" || e.done) return "";
    return html`<div class="hisho"><span class="k">秘</span><div>${e.project_title ?? e.project}: ${this.state(e)}
      <a class="go" @click=${() => this.openThread(e.thread!)}>Open thread →</a></div></div>`;
  }

  private talk(): TemplateResult[] {
    const out: TemplateResult[] = [];
    let reply = "";
    const flush = () => {
      const text = reply.replace(/^\s*NEEDS YOUR OK:.*$/m, "").trim();
      if (text) out.push(html`<div class="hisho"><span class="k">秘</span><div class="text">${this.plain(text)}</div></div>`);
      reply = "";
    };
    for (const e of this.events) {
      if (e.type === "you" && e.hidden) continue;   // a turn of messages already shown as they came in
      if (e.type === "you") { flush(); out.push(html`<div class="you">${e.text}${e.queued
        ? html`<div class="muted">sent while Hisho worked: it goes next</div>` : ""}</div>`); }
      else if (e.type === "text") reply += e.text ?? "";
      else if (e.type === "tool") { flush(); out.push(html`<div class="step">· ${e.name}</div>`); }
      else if (e.type === "error") { flush(); out.push(html`<div class="err">${e.message}</div>`); }
      else if (e.type === "child") { flush(); const c = this.child(e); if (c) out.push(c as TemplateResult); }
      else if (e.type === "done") flush();
    }
    flush();
    return out;
  }

  private side(): TemplateResult {
    const q = this.search.toLowerCase();
    const match = (t: Thread) => `${t.title} ${t.project_title ?? ""} ${t.last ?? ""}`.toLowerCase().includes(q);
    const found = q ? this.threads.filter(match).slice(0, 12) : [];
    // every open thread in one place, what needs you first (as Hisho's Threads page; Jonathan, 2026-12-01)
    const rank: Record<string, number> = { "needs-ok": 0, working: 1, failed: 2 };
    const open = this.threads.filter((t) => !t.done && t.status !== "stopped")
      .sort((a, b) => (rank[a.status ?? ""] ?? 3) - (rank[b.status ?? ""] ?? 3));
    const done = this.threads.filter((t) => t.done).length;
    return html`<div class="side">
      <input class="search" type="search" .value=${this.search} placeholder=${`Search threads${done ? `, ${done} done included` : ""}…`}
        @input=${(e: InputEvent) => (this.search = (e.target as HTMLInputElement).value)}>
      ${q ? html`<div class="sh">Found</div>${found.length ? found.map((t) => html`<a class="found" @click=${() => this.openThread(t.id)}>
        ${t.done ? "✓ " : ""}${t.title}<span class="muted">${t.project_title ?? t.project}</span></a>`)
        : html`<div class="muted">No thread matches.</div>`}` : ""}
      <div class="sh">Open threads · ${open.length}</div>
      ${open.length ? open.map((t) => html`<a class="found" @click=${() => this.openThread(t.id)}>
        <span class="dot ${t.status === "needs-ok" ? "needs-ok" : t.status === "working" ? "working" : ""}"></span>${t.title}
        <span class="muted">${t.project_title ?? t.project} · ${STATUS[t.status ?? ""] ?? t.status}</span></a>`)
        : html`<div class="muted">None open.</div>`}</div>`;
  }

  protected body() {
    const t = this.open;
    const m = this.chat;
    const working = m?.status === "working";
    return this.frame(html`
      <style>
        .wrap { display: grid; grid-template-columns: minmax(0, 1fr) 240px; gap: 18px; }
        @media (max-width: 700px) { .wrap { grid-template-columns: minmax(0, 1fr); } }
        .chat-log.thread { max-height: 72vh; }   /* a thread: a taller section of its own, as on Hisho's thread page */
        .chat-log { max-height: 60vh; overflow-y: auto; padding-right: 6px; display: flex; flex-direction: column; gap: 6px; }
        .you { align-self: flex-end; max-width: 80%; background: var(--hisho-soft); border-radius: var(--hisho-radius);
          padding: 7px 11px; white-space: pre-wrap; }
        .hisho { display: grid; grid-template-columns: 18px minmax(0, 1fr); gap: 4px; }
        .hisho .k { color: var(--hisho-crit); font-weight: 700; }
        .hisho .text { white-space: pre-wrap; }
        .step { font-family: var(--hisho-mono, monospace); font-size: 0.8em; color: var(--secondary-text-color); margin-left: 22px; }
        .err { color: var(--hisho-crit); margin-left: 22px; }
        .tcard { border: 1px solid var(--hisho-line); border-radius: var(--hisho-radius); padding: 8px 12px; margin-left: 22px; cursor: pointer; }
        .tcard .h { font-size: 0.72em; letter-spacing: .12em; text-transform: uppercase; color: var(--secondary-text-color); }
        .tcard .s { font-family: var(--hisho-mono, monospace); font-size: 0.82em; color: var(--secondary-text-color); }
        .tcard .s.working { color: var(--hisho-ok); } .tcard .s.needs-ok { color: var(--hisho-decide); }
        .go { float: right; color: var(--hisho-crit); cursor: pointer; margin-left: 10px; }
        .ok { border: 1px solid var(--hisho-decide); border-radius: var(--hisho-radius); padding: 8px 12px; margin-left: 22px; }
        form { display: flex; gap: 8px; align-items: flex-end; margin-top: 10px; }
        textarea, .search { flex: 1; width: 100%; font: inherit; padding: 8px 10px; border-radius: var(--hisho-radius);
          border: 1px solid var(--hisho-line); background: var(--hisho-glass, transparent); color: var(--primary-text-color); box-sizing: border-box; }
        .side .sh { font-size: 0.72em; letter-spacing: .12em; text-transform: uppercase; color: var(--secondary-text-color); margin: 12px 0 4px; }
        .side .found { display: block; cursor: pointer; padding: 3px 0; }
        .side .found .muted { display: block; font-size: 0.78em; }
        .dot { display: inline-block; width: 7px; height: 7px; border-radius: 50%; background: var(--secondary-text-color); margin-right: 6px; }
        .dot.working { background: var(--hisho-ok); } .dot.needs-ok { background: var(--hisho-decide); }
      </style>
      <div class="head">${t ? html`<span><a class="go" style="float:none;margin:0 10px 0 0" @click=${() => this.back()}>← Hisho chat</a>
          ${t.project_title ?? t.project ?? ""}: ${m?.title ?? t.title ?? ""}</span>` : this.heading("Hisho chat")}
        ${t && m && m.status !== "working" ? html`<button class="act" @click=${() => this.markDone(m, !m.done)}>
          ${m.done ? "Open it again" : "✓ Mark done"}</button>` : ""}</div>
      <div class="muted">${t ? (m?.done ? "✓ Done" : STATUS[m?.status ?? ""] ?? "")
        : "Talk to Hisho here. Work on a project opens a thread there, and it keeps you posted."}</div>
      ${this.error ? html`<div class="detail" style="color:var(--hisho-crit)">${this.error}</div>` : ""}
      <div class="wrap"><div>
        <div class="chat-log ${t ? "thread" : ""}">${this.events.length ? this.talk()
          : html`<div class="empty">${this.chat || this.mainId ? "Loading…" : "Ask anything, or tell Hisho what to do."}</div>`}
          ${working ? html`<div class="step" style="color:var(--hisho-ok)">● working…</div>` : ""}
          ${m?.status === "needs-ok" && m.needs_ok ? html`<div class="ok"><b>Needs your OK:</b> ${m.needs_ok}
            <button class="act" @click=${(e: Event) => this.send((e.target as HTMLElement).closest(".wrap")!.querySelector("form")!, true)}>
            Approve</button></div>` : ""}</div>
        <form @submit=${(e: Event) => { e.preventDefault(); this.send(e.target as HTMLFormElement); }}>
          <textarea name="text" rows="2" ?disabled=${this.busy}
            placeholder=${working ? "Hisho is working: what you send now goes next…"
              : t ? "Tell Hisho what to do next…" : "Tell Hisho anything. Work on a project opens a thread there…"}
            @keydown=${(e: KeyboardEvent) => { if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault(); this.send((e.target as HTMLTextAreaElement).form!); } }}></textarea>
          <button class="act" type="submit" ?disabled=${this.busy}>Send</button></form>
      </div>${this.side()}</div>
    `);
  }
}
