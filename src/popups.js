// Popup renderers. `pop` is the panel's open popup descriptor {type, ...}; `p` the panel.
import { t, locale, timeOpts } from "./i18n.js";
import { html, nothing } from "lit";
import { classMap } from "lit/directives/class-map.js";
import { icon, isOn, unavailable, num, relTime, shortDate, domain } from "./util.js";
import { name, deviceName } from "./model.js";
import { PAGES } from "./pages.js";
import { keypad, bars } from "./extras.js";
import { eventWhen, timeline, applianceState } from "./extras2.js";
import { wasteColor, wasteWhen, condText, condIcon, condSvg, label, camStream, attFilter, ATT_FILTERS, mediaView , lightCaps, batteryOf, groupMembers, groupKind, groupCaps, cardType, anyIco, cardCfg } from "./cards.js";
import { roomPresets, snapshot, applyPreset, presetMatches, installUpdate, pendingUpdates } from "./features.js";
import { modeList, toggleMode } from "./extras3.js";
import { field, text, select, check, condFields } from "./settings.js";
import { pillEditor } from "./pills.js";
import { dragRows } from "./drag.js";
import { defaultsForm, DEFAULT_TYPES } from "./defaults.js";
import { fetchHistory } from "./extras2.js";
import { addPopup, hiddenPopup, canEdit, isBuiltin, TPL_ASK, groupCandidates, graphCandidates, hoursLabel } from "./edit.js";
import { templateOf, pressDir, lightState } from "./cards.js";
import { GRAPH_HOURS } from "./graph.js";
import { iconInput } from "./iconpicker.js";
import { lightsPopup, weatherPopup, energyPopup, mediaPopup, agendaPopup } from "./popups2.js";
import { securityPopup, todoPopup, airPopup, evPopup, timersPopup, gardenPopup, panelCardFields, personTravel } from "./cards2.js";

const close = html`<img src=${icon("close")} alt=${t("close")} data-close>`;
const entityOf = pop => pop.type === "cardcfg" ? pop.key : pop.e?.id || pop.s?.entity_id || pop.st?.id || pop.a?.id || (pop.type === "weather" ? CUR?.p?.home?.weather?.entity_id : null) || null;
/** the page card a popup belongs to: groups and light scenes by their key, the panel's own cards (agenda, waste, …) by type */
const PANEL_POPUPS = ["agenda", "attention", "waste", "energy", "weather", "climate", "security", "people", "timers", "ev", "garden", "air"];
/** the helpers the 3.2 popups (popups2.js, cards2.js) draw with */
const UI = () => ({ wrap, li, modes, range });
const cardKeyOf = (p, pop) => {
  if (pop.type === "group" && pop.g) return "group:" + pop.g.id;
  if (pop.type === "presets") return "presets";
  const keys = p.pageCards(p.room?.id || "home").map(c => c.key), id = entityOf(pop);
  return id && keys.includes(id) ? id : PANEL_POPUPS.includes(pop.type) && keys.includes(pop.type) ? pop.type : null;
};
/** popups that get the ⋯ menu: an entity, or a card on the page */
const hasMenu = (p, pop) => pop.type !== "cardcfg" && !!(entityOf(pop) || cardKeyOf(p, pop));
/** header buttons: ⋯ (card options) when the popup belongs to an entity or a card, and close */
const hbtns = (p, pop) => html`<span class="hb">${hasMenu(p, pop) ? html`<button class=${pop.menu ? "on" : ""} title=${t("Options")} @click=${ev => { ev.stopPropagation(); p.openPopup({ ...pop, menu: !pop.menu, form: false }); }}><ha-icon icon="mdi:dots-horizontal"></ha-icon></button>` : nothing}<button data-close title=${t("Close")}><img src=${icon("close")} alt="sluiten" data-close></button></span>`;
/** the ••• menu: a dropdown under the button (desktop) or a sheet at the bottom (phone), outside .popup so its scroll box can't clip it */
function optionsMenu(p, pop) {
  const id = entityOf(pop), ck = cardKeyOf(p, pop), dev = !id ? null : id.startsWith("device:") ? id.slice(7) : p.hass.entities?.[id]?.device_id;
  const pageKey = p.room?.id || "home", card = ck && p.pageCards(pageKey).find(c => c.key === ck), onPage = !!card;
  const settings = id ? () => p.openPopup({ ...pop, menu: false, form: true }) : () => p.openCardForm(ck);   // panel cards: the card settings by key (a group also edits its members there)
  const item = (mdi, lbl, sub, go) => html`<a @click=${ev => { ev.stopPropagation(); go(); }}><ha-icon icon=${mdi}></ha-icon><span>${lbl}${sub ? html`<small>${sub}</small>` : nothing}</span></a>`;
  return html`<div class="pmenu" @click=${ev => { ev.stopPropagation(); if (ev.target === ev.currentTarget) p.openPopup({ ...pop, menu: false }); }}>
    <div class="who">${anyIco(cardCfg(p, id || "").icon || pop.e?.state?.attributes?.icon || pop.g?.icon || "mdi:tune-variant")}<div><b>${id ? label(p, pop.e || { id, state: p.hass.states[id] }) : card?.label || pop.g?.name || ck}</b><small>${p.room?.name || t("Home")} · ${id || ck}</small></div></div>
    ${item("mdi:tune", t("Card settings"), id ? t("name, look, behaviour, buttons") : ck?.startsWith("group:") ? t("name, members, condition") : t("condition"), settings)}
    ${id ? item("mdi:open-in-new", t("Open in Home Assistant"), id.startsWith("device:") ? t("device page") : id, () => { p.popup = null; id.startsWith("device:") ? p.goPath(`/config/devices/device/${dev}`) : p.moreInfo(id); }) : nothing}
    ${dev && !id.startsWith("device:") ? item("mdi:chip", t("Open device"), deviceName(p.hass, dev), () => { p.popup = null; p.goPath(`/config/devices/device/${dev}`); }) : nothing}
    ${onPage ? html`<div class="sep"></div>${item("mdi:eye-off-outline", t("Hide on this page"), t("bring it back via Hidden cards in edit mode"), () => { const pc = p.pageCfg(pageKey); p.savePage(pageKey, { ...pc, hidden: [...new Set([...(pc.hidden || []), ck])] }); p.popup = null; })}` : nothing}
    <button class="cancel" @click=${() => p.openPopup({ ...pop, menu: false })}>${t("Cancel")}</button>
  </div>`;
}
const li = (mdi, label, value, { on = false, sub = "", onclick = null, svg = null, img = null } = {}) =>
  html`<li class="${on ? "on" : ""} ${onclick ? "tap" : ""}" @click=${onclick || nothing}>${img ? html`<img class="avatar" src=${img} alt="">` : svg ? html`<img class="ico" src=${icon(svg)} alt="">` : anyIco(mdi)}<div>${label}${sub ? html`<small>${sub}</small>` : nothing}</div><span class="st">${value}</span></li>`;
const range = (label, v, oninput, { min = 0, max = 100, unit = "%" } = {}) =>
  html`<div class="prow"><span>${label}</span><b>${v}${unit}</b><input type="range" min=${min} max=${max} .value=${String(v)} @change=${e => oninput(+e.target.value)}></div>`;
