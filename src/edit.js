// Edit mode (administrators): the strip of the home view or a room shows the cards of that page with a hide (or remove,
// for cards added by hand) button and a grip to drag it into place. Hidden cards leave the strip; a toolbar above it has
// "Verborgen kaarten" (a popup to bring them back) and "Kaart toevoegen". Cards hidden by a condition stay, dimmed. Also the "Kaart toevoegen" popup: an entity, one of the panel's own
// cards (or a new group / graph, configured right there), or a template card from the library with its fields filled in.
import { html, nothing } from "lit";
import { classMap } from "lit/directives/class-map.js";
import { t, locale } from "./i18n.js";
import { domain, num, unavailable, icon } from "./util.js";
import { cardFor, homeCards, findCard, anyIco } from "./cards.js";
import { GRAPH_HOURS } from "./graph.js";
import { iconInput } from "./iconpicker.js";

export const canEdit = p => !!p.hass?.user?.is_admin;
/** entity domains that have a card */
export const ADD_DOMAINS = ["light", "switch", "input_boolean", "fan", "lock", "cover", "climate", "media_player", "vacuum", "humidifier", "camera", "binary_sensor", "sensor"];
const DOM_ICON = { light: "mdi:lightbulb-outline", switch: "mdi:power-socket-eu", input_boolean: "mdi:toggle-switch-outline", media_player: "mdi:speaker", cover: "mdi:window-shutter", climate: "mdi:thermostat", fan: "mdi:fan", lock: "mdi:lock-outline", vacuum: "mdi:robot-vacuum", humidifier: "mdi:air-humidifier", camera: "mdi:cctv", binary_sensor: "mdi:radiobox-marked", sensor: "mdi:gauge" };
/** keys of cards the panel makes itself (not an entity, device or template instance) */
export const isBuiltin = key => !key.includes(".") && !key.startsWith("device:") && !key.startsWith("tpl:");
/** template fields a template can ask for when it is placed */
export const TPL_ASK = [["state", "Text"], ["label", "Label"], ["visible", "Visible (condition)"]];
/** what a group can contain: lights, switches, fans and the switch of an appliance, across all rooms */
export const groupCandidates = (p, kind = "plug") => p.rooms.flatMap(r => (kind === "light" ? r.ents.lights : [...r.ents.switches, ...r.ents.fans, ...r.ents.appliances.filter(a => a.switch).map(a => a.switch)]).map(e => ({ id: e.id, name: `${r.name} · ${e.state?.attributes?.friendly_name || e.id}` })));
export const graphCandidates = p => Object.values(p.hass.states).filter(s => domain(s.entity_id) === "sensor" && num(s.state) != null).map(s => s.entity_id).sort();
export const hoursLabel = n => n % 24 ? t("{n} hours", { n }) : n === 24 ? t("24 hours") : t("{n} days", { n: n / 24 });

/* ---------- the strip in edit mode ---------- */
/** pointer on a card: a short press opens its settings, a drag (mouse: move; touch: hold 300 ms first) reorders */
function editDown(p, key, ev) {
  if (ev.button) return;
  ev.stopPropagation();                                                  // not the strip's own drag-to-scroll
  const shield = ev.currentTarget, touch = ev.pointerType !== "mouse", x0 = ev.clientX, y0 = ev.clientY;
  let dragging = false, moved = false, timer = null, ghost = null, ox = 0, oy = 0;
  // the card itself turns into a dashed slot; a copy of it follows the pointer (slightly lifted and tilted)
  const start = () => {
    dragging = true; p.editDrag = key; try { shield.setPointerCapture(ev.pointerId); } catch {}
    const card = shield.parentElement.querySelector(".card"), r = card.getBoundingClientRect();
    ox = x0 - r.left; oy = y0 - r.top;
    ghost = card.cloneNode(true); ghost.classList.add("dragghost"); ghost.style.width = r.width + "px"; ghost.style.height = r.height + "px";
    ghost.style.transform = `translate(${r.left}px,${r.top}px)`; shield.getRootNode().appendChild(ghost);
    requestAnimationFrame(() => ghost && ghost.classList.add("up"));
  };
  if (touch) timer = setTimeout(() => { if (!moved) start(); }, 300);
  const move = e => {
    if (!dragging) { if (Math.abs(e.clientX - x0) > 6 || Math.abs(e.clientY - y0) > 6) { moved = true; clearTimeout(timer); if (!touch) start(); } if (!dragging) return; }
    e.preventDefault();
    if (ghost) ghost.style.transform = `translate(${e.clientX - ox}px,${e.clientY - oy}px)`;
    const strip = shield.closest(".strip"), cards = [...strip.querySelectorAll(".ecard")], keys = cards.map(c => c.dataset.key);
    // drop slot: the card nearest to the pointer (a row on desktop, a grid on phones), after it when the pointer is past its centre
    let near = -1, best = Infinity, rects = cards.map(c => c.getBoundingClientRect());
    rects.forEach((r, i) => { const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2)); if (d < best) { best = d; near = i; } });
    if (near < 0) return;
    let idx = near + (e.clientX > rects[near].left + rects[near].width / 2 ? 1 : 0);
    const cur = keys.indexOf(key); if (cur >= 0 && cur < idx) idx -= 1;   // the dragged card itself sits before the slot
    const rest = keys.filter(k => k !== key), next = [...rest.slice(0, idx), key, ...rest.slice(idx)];
    if (next.join("\n") !== keys.join("\n")) p.editOrder = next;
    const sr = strip.getBoundingClientRect();
    if (e.clientX > sr.right - 70) strip.scrollLeft += 14; else if (e.clientX < sr.left + 70) strip.scrollLeft -= 14;
    if (e.clientY > sr.bottom - 70) strip.scrollTop += 14; else if (e.clientY < sr.top + 70) strip.scrollTop -= 14;
  };
  const up = () => { clearTimeout(timer); removeEventListener("pointermove", move); removeEventListener("pointerup", up); removeEventListener("pointercancel", up);
    if (ghost) { ghost.remove(); ghost = null; }
    if (dragging) { p.editDrag = null; p.saveOrder(); } else if (!moved) p.openCardForm(key); };
  addEventListener("pointermove", move); addEventListener("pointerup", up); addEventListener("pointercancel", up);
}

