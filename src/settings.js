// Settings page: edits a draft of the config and stores it per user with Home Assistant's
// frontend user-data storage (frontend/set_user_data). config.json stays the base; user data overrides it.
// The page is split into tabs (left) so each topic stays small.
import { t, locale } from "./i18n.js";
import { html, nothing } from "lit";
import { domain, slug, SUFFIX, VERSION } from "./util.js";
import { QUICK_TYPES, QUICK_DOMAINS, triggerCandidates, selfUpdate } from "./features.js";
import { PAGES } from "./pages.js";
import { defaultsGrid } from "./defaults.js";
import { dragRows } from "./drag.js";
import { iconInput } from "./iconpicker.js";
import { solarSettings } from "./cards2.js";

export const USER_DATA_KEY = "ydkn_dashboard" + (SUFFIX ? "_dev" : "");

// carried over once when the key is empty: settings of an upstream HaCasa Nova install, or (dev build) a copy of the real settings
const OLD_USER_DATA_KEYS = SUFFIX ? ["ydkn_dashboard"] : ["hacasa_nova"];
/** null = nothing stored yet. Throws when Home Assistant could not be asked (connection lost, HA starting):
 *  that must never look like an empty store, or the wizard opens and saving it wipes the real settings (#172) */
export async function loadUserConfig(hass) {
  const r = await hass.callWS({ type: "frontend/get_user_data", key: USER_DATA_KEY });
  if (r?.value) return r.value;
  for (const key of OLD_USER_DATA_KEYS) {
    const o = await hass.callWS({ type: "frontend/get_user_data", key });
    if (o?.value) { await hass.callWS({ type: "frontend/set_user_data", key: USER_DATA_KEY, value: o.value }); console.info(`[ydkn-dashboard] settings migrated from ${key}`); return o.value; }
  }
  return null;
}
export const saveUserConfig = (hass, value) => hass.callWS({ type: "frontend/set_user_data", key: USER_DATA_KEY, value });

/** deep-ish merge: home + home.energy, cards and pages are merged per key, everything else is replaced */
export function mergeConfig(...layers) {
  const out = {};
  for (const l of layers) { if (!l) continue; for (const [k, v] of Object.entries(l)) {
    if (k === "home" && v && typeof v === "object") out.home = { ...(out.home || {}), ...v, energy: { ...(out.home?.energy || {}), ...(v.energy || {}) } };
    else if ((k === "cards" || k === "pages") && v && typeof v === "object") out[k] = { ...(out[k] || {}), ...v };
    else out[k] = v; } }
  return out;
}

/* ---------- small form helpers ---------- */
export const field = (label, control, sub) => html`<label class="f"><span>${label}${sub ? html`<small>${sub}</small>` : nothing}</span>${control}</label>`;
export const text = (v, on, ph = "") => html`<input type="text" .value=${v ?? ""} placeholder=${ph} @change=${e => on(e.target.value || null)}>`;
const number = (v, on) => html`<input type="number" .value=${v ?? ""} @change=${e => on(e.target.value === "" ? null : +e.target.value)}>`;
export const check = (v, on) => html`<input type="checkbox" .checked=${!!v} @change=${e => on(e.target.checked)}>`;
const sortByName = list => list.sort((a, b) => (a.attributes.friendly_name || a.entity_id).localeCompare(b.attributes.friendly_name || b.entity_id, locale()));
export const select = (hass, dom, v, on, { empty = t("automatic"), filter = null } = {}) => {
  const opts = sortByName(Object.values(hass.states).filter(s => domain(s.entity_id) === dom && (!filter || filter(s))));
  return html`<select @change=${e => on(e.target.value || null)}><option value="">${empty}</option>${opts.map(s => html`<option value=${s.entity_id} ?selected=${s.entity_id === v}>${s.attributes.friendly_name || s.entity_id}</option>`)}</select>`;
};
export const selectDoms = (hass, doms, v, on, empty = t("choose")) => {
  const opts = sortByName(Object.values(hass.states).filter(s => doms.includes(domain(s.entity_id))));
  return html`<select @change=${e => on(e.target.value || null)}><option value="">${empty}</option>${opts.map(s => html`<option value=${s.entity_id} ?selected=${s.entity_id === v}>${s.attributes.friendly_name || s.entity_id}</option>`)}</select>`;
};
/** pill choice; `def` is what applies when nothing is chosen and picking it stores nothing (marked "std") */
export const pills = (opts, cur, def, on) => html`<div class="seg">${opts.map(o => html`<button class=${(cur ?? def) === o.v ? "on" : ""} @click=${() => on(o.v === def ? undefined : o.v)}>${o.l}${o.v === def ? html`<sup>${t("std")}</sup>` : nothing}</button>`)}</div>`;
/** visibility condition (cards, status pills): a comparison on an entity state ("simple") or a Jinja template ("tpl"), plus
    "show when true / false". setMode(mode, patch) switches the mode and clears the other mode's fields; row(label, control, sub) lays out a line */
