// Card defaults (settings tab "Kaartstandaarden"): a tile per kind of card with a live preview of one of the user's own
// cards; a tap opens the form for that kind with the preview updating as you choose. The preview renders with
// p._prevDef = {type, draft} (cardCfg then uses the draft and leaves per-card settings out). Changes go into the
// settings draft and are stored with the settings page's Opslaan.
import { html, nothing } from "lit";
import { t } from "./i18n.js";
import { isOn, unavailable } from "./util.js";
import { cardType, lightCaps } from "./cards.js";
import { pills } from "./settings.js";

export const DEFAULT_TYPES = [
  { type: "light", label: "Lights", icon: "mdi:lightbulb-outline", ents: e => e.lights, bottoms: ["steps", "colors", "today"] },
  { type: "switch", label: "Switches", icon: "mdi:toggle-switch-outline", ents: e => e.switches, bottoms: ["today"] },
  { type: "appliance", label: "Plugs & appliances", icon: "mdi:power-plug-outline", ents: e => e.appliances, bottoms: ["timer", "cost", "bars"] },
  { type: "binary_sensor", label: "Doors, windows, motion", icon: "mdi:door", ents: e => [...e.doors, ...e.windows, ...e.motion, ...e.other], bottoms: ["today", "graph"] },
  { type: "climate", label: "Thermostats", icon: "mdi:thermostat", ents: e => e.climate, bottoms: ["heating", "outside"] },
  { type: "media_player", label: "Media", icon: "mdi:speaker", ents: e => e.media, bottoms: [] },
  { type: "cover", label: "Covers", icon: "mdi:window-shutter", ents: e => e.covers, bottoms: [] },
  { type: "fan", label: "Fans", icon: "mdi:fan", ents: e => e.fans, bottoms: [] },
  { type: "lock", label: "Locks", icon: "mdi:lock-outline", ents: e => e.locks, bottoms: [] },
];
const BL = { steps: "brightness steps", colors: "colours", today: "today (hours)", graph: "graph (on/off line)", timer: "timer", cost: "cost", bars: "use per hour", heating: "heating time today", outside: "outside temperature", none: "nothing" };
const PRESS = { "": null, toggle: "toggle", popup: "open details", more: "Home Assistant dialog", none: "nothing" };
const canToggle = type => ["light", "switch", "fan", "lock", "appliance"].includes(type);
const BATTERY = ["light", "switch", "binary_sensor", "lock", "cover", "fan"];

/** one of the user's cards of this kind to preview with: available and on (a dimmable light) where possible */
function sampleOf(p, def) {
  let best = null, score = -1;
  for (const r of p.rooms) for (const x of def.ents(r.ents) || []) {
    const s = x.state || p.hass.states[x.id];
    const sc = (s && !unavailable(s) ? 2 : 0) + (isOn(s) || x.on ? 1 : 0) + (def.type === "light" && s && lightCaps(s).dim ? 1 : 0) + (def.type === "binary_sensor" && r.ents.doors.includes(x) ? 1 : 0);
    if (sc > score) { score = sc; best = { room: r, key: x.id }; }
  }
  return best;
}
/** the sample card rendered with `draft` as the defaults of its kind */
export function previewCard(p, def, draft) {
  const smp = sampleOf(p, def); if (!smp) return null;
  p._prevDef = { type: def.type, draft: draft || {} };
  try { return p.roomCards(smp.room, true).find(c => c.key === smp.key && cardType(p, c.key) === def.type)?.tpl || null; } catch (e) { return null; } finally { p._prevDef = null; }
}
/** short line under a tile: what differs from the built-in behaviour */
const summary = c => [c.tap && `${t("tap")}: ${t(PRESS[c.tap])}`, c.hold && `${t("hold")}: ${t(PRESS[c.hold])}`, c.bottom && `${t("at the bottom")}: ${t(BL[c.bottom])}`,
  (c.hideName || c.hideSub || c.hideState) && t("less text"), c.showBattery && t("battery")].filter(Boolean).join(" · ");

/** the tab content: a grid of tiles */
export function defaultsGrid(p, d) {
  const all = d.cardDefaults || {};
  return html`<div class="dgrid">${DEFAULT_TYPES.map(def => { const c = all[def.type] || {}, pv = previewCard(p, def, c), n = Object.keys(c).length;
    return html`<button class="dtile" @click=${() => p.openPopup({ type: "defaults", ctype: def.type })}>
      <div class="dpv">${pv ? html`<div class="dsc">${pv}</div>` : html`<div class="dnone"><ha-icon icon=${def.icon}></ha-icon><small>${t("no cards of this kind")}</small></div>`}</div>
      <div class="dl"><b>${t(def.label)}${n ? html`<i>${n}</i>` : nothing}</b><small>${summary(c) || t("default")}</small></div>
    </button>`; })}</div>`;
}