/** cards on the page that keep it from being shown (a hidden card stays in the page's "hidden" list) */
const ownCard = (p, key, ck) => [...(p.pageCfg(key).add || []), ...(p.pageCfg(key).keep || [])].includes(ck) || (ck.startsWith("group:") && (p.config.groups || []).some(g => "group:" + g.id === ck && (g.room || "home") === key)) || (ck.startsWith("graph:") && (p.config.graphs || []).some(g => "graph:" + g.id === ck && (g.room || "home") === key));
export const hiddenCards = (p, key) => { const hid = new Set(p.pageCfg(key).hidden || []); return p.orderCards(p.pageCards(key), p.pageCfg(key).order).filter(c => hid.has(c.key)); };

export function editStrip(p, key) {
  const pc = p.pageCfg(key), hid = new Set(pc.hidden || []), all = p.orderCards(p.pageCards(key), p.editOrder || pc.order).filter(c => !hid.has(c.key));
  return html`${all.map(c => { const cond = p.condHiddenCard(c.key);
    return html`<div class=${classMap({ ecard: true, hid: cond, lift: p.editDrag === c.key })} data-key=${c.key}>
      ${c.tpl}
      <div class="shield" @pointerdown=${ev => editDown(p, c.key, ev)}></div>
      ${cond ? html`<button class="x" title=${t("Card settings")} @click=${() => p.openCardForm(c.key)}><ha-icon icon="mdi:tune"></ha-icon></button>`
        : ownCard(p, key, c.key) ? html`<button class="x" title=${t("Delete")} @click=${() => p.removeAdded(key, c.key)}><ha-icon icon="mdi:trash-can-outline"></ha-icon></button>`
        : html`<button class="x" title=${t("Hide")} @click=${() => p.setHidden(key, c.key, true)}><ha-icon icon="mdi:eye-off-outline"></ha-icon></button>`}
      ${cond ? html`<div class="hban"><ha-icon icon="mdi:code-braces"></ha-icon>${t("Hidden by condition")}</div>` : html`<div class="grip"><ha-icon icon="mdi:drag-vertical"></ha-icon></div>`}
    </div>`; })}`;
}
/** buttons above the strip while editing: the hidden cards of this page and add a card */
export function editTools(p, key) {
  const n = hiddenCards(p, key).length;
  return html`<div class="etools">
    <button class=${n ? "" : "none"} @click=${() => p.openPopup({ type: "hidden", key })}><ha-icon icon="mdi:eye-off-outline"></ha-icon><span>${t("Hidden cards")}</span><i>${n}</i></button>
    <button class="on" @click=${() => p.openPopup({ type: "add", key })}><ha-icon icon="mdi:plus"></ha-icon><span>${t("Add card")}</span></button>
  </div>`;
}
/** popup: the cards hidden on this page, each with a small preview and a button to show it again */
export function hiddenPopup(p, pop) {
  const key = pop.key, list = hiddenCards(p, key), where = key === "home" ? t("Home page") : (p.rooms.find(r => r.id === key)?.name || key);
  const restore = async ck => { const left = list.length - 1; await p.setHidden(key, ck, false); if (left) p.openPopup({ type: "hidden", key }); };
  return html`<div class="popup wide hidp"><h2>${t("Hidden cards")} <span class="hb"><button data-close title=${t("Close")}><img src=${icon("close")} alt="sluiten" data-close></button></span></h2><div class="big">${where}</div>
    <div class="sub">${list.length ? t("Tap Show to put a card back on the page.") : t("There are no hidden cards on this page.")}</div>
    ${list.length ? html`<div class="hgrid">${list.map(c => html`<div class="htile"><div class="hpv"><div class="hsc">${c.tpl}</div></div>
      <div class="hl"><b>${c.label}</b><button @click=${() => restore(c.key)}><ha-icon icon="mdi:eye-outline"></ha-icon>${t("Show")}</button></div></div>`)}</div>` : nothing}
    <div class="modes n2" style="margin-top:18px">${list.length > 1 ? html`<button class="on" @click=${async () => { const pc = p.pageCfg(key); await p.savePage(key, { ...pc, hidden: undefined }); }}>${t("Show all")}</button>` : nothing}<button data-close>${t("Close")}</button></div>
  </div>`;
}