export const condFields = (draft, upd, mode, setMode, row, hint, listId = "hcn-entities") => html`
  ${row(t("Condition"), html`<div class="seg">${[["simple", t("Simple")], ["tpl", t("Template")]].map(([v, l]) => html`<button class=${mode === v ? "on" : ""} @click=${() => setMode(v, v === "simple" ? { tplVisible: undefined } : { visEntity: undefined, visOp: undefined, visValue: undefined })}>${l}</button>`)}</div>`, hint)}
  ${mode === "simple" ? html`
    ${row(t("Entity"), html`<input type="text" list=${listId} .value=${draft.visEntity || ""} placeholder="sensor.x" @change=${e => upd({ visEntity: e.target.value || undefined })}>`)}
    ${row(t("Comparison"), html`<div class="seg">${[["", t("is")], ["ne", t("is not")], ["gt", t("greater than")], ["lt", t("less than")]].map(([v, l]) => html`<button class=${(draft.visOp || "") === v ? "on" : ""} @click=${() => upd({ visOp: v || undefined })}>${l}</button>`)}</div>`)}
    ${row(t("Value"), html`<input type="text" .value=${draft.visValue ?? ""} placeholder="on" @change=${e => upd({ visValue: e.target.value === "" ? undefined : e.target.value })}>`, t("the entity's state, e.g. on, off, 21.5"))}`
  : row(t("Template"), html`<input type="text" .value=${draft.tplVisible || ""} placeholder="{{ states('sensor.x') | int < 30 }}" @change=${e => upd({ tplVisible: e.target.value || undefined })}>`, t("Jinja; false is false, 0, no, off, none or empty, anything else is true"))}
  ${row(t("Show when"), html`<div class="seg two">${[[false, t("true")], [true, t("false")]].map(([v, l]) => html`<button class=${!!draft.tplVisibleInvert === v ? "on" : ""} @click=${() => upd({ tplVisibleInvert: v || undefined })}>${l}</button>`)}</div>`, t("visible when the condition gives this"))}`;
/** chip list that toggles entity ids in/out of a list (null list = "all") */
const chips = (states, cur, allIds, setList, extra = () => nothing) => html`<div class="chips">${states.map(s => { const all = !cur; const on = all || cur.includes(s.entity_id);
  return html`<button class=${on ? "on" : ""} title=${s.entity_id} @click=${() => { const c = cur || allIds; setList(on ? c.filter(x => x !== s.entity_id) : [...c, s.entity_id]); }}>${s.attributes.friendly_name || s.entity_id}${extra(s)}</button>`; })}</div>`;

export const TABS = [
  { id: "algemeen", label: t("General"), sub: t("title, photos, idle screen"), icon: "mdi:tune" },
  { id: "paginas", label: t("Pages"), sub: t("cards, order, titles"), icon: "mdi:view-dashboard-edit-outline" },
  { id: "standaard", label: t("Card defaults"), sub: t("tap, hold, bottom line per card type"), icon: "mdi:card-bulleted-settings-outline" },
  { id: "kamers", label: t("Rooms"), sub: t("which ones and in which order"), icon: "mdi:floor-plan" },
  { id: "startpagina", label: t("Home page"), sub: t("sensors, weather, scenes, media"), icon: "mdi:home-outline" },
  { id: "acties", label: t("Quick actions"), sub: t("buttons under the greeting"), icon: "mdi:flash-outline" },
  { id: "meldingen", label: t("Motion & doorbell"), sub: t("motion bar, camera pop-up"), icon: "mdi:motion-sensor" },
  { id: "agenda", label: t("Calendar & waste"), sub: t("calendars and collection days"), icon: "mdi:calendar-blank-outline" },
  { id: "energie", label: t("Energy"), sub: t("power, consumption, gas"), icon: "mdi:lightning-bolt-outline" },
  { id: "templates", label: t("Template cards"), sub: t("custom cards with Jinja"), icon: "mdi:code-braces" },
  { id: "meer", label: t("More menu"), sub: t("custom links"), icon: "mdi:dots-horizontal-circle-outline" },
  { id: "modi", label: t("Modes"), sub: t("guest, vacation, …"), icon: "mdi:account-switch-outline" },
  { id: "kaarten", label: t("Card settings"), sub: t("changed per card"), icon: "mdi:card-bulleted-settings-outline" },
];

