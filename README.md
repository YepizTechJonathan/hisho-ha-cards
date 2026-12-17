# Hisho cards for Home Assistant

A dashboard for [Hisho](https://github.com/YepizTechJonathan/hisho-ha): cards with the controls of Hisho's
own Command Center, and a **Hisho dashboard** Home Assistant builds by itself from your fleet.

![Hisho cards: fleet, needs you, a machine, a TrueNAS box, jobs and projects](docs/screenshot.png)

Needs the **Hisho** integration ([hisho-ha](https://github.com/YepizTechJonathan/hisho-ha), v1.2.0 or later),
paired with Hisho. The cards talk only to Home Assistant (its entities and the `hisho.*` services), never to
Hisho directly, so no Hisho key is ever in your browser. What they offer follows what Hisho lets this Home
Assistant do; risky actions (park, stop, shut down, archive...) ask first. They are for Home Assistant
**administrators**: a regular user sees a notice instead (and the integration refuses their presses anyway).
Make the Hisho dashboard admin-only too: Settings › Dashboards › Hisho › *Admin only*.

## The Hisho dashboard

Settings › Dashboards › **Add dashboard** › **Hisho** (on Home Assistant versions that list custom
dashboards there). Otherwise: Add dashboard › *New dashboard from scratch* › open it › ⋮ › *Edit dashboard* ›
⋮ › *Raw configuration editor*, and paste:

```yaml
strategy:
  type: custom:hisho
```

Views: **Home** (the house's controls, first: at a glance, scenes, lights by floor, shades, the thermostat, doors,
TVs and speakers, cameras; tabs on a phone), **Overview** (a greeting with the day and one sentence on how things are, status badges, live tiles with
their last 24 hours, machines, needs you, jobs), **Machines**, **Devices** (servers, VMs,
storage...), **Add-ons**, **Projects**, **Conversations** (what people asked Hisho through Assist, 30 days;
needs the hisho integration 1.8.0), **Phone**. It follows your fleet: a new machine or box appears on its
own. To change it, ⋮ › *Take control* and edit it like any dashboard.

### The look

Hisho's own look, the secretary's brief: warm black, crimson, Shippori Mincho headings, Inter Tight text, IBM Plex
Mono for machine names and numbers, hairline rules instead of card boxes, text links instead of buttons. The
**Overview** is Hisho's Home built from Home Assistant's own pieces: a greeting in the view's header (a Markdown card),
the status counts as badges, then what needs you (numbered 一, 二, 三), today's list and Ask Hisho, beside the
machines as a rack list, their load as thin lines and Money (the Invoicing add-on's card).

The fonts and a matching **Hisho theme** come with the Hisho integration (v1.20.0 or later); the dashboard uses the
theme on its own views, and any other dashboard can too (Profile › Theme › Hisho, or `theme: Hisho` on a view).
With [card-mod](https://github.com/thomasloven/lovelace-card-mod) installed, Home Assistant's own cards get the
hairlines too. For a picture behind the dashboard, put it in `config/www/` and give the strategy its address:

```yaml
strategy:
  type: custom:hisho
  background: /local/my-photo.jpg
```

## Cards

| Card | Shows | Does |
|---|---|---|
| `custom:hisho-home-card` | the house's controls, picked from Home Assistant's own areas, floors and entities (no Hisho needed, any user): at a glance, scenes, lights, shades, climate, doors, media, cameras | toggles, All off, open/close shades, thermostat set and mode, lock (unlock and the garage door ask first), play/pause, power. Takes `hide:`, `show:` (entity ids) and `names:` ({entity_id: name}); on the Hisho dashboard set them with the strategy's `home:` |
| `custom:hisho-fleet-card` | every machine as a rack list, grouped by area (`look: lights` for only the lights) | a tap opens its readings: wake, park, maintenance (machine and fleet) |
| `custom:hisho-load-card` | the running machines' memory or GPU as thin lines, busiest first (`limit:`) | a tap opens the reading's history |
| `custom:hisho-ask-card` | Ask Hisho anything, the answer under it | — |
| `custom:hisho-machine-card` (`machine: Souko`) | one machine in full: readings, services, add-on items | wake/park, start/stop/restart services, add-on buttons, maintenance |
| `custom:hisho-needs-you-card` | Hisho's needs-you list with Claude's findings | acknowledge, snooze, investigate, send to phone |
| `custom:hisho-device-card` (`device: truenas`) | a box an add-on knows, or an add-on | its add-on buttons (VM start/shut down...), maintenance, add-on on/off |
| `custom:hisho-addon-card` (`addon: gov-bids`) | an add-on's own overview card (Gov bids, Invoicing's Money), as on Hisho's dashboard; the Control Center shows every add-on's card (needs the hisho integration 1.19.0) | each row opens its page: Hisho's, or the outside one (SAM.gov) |
| `custom:hisho-jobs-card` | jobs | cancel, retry, clear, fail stuck jobs |
| `custom:hisho-projects-card` | active projects, what waits on you | open, archive |
| `custom:hisho-conversations-card` | what people asked Hisho through Home Assistant (30 days): who, room, time in Hisho's owner time zone, the first question; a tap opens the transcript | continue your own (a Continue box under it: answer what Hisho asked; needs the hisho integration 1.10.0), filter by person, delete (asks first); someone else's is read-only |
| `custom:hisho-usage-card` | what gets used on Hisho's control panel (Hisho's dashboard, the Hisho app and these cards): whether there is enough to start a clean-up, where uses come from, pages opened, the controls pressed most and hardly at all | 7 / 30 / 90 days. Every Hisho card counts its page views and presses and sends the counts to Hisho (`usage.record`, counts only, nothing typed); needs Hisho Core with `usage.record` / `usage.report` (2026-12-11) |

Every card takes `title:`; the jobs, projects and conversations cards take `limit:`. Like every Hisho card,
the conversations card is for Home Assistant administrators only (the integration refuses anyone else).

## Install

HACS › ⋮ › **Custom repositories** › `https://github.com/YepizTechJonathan/hisho-ha-cards`, type
**Dashboard** › **Add**, then find **Hisho cards** › **Download**. HACS adds the resource; reload the browser.

By hand: copy `dist/hisho-ha-cards.js` to `config/www/`, then Settings › Dashboards › ⋮ › Resources ›
add `/local/hisho-ha-cards.js` as a JavaScript module.

## Development

```bash
npm ci
npm test            # vitest, cards against a fake hass shaped like the real integration
npm run typecheck
npm run build       # dist/hisho-ha-cards.js (commit it: HACS serves it)
cp <hisho-ha>/custom_components/hisho/www/forest.jpg demo/   # the picture, for the demo pages
node demo/build-demo.mjs && (cd demo && python3 -m http.server)   # every card with fake data
NODE_PATH=$(npm root -g) node art/forest.mjs forest.jpg 2560 1440  # redraws the picture (Playwright)
```
