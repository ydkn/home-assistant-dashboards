# ydkn dashboards

[![HACS Custom](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://hacs.xyz/docs/faq/custom_repositories)
[![Validate](https://github.com/ydkn/home-assistant-dashboards/actions/workflows/validate.yaml/badge.svg)](https://github.com/ydkn/home-assistant-dashboards/actions/workflows/validate.yaml)

Dashboard resources for the [ydkn theme](https://github.com/ydkn/home-assistant-themes).

Currently this loads the [Hanken Grotesk](https://fonts.google.com/specimen/Hanken+Grotesk) font used by the theme, so it no longer has to be added as a dashboard resource by hand.

## Installation

### HACS

1. In HACS, open the menu → **Custom repositories**, add `https://github.com/ydkn/home-assistant-dashboards` with type **Dashboard**.
2. Download **ydkn dashboards**. HACS adds it as a dashboard resource automatically.
3. Reload the browser.

If your dashboards are in YAML mode, add the resource yourself:

```yaml
lovelace:
  resources:
    - url: /hacsfiles/home-assistant-dashboards/ydkn-dashboards.js
      type: module
```

### Manual

Copy [`dist/ydkn-dashboards.js`](dist/ydkn-dashboards.js) to `/config/www/` and add `/local/ydkn-dashboards.js` as a dashboard resource of type **JavaScript module**.

## Notes

Dashboard resources are loaded when a dashboard is opened. To also have the font on pages opened directly (e.g. settings after a fresh page load), load the file on every page via `configuration.yaml`:

```yaml
frontend:
  extra_module_url:
    - /hacsfiles/home-assistant-dashboards/ydkn-dashboards.js
```

## License

[MIT](LICENSE)