export function renderSettings(p) {
  const hass = p.hass, d = p.draft, tab = TABS.some(x => x.id === p.stab) ? p.stab : "algemeen";
  const set = (k, v) => { p.draft = { ...d, [k]: v }; };
  const setHome = (k, v) => set("home", { ...(d.home || {}), [k]: v });
  const setEnergy = (k, v) => setHome("energy", { ...(d.home?.energy || {}), [k]: v });
  const setBell = (k, v) => setHome("doorbell", { ...(d.home?.doorbell || {}), [k]: v });

  // rooms: ordered list of selected areas + the rest
  const areas = Object.values(hass.areas || {}).map(a => ({ id: a.area_id, name: a.name, slug: slug(a.name) }));
  const selected = Array.isArray(d.rooms) ? d.rooms.map(k => areas.find(a => a.id === k || a.slug === k || a.name === k)).filter(Boolean) : p.rooms.map(r => areas.find(a => a.id === r.id)).filter(Boolean);
  const rest = areas.filter(a => !selected.some(s => s.id === a.id)).sort((a, b) => a.name.localeCompare(b.name, locale()));
  const setRooms = list => set("rooms", list.map(a => a.id));
  const move = (i, dir) => { const l = [...selected]; const j = i + dir; if (j < 0 || j >= l.length) return; [l[i], l[j]] = [l[j], l[i]]; setRooms(l); };

  const waste = d.home?.waste || [], setWaste = (i, k, v) => setHome("waste", waste.map((x, j) => j === i ? { ...x, [k]: v } : x));
  const modes = d.modes || [], setMode = (i, k, v) => set("modes", modes.map((x, j) => j === i ? { ...x, [k]: v } : x));
  const more = d.more || [], setMore = (i, k, v) => set("more", more.map((x, j) => j === i ? { ...x, [k]: v } : x));
  const quick = d.home?.quick || [], setQuick = (i, k, v) => setHome("quick", quick.map((x, j) => j === i ? { ...x, [k]: v } : x));
  const scenes = sortByName(Object.values(hass.states).filter(s => domain(s.entity_id) === "scene")), chosen = d.home?.scenes || null;
  const calendars = sortByName(Object.values(hass.states).filter(s => domain(s.entity_id) === "calendar"));
  const motion = p.rooms.flatMap(r => r.ents.motion.map(e => ({ ...e.state, entity_id: e.id, room: r })));

  const strip = o => JSON.stringify(o, (k, v) => v === undefined ? undefined : v);
  const dirty = strip(d) !== strip(p.config);
  const sec = (title, meta, body) => html`<section class="pcard"><h2>${title}${meta ? html`<small>${meta}</small>` : nothing}</h2>${body}</section>`;
  const pageName = key => key === "home" ? t("Home page") : (p.rooms.find(r => r.id === key)?.name || key);
  const cardSummary = c => [c.name && t("name: {n}", { n: c.name }), c.icon && t("icon: {n}", { n: c.icon }), c.tap === "popup" && t("tap opens details"), c.hidden && t("hidden"), c.noColor && t("colour off"), c.noArt && t("album art off"), c.noMode && t("mode buttons off"), c.noPreset && t("home/away off"), c.live && t("live view"), c.noAppliance && t("appliance features off"), c.threshold != null && t("threshold {n} W", { n: c.threshold })].filter(Boolean).join(" · ");

  const content = {
    algemeen: html`
      ${sec(t("Settings file"), t("settings are stored per user in Home Assistant; a file makes them portable"), html`
        <div class="f"><span>${t("Export")}<small>${t("download all settings as JSON")}</small></span><button @click=${() => p.exportSettings()}>${t("Download")}</button></div>
        <div class="f"><span>${t("Import")}<small>${t("an export or an old config.json; merged with what is already there")}</small></span><input type="file" accept="application/json,.json" @change=${e => { if (e.target.files[0]) p.importSettings(e.target.files[0]); e.target.value = ""; }}></div>`)}
      ${sec(t("Appearance"), "", html`
        ${field(t("Title"), text(d.title, v => set("title", v), t("Home") + "."), t("top left in the navigation"))}
        ${field(t("Navigation"), html`<select @change=${e => set("navMode", e.target.value || undefined)}><option value="" ?selected=${d.navMode !== "floors"}>${t("per room")}</option><option value="floors" ?selected=${d.navMode === "floors"}>${t("per floor, rooms in a dropdown")}</option></select>`, Object.keys(p.hass.floors || {}).length ? t("floors come from Home Assistant (Settings › Areas)") : t("no floors in Home Assistant yet: create them under Settings › Areas"))}
        ${field(t("Bar on phones"), pills([{ v: "", l: t("at the bottom") }, { v: "top", l: t("at the top") }], d.phoneNav, "", v => set("phoneNav", v)), t("bottom: home, rooms, two shortcuts and more; top: menu and search buttons in the top bar as in 3.0"))}
        ${d.phoneNav !== "top" ? [0, 1].map(i => field(t("Shortcut {n}", { n: i + 1 }), html`<select @change=${e => { const cur = d.bottomTabs || ["sensoren", "energie"]; const next = [...cur]; next[i] = e.target.value; set("bottomTabs", next); }}><option value="" ?selected=${(d.bottomTabs || ["sensoren", "energie"])[i] === ""}>${t("none")}</option>${Object.entries(PAGES).map(([k, v]) => html`<option value=${k} ?selected=${(d.bottomTabs || ["sensoren", "energie"])[i] === k}>${t(v.label)}</option>`)}</select>`, i === 0 ? t("pages in the bottom bar, next to the rooms") : "")) : nothing}
        ${d.navMode === "floors" ? field(t("Menu on phone"), html`<select @change=${e => set("navExpand", e.target.value ? true : undefined)}><option value="" ?selected=${!d.navExpand}>${t("tap a floor to expand it")}</option><option value="1" ?selected=${!!d.navExpand}>${t("all floors expanded")}</option></select>`, t("how rooms are listed in the phone and tablet menu")) : nothing}
        ${field(t("Room photo"), text(d.roomImage, v => set("roomImage", v), "/local/images/rooms/{slug}.jpg"), t("{slug} becomes the room name · per room under Pages", { slug: "{slug}" }))}
        ${field(t("Home page photo"), text(d.homeImage, v => set("homeImage", v), "/local/images/rooms/home.jpg"))}
        ${field(t("Media background"), text(d.mediaIdleImage, v => set("mediaIdleImage", v), "/local/images/music/idle-media.gif"), t("on media cards when nothing plays; empty = none"))}
        ${field(t("Animations"), check(!d.noMotion, v => set("noMotion", v ? undefined : true)), t("transitions and small movements; off = everything instant, useful on a slow wall tablet"))}`)}
      ${sec(t("Behaviour"), "", html`
        ${field(t("Battery limit"), number(d.home?.lowBattery ?? 20, v => setHome("lowBattery", v)), t("below this percentage in Attention"))}
        ${field(t("Check for updates"), check(!d.noUpdateCheck, v => set("noUpdateCheck", v ? undefined : true)), t("a line on the home page when a new HaCasa Nova is out (administrators only)"))}
        ${field(t("Light scenes"), check(!d.noPresets, v => set("noPresets", v ? undefined : true)), t("card in every room with lights: save light states and recall them"))}
        <div class="f"><span>${t("Idle screen after")}<small>${t("minutes without touch; 0 = off")}</small></span><div class="row" style="grid-template-columns:1fr max-content;margin:0">${number(d.idleMinutes ?? 0, v => set("idleMinutes", v))}<button @click=${() => p.showIdle()}>${t("Show now")}</button></div></div>
        <div class="f"><span>${t("Setup assistant")}<small>${t("run again; only changes what you fill in")}</small></span><button @click=${() => p.openPopup({ type: "wizard", step: 0 })}>${t("Start again")}</button></div>
        ${p.hashMode ? nothing : html`<div class="f"><span>${t("HA start page")}<small>${t("Home Assistant then opens with this panel (per user)")}</small></span><button class=${p.isDefault ? "on" : ""} @click=${() => p.setDefault(!p.isDefault)}>${p.isDefault ? t("HaCasa Nova is the start page") : t("Make HaCasa Nova the start page")}</button></div>`}`)}`,

    paginas: sec(t("Pages"), t("per page: title, photo, cards (show, hide, order) and the notification line"), html`
      <ul class="rooms">${["home", ...p.rooms.map(r => r.id)].map(key => { const pc = d.pages?.[key] || {}; const n = (pc.hidden || []).length, o = (pc.order || []).length, tk = Object.values(pc.ticker || {}).filter(v => v === false).length;
        return html`<li class="on"><span>${pageName(key)}<small>${[pc.title && t("title: {t}", { t: pc.title }), pc.image && t("own photo"), n && t("{n} hidden", { n }), o && t("custom order"), tk && t("{n} lines off", { n: tk }), (pc.lines || []).length && t("{n} custom lines", { n: pc.lines.length })].filter(Boolean).join(" · ") || t("default")}</small></span>
          <button @click=${() => p.openPopup({ type: "page", key })}>${t("Set up")}</button>${Object.keys(pc).length ? html`<button title=${t("Reset")} @click=${() => { const pages = { ...d.pages }; delete pages[key]; set("pages", pages); }}>×</button>` : nothing}</li>`; })}</ul>
      <div class="hint">${t("Quicker: press and hold a page title.")}</div>`),

    kamers: sec(t("Rooms"), t("{n} visible · order = navigation", { n: selected.length }) + " · " + t("More is always last"), html`
      ${!Array.isArray(d.rooms) ? field(t("Maximum"), number(d.maxRooms, v => set("maxRooms", v || undefined)), t("automatic mode only: empty = every area with devices (3.0 silently stopped at 9)")) : nothing}
      <ul class="rooms" data-drag>
      ${selected.map((a, i) => html`<li class=${p.roomDrag === a.id ? "on drag" : "on"} data-k=${a.id}><span class="grip" title=${t("Drag to move")} @pointerdown=${ev => dragRows(ev, a.id, order => { p.roomDrag = a.id; setRooms(order.map(id => selected.find(x => x.id === id))); }, order => { p.roomDrag = null; setRooms(order.map(id => selected.find(x => x.id === id))); })}><ha-icon icon="mdi:drag"></ha-icon></span><span>${a.name}</span>
        <button title=${t("Up")} @click=${() => move(i, -1)}>↑</button><button title=${t("Down")} @click=${() => move(i, 1)}>↓</button>
        <button title=${t("Hide")} @click=${() => setRooms(selected.filter(x => x.id !== a.id))}>×</button></li>`)}
      ${rest.map(a => html`<li><span>${a.name}</span><button title=${t("Show")} @click=${() => setRooms([...selected, a])}>+</button></li>`)}
    </ul>`),

    startpagina: html`
      ${sec(t("Header"), "", html`
        ${field(t("Temperature"), select(hass, "sensor", d.home?.temperature, v => setHome("temperature", v), { empty: t("average of the rooms"), filter: s => s.attributes.device_class === "temperature" }))}
        ${field(t("Humidity"), select(hass, "sensor", d.home?.humidity, v => setHome("humidity", v), { empty: t("average of the rooms"), filter: s => s.attributes.device_class === "humidity" }))}`)}
      ${sec(t("Cards"), t("which entities the fixed cards use"), html`
        ${field(t("Thermostat"), select(hass, "climate", d.home?.climate, v => setHome("climate", v)))}
        ${field(t("Alarm"), select(hass, "alarm_control_panel", d.home?.alarm, v => setHome("alarm", v)))}
        ${field(t("Weather"), select(hass, "weather", d.home?.weather, v => setHome("weather", v)))}
        ${field(t("Weather on phone"), check(d.home?.wxMobile === true, v => setHome("wxMobile", v ? true : undefined)), t("the weather block next to the greeting on small screens too"))}
        ${field(t("Scenes"), html`<div class="chips">${scenes.map(s => { const on = chosen ? chosen.includes(s.entity_id) : scenes.indexOf(s) < 4;
          return html`<button class=${on ? "on" : ""} @click=${() => { const cur = chosen || scenes.slice(0, 4).map(x => x.entity_id); setHome("scenes", on ? cur.filter(x => x !== s.entity_id) : [...cur, s.entity_id]); }}>${s.attributes.friendly_name}</button>`; })}${!scenes.length ? html`<small>${t("No scenes found")}</small>` : nothing}</div>`, t("on the scenes card"))}`)}`,

    standaard: sec(t("Card defaults"), t("tap a card to set the default for that kind; change per card via ⋯ in its pop-up"), defaultsGrid(p, d)),
    acties: sec(t("Quick actions"), t("buttons under the greeting on the home page"), html`
      ${quick.map((q, i) => html`<div class="row quick">${text(q.label, v => setQuick(i, "label", v), "label")}${iconInput(p, q.icon, v => setQuick(i, "icon", v), "mdi:flash-outline")}
        <select @change=${e => setQuick(i, "type", e.target.value)}>${Object.entries(QUICK_TYPES).map(([k, l]) => html`<option value=${k} ?selected=${(q.type || "scene") === k}>${t(l)}</option>`)}</select>
        ${q.type === "lights_off" || q.type === "media_off" ? html`<span></span>` : selectDoms(hass, q.type === "script" ? ["script"] : q.type === "entity" ? QUICK_DOMAINS : ["scene"], q.entity, v => setQuick(i, "entity", v))}
        <label title=${t("Confirm first")}>${check(q.confirm, v => setQuick(i, "confirm", v || undefined))}${t("confirm")}</label><button @click=${() => setHome("quick", quick.filter((_, j) => j !== i))}>×</button></div>`)}
      ${!quick.length ? html`<div class="hint">${t("No actions yet. For example: Good night (script), All off (all lights off, with confirmation) or Movie (scene).")}</div>` : nothing}
      <button class="add" @click=${() => setHome("quick", [...quick, { label: "", type: "scene" }])}>${t("+ quick action")}</button>`),

    meldingen: html`
      ${sec(t("Motion bar"), t("which sensors show the bar at the bottom"), html`${motion.length ? chips(motion, d.home?.bannerSensors || null, motion.map(m => m.entity_id), l => setHome("bannerSensors", l), s => html`<small style="opacity:.6"> · ${s.room.name}</small>`) : html`<small>${t("No motion sensors in the rooms")}</small>`}`)}
      ${sec(t("Doorbell / camera pop-up"), t("opens the camera when a sensor fires"), html`
        ${field(t("Camera"), select(hass, "camera", d.home?.doorbell?.camera, v => setBell("camera", v), { empty: t("off") }))}
        ${field(t("Seconds"), number(d.home?.doorbell?.seconds ?? 30, v => setBell("seconds", v)), t("then the pop-up closes by itself"))}
        <div class="chips">${triggerCandidates(hass).map(s => { const cur = d.home?.doorbell?.triggers || [], on = cur.includes(s.entity_id); return html`<button class=${on ? "on" : ""} title=${s.entity_id} @click=${() => setBell("triggers", on ? cur.filter(x => x !== s.entity_id) : [...cur, s.entity_id])}>${s.attributes.friendly_name || s.entity_id}</button>`; })}${!triggerCandidates(hass).length ? html`<small>${t("No suitable sensors found")}</small>` : nothing}</div>`)}`,

    agenda: html`
      ${sec(t("Calendar"), t("card + line in the notifications"), html`${calendars.length ? chips(calendars, d.home?.calendars || null, calendars.map(c => c.entity_id), l => setHome("calendars", l)) : html`<small>${t("No calendars found")}</small>`}`)}
      ${sec(t("Waste"), t("Afvalbeheer sensors"), html`
        ${waste.map((w, i) => html`<div class="row">${select(hass, "sensor", w.entity, v => setWaste(i, "entity", v), { empty: t("choose sensor") })}${text(w.label, v => setWaste(i, "label", v), "label")}<button @click=${() => setHome("waste", waste.filter((_, j) => j !== i))}>×</button></div>`)}
        <button class="add" @click=${() => setHome("waste", [...waste, { entity: null, label: "" }])}>${t("+ waste type")}</button>`)}`,

    energie: sec(t("Energy"), t("card appears once power is chosen"), html`
      ${field(t("Power now"), select(hass, "sensor", d.home?.energy?.power, v => setEnergy("power", v), { empty: t("none"), filter: s => s.attributes.unit_of_measurement === "W" }))}
      ${field(t("Used today"), select(hass, "sensor", d.home?.energy?.today, v => setEnergy("today", v), { empty: t("none"), filter: s => s.attributes.unit_of_measurement === "kWh" }))}
      ${field(t("Returned"), select(hass, "sensor", d.home?.energy?.returned, v => setEnergy("returned", v), { empty: t("none"), filter: s => s.attributes.unit_of_measurement === "kWh" }))}
      ${field(t("Price per kWh"), html`<input type="number" step="0.01" min="0" .value=${d.home?.energy?.price ?? ""} placeholder="0.30" @change=${e => setEnergy("price", e.target.value === "" ? undefined : +e.target.value)}>`, t("for the cost line on plug cards"))}
      ${field(t("Gas"), select(hass, "sensor", d.home?.energy?.gas, v => setEnergy("gas", v), { empty: t("none"), filter: s => s.attributes.unit_of_measurement === "m³" }))}
      ${solarSettings(p, d, setEnergy, field)}`),

    templates: sec(t("Template cards"), t("Jinja templates; place them per page via Edit → Add card") + (hass.user?.is_admin ? "" : " · " + t("Home Assistant renders templates for administrators only")), html`<ul class="rooms">
      ${(d.templates || []).map((tp, i) => html`<li class="on"><span>${tp.name || t("Untitled")}<small>${tp.ask?.length ? t("{n} fields", { n: tp.ask.length }) + " · " : ""}${tp.state || t("no template")}</small></span><button title=${t("Edit")} @click=${() => p.openPopup({ type: "tpl", index: i })}>✎</button><button title=${t("Delete")} @click=${() => set("templates", (d.templates || []).filter((_, j) => j !== i))}>×</button></li>`)}
      ${!(d.templates || []).length ? html`<li><span>${t("No template cards yet")}</span></li>` : nothing}
    </ul><button class="add" @click=${() => { const list = [...(d.templates || []), { id: "tpl" + Date.now().toString(36), name: "", icon: "mdi:code-braces", state: "", room: "none" }]; set("templates", list); p.openPopup({ type: "tpl", index: list.length - 1 }); }}>${t("+ template card")}</button>`),

    meer: sec(t("More menu"), t("custom links next to the built-in pages"), html`
      ${more.map((m, i) => html`<div class="row r4">${text(m.label, v => setMore(i, "label", v), "label")}${iconInput(p, m.icon, v => setMore(i, "icon", v), "mdi:link")}${text(m.path, v => setMore(i, "path", v), "/pad")}<button @click=${() => set("more", more.filter((_, j) => j !== i))}>×</button></div>`)}
      <button class="add" @click=${() => set("more", [...more, { label: "", icon: "mdi:link", path: "/" }])}>${t("+ page")}</button>`),

    modi: sec(t("Modes"), t("a switch or input_boolean per mode; automations in Home Assistant do the rest"), html`
      ${modes.map((m, i) => html`<div class="row r4">${text(m.label, v => setMode(i, "label", v), t("label"))}${iconInput(p, m.icon, v => setMode(i, "icon", v), "mdi:account-switch-outline")}${selectDoms(hass, ["input_boolean", "switch"], m.entity, v => setMode(i, "entity", v))}<button @click=${() => set("modes", modes.filter((_, j) => j !== i))}>×</button></div>`)}
      ${!modes.length ? html`<div class="hint">${t("No modes yet. For example Guest or Vacation, linked to an input_boolean.")}</div>` : nothing}
      <button class="add" @click=${() => set("modes", [...modes, { label: "", icon: "mdi:account-switch-outline" }])}>${t("+ mode")}</button>
      <div class="hint">${t("Modes live in the More menu; an active mode shows in the notification line of the home page.")}</div>`),
    kaarten: sec(t("Card settings"), t("change via ⋯ in a card's pop-up"), html`<ul class="rooms">
      ${Object.entries(d.cards || {}).map(([id, c]) => html`<li class="on"><span>${c.name || hass.states[id]?.attributes.friendly_name || id}<small>${cardSummary(c) || t("no changes")}</small></span><button title=${t("Reset")} @click=${() => { const cards = { ...d.cards }; delete cards[id]; set("cards", cards); }}>×</button></li>`)}
      ${!Object.keys(d.cards || {}).length ? html`<li><span>${t("No cards changed yet")}</span></li>` : nothing}
    </ul>`),
  };

  return html`<section class="settings page">
    <header class="phead"><div><h1>${t("HaCasa settings")}</h1><div class="psub">${t("Stored per user in Home Assistant. Leave empty = automatic or the value from config.json.")} · HaCasa Nova ${VERSION}${(su => su ? html` · <a class="upd" @click=${su.open}>${t("{v} available", { v: String(su.to).replace(/^v/, "") })}</a>` : nothing)(selfUpdate(p))}</div></div>
      <div class="actions">
        ${p.saved ? html`<span class="ok"><ha-icon icon="mdi:check-circle-outline"></ha-icon>${t("Saved")}</span>` : dirty ? html`<span class="dirty"><ha-icon icon="mdi:circle-medium"></ha-icon>${t("Not saved")}</span>` : nothing}
        <button class=${dirty ? "primary pulse" : "primary"} @click=${() => p.saveSettings()}>${t("Save")}</button>
        <button @click=${() => { if (confirm(t("Clear all HaCasa settings of this user and go back to the defaults?"))) p.resetSettings(); }}>${t("Reset everything")}</button>
        <button @click=${() => { if (!dirty || confirm(t("Changes not saved. Close anyway?"))) p.go(null); }}>${t("Close")}</button>
      </div></header>
    <div class="sbody">
      <nav class="tabs">${TABS.map(tb => html`<button class=${tb.id === tab ? "on" : ""} @click=${() => { p.stab = tb.id; }}><ha-icon icon=${tb.icon}></ha-icon><span>${t(tb.label)}<small>${t(tb.sub)}</small></span></button>`)}</nav>
      <div class="scontent">${content[tab]}</div>
    </div>
  </section>`;
}