const modes = (items, cls = "") => html`<div class="modes ${cls}">${items.map(m => html`<button class=${m.on ? "on" : ""} @click=${m.go}>${m.label}</button>`)}</div>`;
let CUR = null; // current {p, pop} while rendering, so wrap() can draw the header buttons
const wrap = (title, big, sub, body, cls = "") => {
  const { p, pop } = CUR;
  const form = !!(pop.form && entityOf(pop));                // popups without an entity (presets) render their own form
  if (form) { body = cardForm(p, pop); title = html`<span>${t("Card settings")}<span class="rm"> · ${title}</span></span>`; sub = t("This is how the card looks with these settings"); }
  // .pw: the popup plus its ••• menu; a click anywhere in it (outside the menu) closes the menu
  if (pop.back && !form) title = html`<span class="bk"><button class="back" title=${t("Back")} @click=${ev => { ev.stopPropagation(); p.openPopup(pop.back); }}><ha-icon icon="mdi:arrow-left"></ha-icon></button>${title}</span>`;   // opened from another popup (a light from its group): arrow back
  return html`<div class="pw" @click=${() => { if (pop.menu) p.openPopup({ ...pop, menu: false }); }}><div class=${form ? "popup wide cardf" : "popup " + cls}><h2>${title} ${hbtns(p, pop)}</h2><div class="big">${big}</div><div class="sub">${sub}</div>${body}</div>${pop.menu && hasMenu(p, pop) ? optionsMenu(p, pop) : nothing}</div>`;
};
/** a switch whose device also has a power sensor or an operation-state sensor can be shown as an appliance (bezig / klaar) */
const applianceCapable = (p, id) => { const dev = p.hass.entities?.[id]?.device_id; return !!dev && Object.values(p.hass.entities).some(e => e.device_id === dev && e.entity_id !== id && (p.hass.states[e.entity_id]?.attributes.device_class === "power" || p.hass.states[e.entity_id]?.attributes.unit_of_measurement === "W" || e.translation_key === "operation_state" || /_operation_state$/.test(e.entity_id))); };
const TICKER_KINDS = { home: { update: t("HaCasa updates"), energy: t("Energy"), waste: t("Waste"), agenda: t("Calendar"), notifications: t("Notices"), attention: t("Attention"), doors: t("Open doors"), weather: t("Weather"), modes: t("Modes"), appliances: t("Appliances") }, room: { lights: t("Lights"), doors: t("Open doors/windows"), media: t("Media"), battery: t("Low battery"), appliances: t("Appliances") } };
/** sensible wizard defaults: what the panel already detected */
function wizardDefaults(p) {
  const h = p.config.home || {};
  return { title: p.userConfig?.title, rooms: p.rooms.map(r => r.id), roomImage: p.userConfig?.roomImage, homeImage: p.userConfig?.homeImage,
    home: { weather: p.home?.weather?.entity_id, climate: p.home?.climate?.entity_id, alarm: p.home?.alarm?.entity_id, energy: { power: h.energy?.power, today: h.energy?.today } } };
}
function cardForm(p, pop) {
  const id = entityOf(pop), cur = (p.config.cards || {})[id] || {}, draft = pop.draft || { ...cur };
  const upd = patch => p.openPopup({ ...pop, draft: { ...draft, ...patch } });
  const dom = id.split(".")[0], defs = (p.config.cardDefaults || {})[cardType(p, id)] || {}, st = p.hass.states[id];
  // a group or graph: its definition is edited right here (pop.gd) and saved with the card settings
  const grp = id.startsWith("group:") ? (p.config.groups || []).find(g => g.id === id.slice(6)) : null, grf = id.startsWith("graph:") ? (p.config.graphs || []).find(g => g.id === id.slice(6)) : null;
  const gd = pop.gd || (grp ? { ...grp } : grf ? { ...grf } : null), gupd = patch => p.openPopup({ ...pop, gd: { ...gd, ...patch } });
  const saveMade = async () => { if (gd) await p.saveUser({ [grp ? "groups" : "graphs"]: (p.userConfig?.[grp ? "groups" : "graphs"] || p.config[grp ? "groups" : "graphs"] || []).map(x => x.id === gd.id ? gd : x) }); };
  const gkind = grp ? groupKind(gd) : null, gm = grp ? groupMembers(p, gd) : [];                              // a light group gets the light card's bottom lane
  const appliance = pop.type === "appliance", canToggle = ["light", "switch", "input_boolean", "fan", "lock"].includes(dom) || (appliance && !!pop.a.switch) || !!grp;
  const hasPress = ["light", "switch", "fan", "binary_sensor", "lock", "cover", "climate", "media_player"].includes(dom) || appliance || !!grp;
  const hasTpl = ["light", "switch", "fan", "binary_sensor", "lock"].includes(dom) || appliance;
  const builtin = isBuiltin(id), inst = id.startsWith("tpl:"), once = id.startsWith("tpl:once:"), tc = once ? cur.once : inst ? templateOf(p, id) : null;   // a panel card / a template instance: settings only
  const askList = once ? ["state", "label", "visible"] : (tc?.ask || []);                                   // a one-time template edits all its texts here
  // live preview: the real card, rendered with the draft (cardCfg reads p._preview while it renders; a group or graph card reads the definition draft gd too)
  const pageKey = p.room?.id || "home";
  let preview = null;
  p._preview = { id, draft, gd };
  try { preview = (p.pageCards(pageKey).find(c => c.key === id) || p.rooms.flatMap(r => p.roomCards(r, true)).find(c => c.key === id))?.tpl || null; } catch (e) { preview = null; } finally { p._preview = null; }
  const changed = Object.keys(draft).filter(k => draft[k] !== undefined && k !== "noAppliance").length;
  const sh = (lbl, cnt) => html`<div class="sh">${lbl}${cnt ? html`<span class="cnt">${cnt}</span>` : nothing}</div>`;
  const row = (lbl, ctrl, sub) => html`<div class="f"><span>${lbl}${sub ? html`<small>${sub}</small>` : nothing}</span>${ctrl}</div>`;
  /** pill choice; `def` is what applies when nothing is chosen (built in, or Card defaults) and picking it stores nothing */
  const seg = (key, opts, def) => html`<div class="seg">${opts.map(o => html`<button class=${(draft[key] ?? def) === o.v ? "on" : ""} @click=${() => upd({ [key]: o.v === def ? undefined : o.v })}>${o.icon ? html`<ha-icon icon=${o.icon}></ha-icon>` : nothing}${o.l}${o.v === def ? html`<sup>${t("std")}</sup>` : nothing}</button>`)}</div>`;
  const opt = (key, lbl, sub) => row(lbl, html`<input type="checkbox" .checked=${!draft[key]} @change=${e => upd({ [key]: e.target.checked ? undefined : true })}>`, sub);
  const inp = (key, ph) => html`<input type="text" .value=${draft[key] || ""} placeholder=${ph} @change=${e => upd({ [key]: e.target.value || undefined })}>`;
  const PRESS = { toggle: t("toggle"), popup: t("open details"), more: t("Home Assistant dialog"), none: t("nothing") };
  const tapDef = grp ? "popup" : defs.tap || (canToggle ? "toggle" : "popup"), holdDef = defs.hold || "popup";   // a group's tap opens its list unless told to toggle all
  const caps = dom === "light" ? lightCaps(st) : gkind === "light" ? groupCaps(gm) : null;
  // bottom line: "" is the automatic choice where the card has one (climate, plug); lights fall back to steps when dimmable
  const bottomOpts = dom === "light" ? [{ v: "none", l: t("nothing") }, ...(caps.dim ? [{ v: "steps", l: t("brightness steps") }] : []), ...(caps.rgb || caps.ct ? [{ v: "colors", l: t("colours") }] : []), { v: "today", l: t("on today (hours)") }]
    : gkind === "light" && (caps.dim || caps.rgb || caps.ct) ? [{ v: "none", l: t("nothing") }, ...(caps.dim ? [{ v: "steps", l: t("brightness steps") }] : []), ...(caps.rgb || caps.ct ? [{ v: "colors", l: t("colours") }] : [])]
    : dom === "binary_sensor" ? [{ v: "", l: t("nothing") }, { v: "today", l: t("today (hours)") }, { v: "graph", l: t("graph (on/off line)") }]
    : dom === "climate" ? [{ v: "", l: t("automatic (humidity or preset)") }, { v: "heating", l: t("heating time today") }, { v: "outside", l: t("outside temperature") }, { v: "none", l: t("nothing") }]
    : appliance && pop.a.power && !pop.a.op ? [{ v: "", l: t("power line") }, { v: "timer", l: t("timer (15 / 30 / 60 min)") }, { v: "cost", l: t("cost") }, { v: "bars", l: t("use per hour") }, { v: "none", l: t("nothing") }] : null;
  const bottomDef = dom === "light" ? (defs.bottom || (caps.dim ? "steps" : "none")) : gkind === "light" ? "none" : (defs.bottom || "");
  const bottom = draft.bottom ?? bottomDef;
  // action buttons: one row each, the row being edited (pop.act) opens
  const acts = draft.actions || [], setActs = list => upd({ actions: list.length ? list : undefined });
  const setA = (i, patch) => setActs(acts.map((a, k) => k === i ? { ...a, ...patch } : a));
  const services = Object.entries(p.hass.services || {}).flatMap(([d, s]) => Object.keys(s).map(k => `${d}.${k}`)).sort();
  const jsonOk = s => { if (!s) return true; try { JSON.parse(s); return true; } catch { return false; } };
  const tplCount = ["tplState", "tplSub", "tplFoot", "tplVisible", "visEntity"].filter(k => draft[k]).length, visMode = pop.visMode || (draft.tplVisible ? "tpl" : "simple");
  const battery = batteryOf(p, pop.e || { id, reg: p.hass.entities?.[id] });
  return html`<div class="fwrap">
    <div class="pv">
      <div class="ey">${t("Preview")}<span>${t("live")}</span></div>
      <div class="pvc">${preview || html`<div class="sub">${t("No preview for this card")}</div>`}</div>
      ${hasPress ? html`<div class="tip">${t("Tap")}: <b>${PRESS[draft.tap || tapDef]}</b> · ${t("Hold")}: <b>${PRESS[draft.hold || holdDef]}</b></div>` : nothing}
      <div class="prow"><span>${t("Differs from Card defaults")}</span><b>${changed}</b></div>
    </div>
    <div class="form">
      <div class="grp">${sh(t("Appearance"))}
        ${builtin && !gd && !["ev", "garden", "todo"].includes(id) ? row(t("Panel card"), html`<span class="note">${t("Name and contents follow the panel settings; below you can hide the card on a condition.")}</span>`) : nothing}
        ${builtin ? panelCardFields(p, id, draft, upd, row) : nothing}
        ${grp ? html`${row(t("Name"), html`<div class="two"><input type="text" .value=${gd.name || ""} @change=${e => gupd({ name: e.target.value || undefined })}>${iconInput(p, gd.icon, v => gupd({ icon: v }), "mdi:shape-outline")}</div>`)}
          ${row(t("Kind"), html`<div class="seg">${[["light", t("Lights")], ["plug", t("Plugs & switches")]].map(([v, l]) => html`<button class=${gkind === v ? "on" : ""} @click=${() => gupd({ kind: v, members: (gd.members || []).filter(x => x.startsWith("light.") === (v === "light")) })}>${l}</button>`)}</div>`, gkind === "light" ? t("brightness steps or colours at the bottom, like on a light card") : t("switches, plugs and fans"))}
          ${row(t("Style"), html`<div class="seg">${[["tiles", t("tiles (tap toggles)")], ["list", t("list")], ["count", t("counter")]].map(([v, l]) => html`<button class=${(gd.style || "tiles") === v ? "on" : ""} @click=${() => gupd({ style: v })}>${l}</button>`)}</div>`)}
          ${row(t("Members"), html`<div class="chips">${groupCandidates(p, gkind).map(c => html`<button class=${(gd.members || []).includes(c.id) ? "on" : ""} @click=${() => gupd({ members: (gd.members || []).includes(c.id) ? gd.members.filter(x => x !== c.id) : [...(gd.members || []), c.id] })}>${c.name}</button>`)}</div>`, t("{n} chosen", { n: (gd.members || []).length }))}` : nothing}
        ${grf ? html`${row(t("Sensor"), html`<input type="text" list="hcn-numeric" .value=${gd.entity || ""} placeholder="sensor.x" @change=${e => gupd({ entity: e.target.value || undefined })}><datalist id="hcn-numeric">${graphCandidates(p).map(x => html`<option value=${x}></option>`)}</datalist>`)}
          ${row(t("Name"), html`<input type="text" .value=${gd.name || ""} placeholder=${p.hass.states[gd.entity]?.attributes.friendly_name || ""} @change=${e => gupd({ name: e.target.value || undefined })}>`, t("empty = the sensor's name"))}
          ${row(t("Period"), html`<div class="seg">${GRAPH_HOURS.map(n => html`<button class=${(+gd.hours || 24) === n ? "on" : ""} @click=${() => gupd({ hours: n })}>${hoursLabel(n)}</button>`)}</div>`)}` : nothing}
        ${!builtin || ["ev", "garden", "todo"].includes(id) ? row(t("Name"), html`<div class="two">${inp("name", inst ? (tc?.name || "") : st?.attributes.friendly_name || (id.startsWith("device:") ? deviceName(p.hass, id.slice(7)) : ""))}${iconInput(p, draft.icon, v => upd({ icon: v }), inst ? (tc?.icon || "mdi:code-braces") : (st?.attributes.icon || "mdi:lightbulb-outline"))}</div>`, inst ? t("empty = as in the template") : t("empty = name and icon from Home Assistant")) : nothing}
        ${inst ? html`${row(t("Entity"), html`<input type="text" list="hcn-entities" .value=${draft.fields?.entity || ""} placeholder="sensor.x" @change=${e => upd({ fields: { ...(draft.fields || {}), entity: e.target.value || undefined } })}>`, t("for $entity in the templates, details (hold) and toggling"))}
          ${TPL_ASK.filter(([k]) => askList.includes(k)).map(([k, l]) => row(t(l), html`<input type="text" .value=${draft.fields?.[k] || ""} placeholder=${tc?.[k] || ""} @change=${e => upd({ fields: { ...(draft.fields || {}), [k]: e.target.value || undefined } })}>`, once ? t("Jinja, rendered live") : t("asked by the template")))}` : nothing}
        ${dom === "binary_sensor" ? row(t("Kind"), seg("kind", [{ v: "door", l: t("Door"), icon: "mdi:door" }, { v: "window", l: t("Window"), icon: "mdi:window-closed-variant" }, { v: "motion", l: t("Motion"), icon: "mdi:motion-sensor" }, { v: "binary", l: t("General"), icon: "mdi:checkbox-blank-circle-outline" }], pop.kind || "binary"), t("sets the icon and texts; shows after saving")) : nothing}
        ${builtin || inst ? nothing : row(t("Show"), html`<div class="chips">${[["hideName", t("Name")], ["hideSub", t("Subtitle")], ["hideState", t("State in the corner")]].map(([k, l]) => html`<button class=${!draft[k] ? "on" : ""} @click=${() => upd({ [k]: draft[k] ? undefined : true })}>${l}</button>`)}${battery ? html`<button class=${draft.showBattery ? "on" : ""} @click=${() => upd({ showBattery: draft.showBattery ? undefined : true })}>${t("Battery")}</button>` : nothing}</div>`)}
        ${bottomOpts ? row(t("Bottom"), seg("bottom", bottomOpts, bottomDef), dom === "climate" ? t("next to the target temperature; phones show only this") : t("what the card shows at the bottom")) : nothing}
        ${(dom === "light" || dom === "binary_sensor") && bottom === "today" ? row(t("Appearance"), seg("todayStyle", [{ v: "", l: t("bars per hour") }, { v: "text", l: t("text") }], "")) : nothing}
        ${(dom === "light" || gkind === "light") && bottom === "colors" && caps.rgb ? row(t("Colours"), html`<input type="text" .value=${(draft.colors || []).join(", ")} placeholder="#ffb46e, #f27a5c, #7fb6ff, #9fcf8a" @change=${e => { const l = e.target.value.split(",").map(x => x.trim()).filter(x => /^#[0-9a-f]{6}$/i.test(x)); upd({ colors: l.length ? l : undefined }); }}>`, t("hex colours, separated by commas")) : nothing}
        ${dom === "light" ? opt("noColor", t("Show colour"), t("card follows the light's colour")) : nothing}
        ${dom === "media_player" ? opt("noArt", t("Show album art"), t("as background while playing")) : nothing}
        ${dom === "media_player" ? row(t("Linked player"), select(p.hass, "media_player", draft.link, v => upd({ link: v || undefined }), { empty: t("automatic"), filter: s => s.entity_id !== id }), t("title and artwork from this player, e.g. the Chromecast of the same TV")) : nothing}
        ${dom === "media_player" ? opt("noIdleArt", t("Background when idle"), t("the animation from HaCasa settings")) : nothing}
        ${dom === "climate" ? opt("noMode", t("Mode buttons"), t("off / heat / auto on the card")) : nothing}
        ${dom === "camera" ? row(t("Live view"), html`<input type="checkbox" .checked=${!!draft.live} @change=${e => upd({ live: e.target.checked || undefined })}>`, t("stream on the card instead of a snapshot every 10 s")) : nothing}
        ${dom === "switch" ? row(t("Power sensor"), select(p.hass, "sensor", draft.power, v => upd({ power: v || undefined }), { empty: t("automatic (same device)"), filter: s => s.attributes.unit_of_measurement === "W" }), t("turns it into a plug card (watts, use, timer)")) : nothing}
        ${dom === "switch" && (applianceCapable(p, id) || draft.power) ? row(t("Appliance features"), html`<input type="checkbox" .checked=${!cur.noAppliance} @change=${e => p.setApplianceMode(id, e.target.checked)}>`, t("busy / done based on power")) : nothing}
        ${appliance ? row(t("Appliance features"), html`<input type="checkbox" .checked=${!pop.a.plain} @change=${e => p.setApplianceMode(pop.a.key, e.target.checked)}>`, pop.a.op ? t("busy / done as reported by the appliance") : t("busy / done based on power")) : nothing}
        ${appliance && pop.a.power ? row(t("Threshold (W)"), html`<input type="number" .value=${String(draft.threshold ?? 5)} @change=${e => upd({ threshold: e.target.value === "" || +e.target.value === 5 ? undefined : +e.target.value })}>`, t("above = busy")) : nothing}
      </div>
      ${hasPress ? html`<div class="grp">${sh(t("Behaviour"))}
        ${row(t("Tap"), seg("tap", [...(canToggle ? [{ v: "toggle", l: t("toggle") }] : []), { v: "popup", l: t("open details") }, { v: "more", l: t("Home Assistant dialog") }, { v: "none", l: t("nothing") }], tapDef))}
        ${row(t("Hold"), seg("hold", [{ v: "popup", l: t("open details") }, { v: "more", l: t("Home Assistant dialog") }, { v: "none", l: t("nothing") }], holdDef))}
      </div>
      <div class="grp">${sh(t("Action buttons"), t("{n} of 3", { n: acts.length }))}
        ${acts.map((a, i) => pop.act === i ? html`<div class="act open"><div class="ed">
            <label>${t("Label")}<input type="text" .value=${a.label || ""} placeholder=${t("label")} @change=${e => setA(i, { label: e.target.value || undefined })}></label>
            <label>${t("Icon")}${iconInput(p, a.icon, v => setA(i, { icon: v }), "mdi:gesture-tap-button")}</label>
            <label class="full">${t("Action")}<input type="text" list="hcn-services" .value=${a.service || ""} placeholder="light.turn_on" @change=${e => setA(i, { service: e.target.value || undefined })}></label>
            <label class="full">${t("Data (JSON)")}<i class=${jsonOk(a.data) ? "" : "bad"}>${a.data ? (jsonOk(a.data) ? t("valid") : t("invalid")) : t("entity_id = this card when left empty")}</i><input type="text" .value=${a.data || ""} placeholder='{"brightness_pct": 50}' @change=${e => setA(i, { data: e.target.value || undefined })}></label>
            <div class="modes n2 full"><button class="on" @click=${() => p.openPopup({ ...pop, act: null })}>${t("Done")}</button><button @click=${() => p.openPopup({ ...pop, act: null, draft: { ...draft, actions: acts.filter((_, k) => k !== i).length ? acts.filter((_, k) => k !== i) : undefined } })}>${t("Delete")}</button></div>
          </div></div>`
        : html`<div class="act"><span class="bx">${a.icon ? anyIco(a.icon) : nothing}</span><div>${a.label || t("label")}<small>${a.service || "…"}${a.data ? ` · ${a.data}` : ""}</small></div><span class="ab"><button title=${t("Edit")} @click=${() => p.openPopup({ ...pop, act: i })}><ha-icon icon="mdi:pencil-outline"></ha-icon></button><button title=${t("Delete")} @click=${() => setActs(acts.filter((_, k) => k !== i))}><ha-icon icon="mdi:trash-can-outline"></ha-icon></button></span></div>`)}
        ${acts.length < 3 ? html`<button class="addbtn" @click=${() => p.openPopup({ ...pop, draft: { ...draft, actions: [...acts, {}] }, act: acts.length })}>+ ${t("Add action")}</button>` : nothing}
        <datalist id="hcn-services">${services.map(s => html`<option value=${s}></option>`)}</datalist>
      </div>` : nothing}
      <div class="grp">${sh(t("Advanced"))}
        <div class=${pop.adv ? "coll open" : "coll"} @click=${() => p.openPopup({ ...pop, adv: !pop.adv })}><ha-icon icon="mdi:code-braces"></ha-icon><div>${t("Templates (Jinja)")}<small>${hasTpl ? t("state · subtitle · bottom · visible") : t("visible")} — ${tplCount ? t("{n} set", { n: tplCount }) : t("nothing set")}</small></div><ha-icon class="chev" icon="mdi:chevron-down"></ha-icon></div>
        ${pop.adv ? html`
          ${hasTpl ? row(t("State (template)"), inp("tplState", "{{ states('sensor.x') }} W"), t("text in the corner")) : nothing}
          ${hasTpl ? row(t("Subtitle (template)"), inp("tplSub", "{{ relative_time(states.light.x.last_changed) }}")) : nothing}
          ${hasTpl ? row(t("Bottom (template)"), inp("tplFoot", ""), t("replaces the choice above")) : nothing}
          <div class="sh" style="margin-top:14px">${t("Visible")}</div>
          ${condFields(draft, upd, visMode, (v, ch) => p.openPopup({ ...pop, visMode: v, draft: { ...draft, ...ch } }), row, t("a hidden card is back in edit mode"))}` : nothing}
        <datalist id="hcn-entities">${Object.keys(p.hass.states).map(x => html`<option value=${x}></option>`)}</datalist>
      </div>
    </div>
  </div>
  <div class="foot"><div class="modes n2">
    <button class="on" @click=${async () => { const a = acts.filter(x => x && x.label && x.service); await saveMade(); p.saveCardSettings(id, { ...draft, actions: a.length ? a : undefined }); }}>${t("Save")}</button>
    <button @click=${() => p.saveCardSettings(id, null)}>${t("Reset")}</button>
  </div></div>`;
}

export function renderPopup(p, pop) {
  CUR = { p, pop };
  const hass = p.hass, home = p.home, roomName = p.room?.name || t("Home");
  switch (pop.type) {
    case "light": {
      const s = hass.states[pop.e.id] || pop.e.state, on = isOn(s), un = unavailable(s);
      const pct = on ? Math.round((s.attributes.brightness || 255) / 2.55) : 0;
      const kelvin = s.attributes.color_temp_kelvin, kmin = s.attributes.min_color_temp_kelvin || 2000, kmax = s.attributes.max_color_temp_kelvin || 6500;
      const modesList = s.attributes.supported_color_modes || [];
      const dim = modesList.some(m => m !== "onoff"), ct = modesList.includes("color_temp"), color = modesList.some(m => ["hs", "rgb", "xy", "rgbw", "rgbww"].includes(m));
      const set = data => p.call("light", "turn_on", { entity_id: pop.e.id, ...data });
      const hs = s.attributes.hs_color || [0, 0], inColor = ["hs", "rgb", "xy", "rgbw", "rgbww"].includes(s.attributes.color_mode);
      const SW = [[t("Red"), 0], [t("Orange"), 30], [t("Yellow"), 55], [t("Green"), 120], [t("Blue"), 225], [t("Purple"), 280], [t("Pink"), 330]];
      return wrap(roomName, label(p, pop.e), un ? t("Unavailable") : on ? (dim ? `${t("On")} · ${pct}%` : t("On")) : t("Off"), html`
        ${modes([{ label: on ? t("Turn off") : t("Turn on"), on, go: () => p.call("light", "toggle", { entity_id: pop.e.id }) }], "n2")}
        ${dim ? range(t("Brightness"), pct, v => set({ brightness_pct: v })) : nothing}
        ${color ? html`<div class="prow"><span>${t("Colour")}</span><b>${inColor ? `${Math.round(hs[0])}°` : "–"}</b><input type="range" class="hue" min="0" max="360" .value=${String(Math.round(hs[0]))} @change=${e => set({ hs_color: [+e.target.value, Math.max(hs[1] || 0, 60)] })}></div>
          <div class="swatches">${SW.map(([n, h]) => html`<button title=${n} class=${inColor && Math.abs(hs[0] - h) < 12 ? "on" : ""} style="background:hsl(${h} 90% 55%)" @click=${() => set({ hs_color: [h, 100] })}></button>`)}<button title=${t("White")} class=${!inColor ? "on" : ""} style="background:#fff" @click=${() => ct ? set({ color_temp_kelvin: 4000 }) : set({ hs_color: [0, 0] })}></button></div>
          ${range(t("Saturation"), Math.round(hs[1] || 0), v => set({ hs_color: [hs[0], v] }))}` : nothing}
        ${ct ? html`<div class="prow"><span>${t("Colour temperature")}</span><b>${kelvin ? kelvin + " K" : "–"}</b><input type="range" class="ct" min=${kmin} max=${kmax} .value=${String(kelvin || kmin)} @change=${e => set({ color_temp_kelvin: +e.target.value })}></div>` : nothing}
        ${ct ? modes([{ label: t("Warm"), on: !inColor && kelvin && kelvin < 3200, go: () => set({ color_temp_kelvin: Math.max(kmin, 2700) }) }, { label: t("Neutral"), on: !inColor && kelvin >= 3200 && kelvin < 4800, go: () => set({ color_temp_kelvin: 4000 }) }, { label: t("Cool"), on: !inColor && kelvin >= 4800, go: () => set({ color_temp_kelvin: Math.min(kmax, 5500) }) }], "n3") : nothing}
        <ul>${li("mdi:history", on ? t("On since") : t("Off since"), relTime(s.last_changed))}${s.attributes.brightness ? li("mdi:brightness-6", t("Brightness"), `${pct}%`) : nothing}</ul>`);
    }
    case "strip": {
      const st = pop.st;
      return wrap(roomName, (p.config.cards || {})[st.id]?.name || (hass.devices?.[st.device]?.name_by_user || hass.devices?.[st.device]?.name || t("Power strip")), t("{n} of {m} on", { n: st.switches.filter(e => isOn(hass.states[e.id])).length, m: st.switches.length }), html`
        ${modes([{ label: t("All on"), go: () => p.call("switch", "turn_on", { entity_id: st.switches.map(e => e.id) }) }, { label: t("All off"), go: () => p.call("switch", "turn_off", { entity_id: st.switches.map(e => e.id) }) }], "n2")}
        <ul>${st.switches.map(e => { const s = hass.states[e.id]; return li((p.config.cards || {})[e.id]?.icon || "mdi:power-socket-eu", label(p, e), isOn(s) ? t("On") : unavailable(s) ? t("Unavailable") : t("Off"), { on: isOn(s), sub: s?.attributes?.current_power_w ? `${s.attributes.current_power_w} W` : relTime(s?.last_changed), onclick: () => p.call("switch", "toggle", { entity_id: e.id }) }); })}</ul>`);
    }
    case "switch": {
      const s = hass.states[pop.e.id], on = isOn(s), d = pop.e.id.split(".")[0];
      return wrap(roomName, label(p, pop.e), on ? t("On") : t("Off"), html`
        ${modes([{ label: on ? t("Turn off") : t("Turn on"), on, go: () => p.call(d === "input_boolean" ? "input_boolean" : d === "fan" ? "fan" : "switch", "toggle", { entity_id: pop.e.id }) }], "n2")}
        <ul>${li("mdi:history", on ? t("On since") : t("Off since"), relTime(s.last_changed))}${s.attributes.current_power_w ? li("mdi:flash-outline", t("Consumption"), `${s.attributes.current_power_w} W`) : nothing}</ul>`);
    }
    case "fan": {
      const s = hass.states[pop.e.id], on = isOn(s), pct = num(s.attributes.percentage), presets = s.attributes.preset_modes || [];
      const call = (svc, data = {}) => p.call("fan", svc, { entity_id: pop.e.id, ...data });
      return wrap(roomName, label(p, pop.e), on ? `${t("On")}${pct != null ? " · " + pct + "%" : ""}` : t("Off"), html`
        ${modes([{ label: on ? t("Turn off") : t("Turn on"), on, go: () => call("toggle") }], "n2")}
        ${pct != null ? range(t("Speed"), pct, v => call("set_percentage", { percentage: v })) : nothing}
        ${presets.length ? modes(presets.slice(0, 4).map(m => ({ label: m, on: s.attributes.preset_mode === m, go: () => call("set_preset_mode", { preset_mode: m }) })), presets.length < 4 ? "n" + presets.length : "") : nothing}
        <ul>${li("mdi:history", on ? t("On since") : t("Off since"), relTime(s.last_changed))}${s.attributes.oscillating != null ? li("mdi:arrow-oscillating", t("Oscillate"), s.attributes.oscillating ? t("On") : t("Off"), { on: s.attributes.oscillating, onclick: () => call("oscillate", { oscillating: !s.attributes.oscillating }) }) : nothing}</ul>`);
    }
    case "lock": {
      const s = hass.states[pop.e.id], locked = s.state === "locked";
      const call = svc => p.call("lock", svc, { entity_id: pop.e.id });
      return wrap(roomName, label(p, pop.e), locked ? t("Locked") : s.state === "unlocked" ? t("Unlocked") : s.state, html`
        ${modes([{ label: t("Lock"), on: locked, go: () => call("lock") }, { label: t("Unlock"), on: s.state === "unlocked", go: () => call("unlock") }], "n2")}
        <ul>${li("mdi:history", t("Last changed"), relTime(s.last_changed))}${s.attributes.changed_by ? li("mdi:account-outline", t("By"), s.attributes.changed_by) : nothing}</ul>`);
    }
    case "vacuum": {
      const s = hass.states[pop.e.id], batt = num(s.attributes.battery_level), cleaning = s.state === "cleaning";
      const call = svc => p.call("vacuum", svc, { entity_id: pop.e.id });
      return wrap(roomName, label(p, pop.e), { cleaning: t("Cleaning"), docked: t("Docked"), idle: t("Done"), paused: t("Paused"), returning: t("Returning"), error: t("Error") }[s.state] || s.state, html`
        ${modes([{ label: cleaning ? t("Pause") : t("Start"), on: cleaning, go: () => call(cleaning ? "pause" : "start") }, { label: t("Stop"), go: () => call("stop") }, { label: t("Dock"), go: () => call("return_to_base") }, { label: t("Locate"), go: () => call("locate") }])}
        <ul>${batt != null ? li(batt < 20 ? "mdi:battery-20" : "mdi:battery", t("Battery"), `${batt}%`) : nothing}${s.attributes.fan_speed ? li("mdi:fan", t("Suction"), s.attributes.fan_speed) : nothing}${li("mdi:history", t("Last changed"), relTime(s.last_changed))}</ul>`);
    }
    case "humidifier": {
      const s = hass.states[pop.e.id], on = isOn(s), target = num(s.attributes.humidity), cur = num(s.attributes.current_humidity), ms = s.attributes.available_modes || [];
      const call = (svc, data = {}) => p.call("humidifier", svc, { entity_id: pop.e.id, ...data });
      return wrap(roomName, label(p, pop.e), on ? t("Target {n}%", { n: target ?? "?" }) : t("Off"), t("Now {v}", { v: (cur ?? "?") + "%" }), html`
        ${modes([{ label: on ? t("Turn off") : t("Turn on"), on, go: () => call("toggle") }], "n2")}
        ${target != null ? range(t("Target humidity"), target, v => call("set_humidity", { humidity: v }), { min: s.attributes.min_humidity || 0, max: s.attributes.max_humidity || 100 }) : nothing}
        ${ms.length ? modes(ms.slice(0, 4).map(m => ({ label: m, on: s.attributes.mode === m, go: () => call("set_mode", { mode: m }) })), ms.length < 4 ? "n" + ms.length : "") : nothing}`);
    }
    case "media": return mediaPopup(p, pop, UI());
    case "cover": {
      const s = hass.states[pop.e.id], pos = num(s.attributes.current_position);
      const call = (svc, data = {}) => p.call("cover", svc, { entity_id: pop.e.id, ...data });
      return wrap(roomName, label(p, pop.e), { open: t("Open"), closed: t("Closed"), opening: t("Opening"), closing: t("Closing") }[s.state] || s.state, html`
        ${modes([{ label: t("Open"), go: () => call("open_cover") }, { label: t("Stop"), go: () => call("stop_cover") }, { label: t("Closed"), go: () => call("close_cover") }, { label: t("Half"), go: () => call("set_cover_position", { position: 50 }) }])}
        ${pos != null ? range(t("Position"), pos, v => call("set_cover_position", { position: v })) : nothing}
        <ul>${li("mdi:history", t("Last motion"), relTime(s.last_changed))}</ul>`);
    }
    case "climate": {
      const s = hass.states[pop.s.entity_id], target = num(s.attributes.temperature), cur = num(s.attributes.current_temperature), step = s.attributes.target_temp_step || 0.5;
      const call = (svc, data = {}) => p.call("climate", svc, { entity_id: s.entity_id, ...data });
      const hv = s.attributes.hvac_modes || [], pr = s.attributes.preset_modes || [];
      const lbl = { heat: t("Heat"), cool: t("Cool"), auto: t("Auto"), heat_cool: t("Auto"), off: t("Off"), dry: t("Dry"), fan_only: t("Fan") };
      const rooms = p.rooms.filter(r => r.temp != null);
      return wrap(t("Heating"), target != null ? `${target.toFixed(1)}°` : s.state, `${t("Now {v}", { v: cur != null ? cur.toFixed(1) + "°" : "?" })}${s.attributes.hvac_action ? " · " + ({ heating: t("heating"), idle: t("idle"), cooling: t("cooling"), off: t("off") }[s.attributes.hvac_action] || s.attributes.hvac_action) : ""}`, html`
        <div class="therm"><div style="font-size:15px;font-weight:600">${t("Target temperature")}</div>
          <button @click=${() => call("set_temperature", { temperature: +(target + step).toFixed(1) })}><img src=${icon("increase")} alt=""></button>
          <button class="down" @click=${() => call("set_temperature", { temperature: +(target - step).toFixed(1) })}><img src=${icon("increase")} alt=""></button></div>
        ${hv.length > 1 ? modes(hv.map(m => ({ label: lbl[m] || m, on: s.state === m, go: () => call("set_hvac_mode", { hvac_mode: m }) })), hv.length === 2 ? "n2" : hv.length === 3 ? "n3" : "") : nothing}
        ${pr.length ? modes(pr.slice(0, 4).map(m => ({ label: m, on: s.attributes.preset_mode === m, go: () => call("set_preset_mode", { preset_mode: m }) })), pr.length === 2 ? "n2" : pr.length === 3 ? "n3" : "") : nothing}
        <ul>${rooms.map(r => li("mdi:thermometer", r.name, `${r.temp.toFixed(1)}°`, { svg: "heating", onclick: () => p.go(r) }))}</ul>`);
    }
    case "sensor": {
      const s = hass.states[pop.e.id], on = isOn(s);
      const batt = p.room?.ents.battery.find(b => b.reg.device_id && b.reg.device_id === pop.e.reg.device_id);
      if (pop.history === undefined) p.loadHistory(pop);
      return wrap(roomName, label(p, pop.e), pop.kind === "motion" ? (on ? t("Motion") : t("No motion")) : on ? t("Open") : t("Closed"), html`
        <ul>${li("mdi:history", t("Last changed"), relTime(s.last_changed))}${batt ? li("mdi:battery", t("Battery"), `${batt.state.state}%`) : nothing}</ul>
        <div class="prow" style="margin-top:18px"><span>${t("Last 24 hours")}</span><b>${pop.history?.filter?.(r => r.s === "on").length ?? "…"}×</b></div>
        ${pop.history === undefined || pop.history === null && !pop.loaded ? html`<div class="skel" aria-label=${t("Loading…")}><i class="tl"></i></div>` : timeline(pop.history, pop.kind)}`);
    }
    case "agenda": return agendaPopup(p, pop, UI());
    case "appliance": {
      const a = pop.a, cfg = (p.config.cards || {})[a.id] || {}, thr = cfg.threshold ?? 5;
      const st = applianceState(hass, a, thr), sw = a.switch ? hass.states[a.switch.id] : null, title = cfg.name || (hass.devices?.[a.device]?.name_by_user || hass.devices?.[a.device]?.name || t("Appliance"));
      if (a.op) {
        const left = end => { const m = Math.max(0, Math.round((end - Date.now()) / 60000)); return m >= 60 ? t("{h} h {m} min to go", { h: Math.floor(m / 60), m: m % 60 }) : t("{m} min to go", { m }); };
        const fmt = e => { const s = e && hass.states[e.id]; if (!s || unavailable(s)) return null; const v = hass.formatEntityState?.(s) ?? s.state;
          return v === s.state && /_program_/.test(v) ? v.split("_program_").pop().replace(/_/g, " ").replace(/^\w/, c => c.toUpperCase()) : v; };   // untranslated "dishcare_dishwasher_program_auto_2" → "Auto 2"
        const prog = fmt(a.program), door = a.door ? hass.states[a.door.id]?.state : null, canStop = a.stop && ["running", "waiting"].includes(st.st) && hass.states[a.stop.id] && hass.states[a.stop.id].state !== "unavailable";   // a button's normal state is "unknown"
        const btns = [...(sw ? [{ label: sw.state === "on" ? t("Turn off") : t("Turn on"), on: sw.state === "on", go: () => p.call("switch", "toggle", { entity_id: a.switch.id }) }] : []), ...(canStop ? [{ label: t("Stop programme"), go: () => p.call("button", "press", { entity_id: a.stop.id }) }] : [])];
        return wrap(roomName, title, st.label, html`
          ${btns.length ? modes(btns, "n2") : nothing}
          ${st.progress != null && ["running", "waiting"].includes(st.st) ? html`<div class="pbar" style="margin-top:14px;height:6px;border-radius:3px;background:rgba(255,255,255,.12);overflow:hidden"><i style="display:block;height:100%;width:${Math.max(0, Math.min(100, st.progress))}%;background:#fff"></i></div>` : nothing}
          <ul>${prog ? li("mdi:playlist-play", t("Programme"), prog, { onclick: () => p.moreInfo(a.program.id) }) : nothing}${st.progress != null && st.st !== "off" ? li("mdi:progress-clock", t("Progress"), `${Math.round(st.progress)}%`, { onclick: () => p.moreInfo(a.progress.id) }) : nothing}${st.end ? li("mdi:clock-end", t("Done at"), st.end.toLocaleTimeString(locale(), timeOpts({ hour: "2-digit", minute: "2-digit" })), { sub: left(st.end), onclick: () => p.moreInfo(a.finish.id) }) : nothing}${st.doneAt ? li("mdi:check", t("Done since"), relTime(st.doneAt.toISOString())) : nothing}${door ? li("mdi:door", t("Door"), door === "open" ? t("Open") : door === "locked" ? t("Locked") : t("Closed"), { on: door === "open", onclick: () => p.moreInfo(a.door.id) }) : nothing}${(a.extra || []).map(x => { const s = hass.states[x.id]; return li("mdi:toggle-switch-outline", (s?.attributes.friendly_name || x.id).replace(title, "").trim() || x.id, isOn(s) ? t("On") : t("Off"), { on: isOn(s), onclick: () => p.call("switch", "toggle", { entity_id: x.id }) }); })}${(a.flags || []).map(x => { const s = hass.states[x.id]; return li("mdi:information-variant", (s?.attributes.friendly_name || x.id).replace(title, "").trim() || x.id, unavailable(s) ? "–" : isOn(s) ? t("On") : t("Off"), { on: isOn(s), onclick: () => p.moreInfo(x.id) }); })}${li("mdi:information-outline", t("Status"), fmt(a.op) || "–", { sub: relTime(hass.states[a.op.id]?.last_changed), onclick: () => p.moreInfo(a.op.id) })}</ul>`);
      }
      const ps = hass.states[a.power.id];
      return wrap(roomName, cfg.name || (hass.devices?.[a.device]?.name_by_user || hass.devices?.[a.device]?.name || t("Appliance")), st.label, html`
        ${sw ? modes([{ label: sw.state === "on" ? t("Plug off") : t("Plug on"), on: sw.state === "on", go: () => p.call("switch", "toggle", { entity_id: a.switch.id }) }], "n2") : nothing}
        <ul>${li("mdi:flash-outline", t("Power now"), st.power != null ? `${Math.round(st.power)} W` : "–", { onclick: () => p.moreInfo(a.power.id) })}${li("mdi:tune", t("Threshold"), `${thr} W`, { sub: t("change via ⋯") })}${st.doneAt ? li("mdi:check", t("Done since"), relTime(st.doneAt.toISOString())) : nothing}${ps ? li("mdi:history", t("Last reading"), relTime(ps.last_updated)) : nothing}</ul>
        <div class="sub" style="margin-top:12px">${t("Busy while the power is above the threshold; then \"Done\" until the appliance starts again.")}</div>`);
    }
    case "alarm": {
      const s = home.alarm; if (!s) return nothing;
      const lbl = { disarmed: t("Disarmed"), armed_home: t("Home"), armed_away: t("Away"), armed_night: t("Night"), armed_vacation: t("Vacation"), arming: t("Arming…"), pending: t("Pending…"), triggered: t("ALARM") };
      const needsCode = svc => !!s.attributes.code_format && (svc === "alarm_disarm" || s.attributes.code_arm_required !== false);
      const call = svc => needsCode(svc) ? p.openPopup({ ...pop, pending: svc, code: "" }) : p.call("alarm_control_panel", svc, { entity_id: s.entity_id });
      const blockers = [...home.doorsOpen, ...home.windowsOpen];
      return wrap(t("Alarm"), lbl[s.state] || s.state, s.attributes.changed_by ? t("Last changed by {by}, {t}", { by: s.attributes.changed_by, t: relTime(s.last_changed) }) : relTime(s.last_changed), pop.pending ? keypad(p, pop) : html`
        ${modes([{ label: t("Off"), on: s.state === "disarmed", go: () => call("alarm_disarm") }, { label: t("Home"), on: s.state === "armed_home", go: () => call("alarm_arm_home") }, { label: t("Away"), on: s.state === "armed_away", go: () => call("alarm_arm_away") }, { label: t("Night"), on: s.state === "armed_night", go: () => call("alarm_arm_night") }])}
        ${blockers.length ? html`<ul>${blockers.map(e => li("mdi:door-open", name(hass, e), t("Open"), { sub: e.room?.name, svg: "door" }))}</ul>` : nothing}`);
    }
    case "attention":
      { const items = attFilter(p, home.attention);
      return wrap(t("Attention"), `${items.length} ${items.length === 1 ? t("notice") : t("notices")}`, t("Devices, batteries and automations"), html`
        <div class="modes att">${ATT_FILTERS.map(([k, l]) => { const n = attFilter({ attFilter: k }, home.attention).length; return html`<button class=${(p.attFilter || "all") === k ? "on" : ""} @click=${() => { p.attFilter = k; }}>${t(l)}${n ? html`<b class="cnt">${n}</b>` : nothing}</button>`; })}</div>
        <ul>${items.map(a => li(a.icon, a.name, a.kind === "battery" ? `${a.value}%` : a.kind === "unavailable" ? t("Offline") : a.kind === "notification" ? t("Close") : a.kind === "update" ? t("Install") : t("Error"), { sub: a.kind === "notification" ? `${a.text} · ${relTime(a.since)}` : a.kind === "update" ? a.text : `${a.room ? a.room.name + " · " : ""}${a.since ? relTime(a.since) : a.text}`, onclick: a.kind === "notification" ? () => p.call("persistent_notification", "dismiss", { notification_id: a.id }) : a.kind === "update" ? () => { const u = pendingUpdates(hass).find(x => x.id === a.id); if (u) installUpdate(p, u); } : a.room ? () => p.go(a.room) : null }))}</ul>`);
      }
    case "doors": case "windows": {
      const list = pop.type === "doors" ? [...home.doors, ...home.windows] : home.windows, open = list.filter(e => isOn(e.state)), isDoor = e => home.doors.includes(e);
      return wrap(pop.type === "doors" ? (home.windows.length && home.doors.length ? t("Doors & windows") : home.doors.length ? t("Doors") : t("Windows")) : t("Windows"), open.length ? t("{n} open", { n: open.length }) : t("All closed"), t("{n} with a sensor", { n: list.length }), html`
        <ul>${list.map(e => li(isDoor(e) ? "mdi:door" : "mdi:window-closed-variant", name(hass, e), isOn(e.state) ? t("Open") : t("Closed"), { on: isOn(e.state), sub: `${e.room.name} · ${relTime(e.state?.last_changed)}`, svg: isDoor(e) ? "door" : "window", onclick: () => p.go(e.room) }))}</ul>`);
    }
    case "lights": return lightsPopup(p, UI());
    case "waste":
      return wrap(t("Waste"), home.waste[0] ? `${home.waste[0].label} ${wasteWhen(home.waste[0])}` : t("No data"), t("Collection days"), html`
        <ul>${home.waste.map((w, i) => li("mdi:trash-can-outline", html`<i class="dot" style="background:${wasteColor(w.label)}"></i>${w.label}`, wasteWhen(w), { on: i === 0, sub: w.days > 7 && w.date ? new Date(w.date).toLocaleDateString(locale(), { weekday: "long" }) : "" }))}</ul>`);
    case "people":
      return wrap(t("Who is home"), t("{n} of {m}", { n: home.home, m: home.persons.length }), home.persons.filter(s => s.state === "home").map(s => s.attributes.friendly_name).join(", ") || t("Nobody home"), html`
        <ul>${home.persons.map(s => li("mdi:account-outline", s.attributes.friendly_name, s.state === "home" ? t("Home") : s.state === "not_home" ? t("Away") : s.state, { on: s.state === "home", sub: personTravel(p, s) || relTime(s.last_changed), img: s.attributes.entity_picture || null }))}</ul>`);
    case "weather": return weatherPopup(p, pop, UI());
    case "defaults": {
      const def = DEFAULT_TYPES.find(x => x.type === pop.ctype); if (!def) return nothing;
      return html`<div class="popup wide cardf"><h2><span>${t("Card default")}<span class="rm"> · ${t(def.label)}</span></span> ${hbtns(p, pop)}</h2><div class="big">${t(def.label)}</div><div class="sub">${t("This is how these cards look; keep it with Save at the top of the settings")}</div>${defaultsForm(p, pop)}</div>`;
    }
    case "page": {
      const key = pop.key, isHome = key === "home", r = isHome ? null : p.rooms.find(x => x.id === key); if (!isHome && !r) return nothing;
      const cur = p.pageCfg(key), d = pop.draft || { ...cur, hidden: [...(cur.hidden || [])], order: [...(cur.order || [])], ticker: { ...(cur.ticker || {}) }, lines: (cur.lines || []).map(l => ({ ...l })), pills: cur.pills ? cur.pills.map(x => ({ ...x })) : undefined };
      const upd = patch => p.openPopup({ ...pop, draft: { ...d, ...patch } });
      const all = p.orderCards(p.pageCards(key), d.order), hid = new Set(d.hidden);
      const move = (i, dir) => { const keys = all.map(c => c.key), j = i + dir; if (j < 0 || j >= keys.length) return; [keys[i], keys[j]] = [keys[j], keys[i]]; upd({ order: keys }); };
      const drag = (ev, k) => dragRows(ev, k, order => p.openPopup({ ...pop, draft: { ...d, order }, drag: k }), order => p.openPopup({ ...pop, draft: { ...d, order }, drag: undefined }));
      const kinds = TICKER_KINDS[isHome ? "home" : "room"];
      const defImage = isHome ? (p.config.homeImage || "") : ((p.config.roomImage || "").replace("{slug}", r.slug));
      return html`<div class="popup wide"><h2>${t("Page settings")} ${hbtns(p, pop)}</h2><div class="big">${isHome ? t("Home page") : r.name}</div><div class="sub">${t("Title, photo, cards and the notification line of this page")}</div>
        <div class="form">
          <label class="f"><span>${t("Title")}</span><input type="text" .value=${d.title || ""} placeholder=${isHome ? (p.config.home?.greeting || t("automatic (Good morning …)")) : (p.hass.areas?.[key]?.name || r.name)} @change=${e => upd({ title: e.target.value || undefined })}></label>
          <label class="f"><span>${t("Photo")}<small>${t("path or URL")}</small></span><input type="text" .value=${d.image || ""} placeholder=${defImage} @change=${e => upd({ image: e.target.value || undefined })}></label>
        </div>
        <div class="prow" style="margin-top:18px"><span>${t("Cards")}</span><b>${t("{a} of {b} visible", { a: all.length - hid.size, b: all.length })}</b></div>
        <ul class="plist" data-drag>${all.map((c, i) => html`<li data-k=${c.key} class=${[hid.has(c.key) ? "off" : "", pop.drag === c.key ? "drag" : ""].join(" ")}><span class="grip" title=${t("Drag to move")} @pointerdown=${ev => drag(ev, c.key)}><ha-icon icon="mdi:drag"></ha-icon></span><div>${c.label}<small>${c.key.includes(".") || c.key.startsWith("device:") ? c.key : ""}</small></div>
          <span class="btns"><button title=${hid.has(c.key) ? t("Show") : t("Hide")} @click=${() => upd({ hidden: hid.has(c.key) ? d.hidden.filter(k => k !== c.key) : [...d.hidden, c.key] })}><ha-icon icon=${hid.has(c.key) ? "mdi:eye-outline" : "mdi:eye-off-outline"}></ha-icon></button><button title=${t("Up")} ?disabled=${i === 0} @click=${() => move(i, -1)}>↑</button><button title=${t("Down")} ?disabled=${i === all.length - 1} @click=${() => move(i, 1)}>↓</button></span></li>`)}
          ${!all.length ? html`<li><div>${t("No cards on this page")}</div></li>` : nothing}</ul>
        <div class="prow" style="margin-top:18px"><span>${t("Notification line")}</span><b>${t("tap to switch off/on")}</b></div>
        <div class="chips">${Object.entries(kinds).map(([k, l]) => html`<button class=${d.ticker[k] === false ? "" : "on"} @click=${() => upd({ ticker: { ...d.ticker, [k]: d.ticker[k] === false ? undefined : false } })}>${t(l)}</button>`)}</div>
        <div class="prow" style="margin-top:18px"><span>${t("Custom lines")}</span><b>Jinja</b></div>
        <div class="form lines">${(d.lines || []).map((l, i) => html`<div class="lrow">${iconInput(p, l.icon, v => upd({ lines: d.lines.map((x, j) => j === i ? { ...x, icon: v } : x) }), "mdi:text")}<input type="text" .value=${l.text || ""} placeholder=${t("template, e.g. {{ states('sensor.x') }} °C")} @change=${e => upd({ lines: d.lines.map((x, j) => j === i ? { ...x, text: e.target.value } : x) })}><button @click=${() => upd({ lines: d.lines.filter((_, j) => j !== i) })}>×</button></div>`)}
          <button class="addline" @click=${() => upd({ lines: [...(d.lines || []), { icon: "mdi:text", text: "" }] })}>${t("+ custom line")}</button></div>
        ${pillEditor(p, pop, key, d, upd)}
        <div class="modes n3" style="margin-top:18px">
          <button class="on" @click=${() => p.savePage(key, { title: d.title, image: d.image, lines: (d.lines || []).filter(l => l.text).length ? d.lines.filter(l => l.text) : undefined, hidden: d.hidden.length ? d.hidden : undefined, order: d.order.length ? d.order : undefined, ticker: Object.values(d.ticker).some(v => v === false) ? Object.fromEntries(Object.entries(d.ticker).filter(([, v]) => v === false)) : undefined, add: d.add, keep: d.keep, pills: d.pills })}>${t("Save")}</button>
          <button @click=${() => p.savePage(key, null)}>${t("Reset")}</button>
          <button data-close>${t("Cancel")}</button></div></div>`;
    }
    case "wizard": {
      const d = pop.draft || wizardDefaults(p), step = pop.step || 0;
      const upd = patch => p.openPopup({ ...pop, draft: { ...d, ...patch } });
      const updHome = (k, v) => upd({ home: { ...d.home, [k]: v } }), updEnergy = (k, v) => updHome("energy", { ...(d.home.energy || {}), [k]: v });
      const goStep = s => p.openPopup({ ...pop, draft: d, step: s });
      const areas = Object.values(hass.areas || {}).sort((a, b) => a.name.localeCompare(b.name, locale()));
      const steps = [
        { title: t("Welcome"), body: html`<div class="sub">${t("Four steps and the panel is ready. Everything can be changed later under HaCasa settings.")}</div><div class="form">
            ${field(t("Title"), text(d.title, v => upd({ title: v || undefined }), t("Home") + "."), t("top left in the navigation"))}</div>` },
        { title: t("Rooms"), body: html`<div class="sub">${t("Choose the areas that become rooms in the navigation. Change the order later under Rooms.")}</div>
            <div class="chips">${areas.map(a => { const on = d.rooms.includes(a.area_id); return html`<button class=${on ? "on" : ""} @click=${() => upd({ rooms: on ? d.rooms.filter(x => x !== a.area_id) : [...d.rooms, a.area_id] })}>${a.name}</button>`; })}</div>
            ${!areas.length ? html`<div class="sub" style="margin-top:12px">${t("No areas found. Create areas in Home Assistant first and assign devices.")}</div>` : nothing}` },
        { title: t("Home page"), body: html`<div class="sub">${t("Which entities the fixed cards on the home page use. Empty = no card.")}</div><div class="form">
            ${field(t("Weather"), select(hass, "weather", d.home.weather, v => updHome("weather", v), { empty: t("none") }))}
            ${field(t("Thermostat"), select(hass, "climate", d.home.climate, v => updHome("climate", v), { empty: t("none") }))}
            ${field(t("Alarm"), select(hass, "alarm_control_panel", d.home.alarm, v => updHome("alarm", v), { empty: t("none") }))}
            ${field(t("Power"), select(hass, "sensor", d.home.energy?.power, v => updEnergy("power", v), { empty: t("none"), filter: s => s.attributes.unit_of_measurement === "W" }), "W")}
            ${field(t("Used today"), select(hass, "sensor", d.home.energy?.today, v => updEnergy("today", v), { empty: t("none"), filter: s => s.attributes.unit_of_measurement === "kWh" }), "kWh")}</div>` },
        { title: t("Photos"), body: html`<div class="sub">${t("One photo per room as background; {slug} becomes the room name (e.g. living_room.jpg). Without a photo every room gets a calm gradient. Per-room photos can be set later in the page settings.", { slug: "{slug}" })}</div><div class="form">
            ${field(t("Room photo"), text(d.roomImage, v => upd({ roomImage: v || undefined }), "/local/images/rooms/{slug}.jpg"))}
            ${field(t("Home page photo"), text(d.homeImage, v => upd({ homeImage: v || undefined }), "/local/images/rooms/home.jpg"))}</div>` },
      ];
      const last = step === steps.length - 1;
      return html`<div class="popup wide wiz"><h2>${t("Setup")} · ${step + 1}/${steps.length}</h2><div class="big">${steps[step].title}</div>
        ${steps[step].body}
        <div class="wfoot"><span class="dots">${steps.map((_, i) => html`<i class=${i === step ? "on" : ""}></i>`)}</span>
          <div class="modes n3">${step > 0 ? html`<button @click=${() => goStep(step - 1)}>${t("Back")}</button>` : html`<button @click=${() => p.finishWizard(null)}>${t("Skip")}</button>`}
            <span></span>
            <button class="on" @click=${() => last ? p.finishWizard(d) : goStep(step + 1)}>${last ? t("Done") : t("Next")}</button></div></div></div>`;
    }
    case "confirm":
      return html`<div class="popup"><h2>${pop.title || t("Confirm")} ${hbtns(p, pop)}</h2><div class="big">${pop.big}</div><div class="sub confirm-text">${pop.sub || ""}</div>
        <div class="modes n2"><button class="on" @click=${async () => { p.popup = null; try { await pop.ok(); } catch {} }}>${pop.okLabel || t("Yes")}</button><button data-close>${t("Cancel")}</button></div></div>`;
    case "presets": {
      const r = p.rooms.find(x => x.id === pop.roomId); if (!r) return nothing;
      const list = roomPresets(p, r), d = pop.draft || {}, editing = pop.edit ? list.find(x => x.id === pop.edit) : null;
      const upd = patch => p.openPopup({ ...pop, draft: { ...d, ...patch } });
      const body = pop.form ? html`<div class="form">
          <label class="f"><span>${t("Name")}</span><input type="text" .value=${d.name ?? editing?.name ?? ""} placeholder=${t("e.g. Movie, Reading, Cosy")} @change=${e => upd({ name: e.target.value })}></label>
          <label class="f"><span>${t("Icon")}</span>${iconInput(p, d.icon ?? editing?.icon, v => upd({ icon: v || "" }), "mdi:movie-open-outline")}</label>
          <div class="sub" style="margin-top:12px">${editing ? t("Keeps the saved light states; only name and icon change.") : t("Saves the current state of {n} lights: on/off, brightness and colour.", { n: r.ents.lights.length })}</div>
          <div class="modes n2" style="margin-top:14px">
            <button class="on" @click=${() => p.savePreset(r, { id: editing?.id || Date.now().toString(36), name: (d.name ?? editing?.name) || t("Scene"), icon: (d.icon ?? editing?.icon) || undefined, states: editing ? editing.states : snapshot(p, r) })}>${t("Save")}</button>
            <button @click=${() => p.openPopup({ type: "presets", roomId: r.id, manage: pop.manage })}>${t("Cancel")}</button></div></div>`
        : html`${list.length ? html`<ul>${list.map(pr => li(pr.icon || "mdi:lightbulb-group-outline", pr.name, pop.manage ? t("Edit") : t("Activate"), { on: !pop.manage && presetMatches(p, pr), sub: t("{n} of {m} lights on", { n: Object.values(pr.states).filter(v => v.on).length, m: Object.keys(pr.states).length }), onclick: () => pop.manage ? p.openPopup({ ...pop, form: true, edit: pr.id }) : applyPreset(p, pr) }))}</ul>` : html`<div class="sub" style="margin-top:14px">${t("No light scenes for this room yet. Set the lights the way you want and save that state.")}</div>`}
          <div class="modes ${list.length ? "n3" : "n2"}"><button class="on" @click=${() => p.openPopup({ ...pop, form: true, edit: null, draft: null })}>${t("+ Current state")}</button>${list.length ? html`<button class=${pop.manage ? "on" : ""} @click=${() => p.openPopup({ ...pop, manage: !pop.manage })}>${pop.manage ? t("Done") : t("Edit")}</button>` : nothing}${list.length ? html`<button data-close>${t("Close")}</button>` : html`<button data-close>${t("Close")}</button>`}</div>
          ${pop.manage && list.length ? html`<ul>${list.map(pr => li("mdi:content-save-outline", pr.name, t("Overwrite"), { sub: t("with the current light state"), onclick: () => p.savePreset(r, { ...pr, states: snapshot(p, r) }) }))}${list.map(pr => li("mdi:delete-outline", pr.name, t("Delete"), { onclick: () => p.deletePreset(r, pr.id) }))}</ul>` : nothing}`;
      return wrap(r.name, t("Light scenes"), list.length ? t("{n} saved · tap = activate", { n: list.length }) : t("Saved light states for this room"), body);
    }
    case "energy": return energyPopup(p, pop, UI());
    case "camera": {
      const s = hass.states[pop.s.entity_id] || pop.s;
      const src = camStream(s);
      const camRoom = p.rooms.find(r => r.ents.cameras.some(c => c.id === s.entity_id)), bell = p.config.home?.doorbell;
      const evIds = [...new Set([...(camRoom?.ents.motion.map(e => e.id) || []), ...((bell?.camera === s.entity_id && bell.triggers) || []).filter(id => domain(id) === "binary_sensor")])];
      if (evIds.length && pop.events === undefined && !pop.menu && !pop.form) p.loadCamEvents(pop, evIds);
      const body = pop.menu ? html`<ul class="menu-list">
          ${li("mdi:tune", t("Card settings"), "", { sub: t("name, live view, hide"), onclick: () => p.openPopup({ ...pop, menu: false, form: true }) })}
          ${li("mdi:open-in-new", t("Open in Home Assistant"), "", { sub: s.entity_id, onclick: () => { p.popup = null; p.moreInfo(s.entity_id); } })}</ul>`
        : pop.form ? cardForm(p, pop)
        : html`${src ? html`<img class="stream" src=${src} alt="">` : html`<div class="sub">${t("No image available")}</div>`}
          <div class="sub" style="margin-top:10px">${s.state === "recording" ? t("Recording") : s.state === "streaming" ? t("Live") : t("Idle")} · ${relTime(s.last_changed)}${pop.by ? " · " + t("opened by {by}", { by: pop.by }) : ""}</div>
          ${evIds.length ? html`<div class="prow" style="margin-top:18px"><span>${t("Motion last 24 hours")}</span><b>${pop.events ? pop.events.length + "×" : "…"}</b></div>${pop.events ? timeline(pop.events, "motion") : nothing}` : nothing}`;
      return html`<div class="popup wide"><h2>${label(p, { id: s.entity_id, state: s })} ${hbtns(p, pop)}</h2>${body}</div>`;
    }
    case "tpl": {
      const list = p.draft?.templates || [], tp = list[pop.index]; if (!tp) return nothing;
      const upd = patch => { p.draft = { ...p.draft, templates: list.map((x, j) => j === pop.index ? { ...x, ...patch } : x) }; };
      const f = (lbl, ctrl, sub) => html`<label class="f"><span>${lbl}${sub ? html`<small>${sub}</small>` : nothing}</span>${ctrl}</label>`;
      const txt = (k, ph) => html`<input type="text" .value=${tp[k] || ""} placeholder=${ph} @change=${e => upd({ [k]: e.target.value || undefined })}>`;
      return html`<div class="popup wide"><h2>${t("Template card")} ${hbtns(p, pop)}</h2><div class="big">${tp.name || t("New card")}</div><div class="sub">${t("A template in your library: place it via Edit → Add card → Template, as often as you like. Text and label are Jinja templates, rendered live by Home Assistant. Save with the button on the settings page.")}</div>
        <div class="form">
          ${f(t("Name"), txt("name", "bv. Buiten"))}
          ${f(t("Icon"), iconInput(p, tp.icon, v => upd({ icon: v }), "mdi:thermometer"))}
          ${f(t("Filled in when placing"), html`<div class="chips">${TPL_ASK.map(([k, l]) => html`<button class=${(tp.ask || []).includes(k) ? "on" : ""} @click=${() => upd({ ask: (tp.ask || []).includes(k) ? (tp.ask || []).filter(x => x !== k) : [...(tp.ask || []), k] })}>${t(l)}</button>`)}</div>`, t("the card asks for these fields when you put it on a page; what you enter here is the example"))}
          ${f(t("Text"), txt("state", "{{ states('sensor.buiten_temperatuur') }} °C"), t("template for the state"))}
          ${f(t("Label"), txt("label", "{{ relative_time(states.sensor.x.last_changed) }} geleden"), "optional, small line at the bottom")}
          ${f(t("Visible (condition)"), txt("visible", "{{ states('$entity') | int < 10 }}"), t("Jinja; false is false, 0, no, off, none or empty, anything else is true"))}
          ${f(t("Show when"), html`<div class="seg two">${[[false, t("true")], [true, t("false")]].map(([v, l]) => html`<button class=${!!tp.visibleInvert === v ? "on" : ""} @click=${() => upd({ visibleInvert: v || undefined })}>${l}</button>`)}</div>`, t("the card is shown when the condition gives this"))}
          ${f(t("Entity"), html`<span class="note">${t("Chosen when you put the card on a page. Write $entity in the templates and the action data.")}</span>`)}
          ${f(t("Tap"), html`<select @change=${e => upd({ tap: e.target.value || undefined })}><option value="" ?selected=${!tp.tap}>${t("entity details")}</option><option value="toggle" ?selected=${tp.tap === "toggle"}>${t("toggle entity")}</option><option value="service" ?selected=${tp.tap === "service"}>${t("run action")}</option><option value="navigate" ?selected=${tp.tap === "navigate"}>${t("go to path")}</option></select>`)}
          ${tp.tap === "service" ? f(t("Action"), txt("service", "light.turn_on"), "domein.service") : nothing}
          ${tp.tap === "service" ? f(t("Data"), txt("data", '{"entity_id": "light.x", "brightness_pct": 50}'), "JSON") : nothing}
          ${tp.tap === "navigate" ? f(t("Path"), txt("path", "/energy")) : nothing}
          <div class="modes n2" style="margin-top:16px"><button class="on" @click=${() => { p.popup = null; }}>${t("Done")}</button><button @click=${() => { p.draft = { ...p.draft, templates: list.filter((_, j) => j !== pop.index) }; p.popup = null; }}>${t("Delete")}</button></div>
        </div></div>`;
    }
    case "group": {
      const g = pop.g, m = groupMembers(p, g), on = m.filter(x => x.on).length, light = groupKind(g) === "light";
      const svc = id => id.split(".")[0] === "input_boolean" ? "input_boolean" : id.split(".")[0] === "light" ? "light" : id.split(".")[0] === "fan" ? "fan" : "switch";
      // brightness: one slider for the whole group ("all", the average of the lit members) or one under every dimmable light ("each")
      const dimIds = light ? m.filter(x => lightCaps(x.s).dim).map(x => x.id) : [], each = pop.sliders === "each", lit = m.filter(x => x.on && dimIds.includes(x.id));
      const avg = lit.length ? Math.round(lit.reduce((a, x) => a + lightState(x.s).pct, 0) / lit.length) : 0;
      // hold on a member: its own popup (light, fan or switch), with an arrow back to the group
      const ent = x => p.rooms.flatMap(r => r.ents.all).find(e => e.id === x.id) || { id: x.id, state: x.s };
      const open = x => p.openPopup({ type: x.id.startsWith("light.") ? "light" : x.id.startsWith("fan.") ? "fan" : "switch", e: ent(x), back: pop });
      const row = x => html`<li class=${classMap({ on: x.on, tap: true, dim: each && dimIds.includes(x.id) })} ${pressDir(p, { tap: () => p.call(svc(x.id), "toggle", { entity_id: x.id }), hold: () => open(x) })}>
        <img class="ico" src=${icon(x.id.startsWith("light.") ? "lamp" : x.id.startsWith("fan.") ? "fan" : "plug")} alt=""><div>${x.name}</div><span class="st">${x.on ? (dimIds.includes(x.id) && x.on ? `${lightState(x.s).pct}%` : t("On")) : t("Off")}</span>
        ${each && dimIds.includes(x.id) ? html`<div class="slider"><input type="range" min="1" max="100" .value=${String(lightState(x.s).pct)} @change=${e => p.call("light", "turn_on", { entity_id: x.id, brightness_pct: +e.target.value })}></div>` : nothing}</li>`;
      return wrap(g.name, on ? t("{n} of {m} on", { n: on, m: m.length }) : t("All off"), t("tap a member to toggle it, hold for details"), html`
        <div class="modes n2"><button @click=${() => m.forEach(x => p.call(svc(x.id), "turn_on", { entity_id: x.id }))}>${t("All on")}</button><button @click=${() => m.forEach(x => p.call(svc(x.id), "turn_off", { entity_id: x.id }))}>${t("All off")}</button></div>
        ${dimIds.length ? html`<div class="prow"><span>${t("Brightness")}</span><div class="seg">${[["all", t("together")], ["each", t("per light")]].map(([v, l]) => html`<button class=${(pop.sliders || "all") === v ? "on" : ""} @click=${() => p.openPopup({ ...pop, sliders: v })}>${l}</button>`)}</div>
          ${each ? nothing : html`<span>${lit.length ? t("{n} lights on", { n: lit.length }) : t("All off")}</span><b>${avg}%</b><input type="range" min="1" max="100" .value=${String(avg)} @change=${e => p.call("light", "turn_on", { entity_id: dimIds, brightness_pct: +e.target.value })}>`}</div>` : nothing}
        <ul>${m.map(row)}</ul>`);
    }
    case "add": return addPopup(p, pop);
    case "hidden": return hiddenPopup(p, pop);
    case "cardcfg": return wrap(roomName, p.pageCards(p.room?.id || "home").find(c => c.key === pop.key)?.label || ({ ev: t("Auto"), garden: t("Garden"), todo: t("List") })[pop.key] || pop.key, "", nothing);
    case "value": {
      const s = hass.states[pop.e.id] || pop.e.state, v = num(s?.state), unit = s?.attributes?.unit_of_measurement || "";
      return wrap(roomName, label(p, pop.e), unavailable(s) ? t("Unavailable") : v != null ? `${s.state} ${unit}`.trim() : (s?.state || ""), html`
        <ul>${li("mdi:history", t("Last changed"), relTime(s?.last_changed))}${s?.attributes?.device_class ? li("mdi:tag-outline", t("Kind"), s.attributes.device_class.replace(/_/g, " ")) : nothing}</ul>`);
    }
    case "more":
      return wrap(t("More"), t("Overviews"), t("Pages that do not belong to a room"), html`
        ${modeList(p).length ? html`<div class="prow" style="margin-top:14px"><span>${t("Modes")}</span><b>${modeList(p).filter(m => m.on).map(m => m.label).join(", ") || ""}</b></div><ul style="margin-top:8px">${modeList(p).map(m => li(m.icon || "mdi:account-switch-outline", m.label, m.on ? t("Active") : t("Off"), { on: m.on, sub: m.s.attributes.friendly_name, onclick: () => toggleMode(p, m) }))}</ul>` : nothing}
        <div class="pages">${[...(canEdit(p) && !p.page && !p.settings ? [{ label: p.room ? t("Edit room") : t("Edit home view"), sub: t("add, hide and reorder cards"), icon: "mdi:pencil-outline", wide: true, action: () => p.startEdit(p.room?.id || "home") }] : []), ...Object.entries(PAGES).map(([k, v]) => ({ label: t(v.label), sub: t(v.sub), icon: v.icon, path: "__" + k + "__" })), ...(p.config.more || []), { label: t("Home Assistant"), sub: t("Settings"), icon: "mdi:cog-outline", path: "/config" }, { label: t("Profile"), sub: t("user and theme"), icon: "mdi:account-circle-outline", path: "/profile" }, { label: t("HaCasa settings"), sub: t("rooms, cards, photos"), icon: "mdi:tune", path: "__settings__" }].map(m => html`<a class=${m.wide ? "wide" : ""} @click=${() => m.action ? m.action() : p.goPath(m.path)}>${anyIco(m.icon)}<div>${m.label}<small>${m.sub || ""}</small></div></a>`)}</div>`);
    case "security": return securityPopup(p, pop, wrap, li, modes);
    case "todo": return todoPopup(p, pop, wrap, li, modes);
    case "air": return airPopup(p, pop, wrap, li);
    case "ev": return evPopup(p, wrap, li, modes);
    case "timers": return timersPopup(p, wrap, li, modes);
    case "garden": return gardenPopup(p, wrap, li, modes);
    default: return nothing;
  }
}