/** body of the "defaults" popup: live preview on the left, the choices on the right, Klaar / Herstel at the bottom */
export function defaultsForm(p, pop) {
  const def = DEFAULT_TYPES.find(x => x.type === pop.ctype); if (!def) return nothing;
  const type = def.type, cur = (p.draft?.cardDefaults || p.config.cardDefaults || {})[type] || {}, c = pop.draft || { ...cur };
  const upd = patch => { const next = { ...c, ...patch }; for (const k of Object.keys(next)) if (next[k] === undefined) delete next[k]; p.openPopup({ ...pop, draft: next }); };
  const row = (lbl, ctrl, sub) => html`<div class="f"><span>${lbl}${sub ? html`<small>${sub}</small>` : nothing}</span>${ctrl}</div>`;
  const pv = previewCard(p, def, c);
  const apply = next => { const all = { ...(p.draft?.cardDefaults || {}) }; if (next && Object.keys(next).length) all[type] = next; else delete all[type];
    if (p.draft) p.draft = { ...p.draft, cardDefaults: Object.keys(all).length ? all : undefined }; p.popup = null; };
  const tg = canToggle(type);
  return html`<div class="fwrap">
    <div class="pv">
      <div class="ey">${t("Preview")}<span>${t("live")}</span></div>
      <div class="pvc">${pv || html`<div class="sub">${t("No card of this kind to show yet")}</div>`}</div>
      <div class="tip">${t("Tap")}: <b>${t(PRESS[c.tap || (tg ? "toggle" : "popup")])}</b> · ${t("Hold")}: <b>${t(PRESS[c.hold || "popup"])}</b></div>
      <div class="tip">${t("Applies to every card of this kind, except what you set differently per card via ⋯.")}</div>
    </div>
    <div class="form">
      <div class="grp"><div class="sh">${t("Behaviour")}</div>
        ${row(t("Tap"), pills([{ v: "", l: tg ? t("toggle") : t("open details") }, ...(tg ? [{ v: "popup", l: t("open details") }] : []), { v: "more", l: t("Home Assistant dialog") }, { v: "none", l: t("nothing") }], c.tap, "", v => upd({ tap: v })))}
        ${row(t("Hold"), pills([{ v: "", l: t("open details") }, { v: "more", l: t("Home Assistant dialog") }, { v: "none", l: t("nothing") }], c.hold, "", v => upd({ hold: v })))}
      </div>
      <div class="grp"><div class="sh">${t("Appearance")}</div>
        ${def.bottoms.length ? row(t("Bottom"), pills([{ v: "", l: t("automatic") }, { v: "none", l: t("nothing") }, ...def.bottoms.map(b => ({ v: b, l: t(BL[b]) }))], c.bottom, "", v => upd({ bottom: v })), t("what the card shows at the bottom")) : nothing}
        ${(type === "light" || type === "binary_sensor") && c.bottom === "today" ? row(t("Appearance"), pills([{ v: "", l: t("bars per hour") }, { v: "text", l: t("text") }], c.todayStyle, "", v => upd({ todayStyle: v }))) : nothing}
        ${row(t("Show"), html`<div class="chips">${[["hideName", t("Name")], ["hideSub", t("Subtitle")], ["hideState", t("State in the corner")]].map(([k, l]) => html`<button class=${!c[k] ? "on" : ""} @click=${() => upd({ [k]: c[k] ? undefined : true })}>${l}</button>`)}${BATTERY.includes(type) ? html`<button class=${c.showBattery ? "on" : ""} @click=${() => upd({ showBattery: c.showBattery ? undefined : true })}>${t("Battery")}</button>` : nothing}</div>`, BATTERY.includes(type) ? t("battery: bottom right, when the device has one") : "")}
        ${type === "light" ? row(t("Show colour"), html`<input type="checkbox" .checked=${!c.noColor} @change=${e => upd({ noColor: e.target.checked ? undefined : true })}>`, t("card follows the light's colour")) : nothing}
        ${type === "media_player" ? row(t("Show album art"), html`<input type="checkbox" .checked=${!c.noArt} @change=${e => upd({ noArt: e.target.checked ? undefined : true })}>`, t("as background while playing")) : nothing}
        ${type === "climate" ? row(t("Mode buttons"), html`<input type="checkbox" .checked=${!c.noMode} @change=${e => upd({ noMode: e.target.checked ? undefined : true })}>`, t("off / heat / auto on the card")) : nothing}
      </div>
    </div>
  </div>
  <div class="foot"><div class="modes n3">
    <button class="on" @click=${() => apply(c)}>${t("Done")}</button>
    <button @click=${() => p.openPopup({ ...pop, draft: {} })}>${t("Reset")}</button>
    <button data-close>${t("Cancel")}</button>
  </div></div>`;
}