/** the bar at the bottom while editing (desktop; phones put it in the bottom nav) */
export const editBar = (p, key) => html`<div class="banner ebar show">
  <ha-icon icon="mdi:pencil-outline"></ha-icon><span>${key === "home" ? t("Edit home view") : t("Edit room")}</span><small>${t("drag to reorder · eye hides · tap opens the card settings")}</small>
  <button class="pgs" @click=${() => p.openPopup({ type: "page", key })}>${t("Page settings")}</button><button class="done" @click=${() => p.stopEdit()}>${t("Done")}</button>
</div>`;

/* ---------- "Kaart toevoegen" popup ---------- */
/** where an entity lives now: its area (directly or through its device), or null */
const areaOf = (p, id) => { const e = p.hass.entities?.[id]; return e?.area_id || (e?.device_id && p.hass.devices?.[e.device_id]?.area_id) || null; };
const stateText = s => unavailable(s) ? t("Unavailable") : s.state === "on" ? t("On") : s.state === "off" ? t("Off") : num(s.state) != null ? `${s.state}${s.attributes.unit_of_measurement ? " " + s.attributes.unit_of_measurement : ""}` : s.state.length <= 14 ? s.state : "";
/** add `key` to the page, then open its card settings */
async function addKey(p, pageKey, key, { cardCfg = null, hideIn = null, haArea = false } = {}) {
  if (haArea) await p.hass.callWS({ type: "config/entity_registry/update", entity_id: key, area_id: pageKey });
  else if (cardCfg) {
    // the page entry and the card's settings in one save: a template instance saved without its fields renders `$entity` once and errors (#167)
    const pc = p.pageCfg(pageKey);
    await p.saveUser({ pages: { ...(p.userConfig?.pages || {}), [pageKey]: { ...pc, add: [...new Set([...(pc.add || []), key])] } }, cards: { ...(p.userConfig?.cards || {}), [key]: cardCfg } });
    cardCfg = null;
  } else { const pc = p.pageCfg(pageKey); await p.savePage(pageKey, { ...pc, add: [...new Set([...(pc.add || []), key])] }); }
  if (hideIn) { const pc = p.pageCfg(hideIn); await p.savePage(hideIn, { ...pc, hidden: [...new Set([...(pc.hidden || []), key])] }); }
  if (cardCfg) await p.saveCardSettings(key, cardCfg);
  setTimeout(() => p.openCardForm(key), haArea ? 800 : 50);              // a registry change arrives through hass first
}
/** a new group or graph for this page: straight into the config, then its card settings */
async function addMade(p, pageKey, kind, item) {
  const id = (kind === "groups" ? "grp" : "gr") + Date.now().toString(36);
  await p.saveUser({ [kind]: [...(p.userConfig?.[kind] || p.config[kind] || []), { ...item, id, room: pageKey }] });
  p.popup = null; setTimeout(() => p.openCardForm((kind === "groups" ? "group:" : "graph:") + id), 50);
}
/* ---------- card types, like Home Assistant's card picker: pick a type, then configure it ---------- */
const DOOR_DC = ["door", "garage_door", "opening", "garage"], MOTION_DC = ["motion", "occupancy", "presence"];
const dcOf = s => s.attributes?.device_class;
/** group "dev": an entity of these domains (and device classes); "panel": one of the panel's own cards (key); "own": group / graph / template */
export const CARD_TYPES = [
  { id: "light", group: "dev", label: "Light", sub: "on/off, brightness, colour", icon: "mdi:lightbulb-outline", match: s => domain(s.entity_id) === "light" },
  { id: "switch", group: "dev", label: "Switch or plug", sub: "also with a power meter", icon: "mdi:power-socket-eu", match: s => ["switch", "input_boolean"].includes(domain(s.entity_id)) },
  { id: "door", group: "dev", label: "Door or window", sub: "open / closed, since when", icon: "mdi:door", match: s => domain(s.entity_id) === "binary_sensor" && [...DOOR_DC, "window"].includes(dcOf(s)) },
  { id: "motion", group: "dev", label: "Motion", sub: "last motion", icon: "mdi:motion-sensor", match: s => domain(s.entity_id) === "binary_sensor" && MOTION_DC.includes(dcOf(s)) },
  { id: "binary", group: "dev", label: "On/off sensor", sub: "smoke, leak, contact …", icon: "mdi:radiobox-marked", match: s => domain(s.entity_id) === "binary_sensor" && ![...DOOR_DC, "window", ...MOTION_DC].includes(dcOf(s)) },
  { id: "value", group: "dev", label: "Value", sub: "temperature, power, text", icon: "mdi:gauge", match: s => domain(s.entity_id) === "sensor" },
  { id: "media", group: "dev", label: "Media", sub: "player with artwork and controls", icon: "mdi:speaker", match: s => domain(s.entity_id) === "media_player" },
  { id: "climate", group: "dev", label: "Thermostat", sub: "temperature and mode", icon: "mdi:thermostat", match: s => domain(s.entity_id) === "climate" },
  { id: "cover", group: "dev", label: "Shutter or curtain", sub: "open, close, position", icon: "mdi:window-shutter", match: s => domain(s.entity_id) === "cover" },
  { id: "fan", group: "dev", label: "Fan", sub: "on/off and speed", icon: "mdi:fan", match: s => domain(s.entity_id) === "fan" },
  { id: "lock", group: "dev", label: "Lock", sub: "unlocked / locked", icon: "mdi:lock-outline", match: s => domain(s.entity_id) === "lock" },
  { id: "camera", group: "dev", label: "Camera", sub: "picture on the card", icon: "mdi:cctv", match: s => domain(s.entity_id) === "camera" },
  { id: "other", group: "dev", label: "Other", sub: "vacuum, humidifier", icon: "mdi:robot-vacuum", match: s => ["vacuum", "humidifier"].includes(domain(s.entity_id)) },
  { id: "weather", group: "panel", label: "Weather", sub: "now and the next days", icon: "mdi:weather-partly-cloudy", key: "weather" },
  { id: "agenda", group: "panel", label: "Calendar", sub: "next appointments", icon: "mdi:calendar-blank-outline", key: "agenda" },
  { id: "waste", group: "panel", label: "Waste", sub: "next collection day", icon: "mdi:trash-can-outline", key: "waste" },
  { id: "energy", group: "panel", label: "Energy", sub: "power and use today", icon: "mdi:flash-outline", key: "energy" },
  { id: "attention", group: "panel", label: "Attention", sub: "unavailable, battery, updates", icon: "mdi:alert-circle-outline", key: "attention" },
  { id: "homeclimate", group: "panel", label: "Thermostat (home)", sub: "the main thermostat", icon: "mdi:home-thermometer-outline", key: "climate" },
  { id: "security", group: "panel", label: "Security", sub: "alarm, doors, locks, cameras", icon: "mdi:shield-home-outline", key: "security" },
  { id: "people", group: "panel", label: "Household", sub: "who is home", icon: "mdi:account-group-outline", key: "people" },
  { id: "todo", group: "panel", label: "List", sub: "shopping or to-do", icon: "mdi:checkbox-marked-outline", key: "todo" },
  { id: "timers", group: "panel", label: "Timers", sub: "timer helpers counting down", icon: "mdi:timer-outline", key: "timers" },
  { id: "ev", group: "panel", label: "Auto", sub: "battery, range, charging", icon: "mdi:car-electric-outline", key: "ev" },
  { id: "solar", group: "panel", label: "Solar", sub: "yield now and today", icon: "mdi:solar-power-variant-outline", key: "solar" },
  { id: "garden", group: "panel", label: "Garden", sub: "watering zones", icon: "mdi:sprinkler-variant", key: "garden" },
  { id: "air", group: "panel", label: "Air quality", sub: "CO₂, fine dust, humidity of a room", icon: "mdi:air-filter", roomKey: "air" },
  { id: "scenes", group: "panel", label: "Scenes", sub: "a room's scene buttons", icon: "mdi:palette-outline", roomKey: "scenes" },
  { id: "presets", group: "panel", label: "Light scenes", sub: "a room's saved light settings", icon: "mdi:lightbulb-group-outline", roomKey: "presets" },
  { id: "group", group: "panel", label: "Group", sub: "several lights or plugs as one card", icon: "mdi:shape-outline" },
  { id: "graph", group: "panel", label: "Graph", sub: "a sensor over time", icon: "mdi:chart-line" },
  { id: "tpl", group: "own", label: "Template", sub: "from your own library", icon: "mdi:code-braces" },
];
const GROUPS = [["dev", "Devices"], ["panel", "HaCasa cards"], ["own", "Your own cards"]];   // shipped with the panel vs. made by the user