export const settingsStyles = `
  .settings .sbody{display:grid;grid-template-columns:250px minmax(0,760px);gap:16px;align-items:start}
  .settings .tabs{display:flex;flex-direction:column;gap:4px;position:sticky;top:0}
  .settings .tabs button{display:flex;align-items:center;gap:12px;text-align:left;padding:12px 14px;border-radius:var(--r-sm);background:var(--card);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);font-size:14px;font-weight:700;line-height:1.25}
  .settings .tabs button.on{background:var(--card-on)}
  .settings .tabs button ha-icon{--mdc-icon-size:20px;flex:none}
  .settings .tabs button span{display:block;min-width:0}
  .settings .tabs button small{display:block;font-size:12px;font-weight:500;opacity:.75;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .settings .scontent{display:flex;flex-direction:column;gap:12px}
  .settings .pcard{background:var(--card);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-radius:var(--r);padding:22px 24px}
  .settings .pcard h2{font-size:13px;font-weight:700;letter-spacing:2px;text-transform:uppercase;opacity:.95;margin-bottom:14px;display:flex;justify-content:space-between;align-items:baseline;gap:10px}
  .settings .pcard h2 small{font-size:12px;letter-spacing:0;text-transform:none;font-weight:500;opacity:.8;text-align:right;line-height:1.4}
  .settings .dsec{margin-top:14px}
  .settings .dgrid{display:grid;grid-template-columns:repeat(auto-fill,calc(var(--card-w) * .62 + 22px));gap:12px}
  .settings .dtile{display:flex;flex-direction:column;gap:10px;padding:10px;border-radius:var(--r-sm);background:rgba(255,255,255,.06);border:1px solid var(--line);text-align:left;font-weight:600;cursor:pointer;transition:background .15s,border-color .15s}
  .settings .dtile:hover{background:rgba(255,255,255,.12);border-color:var(--line-on)}
  .settings .dpv{position:relative;width:calc(var(--card-w) * .62);height:calc(var(--card-h) * .62);max-width:100%;overflow:hidden;border-radius:6px;pointer-events:none}
  .settings .dsc{position:absolute;top:0;left:0;width:var(--card-w);height:var(--card-h);transform:scale(.62);transform-origin:0 0}
  .settings .dsc .card{animation:none;width:var(--card-w);height:var(--card-h);margin:0}
  .settings .dnone{height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;border:1px dashed var(--line);border-radius:6px;color:var(--fg-3);text-align:center}
  .settings .dnone ha-icon{--mdc-icon-size:26px}
  .settings .dnone small{font-size:11px;font-weight:500}
  .settings .dl{padding:0 2px 2px}
  .settings .dl b{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:700}
  .settings .dl b i{font-style:normal;min-width:18px;height:18px;padding:0 5px;border-radius:999px;background:rgba(255,255,255,.9);color:#1d1d1f;font-size:10px;display:inline-grid;place-items:center}
  .settings .dl small{display:block;font-size:11px;font-weight:500;color:var(--fg-3);margin-top:3px;line-height:1.35}
  .settings .dsec h4 .link{margin-left:auto;border:0;background:none;color:var(--fg-3);font:inherit;font-size:11px;letter-spacing:1px;text-transform:uppercase;cursor:pointer}
  .settings .dsec h4{display:flex;align-items:center;font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--fg-2);margin:0 0 8px 2px}
  .settings .chk3{display:flex;gap:14px;font-weight:600}
  .settings .chk3 label{display:inline-flex;align-items:center;gap:6px}
  .settings select[multiple]{height:auto;padding:6px}
  .settings .f{display:grid;grid-template-columns:190px 1fr;gap:12px;align-items:center;padding:10px 14px;margin-bottom:6px;background:rgba(255,255,255,.09);border-radius:var(--r-sm);font-size:14px;font-weight:600;line-height:1.3}
  .settings .f small{display:block;font-size:12px;font-weight:500;opacity:.8;margin-top:2px}
  .settings .hint{font-size:13px;opacity:.85;margin-top:12px;line-height:1.5}
  .settings input,.settings select{width:100%;border:0;border-radius:var(--r-sm);padding:10px 12px;background:rgba(0,0,0,.35);color:#fff;font:inherit;font-size:14px;outline:none;min-width:0}
  .settings select{color-scheme:dark}
  .settings select option{color:#fff;background:#2b2b2b}
  .settings .rooms{list-style:none}
  .settings .rooms li{display:flex;align-items:center;gap:6px;padding:10px 14px;margin-bottom:6px;background:rgba(255,255,255,.09);border-radius:var(--r-sm);font-size:14px;font-weight:600;opacity:.8;line-height:1.3}
  .settings .rooms li.on{opacity:1;background:rgba(255,255,255,.2)}
  .settings .rooms li span{flex:1;min-width:0}
  .settings .rooms li span.grip{flex:none;display:grid;place-items:center;width:26px;margin:-6px 2px -6px -6px;padding:6px 0;cursor:grab;touch-action:none;opacity:.6}
  .settings .rooms li span.grip ha-icon{--mdc-icon-size:20px}
  .settings .rooms li.drag{background:rgba(255,255,255,.3);box-shadow:0 8px 24px rgba(0,0,0,.25)}
  .settings .rooms li small{display:block;font-size:12px;font-weight:500;opacity:.8;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .settings button{border:0;border-radius:var(--r-sm);background:rgba(255,255,255,.14);color:#fff;font:inherit;font-size:13px;font-weight:700;padding:9px 13px;cursor:pointer}
  .settings button.on,.settings button.primary{background:rgba(255,255,255,.4)}
  .settings .chips{display:flex;flex-wrap:wrap;gap:6px}
  .settings .row{display:grid;grid-template-columns:1fr 1fr max-content;gap:6px;margin-bottom:4px}
  .settings .row.r4{grid-template-columns:1fr 1fr 1fr max-content}
  .settings .add{margin-top:4px}
  .settings .actions{display:flex;gap:8px;align-items:center;flex:none;flex-wrap:wrap;justify-content:flex-end}
  .settings .actions button{height:44px;padding:0 18px;letter-spacing:1px;text-transform:uppercase;font-size:12px;background:rgba(255,255,255,.12);backdrop-filter:blur(16px);border-radius:999px}
  .settings .actions button.primary{background:rgba(255,255,255,.4)}
  .settings .ok{font-size:13px;opacity:.8}
  .settings .dirty{display:inline-flex;align-items:center;gap:2px;font-size:12px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#f2b63a}
  .settings .dirty ha-icon{--mdc-icon-size:20px}
  .settings .actions button.pulse{animation:pulse 1.6s ease-in-out infinite}
  @keyframes pulse{0%,100%{box-shadow:0 0 0 0 rgba(255,255,255,.35)}50%{box-shadow:0 0 0 8px rgba(255,255,255,0)}}
  @media (max-width:900px){
    .settings.page{padding-top:calc(96px + var(--safe-area-inset-top, env(safe-area-inset-top, 0px)))}   /* no eyebrow line above the title here, so less room under the top bar */
    .settings .phead{margin-bottom:20px}
    .settings .sbody{grid-template-columns:1fr}
    .settings .tabs{flex-direction:row;overflow-x:auto;position:static;scrollbar-width:none;padding-bottom:2px}
    .settings .tabs button{flex:none;padding:8px 12px}
    .settings .tabs button small{display:none}
    .settings .f{grid-template-columns:1fr}
    .settings .dgrid{grid-template-columns:1fr 1fr;gap:8px}
    .settings .dtile{padding:8px;gap:8px}
    .settings .dpv{width:calc(var(--card-w) * .55);height:calc(var(--card-h) * .55)}
    .settings .dsc{transform:scale(.55)}
    .settings .row,.settings .row.r4{grid-template-columns:1fr}
    .settings .actions{justify-content:flex-start}
    .settings .actions button{height:38px;padding:0 14px;font-size:11px}
  }
`;
