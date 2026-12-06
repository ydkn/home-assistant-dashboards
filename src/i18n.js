// Text helpers. The UI text is English and lives in the source: `t("{n} of {m} on", { n, m })` fills placeholders.
// Every user-facing string still goes through t()/tn(), so translations can be hooked in here later.
// Dates and numbers are formatted with Home Assistant's locale (setLocale is called by the panel).

let loc = "en", cycle;
/** Home Assistant's user profile: language ("de", "en-GB") and time format ("language" | "system" | "12" | "24").
 *  Returns true when something changed. */
export const setLocale = (l, timeFormat) => {
  const prev = loc + cycle;
  try { loc = l && Intl.DateTimeFormat.supportedLocalesOf(l).length ? l : "en"; } catch { loc = "en"; }
  cycle = timeFormat === "12" ? "h12" : timeFormat === "24" ? "h23"
    : timeFormat === "system" ? (new Intl.DateTimeFormat(undefined, { hour: "numeric" }).resolvedOptions().hour12 ? "h12" : "h23")
    : undefined;   // "language": whatever the locale uses
  return prev !== loc + cycle;
};
export const locale = () => loc;
/** Intl options for a time, with the user's 12/24-hour choice */
export const timeOpts = opts => cycle ? { ...opts, hourCycle: cycle } : opts;

// A room name inside a sentence ("Motion in the kitchen").
export const inText = name => name.toLowerCase();

/** one of two strings by count: tn(n, "{n} sensor", "{n} sensors") (#152) */
export const tn = (n, one, many, vars = {}) => t(n === 1 ? one : many, { n, ...vars });
export function t(key, vars) {
  let s = key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(v);
  return s;
}