export function addPopup(p, pop) {
  const key = pop.key, isHome = key === "home", room = isHome ? null : p.rooms.find(r => r.id === key), where = isHome ? t("Home page") : (room?.name || key);
  const upd = patch => p.openPopup({ ...pop, ...patch });
  const type = CARD_TYPES.find(x => x.id === pop.kind) || null, step = pop.step || 1;
  const stepLabels = [t("Kind"), t("Choose"), type?.id === "tpl" || type?.group === "own" ? t("Fill in") : t("Place")];
  const steps = html`<div class="steps">${stepLabels.map((l, i) => html`${i ? html`<i class="ln"></i>` : nothing}<span class=${i + 1 === step ? "on" : i + 1 < step ? "done" : ""}><i>${i + 1 < step ? "✓" : i + 1}</i>${l}</span>`)}</div>`;
  const head = (big, sub) => html`<h2>${where}<span class="hb"><button data-close title=${t("Close")}><ha-icon icon="mdi:close"></ha-icon></button></span></h2><div class="big">${big}</div><div class="sub">${sub}</div>${steps}`;
  /** the row of buttons stays in view (the lists above it can be long) */
  const foot = (...btns) => html`<div class="foot"><div class=${`modes n${btns.length}`}>${btns}</div></div>`;
  const backBtn = to => html`<button @click=${() => upd({ step: to, gd: undefined })}>${t("Back")}</button>`;
  const f = (lbl, ctrl, sub) => html`<label class="f"><span>${lbl}${sub ? html`<small>${sub}</small>` : nothing}</span>${ctrl}</label>`;
  const have = new Set(p.pageCards(key).map(c => c.key));

  /** a panel card by key: unhide it when it is hidden here, add it when it exists elsewhere, else say what is missing */
  const addPanel = async k => {
    const pc = p.pageCfg(key);
    if ((pc.hidden || []).includes(k)) { await p.setHidden(key, k, false); p.popup = null; return; }
    if (have.has(k)) { p.showToast(t("This card is already on this page")); return; }
    const exists = isHome ? homeCards(p, p.home, true).some(c => c.key === k) : (p.roomCards(room, true).some(c => c.key === k) || !!findCard(p, k, key));
    if (!exists && ["ev", "garden"].includes(k)) { p.popup = null; setTimeout(() => p.openCardForm(k), 50); return; }   // set up right here; the card appears once its entities are chosen
    if (!exists) { p.showToast(t("This card is not set up yet: see Settings → Home page")); return; }
    await addKey(p, key, k);
  };

  if (step === 1) return html`<div class="popup addp nofoot">${head(t("Add card"), t("What kind of card?"))}
    ${GROUPS.map(([g, lbl]) => html`<div class="glbl">${t(lbl)}</div><div class="pages types">${CARD_TYPES.filter(x => x.group === g).map(x => html`
      <a @click=${() => x.key ? addPanel(x.key) : x.id === "group" ? upd({ step: 2, kind: x.id, gd: { kind: "light", style: "tiles", members: [] } }) : x.id === "graph" ? upd({ step: 2, kind: x.id, gd: { hours: 24 } }) : upd({ step: 2, kind: x.id, q: "" })}><ha-icon icon=${x.icon}></ha-icon><div>${t(x.label)}<small>${t(x.sub)}</small></div></a>`)}</div>`)}
    </div>`;

  if (type?.roomKey && step === 2) {
    // scenes / light scenes belong to a room: pick whose
    const opts = [...(type.roomKey === "scenes" ? [{ k: "scenes", label: t("Home page"), ok: homeCards(p, p.home, true).some(c => c.key === "scenes") }] : []), ...p.rooms.map(r => ({ k: r.id === key ? type.roomKey : `room:${r.id}:${type.roomKey}`, label: r.name, ok: p.roomCards(r, true).some(c => c.key === type.roomKey) }))]
      .map(o => ({ ...o, here: have.has(o.k) }));
    return html`<div class="popup addp">${head(t(type.label), t("From which room?"))}
      <ul class="ents">${opts.map(o => html`<li class=${classMap({ tap: o.ok && !o.here, dim: !o.ok || o.here })} @click=${() => { if (o.ok && !o.here) addPanel(o.k); }}><ha-icon icon=${type.icon}></ha-icon><div>${o.label}<small>${o.here ? t("already on this page") : o.ok ? "" : t("nothing available")}</small></div><ha-icon icon="mdi:plus"></ha-icon></li>`)}</ul>
      ${foot(backBtn(1))}</div>`;
  }
  if (type?.id === "group") {
    const gd = pop.gd || { kind: "light", style: "tiles", members: [] }, g = patch => upd({ gd: { ...gd, ...patch } }), cands = groupCandidates(p, gd.kind), ok = !!(gd.name && gd.members.length);
    return html`<div class="popup addp">${head(t("New group"), t("One card for several lights, switches or plugs"))}
      <div class="form">
        ${f(t("Name"), html`<input type="text" .value=${gd.name || ""} placeholder=${t("e.g. Mood lights")} @change=${e => g({ name: e.target.value || undefined })}>`)}
        ${f(t("Icon"), html`${iconInput(p, gd.icon, v => g({ icon: v }), "mdi:shape-outline")}`)}
        ${f(t("Kind"), html`<div class="seg">${[["light", t("Lights")], ["plug", t("Plugs & switches")]].map(([v, l]) => html`<button class=${gd.kind === v ? "on" : ""} @click=${() => g({ kind: v, members: [] })}>${l}</button>`)}</div>`, gd.kind === "light" ? t("brightness steps or colours at the bottom, like on a light card") : t("switches, plugs and fans"))}
        ${f(t("Style"), html`<div class="seg">${[["tiles", t("tiles (tap toggles)")], ["list", t("list")], ["count", t("counter")]].map(([v, l]) => html`<button class=${(gd.style || "tiles") === v ? "on" : ""} @click=${() => g({ style: v })}>${l}</button>`)}</div>`)}
        ${f(t("Members"), html`<div class="chips">${cands.map(c => html`<button class=${gd.members.includes(c.id) ? "on" : ""} @click=${() => g({ members: gd.members.includes(c.id) ? gd.members.filter(x => x !== c.id) : [...gd.members, c.id] })}>${c.name}</button>`)}</div>`, t("{n} chosen", { n: gd.members.length }))}
      </div>
      ${foot(html`<button class="on" ?disabled=${!ok} @click=${() => ok && addMade(p, key, "groups", gd)}>${t("Add and set up")}</button>`, backBtn(1))}</div>`;
  }
  if (type?.id === "graph") {
    const gd = pop.gd || { hours: 24 }, g = patch => upd({ gd: { ...gd, ...patch } }), ok = !!gd.entity;
    return html`<div class="popup addp">${head(t("New graph"), t("A sensor's line over the last hours or days"))}
      <div class="form">
        ${f(t("Sensor"), html`<input type="text" list="hcn-numeric" .value=${gd.entity || ""} placeholder="sensor.x" @change=${e => g({ entity: e.target.value || undefined })}><datalist id="hcn-numeric">${graphCandidates(p).map(x => html`<option value=${x}></option>`)}</datalist>`, t("any numeric sensor: temperature, humidity, power, …"))}
        ${f(t("Name"), html`<input type="text" .value=${gd.name || ""} placeholder=${gd.entity ? (p.hass.states[gd.entity]?.attributes.friendly_name || "") : ""} @change=${e => g({ name: e.target.value || undefined })}>`, t("empty = the sensor's name"))}
        ${f(t("Period"), html`<div class="seg">${GRAPH_HOURS.map(n => html`<button class=${(+gd.hours || 24) === n ? "on" : ""} @click=${() => g({ hours: n })}>${hoursLabel(n)}</button>`)}</div>`)}
      </div>
      ${foot(html`<button class="on" ?disabled=${!ok} @click=${() => ok && addMade(p, key, "graphs", gd)}>${t("Add and set up")}</button>`, backBtn(1))}</div>`;
  }
  if (type?.id === "tpl" && step === 2) {
    const list = p.config.templates || [];
    return html`<div class="popup addp">${head(t("Add card"), t("A new template card, or one from your library"))}
      <ul class="ents"><li class="tap" @click=${() => upd({ step: 3, pick: "new", nt: { icon: "mdi:code-braces", keep: false } })}><ha-icon icon="mdi:plus-box-outline"></ha-icon><div>${t("New template card")}<small>${t("once for this page, or kept in your library")}</small></div><ha-icon icon="mdi:chevron-right"></ha-icon></li></ul>
      ${list.length ? html`<div class="glbl">${t("Library")}<b>${list.length}</b></div><ul class="ents">${list.map(tc => html`<li class="tap" @click=${() => upd({ step: 3, pick: tc.id, fields: {} })}>${anyIco(tc.icon || "mdi:code-braces")}<div>${tc.name || t("Untitled")}<small>${tc.state || ""}</small></div><ha-icon icon="mdi:chevron-right"></ha-icon></li>`)}</ul>` : nothing}
      ${foot(backBtn(1))}</div>`;
  }
  if (type?.id === "tpl" && step === 3 && pop.pick === "new") {
    // a template written right here: placed once (its definition travels with the card) or kept in the library as well
    const nt = pop.nt || {}, n = patch => upd({ nt: { ...nt, ...patch } }), ok = !!(nt.name && nt.state);
    const txt = (k, ph, sub) => f(t(k === "state" ? "Text" : k === "label" ? "Label" : k === "visible" ? "Visible (condition)" : k === "name" ? "Name" : k === "icon" ? "Icon" : k), html`<input type="text" .value=${nt[k] || ""} placeholder=${ph} @change=${e => n({ [k]: e.target.value || undefined })}>`, sub);
    const place = async () => {
      const def = { name: nt.name, icon: nt.icon, state: nt.state, label: nt.label, visible: nt.visible, visibleInvert: nt.visibleInvert, tap: nt.tap, service: nt.service, data: nt.data, path: nt.path };
      if (nt.keep) { const id = "tpl" + Date.now().toString(36); await p.saveUser({ templates: [...(p.userConfig?.templates || p.config.templates || []), { ...def, id, room: "none" }] }); await addKey(p, key, `tpl:${id}:${Date.now().toString(36)}`, { cardCfg: { fields: { entity: nt.entity } } }); }
      else await addKey(p, key, `tpl:once:${Date.now().toString(36)}`, { cardCfg: { once: def, fields: { entity: nt.entity } } });
    };
    return html`<div class="popup addp">${head(t("New template card"), t("Text and label are Jinja templates; Home Assistant renders them live"))}
      <div class="form">
        ${txt("name", t("e.g. Replace filter"))}${f(t("Icon"), iconInput(p, nt.icon, v => n({ icon: v }), "mdi:wrench"))}
        ${f(t("Entity"), html`<input type="text" list="hcn-entities" .value=${nt.entity || ""} placeholder="sensor.x" @change=${e => n({ entity: e.target.value || undefined })}><datalist id="hcn-entities">${Object.keys(p.hass.states).map(x => html`<option value=${x}></option>`)}</datalist>`, t("for $entity in the templates, details (hold) and toggling"))}
        ${txt("state", "{{ states('$entity') }} dagen", t("template for the state"))}${txt("label", "{{ relative_time(states['$entity'].last_changed) }}", t("optional, small line at the bottom"))}
        ${f(t("Visible (condition)"), html`<input type="text" .value=${nt.visible || ""} placeholder="{{ states('$entity') | int < 10 }}" @change=${e => n({ visible: e.target.value || undefined })}>`, t("Jinja; false is false, 0, no, off, none or empty, anything else is true"))}
        ${f(t("Show when"), html`<div class="seg two">${[[false, t("true")], [true, t("false")]].map(([v, l]) => html`<button class=${!!nt.visibleInvert === v ? "on" : ""} @click=${() => n({ visibleInvert: v || undefined })}>${l}</button>`)}</div>`, t("the card is shown when the condition gives this"))}
        ${f(t("Tap"), html`<div class="seg">${[["", t("entity details")], ["toggle", t("toggle entity")], ["service", t("run action")], ["navigate", t("go to path")]].map(([v, l]) => html`<button class=${(nt.tap || "") === v ? "on" : ""} @click=${() => n({ tap: v || undefined })}>${l}</button>`)}</div>`)}
        ${nt.tap === "service" ? html`${f(t("Action"), html`<input type="text" list="hcn-services" .value=${nt.service || ""} placeholder="light.turn_on" @change=${e => n({ service: e.target.value || undefined })}><datalist id="hcn-services">${Object.entries(p.hass.services || {}).flatMap(([d, s]) => Object.keys(s).map(k => `${d}.${k}`)).sort().map(x => html`<option value=${x}></option>`)}</datalist>`)}${f(t("Data"), html`<input type="text" .value=${nt.data || ""} placeholder='{"entity_id": "$entity"}' @change=${e => n({ data: e.target.value || undefined })}>`, "JSON")}` : nothing}
        ${nt.tap === "navigate" ? f(t("Path"), html`<input type="text" .value=${nt.path || ""} placeholder="/energy" @change=${e => n({ path: e.target.value || undefined })}>`) : nothing}
        ${f(t("Keep"), html`<div class="seg">${[[false, t("once, only here")], [true, t("in my library too")]].map(([v, l]) => html`<button class=${!!nt.keep === v ? "on" : ""} @click=${() => n({ keep: v })}>${l}</button>`)}</div>`, t("a kept template can be placed again later via Your own cards"))}
      </div>
      ${foot(html`<button class="on" ?disabled=${!ok} @click=${() => ok && place()}>${t("Add and set up")}</button>`, backBtn(2))}</div>`;
  }
  if (type?.id === "tpl" && step === 3) {
    const tc = (p.config.templates || []).find(x => x.id === pop.pick); if (!tc) return nothing;
    const fields = pop.fields || {}, setF = (k, v) => upd({ fields: { ...fields, [k]: v } }), ask = TPL_ASK.filter(([k]) => (tc.ask || []).includes(k));
    // only the entity is needed, and only when the template uses $entity; an empty field keeps the template's own text (its placeholder)
    const ok = !/\$entity(?!\w)/.test([tc.state, tc.label, tc.visible, tc.data, tc.path].join(" ")) || !!fields.entity;
    return html`<div class="popup addp">${head(tc.name || t("Template"), t("Fill in the fields of this card"))}
      <div class="form">
        ${f(t("Entity"), html`<input type="text" list="hcn-entities" .value=${fields.entity || ""} placeholder="sensor.x" @change=${e => setF("entity", e.target.value || undefined)}><datalist id="hcn-entities">${Object.keys(p.hass.states).map(x => html`<option value=${x}></option>`)}</datalist>`, t("for $entity in the templates, details (hold) and toggling"))}
        ${ask.map(([k, l]) => f(t(l), html`<input type="text" .value=${fields[k] || ""} placeholder=${tc[k] || ""} @change=${e => setF(k, e.target.value || undefined)}>`, t("asked by the template")))}
      </div>
      ${foot(html`<button class="on" ?disabled=${!ok} @click=${() => ok && addKey(p, key, `tpl:${tc.id}:${Date.now().toString(36)}`, { cardCfg: { fields } })}>${t("Add and set up")}</button>`, backBtn(2))}</div>`;
  }
  if (type?.match && step === 2) {
    const q = (pop.q || "").toLowerCase().trim();
    const roomName = a => p.rooms.find(r => r.id === a)?.name || p.hass.areas?.[a]?.name || a;
    const all = Object.values(p.hass.states).filter(s => type.match(s) && !p.hass.entities?.[s.entity_id]?.hidden)
      .map(s => { const a = areaOf(p, s.entity_id); return { s, id: s.entity_id, name: s.attributes.friendly_name || s.entity_id, area: a, areaName: a ? roomName(a) : "", here: have.has(s.entity_id) || (isHome && a === key) }; })
      .filter(x => !q || x.name.toLowerCase().includes(q) || x.id.includes(q) || x.areaName.toLowerCase().includes(q))
      .sort((a, b) => a.name.localeCompare(b.name, locale()));
    const here = [isHome ? t("Already on the home view") : t("In this room"), all.filter(x => x.area === key || (x.here && !x.area))], rest = [[t("Without area"), all.filter(x => !x.area && !x.here)], [t("In another area"), all.filter(x => x.area && x.area !== key)]];
    const groups = (isHome ? [...rest, here] : [here, ...rest]).filter(g => g[1].length);   // a room lists its own entities first
    const row = x => html`<li class=${classMap({ tap: !x.here, dim: x.here })} @click=${() => { if (!x.here) upd({ step: 3, pick: x.id, other: x.area && x.area !== key && p.rooms.some(r => r.id === x.area) ? x.area : null, same: x.area === key, place: "hacasa" }); }}>
      <ha-icon icon=${x.s.attributes.icon || type.icon}></ha-icon><div>${x.name}${x.area && x.area !== key ? html`<span class="tag">${x.areaName}</span>` : nothing}<small>${x.id}</small></div><span class="val">${stateText(x.s)}</span></li>`;
    return html`<div class="popup addp">${head(t(type.label), t("Pick a device or entity"))}
      <div class="sinput"><ha-icon icon="mdi:magnify"></ha-icon><input type="search" .value=${pop.q || ""} placeholder=${t("Search by name, id or area")} autofocus @input=${e => upd({ q: e.target.value })}></div>
      ${groups.map(([lbl, list]) => html`<div class="glbl">${lbl}<b>${list.length}</b></div><ul class="ents">${list.slice(0, 40).map(row)}</ul>`)}
      ${!all.length ? html`<div class="sub" style="margin-top:16px">${t("Nothing found")}</div>` : nothing}
      ${foot(backBtn(1))}</div>`;
  }
  const id = pop.pick, s = p.hass.states[id], e = { id, state: s, reg: p.hass.entities?.[id] || {} }, otherName = pop.other ? (p.rooms.find(r => r.id === pop.other)?.name || pop.other) : null;
  const preview = s ? cardFor(p, e) : null;
  return html`<div class="popup addp">${head(s?.attributes.friendly_name || id, t("Where does the card belong?"))}
    <ul class="place">
      <li class=${pop.place === "hacasa" ? "on tap" : "tap"} @click=${() => upd({ place: "hacasa" })}><ha-icon icon=${pop.place === "hacasa" ? "mdi:radiobox-marked" : "mdi:radiobox-blank"}></ha-icon><div>${t("Only in HaCasa")}<small>${isHome ? t("The card goes on the home view; nothing changes in Home Assistant.") : pop.same ? t("The entity already belongs to this room; the card is added.") : otherName ? t("The card goes in {room}. In Home Assistant the entity stays in {other}.", { room: where, other: otherName }) : t("The card goes in {room}; nothing changes in Home Assistant.", { room: where })}</small></div><span class="st">${t("recommended")}</span></li>
      ${!isHome && canEdit(p) && !pop.same ? html`<li class=${pop.place === "ha" ? "on tap" : "tap"} @click=${() => upd({ place: "ha" })}><ha-icon icon=${pop.place === "ha" ? "mdi:radiobox-marked" : "mdi:radiobox-blank"}></ha-icon><div>${t("Change the area in Home Assistant")}<small>${t("Moves the entity to {room} — in other dashboards, automations and voice assistants too.", { room: where })}</small></div><span class="st adm">${t("administrator")}</span></li>` : nothing}
    </ul>
    ${pop.other && pop.place !== "ha" ? html`<ul style="margin-top:4px"><li class="tap chk" @click=${() => upd({ hideOther: !pop.hideOther })}><ha-icon icon=${pop.hideOther ? "mdi:checkbox-marked-outline" : "mdi:checkbox-blank-outline"}></ha-icon><div>${t("Hide in {room}", { room: otherName })}<small>${t("otherwise it shows in both")}</small></div><span></span></li></ul>` : nothing}
    ${preview ? html`<div class="pvrow"><div class="pvc">${preview}</div><p class="cap">${t("After adding, the card settings open right away for name, icon and bottom line.")}</p></div>` : nothing}
    ${foot(html`<button class="on" @click=${() => addKey(p, key, id, { haArea: pop.place === "ha" && !isHome, hideIn: pop.hideOther && pop.place !== "ha" ? pop.other : null })}>${t("Add and set up")}</button>`, backBtn(2))}</div>`;
}
