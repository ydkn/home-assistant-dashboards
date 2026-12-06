// Loads the fonts used by the ydkn theme (https://github.com/ydkn/home-assistant-themes).
// @font-face rules in the document are available inside Home Assistant's shadow DOM,
// so a single stylesheet in <head> is enough.
const FONT_STYLESHEETS = ["https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;700&display=swap"];

for (const href of FONT_STYLESHEETS) {
  if (!document.head.querySelector(`link[rel="stylesheet"][href="${href}"]`)) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = href;
    document.head.appendChild(link);
  }
}
